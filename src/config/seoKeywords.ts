/**
 * Target search phrases for Deadlock (2025) PC — competitor research + on-page synonyms.
 * Primary intent: Deadlock on Steam — ranked, ESP, aim assist, VAC-aware copy.
 */
import { normalizeSeoPath } from './pageSeo';

/** Deadlock-accurate competitor + SERP terms. */
const COMPETITOR_SERP_PRIORITY_KEYWORDS = [
  'deadlock cheats',
  'Deadlock cheats',
  'buy deadlock cheats',
  'buy Deadlock cheats',
  'best Deadlock cheats 2026',
  'deadlock cheats undetected',
  'undetected Deadlock cheats',
  'deadlock esp',
  'deadlock wallhack',
  'Deadlock map hack',
  'player esp deadlock',
  'deadlock skeleton esp',
  'deadlock health esp',
  'health bar esp deadlock',
  'deadlock radar hack',
  '2d radar deadlock',
  'deadlock radar overlay',
  'deadlock weapon esp',
  'supply esp deadlock',
  'deadlock ability esp',
  'deadlock aimbot',
  'deadlock soft aim',
  'soft aim deadlock',
  'deadlock silent aim',
  'silent aim deadlock',
  'bone aim deadlock',
  'aimbot smoothing deadlock',
  'deadlock triggerbot',
  'Deadlock no recoil',
  'no recoil control Deadlock',
  'deadlock recoil control',
  'deadlock movement assist',
  'deadlock external cheat',
  'external loader deadlock',
  'closet cheat deadlock',
  'deadlock dma cheat',
  'deadlock dma cheats',
  'deadlock hwid spoofer',
  'deadlock hwid ban',
  'deadlock anti cheat',
  'VAC deadlock cheats',
  'vac deadlock',
  'deadlock ban risk',
  'deadlock cheat status',
  'patch-ready Deadlock cheats',
  'deadlock loader setup',
  'how to get Deadlock cheats',
  'Deadlock cheats lite vs pro',
  'compare Deadlock cheats',
  'deadlock hack price',
  'deadlock cheats price',
  'cheap deadlock cheats',
  'deadlock stream proof',
  'Deadlock cheats reviews',
  'deadlock cheat forum',
  'deadlock pc cheats',
  'deadlock steam cheats',
  'Steam cheats',
  'Steam hacks',
  'deadlock ranked esp',
  'ranked cheats deadlock',
  'deadlock cheats',
] as const;

/** High-intent competitor phrases (commercial + feature); merged via uniqueKeywords(). */
const HIGH_INTENT_COMPETITOR_KEYWORDS = [
  'buy deadlock hacks',
  'deadlock hacks',
  'undetected deadlock cheats',
  'Steam multihack',
  'deadlock cheats for sale',
  'best deadlock hacks',
  'top deadlock cheats',
  'deadlock steam cheats',
  'deadlock pc cheats',
  'deadlock esp and aimbot',
  'deadlock wallhack and aimbot',
  'deadlock hacks with radar',
  'deadlock wallhack download',
  'deadlock cheat',
  'deadlock public server cheats',
  'cheap deadlock hacks',
  'buy deadlock hacks',
  'deadlock injector',
  'premium deadlock cheats',
  'Steam cheat undetected',
  'codehook alternative',
  'monthly deadlock cheat',
  'deadlock cheat seller',
  'deadlock aimbot buy',
  'deadlock esp buy',
  'stream proof deadlock cheat',
  'deadlock hack undetected 2026',
  'deadlock multihack',
  'magnetic aim deadlock',
  'rage aimbot deadlock',
  'legit aimbot deadlock',
  'humanized aim deadlock',
  'softaim deadlock',
  'silentaim deadlock',
  'auto wall deadlock',
  'headshot aimbot deadlock',
  'visible only aimbot deadlock',
  'fov circle aimbot deadlock',
  'aim smoothing deadlock',
  'prediction aimbot deadlock',
  'deadlock bone selection aimbot',
  'trigger bot deadlock',
  'ranked hack',
  'ranked aimbot',
  'deadlock ranked cheats',
  'deadlock league hack',
  'fps anticheat deadlock',
  'VAC bypass deadlock',
  'vac bypass deadlock',
  'anti-cheat bypass deadlock cheats',
] as const;

