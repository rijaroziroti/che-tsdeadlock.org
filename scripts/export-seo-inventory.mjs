/**
 * Export all route SEO (core, blog, forum) to CSV for spreadsheet tracking.
 * Run: node scripts/export-seo-inventory.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseSeoFromTs } from './parse-page-seo.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'docs', 'seo-inventory.csv');

function escapeCsv(value) {
  const s = String(value ?? '');
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

function primaryKeywords(title, h1) {
  const combined = `${title} ${h1}`.toLowerCase();
  const terms = [
    'deadlock cheats',
    'Deadlock cheats',
    'esp',
    'aimbot',
    'wallhack',
    'radar',
    'lite',
    'pro',
    'hwid',
    'dma',
    'triggerbot',
    'VAC',
    'vac',
    'Steam',
    'loader',
  ];
  return terms.filter((t) => combined.includes(t.replace(' ', '')) || combined.includes(t)).join('; ');
}

const rows = [];
const sourceCore = parseSeoFromTs('src/config/pageSeo.ts');
const sourceBlog = parseSeoFromTs('src/config/pageSeoBlog.ts');

for (const row of sourceCore) rows.push({ ...row, source: 'core' });
for (const row of sourceBlog) rows.push({ ...row, source: 'blog' });

const sourceForum = parseSeoFromTs('src/config/pageSeoForum.ts');
for (const row of sourceForum) rows.push({ ...row, source: 'forum' });

rows.sort((a, b) => a.route.localeCompare(b.route));

const header = [
  'route',
  'source',
  'title',
  'title_len',
  'description',
  'desc_len',
  'h1',
  'keyword_hints',
];
const lines = [header.join(',')];
for (const r of rows) {
  lines.push(
    [
      escapeCsv(r.route),
      escapeCsv(r.source),
      escapeCsv(r.title),
      String(r.title.length),
      escapeCsv(r.description),
      String(r.description.length),
      escapeCsv(r.h1),
      escapeCsv(primaryKeywords(r.title, r.h1)),
    ].join(','),
  );
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, `${lines.join('\n')}\n`, 'utf8');
console.log(`Wrote ${rows.length} routes → ${OUT}`);