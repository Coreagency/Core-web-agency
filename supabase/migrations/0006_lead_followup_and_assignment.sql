alter table public.leads
  add column if not exists owner_name text,
  add column if not exists follow_up_at timestamptz,
  add column if not exists last_contacted_at timestamptz,
  add column if not exists follow_up_count int not null default 0;

create index if not exists leads_owner_name_idx on public.leads (owner_name);
create index if not exists leads_follow_up_at_idx on public.leads (follow_up_at);
