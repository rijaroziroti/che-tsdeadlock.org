/**
 * Checkout display + Product JSON-LD offer prices. Keep aligned with partner (Zadeyo) SKUs.
 */
export type ProductPlanId = 'monthly' | 'lifetime' | 'onetime';

export interface ProductPlan {
  id: ProductPlanId;
  label: string;
  priceUsd: number;
  priceNote: string;
}

const standardPlans: ProductPlan[] = [
  { id: 'monthly', label: 'Monthly', priceUsd: 35, priceNote: 'USD / month' },
  { id: 'lifetime', label: 'Lifetime', priceUsd: 150, priceNote: 'USD · one-time' },
];

const ugcPlans: ProductPlan[] = [
  { id: 'onetime', label: 'One-time access', priceUsd: 50, priceNote: 'USD · one-time' },
];

const utilityOneTimePlans: ProductPlan[] = [
  { id: 'onetime', label: 'One-time access', priceUsd: 50, priceNote: 'USD · one-time' },
];

const cloudDmaPlans: ProductPlan[] = [
  { id: 'onetime', label: 'One-time access', priceUsd: 150, priceNote: 'USD · one-time' },
];

const plansBySlug: Record<string, ProductPlan[]> = {
  lite: standardPlans,
  pro: standardPlans,
  ugc: ugcPlans,
  'hwid-spoofer': utilityOneTimePlans,
  'unlock-all': utilityOneTimePlans,
  'cloud-dma': cloudDmaPlans,
};

export function getProductPlans(productSlug: string): ProductPlan[] {
  return plansBySlug[productSlug] ?? standardPlans;
}

export function formatPlanPrice(usd: number): string {
  return `$${usd}`;
}

export function checkoutUrlWithPlan(baseUrl: string, planId: ProductPlanId): string {
  const separator = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${separator}plan=${planId}`;
}

export function lowestPlanPriceUsd(productSlug: string): number {
  const plans = getProductPlans(productSlug);
  return Math.min(...plans.map((plan) => plan.priceUsd));
}

export function productPlanPriceRange(productSlug: string): { low: number; high: number; count: number } {
  const plans = getProductPlans(productSlug);
  const prices = plans.map((plan) => plan.priceUsd);
  return {
    low: Math.min(...prices),
    high: Math.max(...prices),
    count: plans.length,
  };
}

/** Slugs with product detail pages (for SEO schema audits). */
export const PRODUCT_PRICING_SLUGS = Object.keys(plansBySlug);