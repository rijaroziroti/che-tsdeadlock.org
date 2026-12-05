/**
 * IndexNow helpers — preflight key file, multi-engine POST, bootstrap GET.
 */
import fs from 'node:fs';
import path from 'node:path';

export const INDEXNOW_ENDPOINTS = [
  { name: 'Bing', url: 'https://www.bing.com/indexnow' },
  { name: 'IndexNow', url: 'https://api.indexnow.org/indexnow' },
  { name: 'Yandex', url: 'https://yandex.com/indexnow' },
];

export function collectSitemapUrls(distDir, limit = 10000) {
  const childSitemaps = ['sitemap-pages.xml', 'sitemap-blog.xml', 'sitemap-forum.xml'];
  const urlList = [];
  for (const name of childSitemaps) {
    const filePath = path.join(distDir, name);
    if (!fs.existsSync(filePath)) continue;
    const xml = fs.readFileSync(filePath, 'utf8');
    for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      urlList.push(match[1]);
    }
  }
  return [...new Set(urlList)].slice(0, limit);
}

export async function preflightKeyFile(origin, key) {
  const keyUrl = `${origin.replace(/\/$/, '')}/${key}.txt`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const res = await fetch(keyUrl, { signal: controller.signal });
    const body = (await res.text()).trim();
    clearTimeout(timeout);
    const ok = res.status === 200 && body === key;
    return { ok, keyUrl, status: res.status, bodyPreview: body.slice(0, 80) };
  } catch (err) {
    clearTimeout(timeout);
    return {
      ok: false,
      keyUrl,
      status: 0,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

export async function bootstrapIndexNowGet(endpoint, url, key, keyLocation) {
  const params = new URLSearchParams({ url, key });
  if (keyLocation) params.set('keyLocation', keyLocation);
  const target = `${endpoint}?${params.toString()}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);
  try {
    const res = await fetch(target, { method: 'GET', signal: controller.signal });
    clearTimeout(timeout);
    const body = await res.text();
    return { status: res.status, body: body.slice(0, 300) };
  } catch (err) {
    clearTimeout(timeout);
    return { status: 0, body: err instanceof Error ? err.message : String(err) };
  }
}

export async function postIndexNowBatch(endpoint, payload) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 120000);
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    clearTimeout(timeout);
    const body = await res.text();
    return { status: res.status, body: body.slice(0, 400) };
  } catch (err) {
    clearTimeout(timeout);
    return { status: 0, body: err instanceof Error ? err.message : String(err) };
  }
}

/** 200 accepted; 202 key verification pending (first submission). */
export function indexNowHttpOk(status) {
  return status === 200 || status === 202;
}