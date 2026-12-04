-- Philgen keep-alive heartbeat table (safe to re-run).
-- Pair with Vercel cron: GET /api/cron/keep-alive (daily 03:00 UTC).

create table if not exists public.philgen_keepalive (
  id text primary key default 'default',
  last_ping_at timestamptz not null default now(),
  ping_count bigint not null default 0,
  last_source text,
  updated_at timestamptz not null default now()
);

alter table public.philgen_keepalive enable row level security;

comment on table public.philgen_keepalive is
  'Heartbeat rows written by /api/cron/keep-alive to prevent Free-plan pause.';

insert into public.philgen_keepalive (id, last_ping_at, ping_count, last_source)
values ('default', now(), 0, 'migration')
on conflict (id) do nothing;
