/**
 * Submit URLs via Bing Webmaster Tools API (200 after site is verified in Bing WT).
 * Generate API key: Bing Webmaster Tools → Settings → API Access.
 */
import fs from 'node:fs';
import path from 'node:path';
import { loadDotEnv } from './load-dotenv.mjs';
import { collectSitemapUrls } from './indexnow-submit.mjs';

loadDotEnv();

const apiKey = process.env.BING_WEBMASTER_API_KEY?.trim();
if (!apiKey) {
  console.log('bing-webmaster-submit: skipped (set BING_WEBMASTER_API_KEY from Bing WT → Settings → API Access).');
  process.exit(0);
}

const origin = (process.env.SITE_ORIGIN || 'https://cheatsdeadlock.org').replace(/\/$/, '');
const strict = process.env.BING_SUBMIT_STRICT === '1' || process.env.BING_SUBMIT_STRICT === 'true';
const dist = path.join(process.cwd(), 'dist');
const maxUrls = Number(process.env.BING_SUBMIT_MAX_URLS || 10);

const urls = collectSitemapUrls(dist, maxUrls);
if (urls.length === 0) {
  urls.push(`${origin}/`, `${origin}/products/deadlock-cheats/`, `${origin}/blog/`);
}

const endpoint = `https://ssl.bing.com/webmaster/api.svc/json/SubmitUrl?apikey=${encodeURIComponent(apiKey)}`;
let ok = 0;
let failed = 0;

for (const pageUrl of urls.slice(0, maxUrls)) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25000);
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ siteUrl: origin, url: pageUrl }),
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (res.ok) {
      ok += 1;
      console.log(`bing-webmaster-submit: OK ${pageUrl} (HTTP ${res.status})`);
    } else {
      failed += 1;
      const text = (await res.text()).slice(0, 200);
      console.warn(`bing-webmaster-submit: HTTP ${res.status} for ${pageUrl}: ${text}`);
    }
  } catch (err) {
    clearTimeout(timeout);
    failed += 1;
    console.warn(`bing-webmaster-submit: error ${pageUrl}: ${err instanceof Error ? err.message : err}`);
  }
}

if (ok === 0 && failed > 0) {
  console.log('bing-webmaster-submit: verify https://cheatsdeadlock.org/ in Bing Webmaster Tools first, then retry.');
  if (strict) process.exit(1);
}
console.log(`bing-webmaster-submit: submitted ${ok}/${urls.length} URL(s).`);
process.exit(strict && failed > 0 ? 1 : 0);