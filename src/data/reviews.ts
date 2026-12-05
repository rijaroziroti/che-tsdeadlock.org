export interface Review {
  id: string;
  name: string;
  handle: string;
  rating: 1 | 2 | 3 | 4 | 5;
  product: string;
  productHref: string;
  title: string;
  body: string;
  date: string;
  verified: boolean;
}

export const reviews: Review[] = [
  {
    id: 'r1',
    name: 'Tyler M.',
    handle: 'gold_grind',
    rating: 5,
    product: 'Deadlock ESP',
    productHref: '/products/deadlock-cheats/lite/',
    title: 'I kept dying to lanes I never saw',
    body: 'Lite boxes and spawn alerts were enough. Checked status, paid, portal download worked first try.',
    date: 'Oct 28, 2026',
    verified: true,
  },
  {
    id: 'r2',
    name: 'Jenna W.',
    handle: 'stream_jenna',
    rating: 5,
    product: 'Deadlock Pro',
    productHref: '/products/deadlock-cheats/pro/',
    title: 'OBS stopped picking up my overlay',
    body: 'Streamproof mode did what I needed. Pro aim still looks like mine, and support helped with FOV limits.',
    date: 'Oct 21, 2026',
    verified: true,
  },
  {
    id: 'r3',
    name: 'Omar S.',
    handle: 'jg_gap',
    rating: 5,
    product: 'Deadlock Pro',
    productHref: '/products/deadlock-cheats/pro/',
    title: 'I waited for green before downloading',
    body: 'Watched status after the patch instead of forcing an old loader. New build went in clean Friday night.',
    date: 'Oct 14, 2026',
    verified: true,
  },
  {
    id: 'r4',
    name: 'Hannah L.',
    handle: 'new_deadlock_acct',
    rating: 5,
    product: 'HWID Spoofer',
    productHref: '/products/deadlock-cheats/hwid-spoofer/',
    title: 'My tower was hardware-flagged, not the account',
    body: 'Same login worked on my laptop, not the desktop. Followed the portal checklist and support fixed it with my order email.',
    date: 'Oct 6, 2026',
    verified: true,
  },
  {
    id: 'r5',
    name: 'Chris D.',
    handle: 'precision_main',
    rating: 4,
    product: 'Deadlock Pro',
    productHref: '/products/deadlock-cheats/pro/',
    title: 'Max sliders made my aim look wrong',
    body: 'Portal default preset looked normal again. Pro already includes Lite ESP, so I did not buy awareness twice.',
    date: 'Sep 29, 2026',
    verified: true,
  },
  {
    id: 'review-6',
    name: 'Priya K.',
    handle: 'skin_flex',
    rating: 5,
    product: 'Skin Changer',
    productHref: '/products/deadlock-cheats/unlock-all/',
    title: 'I wanted to try skins before I spent souls',
    body: 'Unlock All is local preview only. Friends still see my real loadout in match.',
    date: 'Sep 22, 2026',
    verified: true,
  },
  {
    id: 'r7',
    name: 'Marco R.',
    handle: 'endless_only',
    rating: 5,
    product: 'Deadlock ESP',
    productHref: '/products/deadlock-cheats/lite/',
    title: 'Casual queue nights need a simple HUD',
    body: 'Lite radar and distance tags stay readable. No combat tabs I did not want.',
    date: 'Sep 15, 2026',
    verified: true,
  },
  {
    id: 'r8',
    name: 'Elena V.',
    handle: 'ugc_paperwork',
    rating: 4,
    product: 'UGC Recovery',
    productHref: '/products/deadlock-cheats/ugc/',
    title: 'It organized my appeal, not an instant fix',
    body: 'UGC does not undo VAC by itself. It gave me templates so my appeal was not a messy one-liner.',
    date: 'Sep 8, 2026',
    verified: true,
  },
  {
    id: 'r9',
    name: 'Noah F.',
    handle: 'lite_to_pro',
    rating: 5,
    product: 'Deadlock Pro',
    productHref: '/products/deadlock-cheats/pro/',
    title: 'Upgraded inside the same launcher',
    body: 'Paid for Pro in the portal after a week on Lite. Same app, configs stayed put.',
    date: 'Aug 31, 2026',
    verified: true,
  },
  {
    id: 'r10',
    name: 'Sophie T.',
    handle: 'duo_queue',
    rating: 5,
    product: 'Deadlock Pro',
    productHref: '/products/deadlock-cheats/pro/',
    title: 'I peek less into unwinnable angles',
    body: 'ESP reads help me stop ego pushing blind corners. My duo notices fewer dumb deaths.',
    date: 'Aug 24, 2026',
    verified: true,
  },
  {
    id: 'r11',
    name: 'Derek H.',
    handle: 'patch_anxiety',
    rating: 5,
    product: 'Deadlock Pro',
    productHref: '/products/deadlock-cheats/pro/',
    title: 'Patch day is status, then a practice lobby',
    body: 'I check status, pull the portal build, and run one practice match before ranked.',
    date: 'Aug 17, 2026',
    verified: true,
  },
  {
    id: 'r12',
    name: 'Aisha N.',
    handle: 'first_buyer',
    rating: 5,
    product: 'Deadlock ESP',
    productHref: '/products/deadlock-cheats/lite/',
    title: 'First third-party buy, Lite was the right start',
    body: 'Read the buy guide, followed portal setup, Lite worked in practice on night one.',
    date: 'Aug 9, 2026',
    verified: true,
  },
];

export function getReviewStats(items: Review[] = reviews) {
  const count = items.length;
  const sum = items.reduce((acc, r) => acc + r.rating, 0);
  const average = count ? Math.round((sum / count) * 10) / 10 : 0;
  const fiveStar = items.filter((r) => r.rating === 5).length;
  return { count, average, fiveStar, verified: items.filter((r) => r.verified).length };
}

export function getRatingBreakdown(items: Review[] = reviews) {
  const total = items.length || 1;
  return ([5, 4, 3, 2, 1] as const).map((stars) => {
    const count = items.filter((r) => r.rating === stars).length;
    return {
      stars,
      count,
      pct: Math.round((count / total) * 100),
    };
  });
}

export function getReviewProducts(items: Review[] = reviews) {
  return [...new Set(items.map((r) => r.product))];
}

/** Stable pill order on /reviews/ (matches product lineup). */
export const reviewProductFilterOrder = [
  'Deadlock ESP',
  'Deadlock Pro',
  'HWID Spoofer',
  'Skin Changer',
  'UGC Recovery',
] as const;

export function getReviewProductFilters(items: Review[] = reviews) {
  const present = new Set(items.map((r) => r.product));
  return reviewProductFilterOrder.filter((name) => present.has(name));
}