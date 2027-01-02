/**
 * Generates the sample drawing sheets for /services/drawings.
 * SVG previews plus PDF downloads (PDFs need Chrome or Edge; set CHROME_PATH if needed).
 * Run: node scripts/generate-drawings.mjs
 */
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const OUT = resolve("public/templates/drawings");
const W = 1400, H = 990;
const INK = "#1d2430", SOFT = "#8a93a0", BRONZE = "#a8741f", RED = "#c0392b", BLUE = "#1f6fb2", GREEN = "#2e7d4f", BROWN = "#8a5a2b";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const r1 = (n) => Math.round(n * 10) / 10;
const line = (x1, y1, x2, y2, c = INK, w = 1.5, dash = "") =>
  `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
const rect = (x, y, w, h, fill = "none", c = INK, sw = 1.5, extra = "") =>
  `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" stroke="${c}" stroke-width="${sw}" ${extra}/>`;
const circ = (x, y, r, fill = "none", c = INK, sw = 1.5) =>
  `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}" stroke="${c}" stroke-width="${sw}"/>`;
const path = (d, c = INK, w = 1.5, fill = "none", dash = "") =>
  `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
const text = (x, y, s, size = 14, o = {}) =>
  `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" text-anchor="${o.a || "middle"}" fill="${o.c || INK}" font-weight="${o.w || 400}"${o.rot ? ` transform="rotate(${o.rot} ${r1(x)} ${r1(y)})"` : ""}${o.halo ? ' stroke="#fff" stroke-width="4" paint-order="stroke"' : ""}>${esc(s)}</text>`;
const title = (x, y, s, sub = "") =>
  text(x, y, s.toUpperCase(), 17, { w: 700 }) + line(x - s.length * 6, y + 7, x + s.length * 6, y + 7, BRONZE, 2) + (sub ? text(x, y + 26, sub, 12, { c: "#5b6370" }) : "");

function dimH(x1, x2, y, label) {
  return line(x1, y, x2, y, SOFT, 1) + [x1, x2].map((x) => line(x, y - 7, x, y + 7, SOFT, 1) + line(x - 4, y + 4, x + 4, y - 4, INK, 1.5)).join("") + text((x1 + x2) / 2, y - 6, label, 12);
}
function dimV(y1, y2, x, label) {
  return line(x, y1, x, y2, SOFT, 1) + [y1, y2].map((y) => line(x - 7, y, x + 7, y, SOFT, 1) + line(x - 4, y + 4, x + 4, y - 4, INK, 1.5)).join("") + text(x - 7, (y1 + y2) / 2, label, 12, { rot: -90 });
}
const north = (x, y) => circ(x, y, 20) + path(`M${x} ${y - 26} L${x + 8} ${y + 12} L${x} ${y + 5} L${x - 8} ${y + 12} Z`, INK, 1, INK) + text(x, y - 32, "N", 14, { w: 700 });

function wrap(s, n) {
  const out = []; let cur = "";
  for (const word of s.split(" ")) {
    if ((cur + " " + word).trim().length > n) { out.push(cur); cur = word; } else cur = (cur + " " + word).trim();
  }
  return cur ? [...out, cur] : out;
}

function sheet({ no, name, project, notes, legend = [], body }) {
  const X = 1090;
  let y = 80, side = "";
  side += text(X + 18, y, "GENERAL NOTES", 14, { a: "start", w: 700 }); y += 26;
  notes.forEach((n, i) => {
    wrap(n, 34).forEach((l, j) => { side += text(X + (j ? 36 : 18), y, (j ? "" : `${i + 1}. `) + l, 12.5, { a: "start" }); y += 17; });
    y += 7;
  });
  if (legend.length) {
    y += 14; side += text(X + 18, y, "LEGEND", 14, { a: "start", w: 700 }); y += 24;
    for (const [sym, l] of legend) { side += sym(X + 32, y - 4) + text(X + 60, y, l, 12.5, { a: "start" }); y += 26; }
  }
  const tb = 690;
  side += line(X, 30, X, H - 30, INK, 2) + rect(X, tb, 280, 70, "#0c0c0d", "#0c0c0d");
  side += text(X + 140, tb + 34, "PHILGEN", 26, { c: "#fff", w: 700 }) + text(X + 140, tb + 56, "CONSTRUCTIONS LTD · NAIROBI", 11, { c: "#d6a04a" });
  const rows = [["PROJECT", project], ["DRAWING", name], ["SCALE / UNITS", "Not to scale · mm"], ["SHEET", `${no}  ·  Sample`]];
  rows.forEach(([k, v], i) => {
    const ry = tb + 70 + i * 42;
    side += line(X, ry + 42, X + 280, ry + 42, INK, 1) + text(X + 14, ry + 15, k, 10, { a: "start", c: "#5b6370" }) + text(X + 14, ry + 33, v, 14, { a: "start", w: 700 });
  });
  side += text(X + 140, 948, "SAMPLE ONLY · NOT FOR CONSTRUCTION", 11.5, { c: RED, w: 700 });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="Arial, Helvetica, sans-serif"><defs><pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="#8a93a0" stroke-width="1.2"/></pattern><pattern id="grass" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#eef5ea"/><circle cx="6" cy="6" r="1.3" fill="#9cbf95"/><circle cx="18" cy="18" r="1.3" fill="#9cbf95"/></pattern></defs><rect width="${W}" height="${H}" fill="#fff"/>${rect(30, 30, W - 60, H - 60, "none", INK, 3)}${body}${side}</svg>`;
}

/* ---------- Plan engine (metres) ---------- */
const FILL = { live: "#fbf3e4", bed: "#f1f4f8", wet: "#e6f1f6", kit: "#f4efe9", circ: "#fafafa", out: "#eef5ea", shop: "#fbf3e4" };

