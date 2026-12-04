/**
 * Apply keepalive table (+ optional pg_cron) via Supabase Management API.
 *
 * Env:
 *   SUPABASE_ACCESS_TOKEN  — personal access token (sbp_…)
 *   SUPABASE_PROJECT_REF   — default ptqapeibexpwqoqqgjos
 *   APPLY_PG_CRON=1        — also schedule in-DB cron
 *
 * Usage:
 *   $env:SUPABASE_ACCESS_TOKEN="sbp_…"; node scripts/apply-keepalive-migration.mjs
 */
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

const token = process.env.SUPABASE_ACCESS_TOKEN?.trim();
const ref =
  process.env.SUPABASE_PROJECT_REF?.trim() || "ptqapeibexpwqoqqgjos";
const withPgCron = process.env.APPLY_PG_CRON === "1";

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

const tableSql = readFileSync(
  resolve("supabase/migrations/20260303_philgen_keepalive.sql"),
  "utf8",
);
await runSql(tableSql, "keepalive-table");

if (withPgCron) {
  const cronSql = readFileSync(
    resolve("supabase/migrations/20260303_philgen_keepalive_pg_cron.sql"),
    "utf8",
  );
  await runSql(cronSql, "pg-cron");
}

console.log("Done. Vercel cron /api/cron/keep-alive will write heartbeats daily.");
