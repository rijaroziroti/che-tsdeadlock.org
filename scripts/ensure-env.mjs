import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const envPath = path.join(root, '.env');
const examplePath = path.join(root, '.env.example');

if (fs.existsSync(envPath)) {
  console.log('.env already exists — no changes.');
  process.exit(0);
}

const key = crypto.randomBytes(16).toString('hex');
const template = fs.existsSync(examplePath)
  ? fs.readFileSync(examplePath, 'utf8')
  : '';
const body =
  template.trim() +
  `\n\nSITE_ORIGIN=https://cheatsdeadlock.org\nSITEMAP_ORIGIN=https://cheatsdeadlock.org\n# INDEXNOW_KEY optional — lean builds use config/indexnow-key.txt\nINDEXNOW_KEY=${key}\nINDEXNOW_HOST=cheatsdeadlock.org\n# Real GA4 ID only (placeholder values are ignored at build)\nPUBLIC_GA_MEASUREMENT_ID=\n`;

fs.writeFileSync(envPath, body, 'utf8');
console.log(`Created .env with INDEXNOW_KEY=${key}`);
console.log('Set PUBLIC_GA_MEASUREMENT_ID, PUBLIC_GOOGLE_SITE_VERIFICATION, PUBLIC_BING_SITE_VERIFICATION in .env + Cloudflare Build.');
console.log('Then run npm run seo:env to see what is still missing.');
console.log('IndexNow also works from committed config/indexnow-key.txt when env is unset.');