/**
 * Builds the web versions of the Philgen brand files.
 *
 * Usage: node scripts/build-brand-assets.mjs "C:/path/to/PHILGEN_Brand_Assets"
 */
import { copyFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import sharp from "sharp";

const source = process.argv[2];
if (!source) {
  console.error('Pass the brand folder: node scripts/build-brand-assets.mjs "C:/.../PHILGEN_Brand_Assets"');
  process.exit(1);
}
const pub = resolve("public");
const brand = join(pub, "brand");
mkdirSync(brand, { recursive: true });

const icons = join(source, "04-favicons-app-icons");
copyFileSync(join(icons, "favicon.ico"), join(pub, "favicon.ico"));
copyFileSync(join(icons, "apple-touch-icon.png"), join(pub, "apple-touch-icon.png"));
copyFileSync(join(icons, "philgen-icon-dark-48.png"), join(pub, "favicon.png"));
for (const size of [192, 512]) {
  copyFileSync(join(icons, `philgen-icon-dark-${size}.png`), join(brand, `icon-${size}.png`));
}

const symbolFile = join(source, "02-symbol-marks", "philgen-pg-symbol-transparent.png");
const wordmarkFile = join(source, "05-web-assets", "philgen-wordmark-transparent.png");
const lockupFile = join(source, "01-primary-logos", "philgen-primary-lockup-transparent.png");

/** First run of non-empty rows, so the wordmark comes out without its descriptor lines. */
async function firstBand(file) {
  const { data, info } = await sharp(file).ensureAlpha().extractChannel(3).raw().toBuffer({ resolveWithObject: true });
  const filled = (y) => {
    let n = 0;
    for (let x = 0; x < info.width; x += 1) if (data[y * info.width + x] > 40) n += 1;
    return n > info.width * 0.01;
  };
  let top = 0;
  while (!filled(top)) top += 1;
  let bottom = top;
  while (bottom < info.height && filled(bottom)) bottom += 1;
  return sharp(file).extract({ left: 0, top, width: info.width, height: bottom - top }).png().toBuffer();
}

const symbol = await sharp(symbolFile).trim().png().toBuffer();
const letters = await sharp(await firstBand(wordmarkFile)).trim().png().toBuffer();

const H = 96;
const mark = await sharp(symbol).resize({ height: H }).png().toBuffer({ resolveWithObject: true });
const word = await sharp(letters).resize({ height: Math.round(H * 0.44) }).png().toBuffer({ resolveWithObject: true });
const gap = 22;
await sharp({
  create: {
    width: mark.info.width + gap + word.info.width,
    height: H,
    channels: 4,
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  },
})
  .composite([
    { input: mark.data, left: 0, top: 0 },
    { input: word.data, left: mark.info.width + gap, top: Math.round((H - word.info.height) / 2) + 6 },
  ])
  .webp({ quality: 90 })
  .toFile(join(brand, "philgen-horizontal.webp"))
  .then((i) => console.log("horizontal", i.width, i.height, i.size));

await sharp(symbol).resize({ height: 160 }).webp({ quality: 90 }).toFile(join(brand, "philgen-symbol.webp"))
  .then((i) => console.log("symbol", i.width, i.height, i.size));
await sharp(lockupFile).trim().resize({ width: 640 }).webp({ quality: 88 }).toFile(join(brand, "philgen-lockup.webp"))
  .then((i) => console.log("lockup", i.width, i.height, i.size));
await sharp(lockupFile).trim().resize({ width: 1000 }).png({ compressionLevel: 9, palette: true }).toFile(join(brand, "philgen-lockup.png"))
  .then((i) => console.log("lockup png", i.width, i.height, i.size));
