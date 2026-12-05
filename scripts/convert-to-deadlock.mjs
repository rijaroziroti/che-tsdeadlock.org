/**
 * One-time rebrand: buymw4cheats.org (CoD4/MW4) → cheatsdeadlock.org (Deadlock).
 * Run from repo root: node scripts/convert-to-deadlock.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');

const SKIP_DIRS = new Set(['node_modules', '.git', '_source_repo', 'dist', '.astro']);

const TEXT_EXT = new Set([
  '.ts', '.tsx', '.js', '.mjs', '.cjs', '.astro', '.css', '.html', '.md', '.txt', '.json',
  '.toml', '.svg', '.xml', '.csv', '.example', '.env',
]);

/** Applied in order — longer / more specific strings first where noted. */
const REPLACEMENTS = [
  ['buymw4cheats.org', 'cheatsdeadlock.org'],
  ['buymw4cheats-forum-vote:', 'cheatsdeadlock-forum-vote:'],
  ['buymw4cheats-org', 'cheatsdeadlock-org'],
  ['/products/mw4-cheats/', '/products/deadlock-cheats/'],
  ['products/mw4-cheats', 'products/deadlock-cheats'],
  ['/go/mw4/', '/go/deadlock/'],
  ['/go/mw4', '/go/deadlock'],
  ['blog/compare-mw4-cheats', 'blog/compare-deadlock-cheats'],
  ['blog/mw4-cheats-features', 'blog/deadlock-cheats-features'],
  ['blog/mw4-esp-explained', 'blog/deadlock-esp-explained'],
  ['blog/mw4-wallhack-guide', 'blog/deadlock-wallhack-guide'],
  ['blog/mw4-modes-guide', 'blog/deadlock-modes-guide'],
  ['blog/how-to-buy-mw4-cheats-2026', 'blog/how-to-buy-deadlock-cheats-2026'],
  ['forum/mw4-', 'forum/deadlock-'],
  ['compare-mw4-cheats', 'compare-deadlock-cheats'],
  ['mw4-cheats-features', 'deadlock-cheats-features'],
  ['mw4-esp-explained', 'deadlock-esp-explained'],
  ['mw4-wallhack-guide', 'deadlock-wallhack-guide'],
  ['mw4-modes-guide', 'deadlock-modes-guide'],
  ['MW4 Cheats', 'Deadlock Cheats'],
  ['MW4 cheats', 'Deadlock cheats'],
  ['MW4 cheat', 'Deadlock cheat'],
  ['MW4 hack', 'Deadlock hack'],
  ['MW4 hacks', 'Deadlock hacks'],
  ['MW4 wallhack', 'Deadlock wallhack'],
  ['MW4 aimbot', 'Deadlock aimbot'],
  ['MW4 ESP', 'Deadlock ESP'],
  ['MW4 mark', 'Deadlock mark'],
  ['MW4 CHEATS', 'DEADLOCK CHEATS'],
  ['MW4', 'Deadlock'],
  ['mw4-vs-legit', 'deadlock-vs-legit'],
  ['data-mw4-vs-legit', 'data-deadlock-vs-legit'],
  ['initMw4VsLegit', 'initDeadlockVsLegit'],
  ['mw4-nav-mark', 'deadlock-nav-mark'],
  ['mw4-mark', 'deadlock-mark'],
  ['mw4-emblem', 'deadlock-emblem'],
  ['mw4-gameplay', 'deadlock-gameplay'],
  ['images/hero/carousel/mw4-', 'images/hero/carousel/deadlock-'],
  ['media:mw4', 'media:deadlock'],
  ['Hunger Hacks', 'Deadlock Cheats'],
  ['hunger-hacks', 'deadlock-cheats'],
  ['hunger hacks', 'Deadlock cheats'],
  ['/products/hunger-hacks/', '/products/deadlock-cheats/'],
  ['blog/hunger-', 'blog/'],
  ['Call of Duty 4: Modern Warfare (2007)', 'Deadlock (Valve)'],
  ['Call of Duty 4: Modern Warfare', 'Deadlock'],
  ['Call of Duty', 'Deadlock'],
  ['CoD4 multiplayer cheats', 'Deadlock multiplayer cheats'],
  ['CoD4 hack guides', 'Deadlock hack guides'],
  ['CoD4 Cheat Guides', 'Deadlock Cheat Guides'],
  ['CoD4 or VAC', 'Deadlock or VAC'],
  ['CoD4', 'Deadlock'],
  ['cod4x-friendly', 'Steam-friendly'],
  ['cod4x', 'Steam'],
  ['Modern Warfare', 'Deadlock'],
  ['Ricochet', 'VAC'],
  ["Activision's later MW", "Valve's other titles"],
  ['Activision', 'Valve'],
  ['Search and Destroy', 'ranked matches'],
  ['private match', 'practice lobby'],
  ['quiet pub', 'casual queue'],
  ['public servers', 'matchmaking'],
  ['admin commands', 'developer console'],
  ['Official servers', 'official matchmaking'],
];