function plan(p, ox, oy, s, mode = "arch") {
  const X = (m) => ox + m * s, Y = (m) => oy + m * s;
  const ghost = mode === "ghost";
  const wall = ghost ? "#b4bac3" : INK;
  let o = "";
  for (const r of p.rooms) if (!ghost) o += rect(X(r.x), Y(r.y), r.w * s, r.h * s, FILL[r.t], "none", 0);
  if (!ghost) for (const f of p.fix || []) o += fixture(f, X, Y, s);
  for (const r of p.rooms) o += rect(X(r.x), Y(r.y), r.w * s, r.h * s, "none", wall, ghost ? 3 : 4.5);
  o += rect(X(0), Y(0), p.w * s, p.h * s, "none", wall, ghost ? 5 : 8);
  for (const [x1, y1, x2, y2] of p.open || []) o += line(X(x1), Y(y1), X(x2), Y(y2), ghost ? "#fff" : FILL.live, 7);
  for (const [x, y, len, dir] of p.win || []) {
    const hz = dir === "h", x2 = hz ? x + len : x, y2 = hz ? y : y + len;
    o += line(X(x), Y(y), X(x2), Y(y2), "#fff", 8);
    const off = 3.5;
    o += hz ? line(X(x), Y(y) - off, X(x2), Y(y) - off, wall, 1.2) + line(X(x), Y(y) + off, X(x2), Y(y) + off, wall, 1.2) + line(X(x), Y(y), X(x2), Y(y), wall, 1)
      : line(X(x) - off, Y(y), X(x) - off, Y(y2), wall, 1.2) + line(X(x) + off, Y(y), X(x) + off, Y(y2), wall, 1.2) + line(X(x), Y(y), X(x), Y(y2), wall, 1);
  }
  for (const [x, y, len, dir, sw] of p.doors || []) {
    const L = len * s, px = X(x), py = Y(y);
    const [ax, ay] = dir === "h" ? [1, 0] : [0, 1];
    const [nx, ny] = dir === "h" ? [0, sw] : [sw, 0];
    o += line(px, py, px + ax * L, py + ay * L, "#fff", 10);
    if (!ghost) {
      const sweep = (ax * ny - ay * nx) > 0 ? 0 : 1;
      o += path(`M${r1(px)} ${r1(py)} L${r1(px + nx * L)} ${r1(py + ny * L)} A${r1(L)} ${r1(L)} 0 0 ${sweep} ${r1(px + ax * L)} ${r1(py + ay * L)}`, "#5b6370", 1.2);
    }
  }
  for (const r of p.rooms) {
    if (!r.n) continue;
    const cx = X(r.x + r.w / 2 + (r.dx || 0)), cy = Y(r.y + r.h / 2 + (r.dy || 0));
    if (ghost) o += text(cx, Y(r.y) + 20, r.n.toUpperCase(), 10.5, { c: "#8a93a0", w: 700 });
    else o += text(cx, cy, r.n.toUpperCase(), r.w * s < 190 ? 11.5 : 14, { w: 700, halo: 1 }) + (r.t === "circ" ? "" : text(cx, cy + 17, `${r.w.toFixed(1)} × ${r.h.toFixed(1)} m`, 12, { c: "#5b6370", halo: 1 }));
  }
  if (!ghost) {
    const xs = p.gx, ys = p.gy;
    for (let i = 0; i < xs.length - 1; i++) o += dimH(X(xs[i]), X(xs[i + 1]), Y(0) - 28, Math.round((xs[i + 1] - xs[i]) * 1000));
    o += dimH(X(0), X(p.w), Y(0) - 56, Math.round(p.w * 1000));
    for (let i = 0; i < ys.length - 1; i++) o += dimV(Y(ys[i]), Y(ys[i + 1]), X(0) - 28, Math.round((ys[i + 1] - ys[i]) * 1000));
    o += dimV(Y(0), Y(p.h), X(0) - 56, Math.round(p.h * 1000));
  }
  return o;
}

function fixture([k, x, y, w, h], X, Y, s) {
  const a = X(x), b = Y(y), c = w * s, d = h * s, F = "#9aa1ab", f = "#fff";
  const R = (i = 0, j = 0, ww = c, hh = d, rx = 2) => rect(a + i, b + j, ww, hh, f, F, 1.2, `rx="${rx}"`);
  switch (k) {
    case "bed": return R() + R(5, 5, c / 2 - 8, d * 0.18, 4) + R(c / 2 + 3, 5, c / 2 - 8, d * 0.18, 4) + line(a, b + d * 0.35, a + c, b + d * 0.35, F, 1.2) + line(a, b + d * 0.45, a + c, b + d * 0.45, F, 1);
    case "bedL": return R() + R(5, 5, c * 0.18, d / 2 - 8, 4) + R(5, d / 2 + 3, c * 0.18, d / 2 - 8, 4) + line(a + c * 0.35, b, a + c * 0.35, b + d, F, 1.2);
    case "bedR": return R() + R(c * 0.82 - 5, 5, c * 0.18, d / 2 - 8, 4) + R(c * 0.82 - 5, d / 2 + 3, c * 0.18, d / 2 - 8, 4) + line(a + c * 0.65, b, a + c * 0.65, b + d, F, 1.2);
    case "sofa": return R(0, 0, c, d, 6) + R(0, 0, c, d * 0.3, 4) + line(a + c / 3, b + d * 0.3, a + c / 3, b + d, F, 1) + line(a + (2 * c) / 3, b + d * 0.3, a + (2 * c) / 3, b + d, F, 1);
    case "sofaL": return R(0, 0, c, d, 6) + R(0, 0, c * 0.3, d, 4) + line(a + c * 0.3, b + d / 3, a + c, b + d / 3, F, 1) + line(a + c * 0.3, b + (2 * d) / 3, a + c, b + (2 * d) / 3, F, 1);
    case "table": {
      let o = "";
      for (const t of [0.25, 0.75]) for (const yy of [-12, d - 2]) o += rect(a + c * t - 9, b + yy, 18, 14, f, F, 1.2, 'rx="3"');
      return o + R(0, 0, c, d, 4);
    }
    case "ward": return R() + line(a, b + d / 2, a + c, b + d / 2, F, 1, "5 4");
    case "wardV": return R() + line(a + c / 2, b, a + c / 2, b + d, F, 1, "5 4");
    case "shower": return R() + line(a, b, a + c, b + d, F, 1) + line(a + c, b, a, b + d, F, 1) + circ(a + c / 2, b + d / 2, 3, f, F, 1);
    case "wc": return R(0, 0, c, d * 0.3) + `<ellipse cx="${r1(a + c / 2)}" cy="${r1(b + d * 0.62)}" rx="${r1(c * 0.4)}" ry="${r1(d * 0.36)}" fill="#fff" stroke="${F}" stroke-width="1.2"/>`;
    case "basin": return R() + `<ellipse cx="${r1(a + c / 2)}" cy="${r1(b + d / 2)}" rx="${r1(c * 0.33)}" ry="${r1(d * 0.3)}" fill="#fff" stroke="${F}" stroke-width="1.2"/>`;
    case "cook": return R() + [[0.3, 0.3], [0.7, 0.3], [0.3, 0.7], [0.7, 0.7]].map(([i, j]) => circ(a + c * i, b + d * j, 5, "none", F, 1.2)).join("");
    case "sink": return R(0, 0, c, d) + R(4, 4, c / 2 - 6, d - 8, 3) + R(c / 2 + 2, 4, c / 2 - 6, d - 8, 3);
    case "stair": {
      let o = R(0, 0, c, d, 0);
      for (let i = 1; i < 12; i++) o += line(a + (c * i) / 12, b, a + (c * i) / 12, b + d, F, 1);
      return o + line(a + 8, b + d / 2, a + c - 8, b + d / 2, INK, 1.2) + path(`M${a + c - 18} ${b + d / 2 - 6} L${a + c - 8} ${b + d / 2} L${a + c - 18} ${b + d / 2 + 6}`, INK, 1.2);
    }
    case "shelf": return R() + line(a, b + d / 2, a + c, b + d / 2, F, 1);
    default: return R();
  }
}

const R = (n, x, y, w, h, t, dx = 0, dy = 0) => ({ n, x, y, w, h, t, dx, dy });

