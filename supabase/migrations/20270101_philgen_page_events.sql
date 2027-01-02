-- First-party visit counts for the public website. Safe to run again.

begin;

create table if not exists public.philgen_page_events (
  id uuid primary key default gen_random_uuid(),
  path text not null,
  referrer_host text not null default '',
  event_name text not null default 'page_view',
  created_at timestamptz not null default now()
);

create index if not exists philgen_page_events_created_at_idx
  on public.philgen_page_events (created_at desc);

create index if not exists philgen_page_events_path_idx
  on public.philgen_page_events (path);

alter table public.philgen_page_events enable row level security;

revoke all on table public.philgen_page_events from anon, authenticated;
grant select on table public.philgen_page_events to authenticated;
grant insert, select on table public.philgen_page_events to service_role;

drop policy if exists "philgen_page_events_staff_select" on public.philgen_page_events;
create policy "philgen_page_events_staff_select"
  on public.philgen_page_events
  for select
  to authenticated
  using (public.philgen_is_staff());

commit;