function walk(dir, onFile) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      if (SKIP_DIRS.has(name)) continue;
      walk(full, onFile);
    } else {
      onFile(full);
    }
  }
}

function applyReplacements(content) {
  let out = content;
  for (const [from, to] of REPLACEMENTS) {
    out = out.split(from).join(to);
  }
  return out;
}

/** Rename paths bottom-up so nested renames work. */
function renameMw4Paths() {
  const toRename = [];
  walk(ROOT, (file) => {
    const rel = path.relative(ROOT, file);
    if (rel.includes('mw4') || rel.includes('MW4')) {
      toRename.push(file);
    }
  });
  toRename.sort((a, b) => b.length - a.length);
  for (const oldPath of toRename) {
    const dir = path.dirname(oldPath);
    const base = path.basename(oldPath);
    const newBase = base.replace(/mw4/gi, (m) => (m === 'MW4' ? 'DEADLOCK' : 'deadlock'));
    if (newBase === base) continue;
    const newPath = path.join(dir, newBase);
    if (!fs.existsSync(newPath)) {
      fs.renameSync(oldPath, newPath);
    }
  }
  const productDir = path.join(ROOT, 'src', 'pages', 'products', 'mw4-cheats');
  const newProductDir = path.join(ROOT, 'src', 'pages', 'products', 'deadlock-cheats');
  if (fs.existsSync(productDir) && !fs.existsSync(newProductDir)) {
    fs.renameSync(productDir, newProductDir);
  }
}

function transformTextFiles() {
  let changed = 0;
  walk(ROOT, (file) => {
    const ext = path.extname(file).toLowerCase();
    const base = path.basename(file);
    if (base === 'convert-to-deadlock.mjs') return;
    if (!TEXT_EXT.has(ext) && !base.includes('webmanifest') && base !== '_redirects') return;

    const raw = fs.readFileSync(file, 'utf8');
    const next = applyReplacements(raw);
    if (next !== raw) {
      fs.writeFileSync(file, next, 'utf8');
      changed++;
    }
  });
  return changed;
}

function patchRemainingGameTerms() {
  /** Second pass: strip residual FPS/CoD idioms in content files only. */
  const extra = [
    ['team matches', 'team matches'],
    ['team deathmatch-style modes', 'team deathmatch-style modes'],
    ['ultimate ability', 'ultimate ability'],
    ['ultimate ability', 'ultimate ability'],
    ['hero build', 'hero build'],
    ['Hero build', 'Hero build'],
    ['', ''],
  ];
  const dirs = ['src', 'public', 'scripts', 'config', 'docs'];
  let n = 0;
  for (const d of dirs) {
    const fullDir = path.join(ROOT, d);
    if (!fs.existsSync(fullDir)) continue;
    walk(fullDir, (file) => {
      const ext = path.extname(file).toLowerCase();
      if (!TEXT_EXT.has(ext) && path.basename(file) !== '_redirects') return;
      let raw = fs.readFileSync(file, 'utf8');
      let next = raw;
      for (const [from, to] of extra) {
        next = next.split(from).join(to);
      }
      if (next !== raw) {
        fs.writeFileSync(file, next, 'utf8');
        n++;
      }
    });
  }
  return n;
}

renameMw4Paths();
const changed = transformTextFiles();
const extraChanged = patchRemainingGameTerms();

console.log(`Deadlock conversion done. Text files updated: ${changed + extraChanged}`);