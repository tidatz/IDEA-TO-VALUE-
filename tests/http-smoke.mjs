import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
const port=32171,base='http://127.0.0.1:'+port;
const child=spawn(process.execPath,['node_modules/next/dist/bin/next','start','-p',String(port),'-H','127.0.0.1'],{stdio:'ignore',env:{...process.env,NEXT_PUBLIC_SUPABASE_URL:'',NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:''}});
try{
 let ready=false;for(let i=0;i<60;i++){try{if((await fetch(base+'/api/health')).ok){ready=true;break}}catch{}await new Promise(r=>setTimeout(r,250))}
 assert.ok(ready,'server started');
 const health=await (await fetch(base+'/api/health')).json();assert.equal(health.supabaseConfiguration,'absent');assert.equal(health.mode,'preview');
 for(const path of ['/assessment','/programs','/dashboard','/start/direction','/start/opportunity','/start/value','/program/7','/program/30','/program/90']){const res=await fetch(base+path);assert.equal(res.status,200,path);assert.match(await res.text(),/IDEA/)}
 assert.equal((await fetch(base+'/program/777')).status,404);
 const index=await fetch(base);assert.equal(index.status,200);assert.match(await index.text(),/IDEA/);
 assert.equal((await fetch(base+'/design-preview.html')).status,200);
 const post=async(p,body)=>{const r=await fetch(base+'/api/'+p,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});return [r.status,await r.json()]};
 let [status,result]=await post('assessment',{answers:Array(12).fill(3)});assert.equal(status,200);assert.equal(result.scores.length,12);
 assert.equal((await post('assessment',{answers:[1]}))[0],400);
 [status,result]=await post('checkout',{product:'90',amount:1});assert.equal(status,200);assert.equal(result.amount,30000);assert.equal(result.live,false);assert.equal(result.charge,false);
 assert.equal((await post('checkout',{product:'fake'}))[0],400);
 assert.equal((await post('coach',{message:'I need a plan'}))[1].mode,'curated');
 assert.equal((await post('coach',{message:''}))[0],400);
 console.log('PASS: built Next.js HTTP smoke (home, preview, health, assessment, checkout, coach; invalid input).')
}finally{child.kill('SIGTERM')}
