-- Add is_active to profiles so admins can deactivate members (remove access without deleting)
alter table public.profiles
  add column if not exists is_active boolean not null default true;

create index if not exists profiles_is_active_idx on public.profiles (is_active);

comment on column public.profiles.is_active is 'When false, user cannot access the dashboard.';
