/**
 * Download Supabase Deadlock hero shots and emit 16:9 webp variants for the carousel.
 * Run: node scripts/sync-deadlock-hero-images.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const outDir = path.join(root, 'public', 'images', 'hero', 'carousel');
const widths = [512, 640, 960];

const SOURCES = [
  {
    name: 'deadlock-supabase-01',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/deadlock/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1796466224194-znmc3l-deadlock-2.webp',
  },
  {
    name: 'deadlock-supabase-02',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/deadlock/225f6a30-6122-4c29-9cf0-e9e2b7459c9b/1796466214024-bpxd8i-deadlock-1.webp',
  },
  {
    name: 'deadlock-supabase-03',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/deadlock/a9f4c0ff-33ca-4a16-975b-30648c04cb8c/1794507315495-12gb0g-ifzbcwz.webp',
  },
  {
    name: 'deadlock-supabase-04',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/deadlock/89ffd662-f17a-4470-ab15-e8c789401030/1794345133782-vlzutm-screenshot-2026-11-10-131025.webp',
  },
  {
    name: 'deadlock-supabase-05',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/deadlock/89ffd662-f17a-4470-ab15-e8c789401030/1794345123527-udkoun-byster-deadlock-s5.webp',
  },
  {
    name: 'deadlock-supabase-06',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/deadlock/89ffd662-f17a-4470-ab15-e8c789401030/1794345119137-p4op04-melonity-deadlock-s1.webp',
  },
  {
    name: 'deadlock-supabase-07',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/deadlock/89ffd662-f17a-4470-ab15-e8c789401030/1794345108064-olaawd-phoenix-deadlock-s4.webp',
  },
  {
    name: 'deadlock-supabase-08',
    url: 'https://ooszazcwzmwhitdxwtom.supabase.co/storage/v1/object/public/seo-media-library/deadlock/2087019d-3b86-4a40-8510-2340ba0cef61/1794290478591-qs7oci-phoenix-deadlock-s1.webp',
  },
];

fs.mkdirSync(outDir, { recursive: true });

for (const { name, url } of SOURCES) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed ${url}: ${res.status}`);
  const buffer = Buffer.from(await res.arrayBuffer());

  for (const width of widths) {
    const height = Math.round((width * 9) / 16);
    const output = path.join(outDir, width === 960 ? `${name}.webp` : `${name}-${width}.webp`);
    await sharp(buffer)
      .resize(width, height, { fit: 'cover', position: 'center' })
      .webp({ quality: 86, effort: 4 })
      .toFile(output);
    console.log(`Wrote ${path.relative(root, output)} (${width}x${height})`);
  }
  // Alias 960 as explicit -960 for srcset consistency
  const master = path.join(outDir, `${name}.webp`);
  const explicit960 = path.join(outDir, `${name}-960.webp`);
  if (fs.existsSync(master) && !fs.existsSync(explicit960)) {
    fs.copyFileSync(master, explicit960);
    console.log(`Wrote ${path.relative(root, explicit960)}`);
  }
}

console.log(`Synced ${SOURCES.length} Deadlock hero images to ${path.relative(root, outDir)}`);