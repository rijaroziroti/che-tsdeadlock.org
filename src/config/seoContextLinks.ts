import { normalizeSeoPath } from './pageSeo';

export interface SeoContextLink {
  href: string;
  label: string;
}

const LINK_SETS: Record<string, SeoContextLink[]> = {
  '/': [
    { href: '/about/', label: 'Meet the cheatsdeadlock store team' },
    { href: '/products/deadlock-cheats/', label: ' Deadlock cheats hub' },
    { href: '/products/deadlock-cheats/lite/', label: 'ESP and map awareness listing' },
    { href: '/products/deadlock-cheats/pro/', label: 'Pro scripts and recoil control macros page' },
    { href: '/blog/deadlock-esp-explained/', label: 'Player, enemy and name ESP explained' },
    { href: '/blog/compare-deadlock-cheats/', label: 'How to compare Deadlock cheats before checkout' },
    { href: '/blog/loader-update-habits/', label: 'anti-cheat, reports, and undetected labels' },
    { href: '/blog/hero-scripts-combos/', label: 'hero scripts and combos guide' },
    { href: '/blog/buy-guide/', label: '2026 Deadlock checkout buy guide' },
    { href: '/blog/deadlock-cheats-features/', label: 'Tier features module reference' },
    { href: '/forum/purchase-guide-feature-overview/', label: 'Forum thread: choosing feature comparison' },
  ],
  '/status/': [
    { href: '/blog/security-patch/', label: 'Security patch day checklist' },
    { href: '/blog/security-error/', label: 'anti-cheat startup error guide' },
    { href: '/support/', label: 'Loader support and tickets' },
    { href: '/products/deadlock-cheats/', label: 'Compare combat access and utility options' },
    { href: '/forum/patch-day-checklist-undetected/', label: 'Forum: what to check after patches' },
  ],
  '/faq/': [
    { href: '/about/', label: 'About cheatsdeadlock storefront page' },
    { href: '/products/deadlock-cheats/', label: 'Deadlock hack feature comparison hub' },
    { href: '/blog/lite-vs-pro/', label: 'Written Lite versus Pro guide' },
    { href: '/blog/security-patch/', label: 'Anti-cheat patch-day checklist post' },
    { href: '/support/', label: 'loader support tickets' },
    { href: '/forum/security-errors-ugc-hwid-help/', label: 'Forum thread: Steam VAC initialize errors' },
  ],
  '/about/': [
    { href: '/brand/', label: 'Brand kit for partners and reviewers' },
    { href: '/products/deadlock-cheats/utilities/', label: 'HWID spoofer and UGC utilities hub' },
    { href: '/blog/stream-proof/', label: 'Stream-proof overlay setup for creators' },
    { href: '/forum/', label: 'Buyer forum Q&A archive' },
    { href: '/reviews/', label: 'Verified purchaser review hub' },
    { href: '/blog/buy-guide/', label: 'Checkout buy guide for combat and utility listings' },
  ],
  '/products/deadlock-cheats/': [
    { href: '/products/deadlock-cheats/', label: ' Deadlock cheats hub URL' },
    { href: '/products/deadlock-cheats/', label: 'Deadlock scripts shortcut' },
    { href: '/blog/deadlock-esp-explained/', label: 'Deadlock ESP and map hack guide' },
    { href: '/blog/script-limits/', label: 'Deadlock script limits' },
    { href: '/blog/deadlock-wallhack-guide/', label: 'Name and distance ESP, name ESP and equipment tags' },
    { href: '/blog/compare-deadlock-cheats/', label: 'Best  Deadlock cheats comparison' },
    { href: '/status/', label: 'Deadlock cheat status hub' },
    { href: '/blog/use-codes/', label: ' Deadlock cheats setup' },
    { href: '/blog/loader-update-habits/', label: 'Steam VAC and report risk on matchmaking' },
    { href: '/blog/hero-scripts-combos/', label: 'hero scripts and combo presets' },
    { href: '/products/deadlock-cheats/cloud-dma/', label: 'Deadlock DMA cheats option' },
    { href: '/status/', label: 'Live cheat status shortcut' },
    { href: '/setup/', label: 'Cheats setup shortcut' },
  ],
  '/products/deadlock-cheats/cloud-dma/': [
    { href: '/products/deadlock-cheats/', label: 'Software  Deadlock cheats hub' },
    { href: '/blog/compare-deadlock-cheats/', label: 'DMA vs external loader comparison framework' },
    { href: '/blog/deadlock-cheats-features/', label: 'ESP, radar and script feature tiers' },
    { href: '/blog/loader-update-habits/', label: 'anti-cheat context on Deadlock' },
  ],
  '/blog/': [
    { href: '/blog/deadlock-esp-explained/', label: 'Deadlock ESP: player, radar, and ranked presets' },
    { href: '/blog/deadlock-wallhack-guide/', label: 'Name and distance ESP and resource ESP presets' },
    { href: '/blog/script-limits/', label: 'Script features and realistic limits' },
    { href: '/blog/compare-deadlock-cheats/', label: 'Deadlock cheat comparison checklist' },
    { href: '/blog/script/', label: 'Script and recoil control macros setup guide' },
    { href: '/blog/buy-guide/', label: 'combat and utility listings checkout walkthrough' },
    { href: '/blog/deadlock-cheats-features/', label: 'Hack features explained by product' },
    { href: '/products/deadlock-cheats/pro/', label: 'Pro product listing' },
    { href: '/forum/cheat-setup-practice-to-ranked/', label: 'Forum thread: pre-install checklist' },
    { href: '/about/', label: 'Meet cheatsdeadlock store background' },
  ],
  '/forum/': [
    { href: '/forum/purchase-guide-feature-overview/', label: 'Choosing an access level — forum discussion' },
    { href: '/forum/esp-player-boxes-health-bars/', label: 'First-time ESP overlay calibration thread' },
    { href: '/blog/buy-guide/', label: 'Written checkout buy guide article' },
    { href: '/products/deadlock-cheats/', label: 'Live feature comparison products hub' },
    { href: '/faq/', label: 'Pre-purchase FAQ answers index' },
  ],
  '/blog/script/': [
    { href: '/blog/bones/', label: 'Weapon target priority profile examples' },
    { href: '/blog/lite-vs-pro/', label: 'Awareness vs combat feature comparison' },
    { href: '/products/deadlock-cheats/pro/', label: 'Pro product and pricing page' },
    { href: '/forum/aim-smoothing-start/', label: 'Smoothing aim settings discussion' },
    { href: '/forum/script-not-magic/', label: 'Recoil control timing drill discussion' },
  ],
  '/blog/buy-guide/': [
    { href: '/blog/use-codes/', label: 'Portal unlock after payment guide' },
    { href: '/blog/lite-vs-pro/', label: 'Pro upgrade modules explainer' },
    { href: '/faq/', label: 'Pre-purchase FAQ index page' },
    { href: '/forum/purchase-guide-feature-overview/', label: 'Forum thread: tier selection advice' },
    { href: '/products/deadlock-cheats/', label: 'Live products hub with pricing' },
  ],
  '/blog/deadlock-cheats-features/': [
    { href: '/blog/esp/', label: 'ESP and radar setup guide' },
    { href: '/blog/skins/', label: 'Hero build preview utility breakdown' },
    { href: '/products/deadlock-cheats/unlock-all/', label: 'Unlock All cosmetics product page' },
    { href: '/forum/esp-player-boxes-health-bars/', label: 'ESP overlay calibration discussion' },
    { href: '/forum/esp-distance-filter/', label: 'ESP filter toggles discussion' },
    { href: '/about/', label: 'Meet cheatsdeadlock editorial team page' },
  ],
  '/blog/bones/': [
    { href: '/blog/script/', label: 'Pro script buyer configuration guide' },
    { href: '/forum/script-not-magic/', label: 'Per-role recoil drill discussion' },
    { href: '/products/deadlock-cheats/pro/', label: 'Pro checkout listing page' },
    { href: '/forum/aim-smoothing-start/', label: 'Aim smoothing presets discussion' },
  ],
  '/blog/cheat-codes/': [
    { href: '/blog/console-cmds/', label: 'Deadlock settings and keybind reference' },
    { href: '/blog/external/', label: 'External loader versus admin-only tools' },
    { href: '/products/deadlock-cheats/lite/', label: 'Lite live-server ESP listing' },
    { href: '/forum/buy-cheats-vs-console-codes/', label: 'Forum: loader setup on live Deadlock servers' },
    { href: '/forum/purchase-guide-feature-overview/', label: 'Forum: feature pick before checkout' },
  ],
  '/blog/console-tips/': [
    { href: '/blog/cheat-codes/', label: 'Fake code lists versus loader article' },
    { href: '/blog/fov/', label: 'FOV tuning paired with ESP guide' },
    { href: '/products/deadlock-cheats/', label: 'Live upload loader catalog' },
    { href: '/forum/script-not-magic/', label: 'Combo control practice thread' },
    { href: '/blog/buy-guide/', label: '2026 checkout walkthrough article' },
  ],
};

