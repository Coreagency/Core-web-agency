-- Run this entire file in Supabase Dashboard: SQL Editor → New query → Paste → Run
-- Order: 0001 → 0002 → 0003 → 0004 → 0005 → 0006 → 0007 → 0008 → 0009

-- ========== 0001_init.sql ==========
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

-- ========== 0002_seed.sql ==========
insert into public.services (title, description, icon)
values
  ('Digital strategy', 'Clear goals, positioning, and roadmap before execution.', 'globe'),
  ('Product design', 'Fast UI/UX systems focused on usability and clarity.', 'layout-grid'),
  ('Web engineering', 'Production-grade Next.js platforms with scalable architecture.', 'wand-sparkles'),
  ('Growth optimization', 'Analytics-driven iteration to increase activation and conversion.', 'line-chart')
on conflict do nothing;

insert into public.testimonials (name, role, company, quote, avatar_url)
values
  (
    'Maya Hasan',
    'CMO',
    'FlowFin',
    'Core Web Agency helped us double qualified leads in less than two months.',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80'
  ),
  (
    'Ahmad Salem',
    'Founder',
    'NexaOps',
    'Clear process, strong execution, and an interface our users loved immediately.',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80'
  ),
  (
    'Sara Nasser',
    'Head of Growth',
    'PeakLabs',
    'The team translated our business goals into a measurable product growth plan.',
    'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=120&q=80'
  )
on conflict do nothing;

insert into public.case_studies (slug, title, summary, metrics_json, cover_url, published)
values
  (
    'flowfin-onboarding-revamp',
    'FlowFin onboarding revamp',
    'Redesigned onboarding journey and improved signup activation with faster time-to-value.',
    '{"activation_rate":"+38%","trial_to_paid":"+21%","time_to_launch":"3 weeks"}'::jsonb,
    'https://images.unsplash.com/photo-1551281044-8d8d7f20b4b1?auto=format&fit=crop&w=1200&q=80',
    true
  ),
  (
    'nexaops-website-rebuild',
    'NexaOps website rebuild',
    'Migrated legacy site to modern Next.js architecture and improved lead conversion across key pages.',
    '{"organic_leads":"+44%","core_web_vitals":"95+","bounce_rate":"-27%"}'::jsonb,
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    true
  ),
  (
    'peaklabs-growth-dashboard',
    'PeakLabs growth dashboard',
    'Built a unified dashboard connecting campaign performance with product activation signals.',
    '{"reporting_time":"-60%","decision_speed":"+2x","data_sources":"7"}'::jsonb,
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
    true
  ),
  (
    'internal-staging-case-study',
    'Internal staging case study',
    'Draft case study entry reserved for content workflow testing.',
    '{"status":"draft"}'::jsonb,
    'https://images.unsplash.com/photo-1432821596592-e2c18b78144f?auto=format&fit=crop&w=1200&q=80',
    false
  )
on conflict (slug) do nothing;

-- ========== 0003_pipeline_and_case_studies.sql ==========
alter table public.leads
  add column if not exists project_type text,
  add column if not exists budget_range text,
  add column if not exists timeline text,
  add column if not exists goal text,
  add column if not exists status text not null default 'new',
  add column if not exists priority int not null default 2;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'leads_status_check'
  ) then
    alter table public.leads
      add constraint leads_status_check check (status in ('new', 'contacted', 'proposal', 'won', 'lost'));
  end if;
end $$;

alter table public.case_studies
  add column if not exists challenge text,
  add column if not exists approach text,
  add column if not exists outcome text;

create index if not exists leads_status_idx on public.leads (status);
create index if not exists leads_priority_idx on public.leads (priority desc);

-- ========== 0004_seed_case_study_sections.sql ==========
update public.case_studies
set
  challenge = 'FlowFin needed a clearer onboarding flow to convert trial users into active product users.',
  approach = 'We redesigned onboarding steps, simplified form fields, and introduced contextual guidance.',
  outcome = 'Activation and trial-to-paid conversion improved significantly in under one month.'
where slug = 'flowfin-onboarding-revamp';

