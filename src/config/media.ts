/** Canonical Deadlock hero imagery — Supabase library mirrored under /images/hero/carousel/. */
const HERO_CAROUSEL_BASE = '/images/hero/carousel';

/** Run `node scripts/sync-deadlock-hero-images.mjs` to refresh from Supabase. */
export const DEADLOCK_HERO_IMAGES = [
  `${HERO_CAROUSEL_BASE}/deadlock-supabase-01.webp`,
  `${HERO_CAROUSEL_BASE}/deadlock-supabase-02.webp`,
  `${HERO_CAROUSEL_BASE}/deadlock-supabase-03.webp`,
  `${HERO_CAROUSEL_BASE}/deadlock-supabase-04.webp`,
  `${HERO_CAROUSEL_BASE}/deadlock-supabase-05.webp`,
  `${HERO_CAROUSEL_BASE}/deadlock-supabase-06.webp`,
  `${HERO_CAROUSEL_BASE}/deadlock-supabase-07.webp`,
  `${HERO_CAROUSEL_BASE}/deadlock-supabase-08.webp`,
] as const;

/** Local hero asset (optional blog/OG pool). */
export const DEADLOCK_HERO_LOCAL_GAMEPLAY = '/images/hero/deadlock-gameplay-shot.png';

/** @deprecated Use DEADLOCK_HERO_IMAGES — kept for productGallery import name. */
export const DEADLOCK_HERO_IMAGES_LEGACY = DEADLOCK_HERO_IMAGES;

/** Pool for blog fallbacks — cycles hero carousel library. */
export const DEADLOCK_MEDIA_URLS: readonly string[] = [...DEADLOCK_HERO_IMAGES];

/** Blog cards & article heroes — stable screenshot per slug from hero library. */
export function resolveBlogPostImage(slug: string): string {
  return deadlockBlogImageForSlug(slug);
}

export interface HeroCarouselSlide {
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

/** Homepage hero carousel — external Deadlock cheat & gameplay screenshots (16:9). */
export const HERO_CAROUSEL_SLIDES: HeroCarouselSlide[] = [
  {
    src: DEADLOCK_HERO_IMAGES[0]!,
    alt: 'Deadlock gameplay screenshot with lane fights and hero abilities in frame',
    caption: 'Live Deadlock match',
    captionDesc: 'Real in-game framing—lanes, souls, and fights before you commit a rotate.',
  },
  {
    src: DEADLOCK_HERO_IMAGES[1]!,
    alt: 'External Deadlock cheat overlay with ESP boxes on Steam multiplayer',
    caption: 'ESP on Steam',
    captionDesc: 'External loader and player boxes tuned for Deadlock—not a VAC-shooter client hack.',
  },
  {
    src: DEADLOCK_HERO_IMAGES[2]!,
    alt: 'Deadlock third-person combat with awareness-friendly camera angle',
    caption: 'Combat read',
    captionDesc: 'See third parties and ability windows before you wide-swing a shrine fight.',
  },
  {
    src: DEADLOCK_HERO_IMAGES[3]!,
    alt: 'Deadlock PC screenshot showing mid-match lane pressure and map flow',
    caption: 'Lane pressure',
    captionDesc: 'Pair with Lite radar or Pro smoothing once status shows green after a patch.',
  },
  {
    src: DEADLOCK_HERO_IMAGES[4]!,
    alt: 'Deadlock cheat menu and overlay modules during a ranked-style match',
    caption: 'Module stack',
    captionDesc: 'Toggle ESP, threat lines, and aim assists from one desktop loader.',
  },
  {
    src: DEADLOCK_HERO_IMAGES[5]!,
    alt: 'Deadlock external overlay with player ESP and distance tags',
    caption: 'Player ESP',
    captionDesc: 'Distance tags and boxes when the lobby stacks around an objective.',
  },
  {
    src: DEADLOCK_HERO_IMAGES[6]!,
    alt: 'Deadlock Pro-style overlay with combat assists during a team fight',
    caption: 'Team fight overlay',
    captionDesc: 'Recoil help and target smoothing when close fights get chaotic.',
  },
  {
    src: DEADLOCK_HERO_IMAGES[7]!,
    alt: 'Deadlock awareness shot with radar-friendly HUD and open map sightlines',
    caption: 'Radar & map control',
    captionDesc: '2D radar and pickup markers for rotate timing without leaving your cap.',
  },
];

/** LCP preload + default OG/social preview (first hero slide). */
export const PRIMARY_HERO_IMAGE = DEADLOCK_HERO_IMAGES[0]!;

/** ESP-heavy shot for pages that want cheat-overlay art in OG cards. */
export const OG_ESP_HERO_IMAGE = DEADLOCK_HERO_IMAGES[1]!;

/** Stable cover per blog slug (cycles hero library). */
export function deadlockBlogImageForSlug(slug: string): string {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  const index = hash % DEADLOCK_MEDIA_URLS.length;
  return DEADLOCK_MEDIA_URLS[index]!;
}

/** @deprecated Use deadlockBlogImageForSlug */
export function deadlockCoverForSlug(slug: string): string {
  return deadlockBlogImageForSlug(slug);
}