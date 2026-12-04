-- Team members (photos + socials) editable from admin; falls back to site defaults in code.
create table if not exists public.philgen_team_members (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text,
  role text,
  title text,
  image_url text,
  facebook text,
  twitter text,
  instagram text,
  linkedin text,
  youtube text,
  whatsapp text,
  is_published boolean not null default true,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

alter table public.philgen_team_members enable row level security;

drop policy if exists "philgen_team_public_read" on public.philgen_team_members;
create policy "philgen_team_public_read"
  on public.philgen_team_members
  for select
  to anon, authenticated
  using (is_published = true);

drop policy if exists "philgen_team_staff_all" on public.philgen_team_members;
create policy "philgen_team_staff_all"
  on public.philgen_team_members
  for all
  to authenticated
  using (true)
  with check (true);

insert into public.philgen_team_members (slug, name, role, title, image_url)
values
  (
    'phillip-kihara',
    'Phillip Kihara',
    'Founding Engineer · CEO & Delivery Lead',
    'Practicing Civil & Structural Engineer',
    '/img/team/phillip.jpg'
  ),
  (
    'gideon-matito',
    'Gideon Matito',
    'Co-Founding Engineer · Site & Programme Lead',
    'Practicing Civil Engineer',
    '/img/team/gideon.jpg'
  )
on conflict (slug) do update
set
  name = excluded.name,
  role = excluded.role,
  title = excluded.title,
  image_url = coalesce(nullif(philgen_team_members.image_url, ''), excluded.image_url),
  updated_at = now();

-- Backfill missing blog cover images with rotating local assets.
update public.philgen_blog_posts
set cover_image = case
  when abs(hashtext(coalesce(slug, id::text))) % 3 = 0 then '/img/blog-1.jpg'
  when abs(hashtext(coalesce(slug, id::text))) % 3 = 1 then '/img/blog-2.jpg'
  else '/img/blog-3.jpg'
end
where cover_image is null
   or btrim(cover_image) = ''
   or cover_image not like '/%' and cover_image not like 'http%';