const GAP_AND_COMPETITOR_KEYWORDS = [
  'deadlock box esp',
  'deadlock soft aim settings',
  'deadlock aimbot smoothing matchmaking',
  'Deadlock anticheat updates',
  'humanized aimbot deadlock',
  'prediction aim deadlock',
  'deadlock wallhack chams',
  'deadlock chams',
  'deadlock snaplines',
] as const;

const COMPETITOR_2026_GAP_KEYWORDS = [
  'deadlock wallhack esp',
  'deadlock player esp',
  'deadlock enemy esp',
  'deadlock web radar',
  'web radar deadlock',
  'deadlock dma vs external',
  'dma card deadlock',
  'second pc radar',
  'deadlock lane objective esp',
  'deadlock objective esp',
  'deadlock ranked esp',
  'deadlock multiplayer esp',
  'undetected Deadlock cheats 2026',
  'deadlock streamproof menu',
  'obs safe Deadlock',
  'deadlock no spread',
  'hwid ban deadlock recovery',
] as const;

const HIGH_PRIORITY_KEYWORDS = [
  'best Deadlock cheats 2026',
  'Deadlock cheats lite vs pro',
  'Deadlock cheats price',
  'skeleton esp deadlock',
  'deadlock radar',
  'deadlock script',
  'deadlock scripts',
  'deadlock movement assist',
  'deadlock skin changer',
  'deadlock unlock all',
  'Deadlock cheats reviews',
] as const;

/** Competitor SERP batch (Dec 2026) — merged into SITE_SEO_KEYWORDS; routes in ROUTE_KEYWORD_FOCUS. */
const USER_COMPETITOR_KEYWORD_BATCH_2026 = [
  'deadlock undetected status',
  'deadlock patch update cheat',
  'buy deadlock cheats 2026',
  'private deadlock cheats',
  'undetected aimbot esp wallhack',
  'spectator esp deadlock',
  'loot esp deadlock',
  'skeleton esp',
  'box esp deadlock',
  'internal deadlock cheat',
  'external deadlock cheat',
  'deadlock dma aimbot',
  'streamproof deadlock',
  'no recoil deadlock',
  'silent aim deadlock',
] as const;

const USER_REQUESTED_KEYWORDS = [
  'deadlock movement macro',
  'deadlock recoil control macros',
  'Deadlock ESP',
  'Deadlock radar overlay',
  'deadlock patch day scripts',
  'deadlock competitive scripts',
  'how to get Deadlock scripts',
  'deadlock cheat ban risk',
  'deadlock external scripts',
  'deadlock cheat discussion',
  'deadlock cheat updates',
  'deadlock security discussions',
  'Deadlock script reviews',
  'deadlock cheat troubleshooting',
] as const;

const COMPETITOR_AND_FEATURE_KEYWORDS = [
  'Deadlock cheats 2026',
  'Deadlock scripts',
  'Deadlock cheats patch-ready',
  'best Deadlock cheats',
  'visual only deadlock cheat',
  'hero build esp deadlock',
  'enemy player esp',
  'dma cheats deadlock',
  'external cheat deadlock',
  'deadlock hack status',
  'hwid ban deadlock',
  'Deadlock cheats matchmaking',
  'cheap Deadlock cheats',
  'deadlock clan tag esp',
  'deadlock esp matchmaking',
] as const;

const SERP_PRIORITY_KEYWORDS = [
  'Deadlock cheats setup',
  'Deadlock cheats comparison',
  'map hack Deadlock',
  'streamproof Deadlock',
  'Deadlock cheats setup guide',
] as const;

const LEGACY_HACKS_KEYWORDS = [
  'buy Deadlock scripts',
  'patch-ready esp',
  'deadlock lite hacks',
  'deadlock pro hacks',
  'player esp',
  'skeleton esp',
  'fov hack',
  'target priority',
  'stream-proof overlay',
  'external loader',
  'hwid spoofer',
  'ugc recovery',
  'skin changer',
  'cloud dma',
] as const;

