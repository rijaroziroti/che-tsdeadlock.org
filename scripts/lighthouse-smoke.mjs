/**
 * Optional SEO category smoke on built home page (requires Chrome/Chromium).
 * Run after: npm run build:lean
 * Usage: npm run seo:lighthouse
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const indexHtml = path.join(root, 'dist', 'index.html');

if (!fs.existsSync(indexHtml)) {
  console.error('dist/index.html missing — run npm run build:lean first.');
  process.exit(1);
}

const target = `file:///${indexHtml.replace(/\\/g, '/')}`;
const result = spawnSync(
  'npx',
  [
    'lighthouse',
    target,
    '--only-categories=seo',
    '--quiet',
    '--chrome-flags=--headless=new',
    '--output=json',
    '--output-path=stdout',
  ],
  { encoding: 'utf8', shell: true, maxBuffer: 10 * 1024 * 1024 },
);

if (result.error?.code === 'ENOENT') {
  console.warn('lighthouse CLI unavailable — skip or install: npm i -D lighthouse');
  process.exit(0);
}

if (result.status !== 0) {
  console.error(result.stderr || result.stdout || 'lighthouse failed');
  process.exit(result.status ?? 1);
}

try {
  const json = JSON.parse(result.stdout);
  const score = Math.round((json.categories?.seo?.score ?? 0) * 100);
  console.log(`Lighthouse SEO score (home): ${score}/100`);
  if (score < 90) {
    console.warn('SEO score below 90 — review Lighthouse report locally.');
    process.exit(1);
  }
} catch {
  console.log('Lighthouse finished (parse skipped).');
}