/**
 * Single source for product offer USD amounts (UI + JSON-LD + seo:audit).
 * Sync partner checkout when Zadeyo prices change.
 */
export const PRODUCT_PRICING_BY_SLUG = {
  lite: { low: 35, high: 150, count: 2 },
  pro: { low: 35, high: 150, count: 2 },
  ugc: { low: 50, high: 50, count: 1 },
  'hwid-spoofer': { low: 50, high: 50, count: 1 },
  'unlock-all': { low: 50, high: 50, count: 1 },
  'cloud-dma': { low: 150, high: 150, count: 1 },
};