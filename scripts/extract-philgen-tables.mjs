import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const tables = new Set();
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) {
      if (name === "node_modules" || name === ".next") continue;
      walk(p);
      continue;
    }
    if (!/\.(ts|tsx|js|mjs|sql)$/.test(name)) continue;
    const text = readFileSync(p, "utf8");
    for (const m of text.matchAll(/\bphilgen_[a-z0-9_]+/gi)) {
      tables.add(m[0].toLowerCase());
    }
  }
}

walk("src");
walk("supabase");
console.log([...tables].sort().join("\n"));
