export const SITE_DOMAIN = 'cheatsdeadlock.org';
/** Canonical HTTPS origin for sitemaps, IndexNow, and Search Console — must match the live Worker custom domain. */
export const SITE_URL = `https://${SITE_DOMAIN}`;
export const CANONICAL_SITE_ORIGIN = SITE_URL;
/** Full DEADLOCK lockup — footer, forum, brand kit, schema. Regenerate: npm run brand:icons */
export const SITE_LOGO = '/images/brand/deadlock-wordmark.webp';
/** Circular emblem only — not used in navbar (see SITE_MARK_IMAGE). */
export const SITE_EMBLEM_IMAGE = '/images/brand/deadlock-mark.webp';
/** Intrinsic width ÷ height for SiteEmblem (matches wordmark export, ~16:9). */
export const SITE_LOGO_ASPECT = 16 / 9;
/** Navbar + mobile sheet. Circular emblem PNGs — separate from SITE_LOGO wordmark. */
export const SITE_MARK_IMAGE = '/brand/deadlock-nav-mark.png';
export const SITE_MARK_IMAGE_2X = '/brand/deadlock-nav-mark@2x.png';
/** Browser tab / apple-touch / PWA — Deadlock mark. Regenerate: npm run brand:icons */
export const SITE_FAVICON_IMAGE = '/favicon-192.png';
/** @deprecated Forum no longer shows a logo tile; kept for legacy imports */
export const FORUM_LOGO = SITE_LOGO;
export const PRODUCT_BASE = '/products/deadlock-cheats/';
export const TITLE_PREFIX = 'Deadlock Cheats';
export const SUPPORT_EMAIL = `support@${SITE_DOMAIN}`;
/** Support invite for support tickets. Override with PUBLIC_DISCORD_URL. */
export const DISCORD_URL =
  (typeof import.meta !== 'undefined' && (import.meta.env.PUBLIC_DISCORD_URL as string | undefined)?.trim()) ||
  'https://discord.gg/Vu85F8auQS';