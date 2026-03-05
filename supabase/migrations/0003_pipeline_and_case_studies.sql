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
