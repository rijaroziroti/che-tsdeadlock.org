import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const SKIP_DIRS = new Set(['node_modules', '.git', '_source_repo', 'dist', '.astro']);
const SKIP_FILES = new Set(['convert-to-deadlock.mjs', 'deadlock-cleanup-pass2.mjs']);

const TEXT_EXT = new Set([
  '.ts', '.tsx', '.js', '.mjs', '.cjs', '.astro', '.css', '.html', '.md', '.txt', '.json',
  '.toml', '.svg', '.xml', '.csv', '.example',
]);

function walk(dir, onFile) {
  for (const name of fs.readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full, onFile);
    else onFile(full);
  }
}

function transform(content) {
  let out = content;
  const pairs = [
    ['Deadlock_CHECKOUT_URL', 'DEADLOCK_CHECKOUT_URL'],
    ['buymw4cheats', 'cheatsdeadlock'],
    ["checkoutPath('mw4')", "checkoutPath('deadlock')"],
    ['checkoutPath("mw4")', 'checkoutPath("deadlock")'],
    ['checkoutRedirectPath(product: CheckoutProduct = \'mw4\')', "checkoutRedirectPath(product: CheckoutProduct = 'deadlock')"],
    ['checkoutPath(product: CheckoutProduct = \'mw4\')', "checkoutPath(product: CheckoutProduct = 'deadlock')"],
    ['checkoutExternalUrl(product: CheckoutProduct = \'mw4\')', "checkoutExternalUrl(product: CheckoutProduct = 'deadlock')"],
    ['checkoutPath(\'mw4\')', "checkoutPath('deadlock')"],
    ['mw4: Deadlock_CHECKOUT_URL', 'deadlock: DEADLOCK_CHECKOUT_URL'],
    ['mw4: DEADLOCK_CHECKOUT_URL', 'deadlock: DEADLOCK_CHECKOUT_URL'],
    ["mw4: 'mw4'", "deadlock: 'deadlock'"],
    ['CHECKOUT_SLUGS: Record<CheckoutProduct, string> = {\n  mw4: \'mw4\'', "CHECKOUT_SLUGS: Record<CheckoutProduct, string> = {\n  deadlock: 'deadlock'"],
    ['%2Fproducts%2Fmw4&', '%2Fproducts%2Fdeadlock&'],
    ['%2Fproducts%2Fmw4\'', '%2Fproducts%2Fdeadlock\''],
    ['mw4SystemRequirements', 'deadlockSystemRequirements'],
    ["|| 'mw4-cheats'", "|| 'deadlock-cheats'"],
    ['forum/best-mw4-maps-for-beginners', 'forum/best-deadlock-maps-for-beginners'],
    ['slug: \'mw4-', "slug: 'deadlock-"],
    ['slug: "mw4-', 'slug: "deadlock-'],
    ["author: 'mw4_", "author: 'dl_"],
    ['recoil mw4', 'recoil control Deadlock'],
    ['m4 spray', 'hero weapon spray'],
    ['obs safe cod4', 'obs safe Deadlock'],
    ['new_mw4_acct', 'new_deadlock_acct'],
    ['/go/hunger', '/go/deadlock'],
    ['%2Fproducts%2Fhunger', '%2Fproducts%2Fdeadlock'],
    ['/products/hunger', '/products/deadlock'],
  ];
  for (const [a, b] of pairs) out = out.split(a).join(b);

  out = out.replace(/\bcod4\b/gi, 'deadlock');
  out = out.replace(/\bmw4\b/gi, 'deadlock');
  out = out.replace(/\biw3(mp)?\b/gi, 'deadlock');
  out = out.replace(/punkbuster/gi, 'VAC');
  out = out.replace(/\bpromod\b/gi, 'ranked');
  out = out.replace(/Warzone/gi, 'Deadlock');
  out = out.replace(/Domination/gi, 'objective lanes');
  out = out.replace(/Team Deathmatch/gi, 'team clash');
  out = out.replace(/Free-for-All/gi, 'solo queue');
  out = out.replace(/2007/g, '2025');
  out = out.replace(/buy mw4 hacks/gi, 'buy Deadlock hacks');
  out = out.replace(/mw4 aimbot buy/gi, 'Deadlock aimbot buy');

  return out;
}

let n = 0;
walk(ROOT, (file) => {
  const base = path.basename(file);
  if (SKIP_FILES.has(base)) return;
  const ext = path.extname(file).toLowerCase();
  if (!TEXT_EXT.has(ext) && base !== '_redirects') return;
  const raw = fs.readFileSync(file, 'utf8');
  const next = transform(raw);
  if (next !== raw) {
    fs.writeFileSync(file, next, 'utf8');
    n++;
  }
});

console.log(`Pass 2: ${n} files updated`);