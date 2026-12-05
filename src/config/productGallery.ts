/**
 * Product & hero screenshots — Deadlock gallery (Supabase seo-media-library).
 */

import { DEADLOCK_HERO_IMAGES } from './media';

export interface GallerySlideConfig {
  id: string;
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

/** Three unique Deadlock shots — never duplicate src in one gallery. */
export const PRODUCT_GALLERY_SLIDES: GallerySlideConfig[] = [
  {
    id: 'awareness',
    src: DEADLOCK_HERO_IMAGES[5]!,
    alt: 'Deadlock external cheat overlay with player ESP on live gameplay',
    caption: 'Player ESP',
    captionDesc: 'Track players and third parties before you take a fight.',
  },
  {
    id: 'combat',
    src: DEADLOCK_HERO_IMAGES[6]!,
    alt: 'Deadlock Pro aim assist and ESP during a live firefight',
    caption: 'Combat overlay',
    captionDesc: 'Pro smoothing, threat lines, and recoil help in close fights.',
  },
  {
    id: 'world',
    src: DEADLOCK_HERO_IMAGES[7]!,
    alt: 'Deadlock multiplayer screenshot with radar and awareness framing',
    caption: 'Radar & awareness',
    captionDesc: 'Read rotations and nearby threats without leaving your cap.',
  },
];

export type ProductGalleryId = (typeof PRODUCT_GALLERY_SLIDES)[number]['id'];

const slideById = new Map(PRODUCT_GALLERY_SLIDES.map((s) => [s.id, s]));

/** Pick slides by id; skips unknown ids and dedupes by src (no repeated image on one page). */
export function resolveProductGallery(ids: ProductGalleryId[]): GallerySlideConfig[] {
  const seen = new Set<string>();
  const out: GallerySlideConfig[] = [];
  for (const id of ids) {
    const slide = slideById.get(id);
    if (!slide || seen.has(slide.src)) continue;
    seen.add(slide.src);
    out.push(slide);
  }
  return out;
}

/** Default triple for product pages (unique order per tier). */
export const PRODUCT_GALLERY_BY_TIER: Record<string, ProductGalleryId[]> = {
  lite: ['awareness', 'world', 'combat'],
  pro: ['combat', 'awareness', 'world'],
  'hwid-spoofer': ['awareness', 'combat', 'world'],
  'cloud-dma': ['world', 'awareness', 'combat'],
  ugc: ['world', 'awareness', 'combat'],
  'unlock-all': ['combat', 'world', 'awareness'],
};

/** Home / marketing carousel ids — HERO_CAROUSEL_SLIDES on the homepage. */
export const HERO_GALLERY_IDS: ProductGalleryId[] = ['awareness', 'combat', 'world'];

/** Assist-focused slide for combat tools / Pro product marketing (optional fourth slot). */
export const PRODUCT_SCRIPT_PREVIEW = {
  src: DEADLOCK_HERO_IMAGES[3]!,
  alt: 'External Deadlock loader and ESP overlay showcase on PC',
  caption: 'Loader in action',
  captionDesc: 'Toggle ESP, radar, and aim options from the desktop loader after checkout.',
};