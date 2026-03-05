create extension if not exists pgcrypto;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  company text,
  message text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  icon text,
  created_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  company text not null,
  quote text not null,
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.case_studies (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null,
  metrics_json jsonb,
  cover_url text,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_email_idx on public.leads (email);
create index if not exists services_created_at_idx on public.services (created_at desc);
create index if not exists testimonials_created_at_idx on public.testimonials (created_at desc);
create index if not exists case_studies_created_at_idx on public.case_studies (created_at desc);
create index if not exists case_studies_published_idx on public.case_studies (published);
create index if not exists case_studies_slug_idx on public.case_studies (slug);

alter table public.leads enable row level security;
alter table public.services enable row level security;
alter table public.testimonials enable row level security;
alter table public.case_studies enable row level security;

drop policy if exists "public insert leads" on public.leads;
create policy "public insert leads"
  on public.leads
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "auth select leads" on public.leads;
create policy "auth select leads"
  on public.leads
  for select
  to authenticated
  using (true);

drop policy if exists "auth update leads" on public.leads;
create policy "auth update leads"
  on public.leads
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "auth delete leads" on public.leads;
create policy "auth delete leads"
  on public.leads
  for delete
  to authenticated
  using (true);

drop policy if exists "public select services" on public.services;
create policy "public select services"
  on public.services
  for select
  to anon, authenticated
  using (true);

drop policy if exists "auth manage services" on public.services;
create policy "auth manage services"
  on public.services
  for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "public select testimonials" on public.testimonials;
create policy "public select testimonials"
  on public.testimonials
  for select
  to anon, authenticated
  using (true);

drop policy if exists "auth manage testimonials" on public.testimonials;
create policy "auth manage testimonials"
  on public.testimonials
  for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "public select published case studies" on public.case_studies;
create policy "public select published case studies"
  on public.case_studies
  for select
  to anon, authenticated
  using (published = true or auth.role() = 'authenticated');

drop policy if exists "auth manage case studies" on public.case_studies;
create policy "auth manage case studies"
  on public.case_studies
  for all
  to authenticated
  using (true)
  with check (true);