update public.case_studies
set
  challenge = 'NexaOps had a legacy marketing site that was slow and difficult to iterate on.',
  approach = 'We rebuilt the site on Next.js with a modular content structure and performance-first implementation.',
  outcome = 'Organic leads increased while bounce rates dropped across key landing pages.'
where slug = 'nexaops-website-rebuild';

update public.case_studies
set
  challenge = 'PeakLabs teams were making growth decisions with fragmented data from multiple tools.',
  approach = 'We built a unified dashboard linking campaign, funnel, and activation events.',
  outcome = 'Reporting became faster and decision cycles improved with a single source of truth.'
where slug = 'peaklabs-growth-dashboard';

-- ========== 0005_analytics_events.sql ==========
create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_name text not null,
  locale text,
  path text,
  metadata jsonb,
  created_at timestamptz not null default now()
);

create index if not exists analytics_events_created_at_idx on public.analytics_events (created_at desc);
create index if not exists analytics_events_event_name_idx on public.analytics_events (event_name);
create index if not exists analytics_events_locale_idx on public.analytics_events (locale);

alter table public.analytics_events enable row level security;

drop policy if exists "public insert analytics events" on public.analytics_events;
create policy "public insert analytics events"
  on public.analytics_events
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "auth select analytics events" on public.analytics_events;
create policy "auth select analytics events"
  on public.analytics_events
  for select
  to authenticated
  using (true);

-- ========== 0006_lead_followup_and_assignment.sql ==========
alter table public.leads
  add column if not exists owner_name text,
  add column if not exists follow_up_at timestamptz,
  add column if not exists last_contacted_at timestamptz,
  add column if not exists follow_up_count int not null default 0;

create index if not exists leads_owner_name_idx on public.leads (owner_name);
create index if not exists leads_follow_up_at_idx on public.leads (follow_up_at);

-- ========== 0007_team_and_followup_jobs.sql ==========
alter table public.leads
  add column if not exists owner_id uuid references auth.users(id) on delete set null;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'member' check (role in ('admin', 'member')),
  created_at timestamptz not null default now()
);

create table if not exists public.followup_jobs (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  send_at timestamptz not null,
  status text not null default 'pending' check (status in ('pending', 'processing', 'sent', 'failed')),
  attempts int not null default 0,
  last_error text,
  created_at timestamptz not null default now()
);

create index if not exists leads_owner_id_idx on public.leads (owner_id);
create index if not exists profiles_role_idx on public.profiles (role);
create index if not exists followup_jobs_send_at_idx on public.followup_jobs (send_at);
create index if not exists followup_jobs_status_idx on public.followup_jobs (status);

alter table public.profiles enable row level security;
alter table public.followup_jobs enable row level security;

drop policy if exists "auth select profiles" on public.profiles;
create policy "auth select profiles"
  on public.profiles
  for select
  to authenticated
  using (true);

drop policy if exists "auth update profiles" on public.profiles;
create policy "auth update profiles"
  on public.profiles
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "auth select followup jobs" on public.followup_jobs;
create policy "auth select followup jobs"
  on public.followup_jobs
  for select
  to authenticated
  using (true);

drop policy if exists "auth manage followup jobs" on public.followup_jobs;
create policy "auth manage followup jobs"
  on public.followup_jobs
  for all
  to authenticated
  using (true)
  with check (true);

create or replace function public.handle_new_user_profile()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.email))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile
after insert on auth.users
for each row execute procedure public.handle_new_user_profile();

-- ========== 0008_user_preferences_and_role_update.sql ==========
create table if not exists public.user_preferences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  key text not null,
  value jsonb not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(user_id, key)
);

create index if not exists user_preferences_user_id_idx on public.user_preferences (user_id);

alter table public.user_preferences enable row level security;

drop policy if exists "users manage own preferences" on public.user_preferences;
create policy "users manage own preferences"
  on public.user_preferences
  for all
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ========== 0009_profiles_is_active.sql ==========
alter table public.profiles
  add column if not exists is_active boolean not null default true;

create index if not exists profiles_is_active_idx on public.profiles (is_active);

comment on column public.profiles.is_active is 'When false, user cannot access the dashboard.';

-- ========== 0010_fix_flowfin_cover.sql ==========
update public.case_studies
set cover_url = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80'
where slug = 'flowfin-onboarding-revamp';
