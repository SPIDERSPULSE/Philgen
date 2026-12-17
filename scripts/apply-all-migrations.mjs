/**
 * Apply every SQL file in supabase/migrations (sorted) via Supabase Management API.
 * Also runs post-migration verification queries.
 *
 * Env:
 *   SUPABASE_ACCESS_TOKEN — personal access token (sbp_…)
 *   SUPABASE_PROJECT_REF  — default ptqapeibexpwqoqqgjos
 *   APPLY_PG_CRON=1       — include *pg_cron*.sql files (default: include all)
 *
 * Usage:
 *   $env:SUPABASE_ACCESS_TOKEN="sbp_…"; node scripts/apply-all-migrations.mjs
 */
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { resolve, join } from "node:path";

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

const token = process.env.SUPABASE_ACCESS_TOKEN?.trim();
const ref =
  process.env.SUPABASE_PROJECT_REF?.trim() || "ptqapeibexpwqoqqgjos";
const skipPgCron = process.env.SKIP_PG_CRON === "1";

if (!token) {
  console.error("Set SUPABASE_ACCESS_TOKEN (Dashboard → Account → Access Tokens)");
  process.exit(1);
}

async function runSql(query, label) {
  const res = await fetch(
    `https://api.supabase.com/v1/projects/${ref}/database/query`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query }),
    },
  );
  const text = await res.text();
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    body = text;
  }
  if (!res.ok) {
    console.error(`[${label}] HTTP ${res.status}`, body);
    throw new Error(`${label} failed`);
  }
  console.log(`[${label}] ok`);
  return body;
}

const migrationsDir = resolve("supabase/migrations");
const files = readdirSync(migrationsDir)
  .filter((f) => f.endsWith(".sql"))
  .filter((f) => !(skipPgCron && f.includes("pg_cron")))
  .sort();

console.log(`Project ${ref}`);
console.log(`Applying ${files.length} migration(s)…`);

for (const file of files) {
  const sql = readFileSync(join(migrationsDir, file), "utf8");
  await runSql(sql, file);
}

console.log("Verifying…");

const checks = [
  {
    label: "keepalive-table",
    query: `select to_regclass('public.philgen_keepalive') as table_name;`,
  },
  {
    label: "keepalive-fn",
    query: `select proname from pg_proc where proname = 'philgen_keepalive_ping';`,
  },
  {
    label: "team-table",
    query: `select to_regclass('public.philgen_team_members') as table_name;`,
  },
  {
    label: "team-seed",
    query: `select slug, title, image_url from public.philgen_team_members order by slug;`,
  },
  {
    label: "blog-covers-sample",
    query: `select count(*)::int as total,
            count(*) filter (where cover_image like '/img/blog-%')::int as local_covers
            from public.philgen_blog_posts;`,
  },
];

if (!skipPgCron) {
  checks.splice(2, 0, {
    label: "pg-cron-job",
    query: `select jobname, schedule, active from cron.job where jobname like 'philgen%' order by jobname;`,
  });
}

for (const check of checks) {
  try {
    const body = await runSql(check.query, `verify:${check.label}`);
    console.log(`  → ${JSON.stringify(body)}`);
  } catch (err) {
    console.warn(`  ! verify ${check.label} soft-failed:`, err.message);
  }
}

// Ensure keepalive function exists even if only table migration was present historically
const fnPath = join(migrationsDir, "20260303_philgen_keepalive_fn.sql");
if (existsSync(fnPath)) {
  // already applied in loop; ping once if possible
  try {
    const ping = await runSql(
      `select public.philgen_keepalive_ping('migration-verify') as result;`,
      "keepalive-ping",
    );
    console.log("  →", JSON.stringify(ping));
  } catch (err) {
    console.warn("  ! keepalive ping soft-failed:", err.message);
  }
}

console.log("All migrations applied.");