const bungalow = {
  w: 12, h: 9.6, gx: [0, 4, 6.4, 8.4, 12], gy: [0, 3.6, 4.8, 9.6],
  rooms: [
    R("Master bedroom", 0, 0, 4, 3.6, "bed", 0.7, 0.6), R("En-suite", 4, 0, 2.4, 3.6, "wet", 0, 0.3),
    R("Bath", 6.4, 0, 2, 2.6, "wet", 0, 0.05), R("Bedroom 2", 8.4, 0, 3.6, 3.6, "bed", -0.7, 0.5),
    R("Corridor", 0, 3.6, 8.4, 1.2, "circ"), R("", 6.4, 2.6, 2, 1, "circ"), R("Bedroom 3", 8.4, 3.6, 3.6, 3, "bed", -0.6, 0.6),
    R("Lounge", 0, 4.8, 5, 4.8, "live", 0.5, -0.4), R("Dining", 5, 4.8, 3.4, 4.8, "live", 0, -1.2),
    R("Kitchen", 8.4, 6.6, 3.6, 3, "kit", -0.3, -0.2),
  ],
  open: [[5, 4.85, 5, 9.55], [0.6, 4.8, 4.6, 4.8], [6.45, 3.6, 8.35, 3.6]],
  doors: [[2.9, 3.6, 0.9, "h", -1], [4, 2.5, 0.8, "v", 1], [6.6, 2.6, 0.8, "h", -1], [8.4, 2.7, 0.85, "v", 1], [8.4, 3.8, 0.85, "v", 1], [8.4, 7, 0.9, "v", 1], [3.6, 9.6, 1, "h", -1], [10.6, 9.6, 0.9, "h", -1]],
  win: [[1.2, 0, 1.8, "h"], [4.8, 0, 0.8, "h"], [7, 0, 0.8, "h"], [9.4, 0, 1.6, "h"], [12, 4.4, 1.4, "v"], [12, 7.4, 1.4, "v"], [0.8, 9.6, 2.2, "h"], [5.8, 9.6, 1.8, "h"], [8.9, 9.6, 1.3, "h"], [0, 6, 2, "v"], [0, 3.8, 0.8, "v"]],
  fix: [["bedL", 0.1, 0.5, 2, 1.7], ["ward", 0.2, 3, 2.4, 0.5], ["shower", 4.1, 0.1, 1.1, 1.1], ["wc", 5.6, 0.1, 0.5, 0.7], ["basin", 5.4, 3, 0.8, 0.5],
    ["shower", 6.5, 0.1, 1, 0.9], ["wc", 7.8, 0.1, 0.45, 0.7], ["basin", 7.7, 2, 0.6, 0.5],
    ["bedR", 9.9, 0.5, 2, 1.5], ["ward", 9.5, 3, 2.3, 0.5], ["bedR", 10, 4, 1.9, 1.2], ["ward", 9.6, 6, 2.2, 0.5],
    ["sofaL", 0.2, 6.2, 0.9, 2.4], ["box", 1.6, 6.9, 0.7, 1.1], ["sofa", 1.3, 8.5, 1.8, 0.8], ["table", 5.9, 6.9, 1.6, 1],
    ["box", 11.3, 6.7, 0.6, 2.8], ["cook", 11.3, 7.2, 0.6, 0.6], ["box", 8.5, 8.9, 1.9, 0.6], ["sink", 9, 8.95, 1, 0.5], ["box", 9.6, 6.7, 0.7, 0.7]],
};

const maisonG = {
  w: 10, h: 9, gx: [0, 5.5, 10], gy: [0, 4, 6, 9],
  rooms: [R("Kitchen", 0, 0, 5.5, 4, "kit", 0, 0.3), R("Family room", 5.5, 0, 4.5, 4, "live", 0, 0.6), R("", 0, 4, 5.5, 2, "circ"), R("Hall", 5.5, 4, 2.7, 2, "live"), R("WC", 8.2, 4, 1.8, 2, "wet", 0.1, 0.4), R("Lounge and dining", 0, 6, 10, 3, "live", 0.2, -0.6)],
  open: [[5.6, 4, 8.1, 4], [5.6, 6, 8.1, 6], [5.5, 4.1, 5.5, 5.9]],
  doors: [[4.3, 4, 0.9, "h", -1], [8.2, 4.9, 0.8, "v", 1], [5.5, 9, 1.1, "h", -1], [5.5, 2.6, 0.9, "v", 1]],
  win: [[1.5, 0, 2, "h"], [6.8, 0, 2, "h"], [10, 4.6, 0.8, "v"], [1, 9, 3, "h"], [7.4, 9, 2, "h"], [0, 6.8, 1.5, "v"]],
  fix: [["stair", 0.3, 4.3, 3.8, 1.4], ["box", 0.1, 0.1, 5.3, 0.6], ["sink", 2, 0.15, 1, 0.5], ["cook", 3.8, 0.1, 0.6, 0.6], ["box", 0.1, 0.7, 0.6, 2.4], ["sofa", 6.5, 0.3, 2.4, 0.8], ["wc", 9.4, 4.1, 0.45, 0.6], ["table", 1.2, 7.3, 1.8, 0.9], ["sofa", 7, 7.9, 2.4, 0.8]],
};
const maisonF = {
  w: 10, h: 9, gx: [0, 5.5, 10], gy: [0, 4, 6, 9],
  rooms: [R("Master", 0, 0, 5.5, 4, "bed", 0.9, 0.4), R("Bedroom 2", 5.5, 0, 4.5, 4, "bed", 0.3, 1), R("", 0, 4, 4.2, 2, "circ"), R("Landing", 4.2, 4, 3.6, 2, "circ"), R("Bath", 7.8, 4, 2.2, 2, "wet", 0.1, 0.4), R("Bedroom 3", 0, 6, 5, 3, "bed", 0.8, 0), R("Bedroom 4", 5, 6, 5, 3, "bed", -0.8, 0)],
  open: [[4.2, 4.1, 4.2, 5.9]],
  doors: [[4.4, 4, 0.9, "h", -1], [5.7, 4, 0.9, "h", -1], [7.8, 4.3, 0.8, "v", 1], [4.15, 6, 0.8, "h", 1], [5.2, 6, 0.85, "h", 1]],
  win: [[2, 0, 2, "h"], [6.5, 0, 1.8, "h"], [10, 4.6, 0.8, "v"], [2.2, 9, 1.6, "h"], [6.2, 9, 1.6, "h"]],
  fix: [["stair", 0.3, 4.3, 3.7, 1.4], ["bedL", 0.1, 1, 2.1, 1.8], ["ward", 2.6, 0.1, 2.6, 0.5], ["bedR", 7.9, 0.6, 2, 1.5], ["bedL", 0.1, 6.8, 2, 1.5], ["bedR", 7.9, 6.8, 2, 1.5], ["shower", 9.2, 4.1, 0.7, 0.7]],
};

const rentals = { w: 15, h: 6.5, gx: [0, 5, 10, 15], gy: [0, 2.2, 6.5], rooms: [], open: [], doors: [], win: [], fix: [] };
for (let i = 0; i < 3; i++) {
  const x = i * 5;
  rentals.rooms.push(R("Bath", x, 0, 2, 2.2, "wet", 0.2, 0.4), R("Kitchenette", x + 2, 0, 3, 2.2, "kit", 0, 0.3), R(`Bedsitter ${i + 1}`, x, 2.2, 5, 4.3, "live", 0.9, 0.2));
  rentals.open.push([x + 2.1, 2.2, x + 4.9, 2.2]);
  rentals.doors.push([x + 1, 2.2, 0.8, "h", -1], [x + 3.8, 6.5, 0.9, "h", -1]);
  rentals.win.push([x + 0.6, 0, 0.7, "h"], [x + 3, 0, 1.2, "h"], [x + 1, 6.5, 2, "h"]);
  rentals.fix.push(["shower", x + 0.1, 0.1, 0.9, 0.9], ["wc", x + 1.3, 0.1, 0.45, 0.65], ["box", x + 2.1, 0.1, 2.8, 0.6], ["sink", x + 3.1, 0.15, 0.9, 0.5], ["bed", x + 0.2, 2.6, 1.5, 2], ["wardV", x + 4.4, 2.5, 0.5, 1.8], ["box", x + 2.4, 4.6, 0.9, 0.7]);
}

