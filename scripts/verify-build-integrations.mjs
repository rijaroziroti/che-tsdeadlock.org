/**
 * After astro build: confirm PUBLIC_* verification + GA are baked into dist HTML.
 * Run in Cloudflare Builds when env vars are set (fails if vars present but meta missing).
 */
import fs from 'node:fs';
import path from 'node:path';
import { loadDotEnv } from './load-dotenv.mjs';

loadDotEnv();

const root = process.cwd();
const dist = path.join(root, 'dist');

function readHtml(rel) {
  const file = path.join(dist, rel);
  if (!fs.existsSync(file)) return '';
  return fs.readFileSync(file, 'utf8');
}

const home = readHtml('index.html');
const sample = readHtml('blog/use-codes/index.html') || readHtml('faq/index.html');

const errors = [];
const google = process.env.PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
const bing = process.env.PUBLIC_BING_SITE_VERIFICATION?.trim();
const ga = process.env.PUBLIC_GA_MEASUREMENT_ID?.trim();

if (google) {
  const needle = `name="google-site-verification" content="${google}"`;
  if (!home.includes(needle) && !home.includes(google)) {
    errors.push(`Missing google-site-verification in dist/index.html (expected content="${google}")`);
  }
  if (sample && !sample.includes(google)) {
    errors.push(`Missing google-site-verification on sample inner page`);
  }
}

if (bing) {
  const needle = `name="msvalidate.01" content="${bing}"`;
  if (!home.includes(needle) && !home.includes(bing)) {
    errors.push(`Missing msvalidate.01 in dist/index.html`);
  }
}

if (ga && /^G-[A-Z0-9]+$/i.test(ga)) {
  if (!home.includes('googletagmanager.com/gtag/js') && !home.includes(ga)) {
    errors.push(`GA4 ID set (${ga}) but gtag snippet missing from dist/index.html — use Build env PUBLIC_GA_MEASUREMENT_ID`);
  }
} else if (ga) {
  errors.push(`PUBLIC_GA_MEASUREMENT_ID looks invalid (want G-XXXXXXXX): "${ga}"`);
}

if (errors.length) {
  console.error('verify-build-integrations: FAILED');
  for (const e of errors) console.error('  -', e);
  process.exit(1);
}

if (google || bing || (ga && /^G-/i.test(ga))) {
  console.log('verify-build-integrations: OK (verification/GA present in built HTML)');
} else {
  console.log(
    'verify-build-integrations: skipped (no PUBLIC_GOOGLE_SITE_VERIFICATION, PUBLIC_BING_SITE_VERIFICATION, or valid PUBLIC_GA_MEASUREMENT_ID in env)',
  );
}