/**
 * Create config/seo.local.env from config/seo.local.env.example when missing.
 * Paste GSC, Bing, and GA4 values locally (gitignored); mirror the same keys in Cloudflare Build variables.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const target = path.join(root, 'config', 'seo.local.env');
const example = path.join(root, 'config', 'seo.local.env.example');

if (fs.existsSync(target)) {
  console.log('config/seo.local.env already exists — edit it with your verification tokens and GA4 ID.');
  process.exit(0);
}

if (!fs.existsSync(example)) {
  console.error('Missing config/seo.local.env.example');
  process.exit(1);
}

fs.copyFileSync(example, target);
console.log('Created config/seo.local.env from example.');
console.log('Fill in PUBLIC_GOOGLE_SITE_VERIFICATION, PUBLIC_BING_SITE_VERIFICATION, PUBLIC_GA_MEASUREMENT_ID.');
console.log('Then: npm run build:lean, npm run verify:integrations, deploy, verify in GSC/Bing UIs, npm run seo:postdeploy');