const shops = { w: 14, h: 8, gx: [0, 4.5, 9, 14], gy: [0, 2.5, 8], rooms: [], open: [], doors: [], win: [], fix: [] };
[[0, 4.5, "Shop 1"], [4.5, 4.5, "Shop 2"], [9, 5, "Office"]].forEach(([x, w, n], i) => {
  shops.rooms.push(R(i < 2 ? "Store" : "Files", x, 0, w - 1.8, 2.5, "kit"), R("WC", x + w - 1.8, 0, 1.8, 2.5, "wet", 0, 0.3), R(n, x, 2.5, w, 5.5, "shop", 0, 0.6));
  shops.doors.push([x + 0.4, 2.5, 0.8, "h", -1], [x + w - 1.5, 2.5, 0.75, "h", -1], [x + w - 1.5, 8, 1.1, "h", -1]);
  shops.win.push([x + w - 1.2, 0, 0.7, "h"], [x + 0.4, 8, w - 2.3, "h"]);
  shops.fix.push(["wc", x + w - 0.8, 0.1, 0.45, 0.65]);
  if (i < 2) shops.fix.push(["box", x + 0.1, 3.4, 0.45, 3.8], ["box", x + 1.4, 4, 2, 0.6], ["shelf", x + 0.2, 0.1, w - 2.2, 0.5]);
  else shops.fix.push(["box", x + 0.8, 4, 1.6, 0.8], ["box", x + 2.9, 4, 1.6, 0.8], ["table", x + 1.2, 6.6, 1.6, 0.7]);
});

/* ---------- Elevation and section ---------- */
function elevation(ox, oy, s, w = 12, storeys = 1) {
  const L = w * s, sh = 3 * s, top = oy - sh * storeys, rh = 2.6 * s;
  let o = rect(ox, top, L, sh * storeys, "#f6f1e8", INK, 2);
  o += path(`M${ox - 0.6 * s} ${top} L${ox + 3 * s} ${top - rh} L${ox + L - 3 * s} ${top - rh} L${ox + L + 0.6 * s} ${top} Z`, INK, 2, "#8c4a35");
  for (let i = 1; i < 7; i++) { const t = i / 7; o += line(ox - 0.6 * s + 3.6 * s * t, top - rh * t, ox + L + 0.6 * s - 3.6 * s * t, top - rh * t, "#6e3828", 1); }
  o += rect(ox, oy - 0.45 * s, L, 0.45 * s, "#b9b2a6", INK, 1);
  const win = (x, ww, base) => rect(ox + x * s, base - 2.3 * s, ww * s, 1.3 * s, "#cfe3ee", INK, 1.5) + line(ox + (x + ww / 2) * s, base - 2.3 * s, ox + (x + ww / 2) * s, base - s, INK, 1) + line(ox + x * s, base - 1.9 * s, ox + (x + ww) * s, base - 1.9 * s, INK, 1);
  const wins = w === 12 ? [[0.8, 2.2], [5.8, 1.8], [8.9, 1.3]] : [[1, 3], [7.4, 2]];
  for (let k = 0; k < storeys; k++) { for (const [x, ww] of wins) o += win(x, ww, oy - k * sh); if (k) o += line(ox, oy - k * sh, ox + L, oy - k * sh, INK, 1.5); }
  const dx = w === 12 ? 3.6 : 5.5;
  o += rect(ox + dx * s, oy - 2.3 * s, s, 2.3 * s, "#6b4a2f", INK, 1.5);
  if (w === 12) o += rect(ox + 10.6 * s, oy - 2.3 * s, 0.9 * s, 2.3 * s, "#6b4a2f", INK, 1.5);
  if (storeys > 1) o += win(dx, 1.1, oy - sh);
  return o + line(ox - 40, oy, ox + L + 40, oy, INK, 3);
}
function section(ox, oy, s, w = 9.6) {
  const L = w * s, top = oy - 3 * s, rh = 2.6 * s, mid = ox + L / 2;
  let o = rect(ox - 30, oy + 8, L + 60, 1.3 * s, "url(#hatch)", "none", 0);
  for (const x of [0, 3.6, 4.8, w]) {
    const X = ox + x * s;
    o += rect(X - 0.4 * s, oy + 1.1 * s, 0.8 * s, 0.25 * s, "#9aa1ab", INK, 1.2) + rect(X - 5, oy, 10, 1.1 * s, "#d5d0c7", INK, 1.2) + rect(X - 5, top, 10, 3 * s, "#d5d0c7", INK, 1.5) + rect(X - 5, top, 10, 0.25 * s, INK, INK, 1);
  }
  o += rect(ox, oy, L, 8, "#9aa1ab", INK, 1.2);
  o += path(`M${ox - 0.6 * s} ${top + 0.3 * s} L${mid} ${top - rh} L${ox + L + 0.6 * s} ${top + 0.3 * s}`, "#8c4a35", 4) + line(ox, top, ox + L, top, BROWN, 3) + line(mid, top, mid, top - rh, BROWN, 2.5);
  for (const d of [-1, 1]) o += line(mid, top, mid + d * L * 0.25, top - rh / 2, BROWN, 2) + line(mid + d * L * 0.25, top - rh / 2, mid + d * L * 0.25, top, BROWN, 2);
  return o + line(ox - 40, oy + 8, ox + L + 40, oy + 8, INK, 2);
}

/* ---------- Site ---------- */
function site(ox, oy, s, drain = false) {
  const X = (m) => ox + m * s, Y = (m) => oy + m * s, pw = 15, ph = 30;
  let o = rect(X(0), Y(0), pw * s, ph * s, "url(#grass)", INK, 2, 'stroke-dasharray="14 5 3 5"');
  o += rect(X(-1.5), Y(30.6), 18 * s, 3.4 * s, "#e3e3e3", "none", 0) + line(X(-1.5), Y(32.3), X(16.5), Y(32.3), "#fff", 2, "14 10") + text(X(7.5), Y(33.5), "ACCESS ROAD", 12, { w: 700 });
  o += rect(X(9), Y(19.6), 4.5 * s, 10.4 * s, "#e6e0d6", SOFT, 1) + rect(X(9.8), Y(21), 2.8 * s, 4.6 * s, "#fff", SOFT, 1.2, 'rx="10"') + text(X(11.2), Y(27.5), "PARKING", 11, { w: 700 });
  o += rect(X(1.5), Y(10), 12 * s, 9.6 * s, "#f3e3c6", INK, 3) + path(`M${X(1.5)} ${Y(10)} L${X(5)} ${Y(14.8)} L${X(1.5)} ${Y(19.6)} M${X(13.5)} ${Y(10)} L${X(10)} ${Y(14.8)} L${X(13.5)} ${Y(19.6)} M${X(5)} ${Y(14.8)} L${X(10)} ${Y(14.8)}`, SOFT, 1);
  o += text(X(7.5), Y(14), "PROPOSED HOUSE", 13, { w: 700, halo: 1 });
  o += line(X(9), Y(30), X(13.5), Y(30), BRONZE, 6) + text(X(11.2), Y(29.3), "GATE", 11, { w: 700 });
  o += text(X(5), Y(25), "GARDEN", 12, { c: GREEN, w: 700 });
  for (const [x, y] of [[3.2, 22.5], [3.2, 27.5], [7, 27.5], [12.5, 2.5]]) o += circ(X(x), Y(y), 0.9 * s, "#cfe3c8", GREEN, 1);
  o += circ(X(12.5), Y(7), 1.1 * s, "#d6e8f5", BLUE, 1.5) + text(X(12.5), Y(7) + 4, "TANK", 9, { w: 700 });
  o += rect(X(2), Y(2), 3 * s, 1.8 * s, "#efe4d6", BROWN, 1.5) + text(X(3.5), Y(1.5), "SEPTIC TANK", 10, { w: 700 }) + circ(X(8), Y(3), 1.2 * s, "#efe4d6", BROWN, 1.5) + text(X(8), Y(3) + 4, "SOAK", 9, { w: 700 });
  o += path(`M${X(6)} ${Y(10)} L${X(6)} ${Y(6)} L${X(3.5)} ${Y(6)} L${X(3.5)} ${Y(3.8)} M${X(5)} ${Y(3)} L${X(6.8)} ${Y(3)}`, BROWN, drain ? 3 : 1.5, "none", "8 5");
  if (drain) {
    for (const [x, y] of [[6, 9.2], [6, 6], [3.5, 6]]) o += rect(X(x) - 7, Y(y) - 7, 14, 14, "#fff", BROWN, 2) + line(X(x) - 7, Y(y) - 7, X(x) + 7, Y(y) + 7, BROWN, 1);
    o += path(`M${X(12.5)} ${Y(8.1)} L${X(12.5)} ${Y(10)}`, BLUE, 3) + path(`M${X(14.2)} ${Y(30)} L${X(14.2)} ${Y(7)} L${X(13.6)} ${Y(7)}`, BLUE, 2.5, "none", "3 4");
    o += path(`M${X(0.8)} ${Y(9)} L${X(0.8)} ${Y(30.6)} M${X(1)} ${Y(20.4)} L${X(8.6)} ${Y(20.4)}`, "#2a9d8f", 3, "none", "12 4");
    for (const y of [13, 19, 25]) o += path(`M${X(0.8) - 6} ${Y(y) - 8} L${X(0.8)} ${Y(y)} L${X(0.8) + 6} ${Y(y) - 8}`, "#2a9d8f", 2.5);
    o += text(X(8), Y(7.5), "FALL 1:60", 10, { c: BROWN, w: 700, halo: 1 });
  }
  o += dimH(X(0), X(15), Y(0) - 18, "15000") + dimV(Y(0), Y(30), X(0) - 18, "30000") + (drain ? "" : dimV(Y(19.6), Y(30), X(0) + 30, "10400"));
  return o;
}

