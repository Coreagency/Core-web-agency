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
