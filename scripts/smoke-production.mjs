/**
 * Post-deploy smoke tests for cheatsdeadlock.org (DNS must resolve from this runner).
 */
import { loadDotEnv } from './load-dotenv.mjs';
import { resolveIndexNowKey } from './resolve-indexnow-key.mjs';

loadDotEnv();

const origin = (process.env.SITE_ORIGIN || 'https://cheatsdeadlock.org').replace(/\/$/, '');
const key = resolveIndexNowKey();

const failures = [];

async function headOrGet(url, method = 'GET') {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const res = await fetch(url, { method, redirect: 'manual', signal: controller.signal });
    clearTimeout(timeout);
    return res;
  } catch (err) {
    clearTimeout(timeout);
    throw err;
  }
}

try {
  const home = await headOrGet(`${origin}/`);
  if (home.status !== 200) {
    failures.push(`Home ${origin}/ returned HTTP ${home.status}`);
  } else {
    const html = await home.text();
    if (!html.includes(`rel="canonical" href="${origin}/"`)) {
      failures.push(`Home canonical missing or wrong (expected ${origin}/)`);
    }
  }
} catch (err) {
  failures.push(`Home unreachable: ${err instanceof Error ? err.message : err}`);
}

if (key) {
  try {
    const keyRes = await headOrGet(`${origin}/${key}.txt`);
    if (keyRes.status !== 200) {
      failures.push(`IndexNow key file HTTP ${keyRes.status}`);
    } else {
      const body = (await keyRes.text()).trim();
      if (body !== key) failures.push('IndexNow key file body mismatch');
    }
  } catch (err) {
    failures.push(`IndexNow key URL unreachable: ${err instanceof Error ? err.message : err}`);
  }
}

for (const [label, url] of [
  ['HTTPS apex', 'https://cheatsdeadlock.org/'],
  ['HTTPS www', 'https://www.cheatsdeadlock.org/'],
]) {
  try {
    const res = await headOrGet(url, 'HEAD');
    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get('location') || '';
      if (!loc.startsWith('https://cheatsdeadlock.org')) {
        failures.push(`${label}: redirect ${res.status} → ${loc} (expected https://cheatsdeadlock.org/)`);
      }
    } else if (label === 'HTTPS www' && res.status === 200) {
      failures.push(`${label}: expected 301 to apex, got 200`);
    }
  } catch (err) {
    failures.push(`${label}: ${err instanceof Error ? err.message : err}`);
  }
}

if (failures.length) {
  console.error('smoke-production: FAILED');
  for (const f of failures) console.error('  -', f);
  process.exit(1);
}

console.log(`smoke-production: OK (${origin})`);