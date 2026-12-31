/**
 * Draws the 1200x630 share image for every page in src/lib/seo-pages.ts:
 * the page's own photo, the Philgen logo, and its headline.
 *
 * Usage: npm run og
 */
import { mkdirSync, readdirSync, rmSync } from "node:fs";
import { register } from "node:module";
import { join, resolve } from "node:path";
import sharp from "sharp";

// The app imports TypeScript files without extensions; teach Node to find them.
register(
  `data:text/javascript,${encodeURIComponent(`
    export async function resolve(specifier, context, next) {
      try { return await next(specifier, context); }
      catch (err) {
        if (specifier.startsWith(".")) return next(specifier + ".ts", context);
        throw err;
      }
    }`)}`,
);
const { seoPages, ogKey } = await import("../src/lib/seo-pages.ts");

const W = 1200;
const H = 630;
const out = resolve("public/og");
mkdirSync(out, { recursive: true });
for (const f of readdirSync(out)) rmSync(join(out, f));

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function wrap(text, max) {
  const lines = [];
  for (const word of text.split(/\s+/)) {
    const last = lines.at(-1);
    if (last && `${last} ${word}`.length <= max) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
}

const logo = await sharp(resolve("public/brand/philgen-horizontal.webp")).resize({ height: 84 }).png().toBuffer();

let total = 0;
let largest = 0;
const entries = Object.entries(seoPages);
for (const [path, page] of entries) {
  let size = 68;
  let lines = wrap(page.headline, 22);
  if (lines.length > 3) {
    size = 58;
    lines = wrap(page.headline, 26);
  }
  const lineHeight = Math.round(size * 1.12);
  const bottom = 520;
  const text = lines
    .map((l, i) => `<text x="64" y="${bottom - (lines.length - 1 - i) * lineHeight}" class="h">${esc(l)}</text>`)
    .join("");
  const labelY = bottom - (lines.length - 1) * lineHeight - size - 22;

  const overlay = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="s" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#08090B" stop-opacity="0.95"/>
        <stop offset="0.55" stop-color="#08090B" stop-opacity="0.78"/>
        <stop offset="1" stop-color="#08090B" stop-opacity="0.25"/>
      </linearGradient>
      <linearGradient id="t" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#08090B" stop-opacity="0.55"/>
        <stop offset="0.35" stop-color="#08090B" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <style>
      .h { font: 700 ${size}px "Segoe UI", "Helvetica Neue", Arial, sans-serif; fill: #F5F6F7; letter-spacing: -1.5px; }
      .l { font: 600 27px "Segoe UI", "Helvetica Neue", Arial, sans-serif; fill: #D6A04A; }
      .f { font: 500 24px "Segoe UI", "Helvetica Neue", Arial, sans-serif; fill: #C7CCD1; }
    </style>
    <rect width="${W}" height="${H}" fill="url(#s)"/>
    <rect width="${W}" height="${H}" fill="url(#t)"/>
    <text x="64" y="${labelY}" class="l">${esc(page.label)}</text>
    ${text}
    <text x="64" y="580" class="f">Construction, engineering and development in Kenya</text>
  </svg>`);

  const info = await sharp(resolve(`public${page.image}`))
    .resize(W, H, { fit: "cover", position: "attention" })
    .composite([
      { input: overlay, left: 0, top: 0 },
      { input: logo, left: 60, top: 52 },
    ])
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(join(out, `${ogKey(path)}.jpg`));
  total += info.size;
  largest = Math.max(largest, info.size);
}
console.log(`${entries.length} images, ${Math.round(total / 1024)} KB total, largest ${Math.round(largest / 1024)} KB`);

const long = entries.filter(([p, v]) => (p === "/" ? v.title : `${v.title} | Philgen`).length > 65 || v.description.length > 165);
for (const [p, v] of long) console.log(`long: ${p} title ${v.title.length} description ${v.description.length}`);