/* ---------- Structure ---------- */
const GX = [0, 4, 8.4, 12], GY = [0, 3.6, 6.6, 9.6];
function grid(ox, oy, s, gx = GX, gy = GY) {
  let o = "";
  const X = (m) => ox + m * s, Y = (m) => oy + m * s, w = gx.at(-1), h = gy.at(-1);
  gx.forEach((g, i) => { o += line(X(g), Y(0) - 70, X(g), Y(h) + 45, SOFT, 1, "16 5 3 5") + circ(X(g), Y(0) - 84, 14, "#fff") + text(X(g), Y(0) - 79, "ABCD"[i], 14, { w: 700 }); if (i) o += dimH(X(gx[i - 1]), X(g), Y(0) - 52, Math.round((g - gx[i - 1]) * 1000)); });
  gy.forEach((g, i) => { o += line(X(0) - 70, Y(g), X(w) + 45, Y(g), SOFT, 1, "16 5 3 5") + circ(X(0) - 84, Y(g), 14, "#fff") + text(X(0) - 84, Y(g) + 5, i + 1, 14, { w: 700 }); if (i) o += dimV(Y(gy[i - 1]), Y(g), X(0) - 52, Math.round((g - gy[i - 1]) * 1000)); });
  return o;
}
function foundation(ox, oy, s) {
  const X = (m) => ox + m * s, Y = (m) => oy + m * s, t = 0.6 * s;
  let o = grid(ox, oy, s);
  const walls = [...GY.map((y) => [0, y, 12, y]), ...GX.map((x) => [x, 0, x, 9.6])];
  for (const [a, b, c, d] of walls) o += rect(X(a) - t / 2, Y(b) - t / 2, (c - a) * s + t, (d - b) * s + t, "#eef0f3", "#eef0f3", 0);
  for (const [a, b, c, d] of walls) o += rect(X(a) - t / 2, Y(b) - t / 2, (c - a) * s + t, (d - b) * s + t, "none", SOFT, 1, 'stroke-dasharray="6 4"');
  for (const [a, b, c, d] of walls) o += line(X(a), Y(b), X(c), Y(d), INK, 10);
  for (const x of GX) for (const y of GY) {
    const p = 1.2 * s;
    o += rect(X(x) - p / 2, Y(y) - p / 2, p, p, "#f6e3e0", RED, 1.5) + rect(X(x) - 0.15 * s, Y(y) - 0.15 * s, 0.3 * s, 0.3 * s, INK, INK, 1);
    o += text(X(x) + p / 2 + 14, Y(y) - p / 2 + 2, "F1", 12, { c: RED, w: 700, halo: 1 });
  }
  {
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      const cx = X((GX[i] + GX[i + 1]) / 2), cy = Y((GY[j] + GY[j + 1]) / 2);
      o += text(cx, cy - 4, `SLAB S${j * 3 + i + 1}`, 13, { w: 700 }) + text(cx, cy + 14, "Ground-bearing", 11.5, { c: "#5b6370" });
    }
    o += text(X(2), Y(9.6) + 36, "SF1 strip footing", 12, { c: "#5b6370" });
  }
  return o;
}
function frame(ox, oy, s) {
  const gx = [0, 5.5, 10], gy = [0, 4, 6, 9], X = (m) => ox + m * s, Y = (m) => oy + m * s;
  let o = grid(ox, oy, s, gx, gy);
  for (const y of gy) o += rect(X(0), Y(y) - 6, 10 * s, 12, "#e7edf5", BLUE, 1.5, 'stroke-dasharray="8 4"');
  for (const x of gx) o += rect(X(x) - 6, Y(0), 12, 9 * s, "#e7edf5", BLUE, 1.5, 'stroke-dasharray="8 4"');
  o += rect(X(0.3), Y(4.3), 3.8 * s, 1.4 * s, "#fff", INK, 1.2) + line(X(0.3), Y(4.3), X(4.1), Y(5.7), INK, 1) + line(X(4.1), Y(4.3), X(0.3), Y(5.7), INK, 1) + text(X(2.2), Y(5) + 4, "STAIR OPENING", 11, { w: 700, halo: 1 });
  [[0, 0, "S1"], [1, 0, "S2"], [1, 1, "S3"], [0, 2, "S4"], [1, 2, "S5"]].forEach(([i, j, n]) => {
    const cx = X((gx[i] + gx[i + 1]) / 2), cy = Y((gy[j] + gy[j + 1]) / 2), a = Math.min(gx[i + 1] - gx[i], gy[j + 1] - gy[j]) * s * 0.32;
    o += line(cx - a, cy, cx + a, cy, RED, 1.3) + line(cx, cy - a, cx, cy + a, RED, 1.3) + path(`M${cx - a + 7} ${cy - 4} L${cx - a} ${cy} L${cx - a + 7} ${cy + 4} M${cx + a - 7} ${cy - 4} L${cx + a} ${cy} L${cx + a - 7} ${cy + 4} M${cx - 4} ${cy - a + 7} L${cx} ${cy - a} L${cx + 4} ${cy - a + 7} M${cx - 4} ${cy + a - 7} L${cx} ${cy + a} L${cx + 4} ${cy + a - 7}`, RED, 1.3) + text(cx + 20, cy - 8, n, 14, { w: 700 });
  });
  o += text(X(2.75), Y(0) - 14, "B1", 13, { c: BLUE, w: 700 }) + text(X(7.75), Y(0) - 14, "B1", 13, { c: BLUE, w: 700 }) + text(X(2.75), Y(4) - 12, "B2", 13, { c: BLUE, w: 700 }) + text(X(7.75), Y(6) - 12, "B2", 13, { c: BLUE, w: 700 }) + text(X(10) + 24, Y(2), "B3", 13, { c: BLUE, w: 700 }) + text(X(5.5) + 24, Y(1), "B3", 13, { c: BLUE, w: 700 });
  for (const x of gx) for (const y of gy) o += rect(X(x) - 9, Y(y) - 9, 18, 18, INK, INK, 1) + text(X(x) + 24, Y(y) + 26, "C1", 11.5, { w: 700 });
  return o;
}
function footingDetail(cx, by, k = 1) {
  const u = (n) => n * k;
  let o = rect(cx - u(150), by - u(170), u(300), u(190), "url(#hatch)", "none", 0);
  o += rect(cx - u(120), by - u(50), u(240), u(50), "#e3e6ea", INK, 2) + rect(cx - u(120), by, u(240), u(10), "#fff", INK, 1) + rect(cx - u(30), by - u(260), u(60), u(210), "#e3e6ea", INK, 2);
  o += path(`M${cx - u(108)} ${by - u(30)} V${by - u(12)} H${cx + u(108)} V${by - u(30)}`, RED, 2.5);
  for (let i = -4; i <= 4; i++) o += circ(cx + u(i * 24), by - u(17), 3, RED, RED, 1);
  o += path(`M${cx - u(80)} ${by - u(22)} H${cx - u(18)} V${by - u(270)} M${cx + u(80)} ${by - u(22)} H${cx + u(18)} V${by - u(270)}`, RED, 2.5);
  for (let i = 0; i < 6; i++) o += line(cx - u(20), by - u(70 + i * 34), cx + u(20), by - u(70 + i * 34), BLUE, 1.8);
  o += line(cx - u(160), by - u(170), cx + u(160), by - u(170), INK, 2.5);
  return o;
}
const callout = (x1, y1, x2, y2, s) => line(x1, y1, x2, y2, INK, 1) + circ(x1, y1, 2.5, INK, INK, 1) + text(x2 + 6, y2 + 4, s, 12.5, { a: "start", halo: 1 });
function table(x, y, cols, rows) {
  const tw = cols.reduce((a, b) => a + b, 0);
  let o = rect(x, y, tw, 28, "#eef0f3", INK, 1);
  rows.forEach((r, i) => {
    let cx = x; o += rect(x, y + i * 28, tw, 28, "none", INK, 1);
    r.forEach((c, j) => { o += text(cx + 10, y + i * 28 + 19, c, 12.5, { a: "start", w: i ? 400 : 700 }); if (j) o += line(cx, y + i * 28, cx, y + i * 28 + 28, INK, 1); cx += cols[j]; });
  });
  return o;
}

