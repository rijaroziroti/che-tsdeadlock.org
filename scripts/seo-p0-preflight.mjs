/**
 * P0 launch checklist: verification env, build integrations, post-deploy steps.
 * Run: npm run seo:p0
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { loadDotEnv } from './load-dotenv.mjs';

loadDotEnv();

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOC = 'docs/SITEMAP-AND-VERIFICATION.md';
const SITEMAP = 'https://cheatsdeadlock.org/sitemap-index.xml';

const google = process.env.PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
const bing = process.env.PUBLIC_BING_SITE_VERIFICATION?.trim();
const ga = process.env.PUBLIC_GA_MEASUREMENT_ID?.trim();
const gaOk = Boolean(ga && /^G-[A-Z0-9]+$/i.test(ga));

const missing = [];
if (!google) missing.push('PUBLIC_GOOGLE_SITE_VERIFICATION (GSC HTML tag content)');
if (!bing) missing.push('PUBLIC_BING_SITE_VERIFICATION (Bing msvalidate.01 content)');
if (!gaOk) missing.push('PUBLIC_GA_MEASUREMENT_ID (GA4 G-XXXXXXXXXX)');

console.log('SEO P0 preflight — cheatsdeadlock.org\n');

if (missing.length) {
  console.log('Blockers — set in Cloudflare Build env and/or config/seo.local.env (see config/seo.local.env.example):');
  for (const item of missing) console.log(`  • ${item}`);
  console.log(`\nGuide: ${DOC}`);
  console.log('\nAfter values are set:');
  console.log('  1. npm run build:lean');
  console.log('  2. npm run verify:integrations');
  console.log('  3. Deploy Worker');
  console.log(`  4. GSC + Bing: verify property → submit sitemap ${SITEMAP}`);
  console.log('  5. npm run seo:postdeploy');
  console.log('  6. npm run seo:smoke');
  process.exit(1);
}

console.log('Build-time env: GSC, Bing, and GA4 look configured.\n');

const distIndex = path.join(ROOT, 'dist', 'index.html');
if (!fs.existsSync(distIndex)) {
  console.log('dist/index.html missing — run: npm run build:lean');
  console.log('Then re-run: npm run seo:p0\n');
  process.exit(1);
}

const verify = spawnSync(process.execPath, ['scripts/verify-build-integrations.mjs'], {
  cwd: ROOT,
  stdio: 'inherit',
  env: process.env,
});

if (verify.status !== 0) {
  console.log('\nFix integration output above, rebuild, and re-run seo:p0.');
  process.exit(verify.status ?? 1);
}

console.log('\nNext (manual, in browser):');
console.log('  • Deploy if this build is not live yet');
console.log('  • Google Search Console → Verify → Sitemaps → ' + SITEMAP);
console.log('  • Bing Webmaster Tools → Verify → same sitemap');
console.log('  • npm run seo:postdeploy  (IndexNow strict after Bing verify)');
console.log('  • npm run seo:smoke');