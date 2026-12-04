-- Callable keep-alive function (service_role). Used by pg_cron and ad-hoc SQL.

create or replace function public.philgen_keepalive_ping(p_source text default 'sql')
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_count bigint;
  v_at timestamptz := now();
begin
  insert into public.philgen_keepalive as k (id, last_ping_at, ping_count, last_source, updated_at)
  values ('default', v_at, 1, coalesce(nullif(p_source, ''), 'sql'), v_at)
  on conflict (id) do update
    set last_ping_at = excluded.last_ping_at,
        ping_count = k.ping_count + 1,
        last_source = excluded.last_source,
        updated_at = excluded.updated_at
  returning ping_count into v_count;

  return jsonb_build_object(
    'ok', true,
    'ping_count', v_count,
    'last_ping_at', v_at,
    'source', coalesce(nullif(p_source, ''), 'sql')
  );
end;
$$;

revoke all on function public.philgen_keepalive_ping(text) from public;
grant execute on function public.philgen_keepalive_ping(text) to service_role;

-- Ensure cron job invokes the function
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