function slugFromPath(path: string): string {
  return path.split('/').filter(Boolean).pop() ?? '';
}

/** Canonical blog pillar per forum thread — reduces forum vs blog cannibalization. */
const FORUM_BLOG_PILLAR: Record<string, SeoContextLink> = {
  'admin-official': { href: '/blog/use-codes/', label: 'Canonical guide: loader setup after checkout' },
  'after-patch': { href: '/blog/security-patch/', label: 'Canonical guide: patch day & VAC status' },
  'aim-smooth': { href: '/blog/script/', label: 'Canonical guide: aimbot & triggerbot settings' },
  'aim-smoothing-start': { href: '/blog/script/', label: 'Canonical guide: soft aim starter settings' },
  'choose-tier': { href: '/blog/lite-vs-pro/', label: 'Canonical guide: Lite vs Pro comparison' },
  'lite-pro': { href: '/blog/lite-vs-pro/', label: 'Canonical guide: Lite vs Pro comparison' },
  'lite-or-pro': { href: '/blog/lite-vs-pro/', label: 'Canonical guide: tier pick before checkout' },
  'lite-upgrade-path': { href: '/blog/lite-vs-pro/', label: 'Canonical guide: upgrading Lite to Pro' },
  'esp-setup': { href: '/blog/deadlock-esp-explained/', label: 'Canonical guide: player ESP explained' },
  'esp-include': { href: '/blog/esp/', label: 'Canonical guide: map hack ESP modules' },
  'esp-radar-basics': { href: '/blog/esp/', label: 'Canonical guide: ESP and radar setup' },
  'esp-vs-radar': { href: '/blog/esp/', label: 'Canonical guide: ESP vs radar overlays' },
  'ext-loader': { href: '/blog/external/', label: 'Canonical guide: external loader safety' },
  'f1-console': { href: '/blog/use-codes/', label: 'Canonical guide: post-checkout loader path' },
  'pre-install': { href: '/blog/use-codes/', label: 'Canonical guide: portal loader setup' },
  'recoil-drill': { href: '/blog/script/', label: 'Canonical guide: Pro aim & recoil tuning' },
  'security-init': { href: '/blog/security-error/', label: 'Canonical guide: VAC errors' },
  'smartscreen-loader': { href: '/blog/security-error/', label: 'Canonical guide: loader security blocks' },
  'hwid-check': { href: '/blog/hwid/', label: 'Canonical guide: HWID spoofer after VAC ban' },
  'stream-check': { href: '/blog/stream-proof/', label: 'Canonical guide: stream-proof ESP test' },
  'patch-day-status': { href: '/blog/security-patch/', label: 'Canonical guide: patch-day status workflow' },
  'patch-wait-time': { href: '/blog/security-patch/', label: 'Canonical guide: waiting on patch updates' },
  'fov-settings': { href: '/blog/fov/', label: 'Canonical guide: FOV helper with ESP' },
  'cloud-dma-question': { href: '/blog/compare-deadlock-cheats/', label: 'Canonical guide: compare cheats & DMA' },
};

