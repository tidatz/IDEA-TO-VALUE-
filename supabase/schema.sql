begin;
create table public.profiles (
 user_id uuid primary key references auth.users(id) on delete cascade,
 display_name text check (char_length(display_name)<=100),
 locale text not null default 'sw', created_at timestamptz not null default now()
);
create table public.user_roles (
 user_id uuid references auth.users(id) on delete cascade,
 role text check(role in ('coach','reviewer','creator','affiliate','sponsor','admin','superadmin')),
 primary key(user_id,role)
);
create table public.assessment_attempts (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
 version text not null, answers smallint[] not null check(cardinality(answers)=12 and array_position(answers,null) is null and answers <@ array[1,2,3,4]::smallint[]),
 created_at timestamptz not null default now()
);
create table public.entitlements (
 user_id uuid references auth.users(id) on delete cascade,
 product text check(product in ('report','30','90','membership')),
 active boolean not null default false, source text not null, created_at timestamptz default now(),
 primary key(user_id,product)
);
create table public.enrollments (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
 program text not null check(program in ('7','30','90')), track text check(char_length(track)<=100),
 created_at timestamptz not null default now(), unique(user_id,program), unique(id,user_id)
);
create table public.evidence (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users(id) on delete cascade,
 enrollment_id uuid not null, day integer not null check(day between 1 and 90),
 body text not null check(char_length(body) between 10 and 4000),
 created_at timestamptz default now(), foreign key(enrollment_id,user_id) references public.enrollments(id,user_id) on delete cascade
);
create table public.reviewer_assignments (
 reviewer_id uuid references auth.users(id) on delete cascade, evidence_id uuid references public.evidence(id) on delete cascade,
 primary key(reviewer_id,evidence_id)
);
create table public.reviews (
 id uuid primary key default gen_random_uuid(), evidence_id uuid not null references public.evidence(id) on delete cascade,
 reviewer_id uuid not null references auth.users(id), status text not null check(status in ('approved','revise')),
 feedback text not null check(char_length(feedback) between 1 and 4000), created_at timestamptz not null default now(),
 unique(evidence_id,reviewer_id)
);
create table public.projects (
 id uuid primary key default gen_random_uuid(),user_id uuid not null references auth.users(id) on delete cascade,
 title text not null check(char_length(title) between 1 and 150), notes text not null default '' check(char_length(notes)<=4000),created_at timestamptz default now()
);
create table public.money_records (
 id uuid primary key default gen_random_uuid(),user_id uuid not null references auth.users(id) on delete cascade,
 direction text not null check(direction in ('income','expense')), amount bigint not null check(amount>0 and amount<=100000000000),
 label text not null check(char_length(label)<=120), created_at timestamptz default now()
);
create table public.consents (
 user_id uuid references auth.users(id) on delete cascade, purpose text check(purpose in ('reminder','memory','community','sharing')),
 granted boolean not null default false, updated_at timestamptz not null default now(),primary key(user_id,purpose)
);
create table public.orders (
 id uuid primary key default gen_random_uuid(),user_id uuid not null references auth.users(id) on delete cascade,product text not null,
 amount bigint not null check(amount>=0),currency text not null default 'TZS',
 status text not null default 'pending' check(status in ('pending','verified','failed','expired','refunded')),created_at timestamptz default now()
);
create table public.payment_events (
 provider text not null,event_id text not null,order_id uuid not null references public.orders(id),
 payload_hash text not null,created_at timestamptz default now(),primary key(provider,event_id)
);
create table public.content_versions (
 id uuid primary key default gen_random_uuid(),author_id uuid not null references auth.users(id),kind text not null check(kind in ('assessment','program','knowledge')),slug text not null,version integer not null,
 body jsonb not null,status text not null default 'draft' check(status in ('draft','published','retired')),unique(kind,slug,version)
);
create table public.sponsor_grants (
 id uuid primary key default gen_random_uuid(), sponsor_id uuid not null references auth.users(id),user_id uuid not null references auth.users(id),product text not null,approved boolean default false
);
create table public.affiliate_conversions (
 id uuid primary key default gen_random_uuid(),affiliate_id uuid not null references auth.users(id),order_id uuid not null unique references public.orders(id),verified boolean not null default false
);
create table public.audit_log (
 id bigint generated always as identity primary key,actor_id uuid references auth.users(id),action text not null,entity_id uuid,created_at timestamptz default now()
);
do $$ declare t text; begin foreach t in array array['profiles','user_roles','assessment_attempts','entitlements','enrollments','evidence','reviewer_assignments','reviews','projects','money_records','consents','orders','payment_events','content_versions','sponsor_grants','affiliate_conversions','audit_log'] loop
 execute format('alter table public.%I enable row level security',t);
 execute format('revoke all on public.%I from anon, authenticated',t);
 end loop; end $$;
