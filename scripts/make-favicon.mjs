/**
 * Generate favicon + brand assets.
 * - Navbar: public/brand/deadlock-mark-source.png (circular emblem only — do not replace with wordmark).
 * - Footer / forum / SITE_LOGO: public/brand/deadlock-wordmark-source.png (full DEADLOCK lockup).
 * Run: npm run brand:icons
 */
import sharp from 'sharp';
import { writeFileSync, readFileSync, mkdirSync, existsSync, unlinkSync, statSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
/** Browser tab / PWA icons — Deadlock mark (MW + gold 4). */
const faviconCandidates = [
  path.join(root, 'public/brand/deadlock-mark-source.png'),
  path.join(root, 'public/images/brand/deadlock-mark.png'),
  path.join(root, 'public/images/brand/deadlock-emblem-source.png'),
];
/** Navbar / mobile sheet — circular emblem only (unchanged when wordmark updates). */
const navMarkCandidates = [
  path.join(root, 'public/brand/deadlock-mark-source.png'),
  path.join(root, 'public/brand/deadlock-favicon-source.png'),
  path.join(root, 'public/brand/deadlock-favicon-source.jpg'),
];
/** Footer, forum, OG schema — emblem + DEADLOCK wordmark lockup. */
const wordmarkCandidates = [path.join(root, 'public/brand/deadlock-wordmark-source.png')];

const fromEnv = process.env.BRAND_ICON_SOURCE?.trim();
/** Prefer first candidate in list (PNG source before lossy webp) for crisp tab icons. */
function pickFirstExisting(paths) {
  if (fromEnv && existsSync(fromEnv)) return fromEnv;
  return paths.find((p) => existsSync(p));
}
function pickNewest(paths) {
  const existing = paths.filter((p) => existsSync(p));
  existing.sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs);
  return fromEnv || existing[0];
}

const emblemSrc = pickFirstExisting(faviconCandidates);
const navSrc = pickFirstExisting(navMarkCandidates);
const wordmarkSrc = pickFirstExisting(wordmarkCandidates);
/** Tab icons prefer full lockup when available. */
const faviconSrc = wordmarkSrc ?? emblemSrc;