/* ---------- Services symbols ---------- */
const light = (x, y) => circ(x, y, 10, "#fff6d6", "#b07d00", 1.8) + line(x - 7, y - 7, x + 7, y + 7, "#b07d00", 1.5) + line(x + 7, y - 7, x - 7, y + 7, "#b07d00", 1.5);
const socket = (x, y) => path(`M${x - 8} ${y + 4} A8 8 0 0 1 ${x + 8} ${y + 4} Z`, RED, 1.6, "#fde8e6") + line(x - 3, y - 4, x - 3, y - 10, RED, 1.6) + line(x + 3, y - 4, x + 3, y - 10, RED, 1.6);
const sw = (x, y) => circ(x, y, 4, INK, INK, 1) + line(x, y, x + 10, y - 10, INK, 1.6) + line(x + 10, y - 10, x + 14, y - 6, INK, 1.6);
const db = (x, y) => rect(x - 14, y - 7, 28, 14, "#fff", INK, 1.6) + path(`M${x - 14} ${y + 7} L${x + 14} ${y - 7} V${y + 7} Z`, INK, 1, INK);
const legLine = (c, d = "") => (x, y) => line(x - 14, y, x + 14, y, c, 3, d);
const ic = (x, y) => rect(x - 8, y - 8, 16, 16, "#fff", BROWN, 2) + line(x - 8, y - 8, x + 8, y + 8, BROWN, 1.2);
const diff = (x, y) => rect(x - 12, y - 12, 24, 24, "#e5f3f1", "#2a9d8f", 1.8) + line(x - 12, y - 12, x + 12, y + 12, "#2a9d8f", 1.2) + line(x + 12, y - 12, x - 12, y + 12, "#2a9d8f", 1.2);
const fan = (x, y) => circ(x, y, 11, "#fff", GREEN, 1.8) + text(x, y + 4, "EF", 10, { c: GREEN, w: 700 });

const sheets = {};
const add = (slug, def) => (sheets[slug] = sheet(def));
const B = "3-bedroom bungalow";

// Full set
add("full-plan-1", { no: "A-101", name: "Ground floor plan", project: B, notes: ["All dimensions in millimetres.", "External walls 200 mm masonry.", "Internal partitions 150 mm masonry.", "Floor area about 115 m².", "Read with the structural and services sheets."], body: plan(bungalow, 190, 200, 62) + north(1010, 130) + title(560, 880, "Ground floor plan", "Three bedrooms, master en-suite, open lounge and dining") });
add("full-plan-2", { no: "A-201", name: "Elevation and section", project: B, notes: ["Hipped roof with tiled finish.", "Floor to ceiling about 2.8 m.", "Stone plinth and plastered walls.", "Foundation depth confirmed on site."], body: elevation(250, 370, 48) + title(538, 410, "Front elevation") + section(300, 780, 48) + callout(530, 700, 830, 600, "Timber roof truss") + callout(761, 642, 830, 670, "Ring beam") + callout(770, 839, 830, 839, "Strip footing") + title(530, 910, "Section A–A") });
add("full-plan-3", { no: "A-001", name: "Site plan", project: B, notes: ["Sample plot 15 × 30 m (about 50 × 100 ft).", "Setbacks follow the local county rules.", "Septic tank placed behind the house."], body: site(190, 110, 23) + north(640, 150) + table(640, 260, [220, 160], [["Site schedule", "Area"], ["Plot", "450 m²"], ["House footprint", "115 m²"], ["Plot coverage", "26%"], ["Parking", "1–2 cars"]]) + title(362, 935, "Site plan") });
add("full-plan-4", { no: "S-101", name: "Foundation layout", project: B, notes: ["Founding depth set after a soil check.", "Member sizes shown are illustrative.", "A registered engineer signs the issued set."], legend: [[(x, y) => rect(x - 10, y - 10, 20, 20, "#f6e3e0", RED), "F1 pad footing"], [(x, y) => line(x - 14, y, x + 14, y, INK, 8), "Foundation wall"]], body: foundation(230, 220, 58) + title(578, 890, "Foundation layout") });

add("bungalow-plan", { no: "A-102", name: "Bungalow floor plan", project: B, notes: ["Bedrooms grouped along one corridor.", "Bathrooms share a wet wall to shorten pipe runs.", "Kitchen has its own back door.", "Fits a typical 50 × 100 ft plot."], body: plan(bungalow, 190, 200, 62) + north(1010, 130) + title(560, 880, "Three-bedroom bungalow", "About 115 m²") });
add("maisonette-plan", { no: "A-103", name: "Maisonette floor plans", project: "4-bedroom maisonette", notes: ["90 m² footprint, about 180 m² in total.", "Living spaces downstairs, bedrooms upstairs.", "Stair sits in the middle of the plan."], body: plan(maisonG, 130, 150, 40) + plan(maisonF, 650, 150, 40) + title(330, 570, "Ground floor") + title(850, 570, "First floor") + elevation(400, 880, 32, 10, 2) + title(560, 925, "Front elevation") });
add("rental-plan", { no: "A-104", name: "Bedsitter rental block", project: "Rental units", notes: ["Each unit about 32 m².", "Private entrance, bath and kitchenette.", "Repeat the module to suit the plot.", "Shared walkway along the front."], body: plan(rentals, 170, 220, 56) + rect(170, 584 + 6, 840, 70, "url(#hatch)", SOFT, 1) + text(590, 630, "SHARED COVERED WALKWAY", 14, { w: 700, halo: 1 }) + title(590, 720, "Bedsitter block floor plan") + table(330, 780, [200, 160, 160], [["Unit", "Area", "Rooms"], ["Bedsitter 1–3", "32.5 m² each", "3 spaces"], ["Block total", "97.5 m²", "3 units"]]) });
add("commercial-plan", { no: "A-105", name: "Shops and office plan", project: "Roadside commercial block", notes: ["Glazed shopfronts face the road.", "Each unit has a store and WC.", "Veranda shades the entrances."], body: plan(shops, 190, 200, 56) + rect(190, 654, 784, 80, "#f2f0ec", SOFT, 1, 'stroke-dasharray="8 5"') + [0, 4.5, 9, 14].map((x) => rect(190 + x * 56 - 7, 724, 14, 14, INK)).join("") + text(582, 698, "COVERED VERANDA", 14, { w: 700 }) + title(582, 800, "Commercial ground floor plan", "About 112 m²") + north(1020, 120) });

