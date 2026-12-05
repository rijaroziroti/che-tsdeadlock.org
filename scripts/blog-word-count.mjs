import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const postsText = fs.readFileSync(path.join(ROOT, 'src/data/blog/posts.ts'), 'utf8');

function wordsInBody(slug) {
  const re = new RegExp(`slug:\\s*["']${slug.replace(/-/g, '\\-')}["'][\\s\\S]*?body:\\s*\\[([\\s\\S]*?)\\n\\s*\\],\\n`, 'm');
  const m = postsText.match(re);
  if (!m) return 0;
  const block = m[1];
  const texts = [...block.matchAll(/text:\\s*['"]([^'"]+)['"]/g), ...block.matchAll(/text:\\s*`([^`]+)`/g)].map((x) => x[1]);
  const items = [...block.matchAll(/items:\\s*\\[([\s\S]*?)\\]/g)].flatMap((x) =>
    [...x[1].matchAll(/["']([^"']+)["']/g)].map((i) => i[1]),
  );
  const rows = [...block.matchAll(/rows:\\s*\\[[\s\S]*?\\]/g)];
  let rowText = '';
  for (const r of rows) rowText += r[0];
  const all = [...texts, ...items, rowText].join(' ');
  return all.split(/\s+/).filter(Boolean).length;
}

const slugs = [...postsText.matchAll(/slug:\s*["']([\w-]+)["']/g)].map((m) => m[1]);
const times = {};
for (const m of postsText.matchAll(/slug:\s*["']([\w-]+)["'][\s\S]*?readTime:\s*["'](\d+)/g)) {
  times[m[1]] = Number(m[2]);
}

for (const slug of slugs) {
  const min = times[slug] ?? 5;
  const target = Math.round(min * 120);
  const w = wordsInBody(slug);
  console.log(`${slug}\t${min}min\ttarget~${target}\tcurrent~${w}\tneed~${Math.max(0, target - w)}`);
}