do $$ declare t text; begin foreach t in array array['profiles','projects','money_records','consents'] loop
 execute format('grant select,insert,update,delete on public.%I to authenticated',t);
 execute format('create policy own_record on public.%I for all to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id)',t);
 end loop; end $$;
grant select,insert on public.assessment_attempts,public.enrollments,public.evidence to authenticated;
grant select on public.entitlements,public.user_roles,public.orders,public.reviewer_assignments,public.reviews,public.affiliate_conversions to authenticated;
grant insert on public.reviews to authenticated;
create policy own_attempts_read on public.assessment_attempts for select to authenticated using ((select auth.uid())=user_id);
create policy own_attempts_insert on public.assessment_attempts for insert to authenticated with check ((select auth.uid())=user_id and version='pilot-1');
create policy own_entitlements on public.entitlements for select to authenticated using ((select auth.uid())=user_id);
create policy own_roles on public.user_roles for select to authenticated using ((select auth.uid())=user_id);
create policy own_orders on public.orders for select to authenticated using ((select auth.uid())=user_id);
create policy own_enrollments on public.enrollments for select to authenticated using ((select auth.uid())=user_id);
create policy eligible_enrollment on public.enrollments for insert to authenticated with check ((select auth.uid())=user_id and (program='7' or exists(select 1 from public.entitlements e where e.user_id=(select auth.uid()) and e.product=program and e.active)));
create policy own_evidence on public.evidence for select to authenticated using ((select auth.uid())=user_id or exists(select 1 from public.reviewer_assignments a where a.reviewer_id=(select auth.uid()) and a.evidence_id=id));
create policy own_evidence_insert on public.evidence for insert to authenticated with check ((select auth.uid())=user_id and exists(select 1 from public.enrollments e where e.id=enrollment_id and e.user_id=(select auth.uid()) and day<=e.program::int));
create policy assigned_reviews on public.reviewer_assignments for select to authenticated using ((select auth.uid())=reviewer_id);
create policy read_reviews on public.reviews for select to authenticated using (reviewer_id=(select auth.uid()) or exists(select 1 from public.evidence e where e.id=evidence_id and e.user_id=(select auth.uid())));
create policy assigned_review_insert on public.reviews for insert to authenticated with check (reviewer_id=(select auth.uid()) and exists(select 1 from public.reviewer_assignments a where a.reviewer_id=(select auth.uid()) and a.evidence_id=reviews.evidence_id) and exists(select 1 from public.user_roles r where r.user_id=(select auth.uid()) and r.role='reviewer'));
create policy own_affiliates on public.affiliate_conversions for select to authenticated using (affiliate_id=(select auth.uid()));
grant select,insert on public.content_versions to authenticated;
create policy content_read on public.content_versions for select to authenticated using ((status='published') or ((select auth.uid())=author_id) or exists(select 1 from public.user_roles r where r.user_id=(select auth.uid()) and r.role in ('admin','superadmin')));
create policy content_draft_insert on public.content_versions for insert to authenticated with check (author_id=(select auth.uid()) and status='draft' and exists(select 1 from public.user_roles r where r.user_id=(select auth.uid()) and r.role in ('creator','admin','superadmin')));
create index evidence_enrollment_idx on public.evidence(enrollment_id,user_id);
create index evidence_user_idx on public.evidence(user_id);
create index reviews_evidence_idx on public.reviews(evidence_id);
-- No client writes to paid orders, entitlements, roles, sponsor grants, payment events or audit log.
commit;