add("foundation-plan", { no: "S-102", name: "Foundation plan and detail", project: B, notes: ["Grid lines A–D and 1–4 set out the building.", "F1 pads carry column loads.", "SF1 strip footings carry the walls.", "Remove topsoil and compact hardcore under slabs.", "Sizes and bars are illustrative. An engineer designs them for your soil."], legend: [[(x, y) => rect(x - 10, y - 10, 20, 20, "#f6e3e0", RED), "F1 pad footing"], [(x, y) => rect(x - 6, y - 6, 12, 12, INK), "Column starter"], [(x, y) => line(x - 14, y, x + 14, y, INK, 8), "Foundation wall"]],
  body: foundation(170, 190, 44) + title(434, 700, "Foundation layout") + table(150, 770, [80, 220, 260], [["Mark", "Element", "Purpose"], ["F1", "Reinforced pad footing", "Spreads column load"], ["SF1", "Strip footing", "Carries masonry walls"], ["S1–S9", "Ground slab", "Floor over hardcore"]]) + footingDetail(920, 500, 0.8) + text(920, 270, "Column over", 12, { halo: 1 }) + text(920, 550, "F1 pad with starter bars", 12.5, { w: 700 }) + text(920, 568, "and blinding below", 12) });
add("frame-plan", { no: "S-201", name: "First floor framing plan", project: "4-bedroom maisonette", notes: ["C1 columns carry loads to the footings.", "B1–B3 beams support the slab edges.", "Arrows show the slab spanning both ways.", "Stair opening trimmed with extra bars.", "Member sizes are set by the engineer for each project."], legend: [[(x, y) => rect(x - 8, y - 8, 16, 16, INK), "C1 column"], [(x, y) => rect(x - 14, y - 5, 28, 10, "#e7edf5", BLUE, 1.5, 'stroke-dasharray="5 3"'), "Downstand beam"], [legLine(RED), "Slab span direction"]],
  body: frame(190, 200, 60) + title(490, 850, "First floor framing plan") + table(870, 300, [60, 120], [["Mark", "Role"], ["C1", "Column"], ["B1", "Edge beam"], ["B2", "Inner beam"], ["B3", "Cross beam"], ["S1–S5", "Slab panel"]]) });
{
  let o = footingDetail(300, 470, 1.2) + callout(322, 250, 420, 200, "Main column bars") + callout(310, 306, 420, 250, "Column links") + callout(420, 440, 500, 400, "Concrete pad") + callout(400, 456, 500, 450, "Bottom mesh") + callout(400, 478, 500, 500, "Blinding layer") + text(110, 258, "Ground level", 12, { a: "start" }) + title(300, 560, "Pad footing detail");
  o += rect(760, 220, 160, 160, "#e3e6ea", INK, 2) + rect(778, 238, 124, 124, "none", BLUE, 2.5, 'rx="8"');
  for (const [x, y] of [[790, 250], [890, 250], [790, 350], [890, 350]]) o += circ(x, y, 8, RED, RED);
  o += dimH(760, 920, 410, "C1 width") + callout(890, 250, 950, 190, "Main bars") + callout(840, 362, 900, 460, "Links") + title(840, 560, "Column section");
  o += rect(140, 680, 780, 110, "#e3e6ea", INK, 2) + line(150, 698, 910, 698, RED, 3) + line(150, 772, 910, 772, RED, 3.5) + line(150, 712, 330, 712, RED, 3) + line(730, 712, 910, 712, RED, 3);
  for (let x = 165; x < 910; x += x < 330 || x > 720 ? 22 : 44) o += line(x, 694, x, 776, BLUE, 1.6);
  o += rect(100, 660, 50, 170, "#cfd3d9", INK, 1.5) + rect(910, 660, 50, 170, "#cfd3d9", INK, 1.5) + callout(240, 712, 280, 640, "Extra top bars at supports") + callout(530, 772, 560, 830, "Bottom bars") + callout(800, 740, 760, 640, "Closer links near supports") + title(530, 900, "Beam reinforcement elevation");
  add("rebar-details", { no: "S-301", name: "Reinforcement details", project: "Typical RC frame", notes: ["Shows how steel is arranged in footings, columns and beams.", "Links are closer near supports where shear is highest.", "Bar sizes, spacing and cover come from the engineer's design."], legend: [[legLine(RED), "Main reinforcement"], [legLine(BLUE), "Links / stirrups"], [(x, y) => rect(x - 12, y - 8, 24, 16, "#e3e6ea"), "Concrete"]], body: o });
}

