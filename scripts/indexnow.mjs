import fs from 'node:fs';
import path from 'node:path';
import { loadDotEnv } from './load-dotenv.mjs';
import { resolveIndexNowKey } from './resolve-indexnow-key.mjs';
import {
  INDEXNOW_ENDPOINTS,
  bootstrapIndexNowGet,
  collectSitemapUrls,
  indexNowHttpOk,
  postIndexNowBatch,
  preflightKeyFile,
} from './indexnow-submit.mjs';

loadDotEnv();

const root = process.cwd();
const dist = path.join(root, 'dist');
const key = resolveIndexNowKey();
const host = process.env.INDEXNOW_HOST?.trim() || 'cheatsdeadlock.org';
const origin = (process.env.SITE_ORIGIN || `https://${host}`).replace(/\/$/, '');
const strict =
  process.env.INDEXNOW_STRICT === '1' ||
  process.env.INDEXNOW_STRICT === 'true' ||
  process.env.npm_lifecycle_event === 'seo:postdeploy';
const preflight =
  process.env.INDEXNOW_PREFLIGHT !== '0' &&
  (process.env.INDEXNOW_PREFLIGHT === '1' || strict || process.env.npm_lifecycle_event === 'seo:postdeploy');

if (!key) {
  console.log('IndexNow: skipped (set INDEXNOW_KEY in .env or add config/indexnow-key.txt).');
  process.exit(0);
}

const uniqueUrls = collectSitemapUrls(dist);

if (uniqueUrls.length === 0) {
  console.warn('IndexNow: no URLs found in child sitemaps.');
  process.exit(strict ? 1 : 0);
}

const keyFile = path.join(dist, `${key}.txt`);
fs.writeFileSync(keyFile, key, 'utf8');
const publicDir = path.join(root, 'public');
fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(path.join(publicDir, `${key}.txt`), key, 'utf8');

const keyLocation = `${origin}/${key}.txt`;
const bootstrapUrl = uniqueUrls[0] || `${origin}/`;

if (preflight) {
  const check = await preflightKeyFile(origin, key);
  if (!check.ok) {
    const detail = check.error
      ? `unreachable (${check.error})`
      : `HTTP ${check.status}, body mismatch`;
    console.log(`IndexNow: preflight failed for ${check.keyUrl} — ${detail}`);
    if (strict) {
      console.error('IndexNow: strict mode — deploy key file to production, then re-run npm run seo:postdeploy');
      process.exit(1);
    }
    console.log('IndexNow: skipping submission until key file is live (run npm run seo:postdeploy after deploy).');
    process.exit(0);
  }
  console.log(`IndexNow: preflight OK (${check.keyUrl})`);
}

const payload = {
  host,
  key,
  keyLocation,
  urlList: uniqueUrls,
};

/** Bootstrap with GET so Bing can verify the key (often returns 202 first). */
const bootstrap = await bootstrapIndexNowGet(INDEXNOW_ENDPOINTS[0].url, bootstrapUrl, key, keyLocation);
if (indexNowHttpOk(bootstrap.status)) {
  console.log(`IndexNow: bootstrap GET ${bootstrapUrl} → HTTP ${bootstrap.status}`);
} else {
  console.log(`IndexNow: bootstrap GET → HTTP ${bootstrap.status} (${bootstrap.body})`);
}

let anyOk = indexNowHttpOk(bootstrap.status);
const engines =
  process.env.INDEXNOW_ENGINES === 'bing'
    ? INDEXNOW_ENDPOINTS.slice(0, 1)
    : INDEXNOW_ENDPOINTS;

for (const { name, url } of engines) {
  const result = await postIndexNowBatch(url, payload);
  if (indexNowHttpOk(result.status)) {
    console.log(`IndexNow [${name}]: submitted ${uniqueUrls.length} URL(s) (HTTP ${result.status}).`);
    anyOk = true;
    continue;
  }

  if (result.status === 403 && result.body.includes('UserForbiddedToAccessSite')) {
    console.log(
      `IndexNow [${name}]: HTTP 403 UserForbiddedToAccessSite — Bing has not verified ${origin} yet.`,
    );
    console.log(
      `  Fix: Bing Webmaster Tools → add/verify site (meta PUBLIC_BING_SITE_VERIFICATION or key file ${keyLocation}), submit sitemap-index.xml, then npm run seo:postdeploy`,
    );
  } else {
    console.warn(`IndexNow [${name}]: HTTP ${result.status}: ${result.body}`);
  }
}

if (!anyOk) {
  console.log('IndexNow: tip — HTTP 202 on first GET means key verification pending; retry post-deploy.');
  console.log('IndexNow: alternative — set BING_WEBMASTER_API_KEY and run npm run bing:submit after Bing site verify.');
  if (strict) process.exit(1);
}

process.exit(0);