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
