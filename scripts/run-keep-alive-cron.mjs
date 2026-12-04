/**
 * Manual / local keep-alive ping.
 * Usage: node scripts/run-keep-alive-cron.mjs
 * Env: NEXT_PUBLIC_SITE_URL (or CRON_BASE_URL), CRON_SECRET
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

const secret = process.env.CRON_SECRET?.trim();
const base =
  process.env.CRON_BASE_URL?.replace(/\/$/, "") ||
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "http://localhost:3000";

if (!secret) {
  console.error("CRON_SECRET is missing in env / .env.local");
  process.exit(1);
}

const url = `${base}/api/cron/keep-alive`;
const res = await fetch(url, {
  headers: { Authorization: `Bearer ${secret}` },
});
const text = await res.text();
console.log(res.status, text);
process.exit(res.ok ? 0 : 1);
