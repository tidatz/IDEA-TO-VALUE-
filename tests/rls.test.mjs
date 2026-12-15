import {test} from 'node:test';import assert from 'node:assert/strict';import {readFile} from 'node:fs/promises';import {PGlite} from '@electric-sql/pglite';
test('isolated PostgreSQL RLS denies cross-account, unpaid and forged privilege writes',async()=>{
 const db=new PGlite();
 const a='11111111-1111-4111-8111-111111111111',b='22222222-2222-4222-8222-222222222222',c='33333333-3333-4333-8333-333333333333';
 try{
 await db.exec("create role anon; create role authenticated; create schema auth; create table auth.users(id uuid primary key); create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$; grant usage on schema auth to authenticated,anon; grant execute on function auth.uid() to authenticated,anon;");
 await db.query('insert into auth.users values ($1),($2),($3)',[a,b,c]);
 await db.exec(await readFile(new URL('../supabase/schema.sql',import.meta.url),'utf8'));
 await db.query("insert into public.user_roles values ($1,'reviewer'),($2,'creator')",[c,b]);
 await db.exec('set role authenticated');await db.query("select set_config('request.jwt.claim.sub',$1,false)",[a]);
 await db.query("insert into public.projects(user_id,title) values ($1,'A private project')",[a]);
 await assert.rejects(db.query("insert into public.projects(user_id,title) values ($1,'Forged')",[b]));
 await assert.rejects(db.query("insert into public.user_roles values ($1,'admin')",[a]));
 await assert.rejects(db.query("insert into public.entitlements(user_id,product,active,source) values ($1,'30',true,'fake')",[a]));
 await assert.rejects(db.query("insert into public.orders(user_id,product,amount,status) values ($1,'30',15000,'verified')",[a]));
 await assert.rejects(db.query("insert into public.enrollments(user_id,program) values ($1,'30')",[a]));
 const en=(await db.query("insert into public.enrollments(user_id,program) values ($1,'7') returning id",[a])).rows[0].id;
 const ev=(await db.query("insert into public.evidence(user_id,enrollment_id,day,body) values ($1,$2,1,'Evidence example') returning id",[a,en])).rows[0].id;
 await assert.rejects(db.query("insert into public.evidence(user_id,enrollment_id,day,body) values ($1,$2,8,'Invalid day')",[a,en]));
 await assert.rejects(db.query("insert into public.reviews(evidence_id,reviewer_id,status,feedback) values ($1,$2,'approved','Fake')",[ev,a]));
 await db.query("select set_config('request.jwt.claim.sub',$1,false)",[b]);
 assert.equal((await db.query('select * from public.projects')).rows.length,0);
 assert.equal((await db.query('select * from public.evidence')).rows.length,0);
 assert.equal((await db.query('update public.projects set title=\'attack\' where user_id=$1 returning id',[a])).rows.length,0);
 await assert.rejects(db.query("insert into public.evidence(user_id,enrollment_id,day,body) values ($1,$2,1,'Cross account')",[b,en]));
 await db.query("insert into public.content_versions(author_id,kind,slug,version,body,status) values ($1,'program','sample',1,'{}','draft')",[b]);
 await assert.rejects(db.query("insert into public.content_versions(author_id,kind,slug,version,body,status) values ($1,'program','sample',2,'{}','published')",[b]));
 await db.exec('reset role');await db.query('insert into public.reviewer_assignments values ($1,$2)',[c,ev]);await db.exec('set role authenticated');await db.query("select set_config('request.jwt.claim.sub',$1,false)",[c]);
 assert.equal((await db.query('select * from public.evidence')).rows.length,1);
 await db.query("insert into public.reviews(evidence_id,reviewer_id,status,feedback) values ($1,$2,'approved','Rubric evidence')",[ev,c]);
 await db.query("select set_config('request.jwt.claim.sub',$1,false)",[a]);assert.equal((await db.query('select * from public.reviews')).rows.length,1);
 }finally{await db.close()}
});
