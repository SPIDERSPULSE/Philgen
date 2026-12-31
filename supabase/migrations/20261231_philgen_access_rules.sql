-- Closes gaps in who can write to Philgen tables. Touches philgen_ tables only.
-- Run once in the Supabase SQL editor. Safe to run again.
-- The website inserts leads and notifications with the service role, which bypasses these rules.

begin;

-- 1. Any signed-in account could edit the public team page. Now admins only.
drop policy if exists "philgen_team_staff_all" on public.philgen_team_members;
create policy "philgen_team_staff_all"
  on public.philgen_team_members
  for all
  to authenticated
  using (public.philgen_is_staff())
  with check (public.philgen_is_staff());

-- 2. Anyone could insert a lead straight into the database and skip the website spam limits.
do $$
declare
  p record;
begin
  for p in
    select policyname
    from pg_policies
    where schemaname = 'public'
      and tablename = 'philgen_leads'
      and cmd = 'INSERT'
  loop
    execute format('drop policy %I on public.philgen_leads', p.policyname);
  end loop;
end $$;

create policy "philgen_leads_staff_insert"
  on public.philgen_leads
  for insert
  to authenticated
  with check (public.philgen_is_staff());

-- 3. The old notifications policy was FOR ALL, so a signed-in user could insert
-- notifications for anyone. Keep read, update and delete for the owner or staff.
-- New rows are created only by staff, or by the website service role.
drop policy if exists "philgen_notifications_own" on public.philgen_notifications;
drop policy if exists "philgen_notifications_staff_insert" on public.philgen_notifications;
drop policy if exists "philgen_notifications_own_select" on public.philgen_notifications;
drop policy if exists "philgen_notifications_own_update" on public.philgen_notifications;
drop policy if exists "philgen_notifications_own_delete" on public.philgen_notifications;

create policy "philgen_notifications_own_select"
  on public.philgen_notifications
  for select
  to authenticated
  using ((user_id = auth.uid()) or public.philgen_is_staff());

create policy "philgen_notifications_own_update"
  on public.philgen_notifications
  for update
  to authenticated
  using ((user_id = auth.uid()) or public.philgen_is_staff())
  with check ((user_id = auth.uid()) or public.philgen_is_staff());

create policy "philgen_notifications_own_delete"
  on public.philgen_notifications
  for delete
  to authenticated
  using ((user_id = auth.uid()) or public.philgen_is_staff());

create policy "philgen_notifications_staff_insert"
  on public.philgen_notifications
  for insert
  to authenticated
  with check (public.philgen_is_staff());

commit;

-- Check: team writes and lead/notification inserts should mention philgen_is_staff().
select tablename, policyname, cmd, with_check
from pg_policies
where schemaname = 'public'
  and tablename in ('philgen_team_members', 'philgen_leads', 'philgen_notifications')
order by tablename, cmd, policyname;
