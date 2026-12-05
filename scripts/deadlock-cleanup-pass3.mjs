import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const SKIP_DIRS = new Set(['node_modules', '.git', '_source_repo', 'dist', '.astro', 'scripts']);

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
    ['deadlock-modern-warfare-', 'deadlock-hero-'],
    ['call of duty 4 modern warfare cheats', 'deadlock steam cheats'],
    ['call of duty 4 cheats pc', 'deadlock pc cheats'],
    ['Deadlock_HERO_IMAGES', 'DEADLOCK_HERO_IMAGES'],
    ['Deadlock_HERO_LOCAL_GAMEPLAY', 'DEADLOCK_HERO_LOCAL_GAMEPLAY'],
    ['Deadlock_HERO_IMAGES_LEGACY', 'DEADLOCK_HERO_IMAGES_LEGACY'],
    ['Deadlock_MEDIA_URLS', 'DEADLOCK_MEDIA_URLS'],
    ['mw4BlogImageForSlug', 'deadlockBlogImageForSlug'],
    ['mw4CoverForSlug', 'deadlockCoverForSlug'],
    ['Deadlock mark (MW + gold 4)', 'Deadlock mark (hero emblem)'],
    ['MW + gold 4', 'hero emblem'],
    ['MW mark', 'Deadlock mark'],
    ['RICOCHET-era', 'proprietary anti-cheat'],
    ['RICOCHET', 'proprietary anti-cheat'],
    ['Deadlock 4 (', 'Deadlock ('],
    ['Deadlock 4,', 'Deadlock,'],
    ['Deadlock IV', 'Deadlock'],
    ['Deadlock Deadlock', 'Deadlock'],
    ['VAC & VAC', 'Steam VAC'],
    ['VAC and VAC', 'Steam VAC'],
    ['later MW', 'other shooters'],
    ['2026 MW', 'other PC shooters'],
    [' not a 2026 MW VAC client', ' not a generic multigame loader'],
    ['lite-vs-pro/', 'lite-vs-pro/'],
    ['ranked push esp', 'ranked lane esp'],
    ['SND preset', 'ranked preset'],
    ['SND ', 'ranked '],
    [' SND', ' ranked'],
    ['snd esp', 'ranked esp'],
    ['snd preset', 'ranked preset'],
    ['bomb site', 'lane objective'],
    ['Bomb-site', 'Lane objective'],
    ['grenade tags', 'ability telegraphs'],
    ['grenade esp', 'ability esp'],
    ['roulette betting', 'optional extras'],
    ['AK, M16', 'carry and sniper heroes'],
    ['gun game', 'custom lobby'],
    ['Search and Destroy', 'ranked objective'],
    ['DMZ loot', 'battle-royale loot'],
    ['pb proof', 'anti-cheat bypass'],
    ['Kernaim-style', 'Multigame seller'],
  ];
  for (const [a, b] of pairs) out = out.split(a).join(b);

  out = out.replace(
    /Searches for \*\*vac bypass deadlock\*\*[\s\S]*?2025 PC product\./,
    'Searches for **VAC bypass Deadlock** usually promise immunity we cannot sell. Deadlock on Steam runs under **Valve Anti-Cheat (VAC)** on PC. If a site markets Ricochet, battle-royale loot ESP, or EAC modules for “Deadlock,” it is describing a different game—not this Steam build.',
  );
  out = out.replace(
    /This site sells \*\*Deadlock \(Valve\)\*\*[\s\S]*?\[status\]\(\/status\/\) instead\./,
    'This site sells **Deadlock on Steam** for Windows—Lite/Pro ESP and aim assist for live matchmaking. Listings aimed at other Valve shooters or multigame cheats are not the same product line. Compare modules on [Lite](/products/deadlock-cheats/lite/) and [Pro](/products/deadlock-cheats/pro/), then confirm [status](/status/) before you queue.',
  );

  return out;
}

const carouselDir = path.join(ROOT, 'public', 'images', 'hero', 'carousel');
if (fs.existsSync(carouselDir)) {
  for (const name of fs.readdirSync(carouselDir)) {
    if (name.includes('modern-warfare')) {
      const newName = name.replace(/modern-warfare/g, 'hero');
      fs.renameSync(path.join(carouselDir, name), path.join(carouselDir, newName));
    }
  }
}

let n = 0;
walk(path.join(ROOT, 'src'), (file) => {
  const ext = path.extname(file).toLowerCase();
  if (!TEXT_EXT.has(ext)) return;
  const raw = fs.readFileSync(file, 'utf8');
  const next = transform(raw);
  if (next !== raw) {
    fs.writeFileSync(file, next, 'utf8');
    n++;
  }
});
for (const sub of ['public', 'docs', 'config']) {
  const dir = path.join(ROOT, sub);
  if (!fs.existsSync(dir)) continue;
  walk(dir, (file) => {
    const ext = path.extname(file).toLowerCase();
    if (!TEXT_EXT.has(ext) && path.basename(file) !== '_redirects') return;
    const raw = fs.readFileSync(file, 'utf8');
    const next = transform(raw);
    if (next !== raw) {
      fs.writeFileSync(file, next, 'utf8');
      n++;
    }
  });
}

console.log(`Pass 3: ${n} content files updated`);