/** Knock out black / near-black JPEG backdrop so the mark is transparent. */
async function loadBrandRaster(inputPath) {
  const { data, info } = await sharp(inputPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const px = data;
  const w = info.width;
  const h = info.height;

  const isBackground = (r, g, b) => {
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const chroma = max - min;
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    // Near-black JPEG export
    if (max < 52) return true;
    if (lum < 58 && chroma < 28) return true;
    // Checkerboard / flat gray-white backdrops (keep saturated logo purple & colored pixels)
    if (chroma < 22 && lum > 115 && lum < 252) return true;
    return false;
  };

  const isDarkBackdrop = (r, g, b) => {
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    if (max < 52) return true;
    if (lum < 58 && max - min < 28) return true;
    return false;
  };

  for (let i = 0; i < px.length; i += 4) {
    const r = px[i];
    const g = px[i + 1];
    const b = px[i + 2];
    if (isDarkBackdrop(r, g, b)) px[i + 3] = 0;
  }

  const idx = (x, y) => (y * w + x) * 4;
  const queue = [];
  for (let x = 0; x < w; x++) {
    queue.push([x, 0], [x, h - 1]);
  }
  for (let y = 0; y < h; y++) {
    queue.push([0, y], [w - 1, y]);
  }
  while (queue.length) {
    const [x, y] = queue.pop();
    if (x < 0 || y < 0 || x >= w || y >= h) continue;
    const i = idx(x, y);
    if (px[i + 3] === 0) continue;
    if (!isBackground(px[i], px[i + 1], px[i + 2])) continue;
    px[i + 3] = 0;
    queue.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }

  const trimmed = await sharp(px, { raw: { width: w, height: h, channels: 4 } })
    .png()
    .trim({ threshold: 12 })
    .toBuffer();

  return sharp(trimmed).png();
}

if (!emblemSrc || !existsSync(emblemSrc)) {
  console.error('Missing emblem source. Add public/brand/deadlock-mark-source.png');
  process.exit(1);
}
if (!faviconSrc || !existsSync(faviconSrc)) {
  console.error('Missing favicon source.');
  process.exit(1);
}

const publicDir = path.join(root, 'public');
mkdirSync(path.join(publicDir, 'brand'), { recursive: true });

const emblemWorkingPng = path.join(publicDir, 'brand/deadlock-emblem-working.png');
await sharp(emblemSrc).png().toFile(emblemWorkingPng);

const faviconWorkingPng = path.join(publicDir, 'brand/deadlock-favicon-working.png');
await sharp(faviconSrc).png().toFile(faviconWorkingPng);

/** Single Deadlock icon set — no duplicate android-chrome / legacy game files. */
const sizes = [
  ['favicon-16.png', 16],
  ['favicon-32.png', 32],
  ['apple-touch-icon.png', 180],
  ['favicon-192.png', 192],
  ['favicon-512.png', 512],
];

const emblemBrand = await loadBrandRaster(emblemWorkingPng);
const faviconBrand = await loadBrandRaster(faviconWorkingPng);

const brandImageDir = path.join(publicDir, 'images/brand');
mkdirSync(brandImageDir, { recursive: true });
await emblemBrand.clone().png().toFile(path.join(brandImageDir, 'deadlock-mark.png'));
await emblemBrand
  .clone()
  .webp({ lossless: true, alphaQuality: 100 })
  .toFile(path.join(brandImageDir, 'deadlock-mark.webp'));
console.log('Wrote public/images/brand/deadlock-mark.{png,webp} (navbar emblem)');

if (wordmarkSrc) {
  const wordmarkWorking = await sharp(wordmarkSrc).png().toBuffer();
  const wordmarkBrand = await loadBrandRaster(wordmarkWorking);
  const meta = await wordmarkBrand.metadata();
  await wordmarkBrand.clone().png().toFile(path.join(brandImageDir, 'deadlock-wordmark.png'));
  await wordmarkBrand
    .clone()
    .webp({ lossless: true, alphaQuality: 100 })
    .toFile(path.join(brandImageDir, 'deadlock-wordmark.webp'));
  const aspect = meta.width && meta.height ? meta.width / meta.height : 16 / 9;
  writeFileSync(
    path.join(brandImageDir, 'deadlock-wordmark-meta.json'),
    JSON.stringify({ width: meta.width, height: meta.height, aspect }, null, 2),
  );
  console.log('Wrote public/images/brand/deadlock-wordmark.{png,webp}');
}

/** Square tab icons — MW mark centered with light inset. */
async function emblemIconPng(size, padRatio = 0.06) {
  const pad = Math.max(1, Math.round(size * padRatio));
  const inner = size - pad * 2;
  return faviconBrand
    .clone()
    .resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({
      top: pad,
      bottom: pad,
      left: pad,
      right: pad,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();
}

for (const [name, size] of sizes) {
  const buf = await emblemIconPng(size);
  writeFileSync(path.join(publicDir, name), buf);
}

function pngToIco(pngBuffers) {
  const count = pngBuffers.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(count, 4);

  let offset = 6 + count * 16;
  const entries = [];
  for (const png of pngBuffers) {
    const w = png.readUInt32BE(16);
    const h = png.readUInt32BE(20);
    const meta = Buffer.alloc(16);
    meta[0] = w >= 256 ? 0 : w;
    meta[1] = h >= 256 ? 0 : h;
    meta.writeUInt16LE(1, 4);
    meta.writeUInt16LE(32, 6);
    meta.writeUInt32LE(png.length, 8);
    meta.writeUInt32LE(offset, 12);
    entries.push(meta);
    offset += png.length;
  }

  return Buffer.concat([header, ...entries, ...pngBuffers]);
}

const p16 = await emblemIconPng(16, 0.1);
const p32 = await emblemIconPng(32, 0.09);
const p48 = await emblemIconPng(48, 0.08);
writeFileSync(path.join(publicDir, 'favicon.ico'), pngToIco([p16, p32, p48]));

const png128 = (await emblemIconPng(128, 0.08)).toString('base64');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img" aria-label="Deadlock Cheats">
  <image href="data:image/png;base64,${png128}" width="128" height="128"/>
</svg>
`;
writeFileSync(path.join(publicDir, 'favicon.svg'), svg);
writeFileSync(path.join(publicDir, 'favicon.png'), readFileSync(path.join(publicDir, 'favicon-32.png')));

const legacyPublicIcons = [
  'android-chrome-192.png',
  'android-chrome-512.png',
  'favicon.ico.png',
  'logo.png',
];

for (const name of legacyPublicIcons) {
  const file = path.join(publicDir, name);
  if (existsSync(file)) {
    unlinkSync(file);
    console.log('Removed legacy icon', name);
  }
}

if (navSrc && existsSync(navSrc)) {
  const navBrand =
    path.resolve(navSrc) === path.resolve(emblemWorkingPng)
      ? emblemBrand
      : await loadBrandRaster(await sharp(navSrc).png().toBuffer());

  async function writeNavMark(name, heightPx) {
    await navBrand
      .clone()
      .resize({ height: heightPx, fit: 'inside' })
      .png()
      .toFile(path.join(publicDir, 'brand', name));
  }

  await writeNavMark('deadlock-nav-mark.png', 44);
  await writeNavMark('deadlock-nav-mark@2x.png', 88);
  await navBrand
    .clone()
    .resize({ height: 72, fit: 'inside' })
    .png()
    .toFile(path.join(publicDir, 'brand/deadlock-nav-wordmark.png'));
  console.log('Navbar mark generated from', path.relative(root, navSrc));
} else {
  console.warn('No navbar mark source — add public/brand/deadlock-mark-source.png');
}

console.log('Tab favicons generated from', path.relative(root, faviconSrc));