function forumContextLinks(path: string): SeoContextLink[] {
  const slug = slugFromPath(path);
  const label = slug.replace(/-/g, ' ');
  const pillar = FORUM_BLOG_PILLAR[slug];
  const defaults: SeoContextLink[] = [
    { href: '/forum/', label: 'Buyer forum Q&A hub index' },
    { href: '/blog/buy-guide/', label: 'Checkout buy guide for all products' },
    { href: '/forum/duo-lite-pro-split/', label: 'Lite versus Pro differences thread' },
    { href: '/forum/cheat-setup-practice-to-ranked/', label: 'Pre-install checklist forum answers' },
    { href: '/products/deadlock-cheats/', label: `Products hub related to ${label}` },
  ];
  if (!pillar) return defaults;
  const rest = defaults.filter((link) => link.href !== pillar.href);
  return [pillar, ...rest];
}

function blogContextLinks(path: string): SeoContextLink[] {
  const slug = slugFromPath(path);
  const label = slug.replace(/-/g, ' ');
  return [
    { href: '/blog/', label: 'Checkout and tier blog guides hub' },
    { href: '/blog/buy-guide/', label: 'Dedicated checkout buy guide post' },
    { href: '/blog/deadlock-cheats-features/', label: 'Module features reference article' },
    { href: '/products/deadlock-cheats/', label: `Tier listing for ${label} readers` },
  ];
}

const DEFAULT_LINKS: SeoContextLink[] = [
  { href: '/products/deadlock-cheats/', label: 'Deadlock hack products directory' },
  { href: '/blog/', label: 'Checkout and tier blog guides hub' },
  { href: '/faq/', label: 'Tier and checkout FAQ index page' },
];

export function getSeoContextLinks(pathname: string): SeoContextLink[] {
  const path = normalizeSeoPath(pathname);
  if (LINK_SETS[path]) return LINK_SETS[path];
  if (path.startsWith('/forum/') && path !== '/forum/') return forumContextLinks(path);
  if (path.startsWith('/blog/') && path !== '/blog/') return blogContextLinks(path);
  return DEFAULT_LINKS;
}