const PX = 140, PY = 220, PS = 58, X = (m) => PX + m * PS, Y = (m) => PY + m * PS;
const P = (pts) => pts.map(([x, y], i) => `${i ? "L" : "M"}${r1(X(x))} ${r1(Y(y))}`).join(" ");
{
  let o = plan(bungalow, PX, PY, PS, "ghost") + path(P([[4.6, 0.6], [4.6, -1.7], [12.9, -1.7], [12.9, 9.2], [9.5, 9.2]]) + " " + P([[5.85, -1.7], [5.85, 3.2]]) + " " + P([[7, -1.7], [7, 0.6]]) + " " + P([[8, -1.7], [8, 0.5]]), BROWN, 3, "none", "9 5");
  o += path(P([[13.6, 3], [13.6, 4.2], [5.2, 4.2], [5.2, 0.6]]) + " " + P([[7.4, 4.2], [7.4, 0.6]]) + " " + P([[5.2, 3.2], [5.6, 3.2]]) + " " + P([[13.6, 4.2], [13.6, 10.4], [9.8, 10.4], [9.8, 9.2]]), BLUE, 2.5);
  o += path(P([[5.5, 1.4], [5.5, 4.5], [7.7, 4.5], [7.7, 0.6]]), RED, 2, "none", "4 4");
  o += rect(X(5.3), Y(1.1), 24, 16, "#fde8e6", RED, 1.5) + text(X(5.5), Y(1.1) - 5, "HWH", 10, { c: RED, w: 700, halo: 1 });
  o += circ(X(13.6), Y(2.5), 28, "#d6e8f5", BLUE, 2) + text(X(13.6), Y(2.5) + 4, "TANK", 11, { w: 700 });
  o += ic(X(4.6), Y(-1.7)) + ic(X(8), Y(-1.7)) + ic(X(12.9), Y(-1.7)) + ic(X(12.9), Y(9.2)) + path(P([[4.6, -1.7], [1.5, -1.7]]), BROWN, 3, "none", "9 5") + text(X(3), Y(-1.7) - 12, "← To septic tank / sewer", 12, { c: BROWN, w: 700 });
  add("plumbing-plan", { no: "M-101", name: "Plumbing and drainage", project: B, notes: ["Cold water fed from the storage tank.", "Hot water from a heater serves both bathrooms.", "Inspection chambers at every change of direction.", "Waste pipes laid to a steady fall."], legend: [[legLine(BLUE), "Cold water"], [legLine(RED, "4 4"), "Hot water"], [legLine(BROWN, "9 5"), "Waste / soil drain"], [ic, "Inspection chamber"]], body: o + title(488, 900, "Plumbing and drainage layout") });
}
{
  let o = plan(bungalow, PX, PY, PS, "ghost");
  const L = [[2, 1.8, 2.7, 3.4], [5.2, 1.8, 4.2, 2.3], [7.4, 1.4, 7.6, 2.4], [10.2, 1.8, 8.6, 2.5], [10.2, 5.1, 8.6, 4.9], [4.2, 4.2, 4.8, 4.6], [1.6, 7.2, 3.4, 9.3], [3.4, 7.2, 3.4, 9.3], [6.7, 7.2, 5.3, 9.3], [10.2, 8.1, 8.6, 8.1]];
  for (const [x, y, a, b] of L) o += path(`M${X(x)} ${Y(y)} Q${X(a)} ${Y(y)} ${X(a)} ${Y(b)}`, "#b07d00", 1.4, "none", "6 4") + light(X(x), Y(y)) + sw(X(a), Y(b));
  o += path(P([[0.3, 4.2], [0.3, 0.3], [3.7, 0.3]]) + " " + P([[0.3, 4.4], [0.3, 9.3], [8.1, 9.3], [8.1, 8.6], [11.7, 8.6], [11.7, 0.3], [8.7, 0.3]]), RED, 1.3, "none", "3 4");
  for (const [x, y] of [[0.3, 2.8], [3, 0.3], [9.2, 0.3], [11.7, 3], [11.7, 6.2], [0.3, 5.6], [0.3, 8.8], [6.5, 9.3], [11.7, 7.3], [11.7, 8.6]]) o += socket(X(x), Y(y));
  o += db(X(0.5), Y(4.3));
  add("electrical-plan", { no: "E-101", name: "Lighting and power layout", project: B, notes: ["Distribution board in the corridor.", "Lighting and sockets on separate circuits.", "Cooker and water heater get dedicated circuits.", "Final design by a licensed electrician."], legend: [[light, "Ceiling light"], [sw, "Switch"], [socket, "Twin socket"], [db, "Distribution board"], [legLine("#b07d00", "6 4"), "Switch wiring"], [legLine(RED, "3 4"), "Power circuit"]], body: o + title(488, 900, "Lighting and power layout") });
}
{
  const s = 54, ox = 170, oy = 220, x = (m) => ox + m * s, y = (m) => oy + m * s;
  let o = plan(shops, ox, oy, s, "ghost");
  o += rect(x(0.8), y(3.4), 12.4 * s, 22, "#e5f3f1", "#2a9d8f", 2) + text(x(4.5), y(3.4) + 16, "SUPPLY DUCT", 12, { w: 700 });
  for (const cx of [2.25, 6.75, 11.5]) for (const d of [-1, 1]) o += rect(x(cx + d) - 7, y(3.4) + 22, 14, 2.2 * s, "#e5f3f1", "#2a9d8f", 1.5) + diff(x(cx + d), y(3.4) + 22 + 2.2 * s);
  for (const cx of [3.6, 8.1, 13.1]) o += fan(x(cx), y(1.3)) + line(x(cx), y(1.3) - 11, x(cx), y(-0.1), GREEN, 2.5);
  o += rect(x(14) + 30, y(3.4) - 20, 60, 62, "#fff", "#2a9d8f", 2) + text(x(14) + 60, y(3.4) + 15, "AHU", 13, { w: 700 }) + rect(x(13.2), y(3.4), 0.8 * s + 30, 22, "#e5f3f1", "#2a9d8f", 2);
  add("hvac-plan", { no: "M-201", name: "Ventilation layout", project: "Roadside commercial block", notes: ["One air handling unit feeds the three units.", "Two supply diffusers per unit.", "Extract fans clear air from each WC.", "Equipment sized from the heat load of the real space."], legend: [[diff, "Supply diffuser"], [fan, "Extract fan"], [(a, b) => rect(a - 14, b - 7, 28, 14, "#e5f3f1", "#2a9d8f"), "Supply duct"]], body: o + title(548, 740, "Ventilation and air supply layout") + table(290, 790, [180, 170, 170], [["Space", "Supply", "Extract"], ["Shop 1", "2 diffusers", "1 WC fan"], ["Shop 2", "2 diffusers", "1 WC fan"], ["Office", "2 diffusers", "1 WC fan"]]) });
}
add("site-drainage-plan", { no: "C-101", name: "Site drainage layout", project: B, notes: ["Foul water runs to a septic tank and soak pit.", "Stormwater channel carries runoff to the road drain.", "Keep the soak pit well away from any borehole.", "Levels confirmed by a site survey."], legend: [[legLine(BROWN, "8 5"), "Foul drain"], [legLine("#2a9d8f", "12 4"), "Stormwater channel"], [legLine(BLUE, "3 4"), "Mains water supply"], [ic, "Inspection chamber"]], body: site(150, 110, 23, true) + north(620, 150) + rect(640, 330, 260, 130, "#efe4d6", BROWN, 2) + rect(642, 370, 256, 88, "#d9c3a5", "none", 0) + line(800, 330, 800, 430, BROWN, 3) + line(590, 370, 640, 370, BROWN, 4) + line(900, 380, 960, 380, BROWN, 4) + rect(960, 360, 80, 160, "url(#hatch)", BROWN, 2) + text(720, 420, "Chamber 1", 12) + text(850, 420, "Ch. 2", 12) + text(1000, 540, "Soak pit", 12) + text(610, 360, "Inlet", 12) + title(800, 600, "Septic tank section") + title(322, 935, "Site drainage plan") });

/* ---------- Write ---------- */
mkdirSync(OUT, { recursive: true });
for (const [k, v] of Object.entries(sheets)) writeFileSync(join(OUT, `${k}.svg`), v);

const chrome = [process.env.CHROME_PATH, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "/usr/bin/google-chrome"].find((p) => p && existsSync(p));
if (!chrome) { console.log("No Chrome found; skipped PDFs."); process.exit(0); }
const groups = {};
for (const k of Object.keys(sheets)) (groups[k.replace(/-\d$/, "")] ||= []).push(sheets[k]);
const tmp = mkdtempSync(join(tmpdir(), "pg-draw-"));
const proc = spawn(chrome, ["--headless=new", "--disable-gpu", "--remote-debugging-port=0", `--user-data-dir=${tmp}`, "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
try {
  const portFile = join(tmp, "DevToolsActivePort");
  for (let n = 0; n < 300 && !existsSync(portFile); n++) await sleep(200);
  const port = readFileSync(portFile, "utf8").split("\n")[0];
  const target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page");
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0; const waiting = new Map();
  ws.onmessage = (e) => { const m = JSON.parse(e.data); waiting.get(m.id)?.(m.result); };
  const cdp = (method, params = {}) => new Promise((r) => { waiting.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  const { frameTree } = await cdp("Page.getFrameTree");
  for (const [k, list] of Object.entries(groups)) {
    const html = `<!doctype html><meta charset="utf-8"><title>Philgen sample - ${k}</title><style>@page{size:A3 landscape;margin:0}body{margin:0}svg{display:block;width:420mm;height:296mm;break-after:page}svg:last-child{break-after:auto}</style>${list.join("")}`;
    await cdp("Page.setDocumentContent", { frameId: frameTree.frame.id, html });
    const { data } = await cdp("Page.printToPDF", { printBackground: true, preferCSSPageSize: true });
    writeFileSync(join(OUT, `${k}.pdf`), Buffer.from(data, "base64"));
    console.log("pdf", k);
  }
  ws.close();
} finally {
  proc.kill();
  await sleep(1000);
  try { rmSync(tmp, { recursive: true, force: true }); } catch {}
}