const ALL_KEYWORD_SET = [
  ...COMPETITOR_SERP_PRIORITY_KEYWORDS,
  ...HIGH_INTENT_COMPETITOR_KEYWORDS,
  ...GAP_AND_COMPETITOR_KEYWORDS,
  ...COMPETITOR_2026_GAP_KEYWORDS,
  ...HIGH_PRIORITY_KEYWORDS,
  ...USER_COMPETITOR_KEYWORD_BATCH_2026,
  ...USER_REQUESTED_KEYWORDS,
  ...SERP_PRIORITY_KEYWORDS,
  ...COMPETITOR_AND_FEATURE_KEYWORDS,
  ...LEGACY_HACKS_KEYWORDS,
];

function uniqueKeywords(list: readonly string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const phrase of list) {
    const key = phrase.trim().toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(phrase.trim());
  }
  return out;
}

export const SITE_SEO_KEYWORDS = uniqueKeywords(ALL_KEYWORD_SET).join(', ');

/** Primary synonym line for JSON-LD / marketing copy. */
export const SITE_SEO_PHRASE =
  'Deadlock cheats and Deadlock scripts. ESP, radar, forum, patch updates, Steam VAC notes, feature comparison.';

/** Route-specific focus terms (merged with a short global tail). */
const ROUTE_KEYWORD_FOCUS: Record<string, readonly string[]> = {
  '/': [
    'buy deadlock cheats 2026',
    'private deadlock cheats',
    'undetected aimbot esp wallhack',
    'buy deadlock hacks',
    'deadlock hacks',
    'deadlock steam cheats',
    'deadlock pc cheats',
    'buy deadlock cheats',
    'best Deadlock cheats 2026',
    'codehook alternative',
    'deadlock pc cheats',
    'steam deadlock cheats',
    'deadlock cheats',
    'deadlock esp and aimbot',
    'cheatsdeadlock.org',
  ],
  '/products/deadlock-cheats/': [
    'deadlock cheats for sale',
    'premium deadlock cheats',
    'cheap deadlock hacks',
    'buy deadlock hacks',
    'top deadlock cheats',
    'monthly deadlock cheat',
    'deadlock cheat seller',
    'compare Deadlock cheats',
    'cheap deadlock cheats',
    'Deadlock cheats lite vs pro',
    'deadlock dma vs external',
    'best deadlock hacks',
  ],
  '/products/deadlock-cheats/lite/': [
    'box esp deadlock',
    'loot esp deadlock',
    'skeleton esp',
    'Steam multihack',
    'deadlock multihack',
    'deadlock public server cheats',
    'deadlock hacks with radar',
    'deadlock esp buy',
    'deadlock esp and aimbot',
    'Steam cheats',
    'player esp deadlock',
    '2d radar deadlock',
    'deadlock wallhack',
    'deadlock lane objective esp',
    'deadlock ranked esp',
  ],
  '/products/deadlock-cheats/pro/': [
    'silent aim deadlock',
    'no recoil deadlock',
    'streamproof deadlock',
    'deadlock aimbot buy',
    'deadlock aimbot',
    'deadlock wallhack and aimbot',
    'humanized aimbot deadlock',
    'humanized aim deadlock',
    'soft aim deadlock',
    'deadlock silent aim',
    'deadlock triggerbot',
    'trigger bot deadlock',
    'closet cheat deadlock',
    'legit aimbot deadlock',
    'prediction aimbot deadlock',
  ],
  '/products/deadlock-cheats/hwid-spoofer/': [
    'deadlock hwid spoofer',
    'deadlock hwid ban',
    'hwid ban deadlock recovery',
  ],
  '/products/deadlock-cheats/unlock-all/': [
    'deadlock skin changer',
    'deadlock unlock all',
  ],
  '/products/deadlock-cheats/cloud-dma/': [
    'deadlock dma aimbot',
    'deadlock dma cheats',
    'deadlock dma vs external',
    'deadlock external cheat',
    'dma card deadlock',
    'second pc radar',
    'deadlock web radar',
  ],
  '/faq/': [
    'Deadlock cheats faq',
    'vac deadlock',
    'deadlock ban risk',
    'VAC deadlock cheats',
    'deadlock cheat troubleshooting',
    'deadlock hack price',
    'aimbot vs esp vs wallhack',
    'deadlock cheat ban risk',
  ],
  '/blog/': [
    'deadlock loader setup',
    'how to get Deadlock cheats',
    'compare Deadlock cheats',
    'deadlock cheat updates',
  ],
  '/forum/': [
    'deadlock cheat forum',
    'deadlock cheat discussion',
    'deadlock security discussions',
  ],
  '/reviews/': [
    'Deadlock cheats reviews',
    'Deadlock script reviews',
    'best Deadlock cheats 2026',
  ],
  '/support/': [
    'deadlock cheat troubleshooting',
    'deadlock loader setup',
    'deadlock anti cheat',
  ],
  '/status/': [
    'deadlock undetected status',
    'deadlock cheat status',
    'VAC deadlock cheats',
    'patch-ready Deadlock cheats',
    'vac deadlock',
    'deadlock hack undetected 2026',
  ],
  '/blog/stream-proof/': [
    'stream proof deadlock cheat',
    'deadlock stream proof',
    'obs safe Deadlock',
    'deadlock streamproof menu',
  ],
  '/blog/lite-vs-pro/': [
    'Deadlock cheats lite vs pro',
    'lite vs pro Deadlock cheats',
    'aimbot vs esp vs wallhack',
    'deadlock esp vs aimbot',
  ],
  '/blog/compare-deadlock-cheats/': [
    'internal deadlock cheat',
    'external deadlock cheat',
    'compare Deadlock cheats',
    'deadlock dma vs external',
    'deadlock web radar',
    'external deadlock cheat',
    'buy deadlock cheats',
  ],
  '/blog/deadlock-cheats-features/': [
    'deadlock legit cheat',
    'how deadlock cheats work',
    'deadlock loader software',
    'deadlock external cheat',
    'deadlock hack features',
    'deadlock cheats',
  ],
  '/blog/loader-update-habits/': [
    'deadlock anti cheat',
    'frog curse deadlock',
    'deadlock reports ban',
    'undetected deadlock cheats',
    'deadlock cheat status',
    'vac deadlock',
  ],
  '/blog/lite-first-week/': [
    'deadlock hero scripts',
    'deadlock combos',
    'deadlock script guide',
    'ranked deadlock cheats',
    'deadlock hero combos',
  ],
  '/blog/compare-before-checkout/': [
    'deadlock auto headshot',
    'deadlock head aim',
    'deadlock aimbot limits',
    'deadlock tracker aimbot',
    'closet cheat deadlock',
  ],
  '/blog/security-patch/': [
    'deadlock patch update cheat',
    'deadlock patch day cheats',
    'Deadlock anticheat updates',
    'VAC deadlock cheats',
    'vac deadlock',
    'deadlock patch day scripts',
    'deadlock cheat updates',
  ],
  '/blog/use-codes/': [
    'deadlock injector',
    'deadlock wallhack download',
    'deadlock cheat',
    'deadlock loader download',
    'Steam hacks',
  ],
  '/blog/esp/': [
    'deadlock esp',
    'Deadlock map hack',
    'Deadlock radar overlay',
    'deadlock box esp',
  ],
  '/blog/deadlock-wallhack-guide/': [
    'loot esp deadlock',
    'deadlock weapon esp',
    'deadlock wallhack',
    'deadlock wallhack chams',
    'supply esp deadlock',
  ],
  '/blog/deadlock-esp-explained/': [
    'spectator esp deadlock',
    'ranked hack',
    'ranked aimbot',
    'deadlock ranked cheats',
    'deadlock league hack',
    'deadlock ranked esp',
    'ranked cheats deadlock',
    'player esp deadlock',
    'fps anticheat deadlock',
  ],
  '/blog/script/': [
    'aim smoothing deadlock',
    'fov circle aimbot deadlock',
    'headshot aimbot deadlock',
    'auto wall deadlock',
    'deadlock soft aim settings',
    'deadlock triggerbot',
    'Deadlock no recoil',
    'deadlock movement macro',
    'how to get Deadlock scripts',
    'deadlock patch day scripts',
  ],
  '/blog/hero-scripts-combos/': [
    'deadlock hero scripts',
    'deadlock combos guide',
    'deadlock script combos',
    'deadlock hero combos',
    'deadlock macro guide',
    'ranked deadlock scripts',
    'deadlock movement macro',
    'deadlock competitive scripts',
  ],
  '/blog/cheat-codes/': [
    'deadlock cheat codes',
    'deadlock console codes',
    'vac deadlock',
    'hwid ban deadlock',
  ],
  '/blog/console-tips/': [
    'deadlock practice commands',
    'deadlock private lobby',
    'deadlock console tips',
  ],
  '/blog/console-cmds/': [
    'deadlock console commands',
    'deadlock debug commands',
    'deadlock practice lobby',
  ],
  '/blog/script-limits/': [
    'deadlock aimbot limits',
    'deadlock smoothing',
    'deadlock fov circle aimbot',
  ],
  '/blog/fov/': [
    'fov hack deadlock',
    'deadlock field of view',
    'deadlock awareness',
  ],
  '/blog/skins/': [
    'deadlock skin preview',
    'deadlock hero preview',
    'deadlock unlock all',
  ],
  '/blog/hwid/': [
    'deadlock hwid spoofer',
    'deadlock hwid ban',
    'hwid ban deadlock recovery',
  ],
  '/blog/buy-guide/': [
    'how to buy deadlock cheats',
    'buy deadlock cheats 2026',
    'deadlock checkout guide',
  ],
  '/blog/bones/': [
    'deadlock aimbot bone',
    'headshot aimbot deadlock',
    'deadlock bone priority',
  ],
  '/blog/security-error/': [
    'vac failed to initialize',
    'deadlock anti cheat error',
    'vac deadlock cheats',
  ],
  '/blog/external/': [
    'external deadlock cheat',
    'internal deadlock cheat',
    'deadlock injector',
  ],
  '/blog/deadlock-modes-guide/': [
    'deadlock ranked cheats',
    'deadlock casual queue',
    'deadlock queues',
  ],
  '/blog/portal-troubleshooting/': [
    'deadlock map overlay',
    'deadlock map hack',
    'deadlock esp setup',
  ],
  '/blog/ranked-casual-presets/': [
    'deadlock ranked esp',
    'deadlock casual presets',
    'deadlock esp presets',
  ],
  '/blog/obs-stream-checklist/': [
    'obs safe deadlock',
    'deadlock stream proof',
    'deadlock streamers',
  ],
  '/go/deadlock/': [
    'buy deadlock hacks',
    'buy deadlock hacks',
    'deadlock aimbot buy',
    'buy Deadlock cheats',
  ],
};

const META_TAIL = ['cheatsdeadlock.org', 'deadlock cheats', 'Deadlock cheats'] as const;

const META_KEYWORD_LIMIT = 12;

function resolveRouteKeywordFocus(path: string): readonly string[] {
  if (ROUTE_KEYWORD_FOCUS[path]) return ROUTE_KEYWORD_FOCUS[path]!;
  if (path.startsWith('/forum/') && path !== '/forum/') {
    return ROUTE_KEYWORD_FOCUS['/forum/']!;
  }
  if (path.startsWith('/blog/') && path !== '/blog/') {
    const blogFocus = ROUTE_KEYWORD_FOCUS[path];
    if (blogFocus) return blogFocus;
    return ROUTE_KEYWORD_FOCUS['/blog/']!;
  }
  return ROUTE_KEYWORD_FOCUS['/']!;
}

export function getMetaKeywordsForPath(pathname: string): string {
  const path = normalizeSeoPath(pathname);
  const focus = resolveRouteKeywordFocus(path);
  const merged = uniqueKeywords([...focus, ...META_TAIL]);
  return merged.slice(0, META_KEYWORD_LIMIT).join(', ');
}