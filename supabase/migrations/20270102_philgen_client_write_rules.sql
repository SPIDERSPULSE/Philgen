-- Limits what signed-in clients can write directly. Touches philgen_ objects only.
-- Safe to run again. The website's service role and the SQL editor are unaffected.

begin;

-- 1. A user without a profile could create one with role 'admin', and a suspended
--    user could clear their own suspension.
create or replace function public.philgen_guard_profile()
returns trigger language plpgsql set search_path = '' as $$
begin
  if current_user not in ('anon', 'authenticated') or public.philgen_is_staff() then
    return new;
  end if;
  if tg_op = 'INSERT' then
    -- The profile form upserts, so an existing row passes here and is checked on update.
    if exists (select 1 from public.philgen_profiles p where p.id = new.id) then
      return new;
    end if;
    if new.role <> 'client' or new.suspended then
      raise exception 'Only staff can set a role' using errcode = '42501';
    end if;
  elsif new.role is distinct from old.role or new.suspended is distinct from old.suspended then
    raise exception 'Only staff can change role or suspension' using errcode = '42501';
  end if;
  return new;
end $$;

drop trigger if exists philgen_guard_profile on public.philgen_profiles;
create trigger philgen_guard_profile
  before insert or update on public.philgen_profiles
  for each row execute function public.philgen_guard_profile();

-- 2. Suspended staff lose staff access.
create or replace function public.philgen_is_staff()
returns boolean language sql stable security definer set search_path = '' as $$
  select coalesce(
    (select role in ('admin', 'superadmin') and not suspended
       from public.philgen_profiles where id = auth.uid()),
    false
  );
$$;

-- 3. Clients may approve a milestone, but not rewrite it.
create or replace function public.philgen_guard_milestone()
returns trigger language plpgsql set search_path = '' as $$
begin
  if current_user in ('anon', 'authenticated') and not public.philgen_is_staff()
     and (to_jsonb(new) - 'status') is distinct from (to_jsonb(old) - 'status') then
    raise exception 'Clients can only approve milestones' using errcode = '42501';
  end if;
  return new;
end $$;

drop trigger if exists philgen_guard_milestone on public.philgen_project_milestones;
create trigger philgen_guard_milestone
  before update on public.philgen_project_milestones
  for each row execute function public.philgen_guard_milestone();

-- 4. Change orders: clients request them on their own projects; only staff decide.
drop policy if exists "philgen_change_orders_access" on public.philgen_change_orders;
drop policy if exists "philgen_change_orders_staff" on public.philgen_change_orders;
drop policy if exists "philgen_change_orders_client_select" on public.philgen_change_orders;
drop policy if exists "philgen_change_orders_client_insert" on public.philgen_change_orders;
create policy "philgen_change_orders_staff" on public.philgen_change_orders
  for all to authenticated using (public.philgen_is_staff()) with check (public.philgen_is_staff());
create policy "philgen_change_orders_client_select" on public.philgen_change_orders
  for select to authenticated using (
    user_id = auth.uid() or exists (
      select 1 from public.philgen_projects p
      where p.id = philgen_change_orders.project_id and p.user_id = auth.uid()));
create policy "philgen_change_orders_client_insert" on public.philgen_change_orders
  for insert to authenticated with check (
    user_id = auth.uid() and status = 'requested' and exists (
      select 1 from public.philgen_projects p
      where p.id = philgen_change_orders.project_id and p.user_id = auth.uid()));

-- 5. Referrals: clients create and read their own code.
drop policy if exists "philgen_referrals_own" on public.philgen_referrals;
drop policy if exists "philgen_referrals_staff" on public.philgen_referrals;
drop policy if exists "philgen_referrals_client_select" on public.philgen_referrals;
drop policy if exists "philgen_referrals_client_insert" on public.philgen_referrals;
create policy "philgen_referrals_staff" on public.philgen_referrals
  for all to authenticated using (public.philgen_is_staff()) with check (public.philgen_is_staff());
create policy "philgen_referrals_client_select" on public.philgen_referrals
  for select to authenticated using (user_id = auth.uid());
create policy "philgen_referrals_client_insert" on public.philgen_referrals
  for insert to authenticated with check (user_id = auth.uid() and status = 'active');

-- 6. Tickets and their messages are written by the server. Clients only read them.
drop policy if exists "philgen_tickets_client" on public.philgen_tickets;
drop policy if exists "philgen_tickets_staff" on public.philgen_tickets;
drop policy if exists "philgen_tickets_client_select" on public.philgen_tickets;
create policy "philgen_tickets_staff" on public.philgen_tickets
  for all to authenticated using (public.philgen_is_staff()) with check (public.philgen_is_staff());
create policy "philgen_tickets_client_select" on public.philgen_tickets
  for select to authenticated using (user_id = auth.uid());

drop policy if exists "philgen_ticket_messages_access" on public.philgen_ticket_messages;
drop policy if exists "philgen_ticket_messages_staff" on public.philgen_ticket_messages;
drop policy if exists "philgen_ticket_messages_client_select" on public.philgen_ticket_messages;
create policy "philgen_ticket_messages_staff" on public.philgen_ticket_messages
  for all to authenticated using (public.philgen_is_staff()) with check (public.philgen_is_staff());
create policy "philgen_ticket_messages_client_select" on public.philgen_ticket_messages
  for select to authenticated using (exists (
    select 1 from public.philgen_tickets t
    where t.id = philgen_ticket_messages.ticket_id and t.user_id = auth.uid()));

-- 7. Snags are managed by staff.
drop policy if exists "philgen_snags_access" on public.philgen_snag_items;
drop policy if exists "philgen_snags_staff" on public.philgen_snag_items;
drop policy if exists "philgen_snags_client_select" on public.philgen_snag_items;
create policy "philgen_snags_staff" on public.philgen_snag_items
  for all to authenticated using (public.philgen_is_staff()) with check (public.philgen_is_staff());
create policy "philgen_snags_client_select" on public.philgen_snag_items
  for select to authenticated using (exists (
    select 1 from public.philgen_projects p
    where p.id = philgen_snag_items.project_id and p.user_id = auth.uid()));

-- 8. Newsletter sign-ups and keep-alive pings go through the server.
drop policy if exists "philgen_newsletter_insert" on public.philgen_newsletter_subscribers;
revoke execute on function public.philgen_keepalive_ping(text) from public, anon, authenticated;
grant execute on function public.philgen_keepalive_ping(text) to service_role;

alter function public.philgen_set_updated_at() set search_path = '';

commit;
