-- Optional: in-database heartbeat via Supabase Cron (pg_cron).
-- Prefer 20260303_philgen_keepalive_fn.sql which schedules the function.
-- Kept for re-runs that only need the extension + basic schedule.

create extension if not exists pg_cron with schema pg_catalog;

do $$
declare
  jid bigint;
begin
  select jobid into jid from cron.job where jobname = 'philgen-keepalive' limit 1;
  if jid is not null then
    perform cron.unschedule(jid);
  end if;
exception
  when undefined_table then null;
  when undefined_function then null;
end $$;

select cron.schedule(
  'philgen-keepalive',
  '0 */12 * * *',
  $$select public.philgen_keepalive_ping('pg_cron');$$
);
