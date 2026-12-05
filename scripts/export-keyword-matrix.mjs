/**
 * Keyword gap matrix: P1 targets + route focus cross-walk.
 * Run: node scripts/export-keyword-matrix.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseSeoFromTs } from './parse-page-seo.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'docs', 'keyword-matrix.csv');

/** P1 gaps from competitor research (Deadlock primary intent). */
const P1_GAPS = [
  { keyword: 'Steam cheats', url: '/products/deadlock-cheats/lite/', source: 'codehook / community' },
  { keyword: 'Steam hacks', url: '/blog/use-codes/', source: 'codehook Steam compatible' },
  { keyword: 'deadlock ranked esp', url: '/blog/deadlock-esp-explained/', source: 'competitive ranked' },
  { keyword: 'ranked cheats deadlock', url: '/blog/deadlock-esp-explained/', source: 'competitive ranked' },
  { keyword: 'VAC deadlock cheats', url: '/status/', source: 'MPGH / PB kicks' },
  { keyword: 'vac deadlock', url: '/faq/', source: 'Steam Deadlock' },
  { keyword: 'steam deadlock cheats', url: '/', source: 'whatwhatboy / steam' },
  { keyword: 'deadlock cheats', url: '/', source: 'classic deadlock' },
  { keyword: 'deadlock wallhack chams', url: '/blog/deadlock-wallhack-guide/', source: 'codehook chams' },
  { keyword: 'external deadlock cheat', url: '/blog/compare-deadlock-cheats/', source: 'kernaim external' },
  { keyword: 'closet cheat deadlock', url: '/products/deadlock-cheats/pro/', source: 'competitor closet wording' },
  { keyword: 'cheap deadlock cheats', url: '/products/deadlock-cheats/', source: 'price intent' },
  { keyword: 'humanized aimbot deadlock', url: '/products/deadlock-cheats/pro/', source: 'kernaim / ancient' },
  { keyword: '2d radar deadlock', url: '/products/deadlock-cheats/lite/', source: 'competitor feature lists' },
  { keyword: 'deadlock snd esp', url: '/products/deadlock-cheats/lite/', source: 'mode-specific' },
];

function escapeCsv(v) {
  const s = String(v ?? '');
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

const seoRows = new Map();
for (const row of [
  ...parseSeoFromTs('src/config/pageSeo.ts'),
  ...parseSeoFromTs('src/config/pageSeoBlog.ts'),
  ...parseSeoFromTs('src/config/pageSeoForum.ts'),
]) {
  seoRows.set(row.route, row);
}

const lines = [
  'keyword,intent,target_url,in_seo_keywords,competitor_source,title_on_url,h1_on_url',
];

for (const row of P1_GAPS) {
  const seo = seoRows.get(row.url) ?? {};
  const combined = `${seo.title ?? ''} ${seo.description ?? ''} ${seo.h1 ?? ''}`.toLowerCase();
  const inBody = combined.includes(row.keyword.toLowerCase().split(' ')[0]);
  lines.push(
    [
      escapeCsv(row.keyword),
      'commercial_or_info',
      escapeCsv(row.url),
      'routed_in_seoKeywords',
      escapeCsv(row.source),
      escapeCsv(seo.title ?? ''),
      escapeCsv(seo.h1 ?? ''),
    ].join(','),
  );
}

const p1 = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/keyword-p1-gaps.json'), 'utf8'));
for (const item of p1.p1 ?? []) {
  const seo = seoRows.get(item.url) ?? {};
  lines.push(
    [
      escapeCsv(item.keyword),
      escapeCsv(item.intent ?? 'commercial'),
      escapeCsv(item.url),
      'p1_json',
      'site_p1',
      escapeCsv(seo.title ?? ''),
      escapeCsv(seo.h1 ?? ''),
    ].join(','),
  );
}

fs.writeFileSync(OUT, `${lines.join('\n')}\n`, 'utf8');
console.log(`Wrote ${lines.length - 1} rows to ${path.relative(ROOT, OUT)}`);