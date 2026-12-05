import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const removed = new Set([
  'admin-official',
  'after-patch',
  'aim-smooth',
  'choose-tier',
  'esp-include',
  'esp-setup',
  'ext-loader',
  'f1-console',
  'fov-settings',
  'hwid-check',
  'lite-or-pro',
  'lite-pro',
  'pre-install',
  'recoil-drill',
  'security-init',
  'skin-info',
  'stream-check',
  'strafe-safe',
  'strafe-server',
]);

const seoPath = path.join(ROOT, 'src/config/pageSeoForum.ts');
let seo = fs.readFileSync(seoPath, 'utf8');

for (const slug of removed) {
  const re = new RegExp(`\\n  '/forum/${slug}/': \\{[\\s\\S]*?\\n  \\},`, 'g');
  seo = seo.replace(re, '');
}

const appendPath = path.join(ROOT, 'scripts/_forum-seo-append.txt');
if (fs.existsSync(appendPath)) {
  const append = fs.readFileSync(appendPath, 'utf8');
  const body = append.replace(/^\/\/.*\n\n/, '');
  if (body.trim() && !seo.includes("'/forum/buy-features-access-delivery/'")) {
    seo = seo.replace(/\n\};\s*$/, `,\n${body.trim()}\n};\n`);
  }
}

fs.writeFileSync(seoPath, seo, 'utf8');
console.log('Merged forum SEO. Removed', removed.size, 'legacy slugs.');