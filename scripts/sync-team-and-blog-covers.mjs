/**
 * Sync team rows + backfill blog cover_image using service role.
 * Requires NEXT_PUBLIC_SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY in .env.local
 *
 * Note: philgen_team_members table must exist (run migration SQL first).
 */
import { createClient } from "@supabase/supabase-js";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

function loadEnvLocal() {
  const path = resolve(process.cwd(), ".env.local");
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const i = trimmed.indexOf("=");
    if (i < 1) continue;
    const key = trimmed.slice(0, i).trim();
    let val = trimmed.slice(i + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = val;
  }
}

loadEnvLocal();

const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
if (!url || !key) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
  process.exit(1);
}

const supabase = createClient(url, key, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const FALLBACKS = ["/img/blog-1.jpg", "/img/blog-2.jpg", "/img/blog-3.jpg"];

function coverFor(slug, id) {
  const s = slug || id || "post";
  let h = 0;
  for (let i = 0; i < s.length; i += 1) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return FALLBACKS[h % 3];
}

function usable(cover) {
  const raw = (cover || "").trim();
  if (!(raw.startsWith("/") || raw.startsWith("http://") || raw.startsWith("https://"))) {
    return false;
  }
  // Seeded paths that were never shipped under /public
  if (raw.includes("/images/blogs/") || raw === "/og.jpg") return false;
  return true;
}

const teamRows = [
  {
    slug: "phillip-kihara",
    name: "Phillip Kihara",
    role: "Practicing Civil & Structural Engineer · CEO & Delivery Lead",
    title: "Practicing Civil & Structural Engineer",
    image_url: "/img/team/phillip.jpg",
    is_published: true,
  },
  {
    slug: "gideon-matito",
    name: "Gideon Matito",
    role: "Practicing Civil Engineer · Site & Programme Lead",
    title: "Practicing Civil Engineer",
    image_url: "/img/team/gideon.jpg",
    is_published: true,
  },
];

const { error: teamError } = await supabase
  .from("philgen_team_members")
  .upsert(teamRows, { onConflict: "slug" });

if (teamError) {
  console.warn("Team upsert skipped:", teamError.message);
  console.warn("Run supabase/migrations/20260304_philgen_team_members.sql in the Supabase SQL editor.");
} else {
  console.log("Team members upserted.");
}

const { data: posts, error: postsError } = await supabase
  .from("philgen_blog_posts")
  .select("id, slug, cover_image");

if (postsError) {
  console.error("Blog select failed:", postsError.message);
  process.exit(1);
}

let updated = 0;
for (const post of posts || []) {
  if (usable(post.cover_image)) continue;
  const next = coverFor(post.slug, post.id);
  const { error } = await supabase
    .from("philgen_blog_posts")
    .update({ cover_image: next })
    .eq("id", post.id);
  if (!error) updated += 1;
}

console.log(`Blog covers updated: ${updated}`);
