import fs from 'node:fs';
import path from 'node:path';
import { PRODUCT_PRICING_BY_SLUG } from './product-pricing.data.mjs';

const root = process.cwd();
const dist = path.join(root, 'dist');

function collectJsonLdNodes(data, out = []) {
  if (!data || typeof data !== 'object') return out;
  if (Array.isArray(data)) {
    data.forEach((entry) => collectJsonLdNodes(entry, out));
    return out;
  }
  if (data['@graph']) collectJsonLdNodes(data['@graph'], out);
  out.push(data);
  return out;
}

function extractProductOffers(html) {
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  for (const block of blocks) {
    try {
      const data = JSON.parse(block[1]);
      for (const item of collectJsonLdNodes(data)) {
        if (item['@type'] === 'Product' && item.offers) return item.offers;
      }
    } catch {
      /* skip invalid JSON-LD */
    }
  }
  return null;
}

function offerMatchesRange(offers, expected) {
  if (!offers) return { ok: false, reason: 'missing Product offers' };
  if (expected.count === 1) {
    const price = offers.price ?? offers.lowPrice;
    if (String(price) !== String(expected.low)) {
      return { ok: false, reason: `price ${price} !== ${expected.low}` };
    }
    return { ok: true };
  }
  if (offers['@type'] !== 'AggregateOffer') {
    return { ok: false, reason: 'expected AggregateOffer for multi-plan product' };
  }
  if (String(offers.lowPrice) !== String(expected.low) || String(offers.highPrice) !== String(expected.high)) {
    return {
      ok: false,
      reason: `range ${offers.lowPrice}-${offers.highPrice} !== ${expected.low}-${expected.high}`,
    };
  }
  return { ok: true };
}

const mismatches = [];

if (!fs.existsSync(dist)) {
  console.error('seo-schema-prices: dist/ not found — run build first');
  process.exit(1);
}

for (const slug of Object.keys(PRODUCT_PRICING_BY_SLUG)) {
  const file = path.join(dist, 'products', 'deadlock-cheats', slug, 'index.html');
  if (!fs.existsSync(file)) {
    mismatches.push({ slug, reason: 'missing product HTML' });
    continue;
  }
  const html = fs.readFileSync(file, 'utf8');
  const offers = extractProductOffers(html);
  const result = offerMatchesRange(offers, PRODUCT_PRICING_BY_SLUG[slug]);
  if (!result.ok) mismatches.push({ slug, reason: result.reason });
}

if (mismatches.length) {
  console.error('Product schema price mismatches:', JSON.stringify(mismatches, null, 2));
  process.exit(1);
}

console.log('Product schema prices OK for', Object.keys(PRODUCT_PRICING_BY_SLUG).length, 'slugs');