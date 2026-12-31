-- Closes three gaps in who can write to Philgen tables. Touches philgen_ tables only.
-- Run once in the Supabase SQL editor. Safe to run again.

begin;

-- 1. Any signed-in account could edit the public team page. Now admins only.
drop policy if exists "philgen_team_staff_all" on public.philgen_team_members;
create policy "philgen_team_staff_all"
  on public.philgen_team_members
  for all
  to authenticated
  using (public.philgen_is_staff())
  with check (public.philgen_is_staff());

-- 2 and 3. Leads and notifications could be inserted straight into the database,
-- skipping the website's spam limits. The website uses the service role, which
-- does not need these policies.
do $$
declare
  p record;
begin
  for p in
    select policyname, tablename
    from pg_policies
    where schemaname = 'public'
      and tablename in ('philgen_leads', 'philgen_notifications')
      and cmd = 'INSERT'
  loop
    execute format('drop policy %I on public.%I', p.policyname, p.tablename);
  end loop;
end $$;

create policy "philgen_leads_staff_insert"
  on public.philgen_leads
  for insert
  to authenticated
  with check (public.philgen_is_staff());

create policy "philgen_notifications_staff_insert"
  on public.philgen_notifications
  for insert
  to authenticated
  with check (public.philgen_is_staff());

commit;

-- Check: every row should mention philgen_is_staff().
select tablename, policyname, cmd, with_check
from pg_policies
where schemaname = 'public'
  and (policyname = 'philgen_team_staff_all'
    or (tablename in ('philgen_leads', 'philgen_notifications') and cmd = 'INSERT'));
