import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const forumText = fs.readFileSync(path.join(ROOT, 'src/data/forum.ts'), 'utf8');
const seoText = fs.readFileSync(path.join(ROOT, 'src/config/pageSeoForum.ts'), 'utf8');

const existing = new Set(
  [...seoText.matchAll(/'\/forum\/([\w-]+)\//g)].map((m) => m[1]),
);

const titleMax = 60;
const descMax = 150;

const titleBySlug = new Map();
for (const m of forumText.matchAll(
  /slug:\s*['"]([\w-]+)['"][\s\S]*?title:\s*['"]([^'"]+)['"]/g,
)) {
  if (!titleBySlug.has(m[1])) titleBySlug.set(m[1], m[2]);
}

const entries = [];
for (const [slug, title] of titleBySlug) {
  if (existing.has(slug)) continue;
  const h1 = title.length > 100 ? `${title.slice(0, 97)}…` : title;
  const short = title.replace(/\?/g, '').slice(0, 38).trim();
  let seoTitle = `${short} | Deadlock Forum`;
  if (seoTitle.length > titleMax) seoTitle = `${short.slice(0, titleMax - 18).trim()} | Forum`;
  let desc = `Thread on ${short}. More detail on the cheatsdeadlock.org blog linked from the guide team reply.`;
  if (desc.length > descMax) {
    desc = `Deadlock forum thread: ${short}. See the site blog for setup, buy help, and patch-day tips.`;
  }
  if (desc.length > descMax) desc = desc.slice(0, descMax - 1) + '…';
  entries.push({ slug, seoTitle, desc, h1 });
}

entries.sort((a, b) => a.slug.localeCompare(b.slug));
let out = '';
for (const e of entries) {
  const esc = (s) => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  out += `  '/forum/${e.slug}/': {\n`;
  out += `    title: '${esc(e.seoTitle)}',\n`;
  out += `    description:\n`;
  out += `      '${esc(e.desc)}',\n`;
  out += `    h1: '${esc(e.h1)}',\n`;
  out += `  },\n`;
}
console.log(`// ${entries.length} new entries\n`);
console.log(out);