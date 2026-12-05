import { loadDotEnv } from './load-dotenv.mjs';

loadDotEnv();

const checks = [
  {
    id: 'canonical',
    ok: process.env.SITE_ORIGIN === 'https://cheatsdeadlock.org',
    detail: `SITE_ORIGIN=${process.env.SITE_ORIGIN ?? '(unset)'}`,
  },
  {
    id: 'sitemap-origin',
    ok: process.env.SITEMAP_ORIGIN === 'https://cheatsdeadlock.org',
    detail: `SITEMAP_ORIGIN=${process.env.SITEMAP_ORIGIN ?? '(unset)'}`,
  },
  {
    id: 'ga4',
    ok: Boolean(
      process.env.PUBLIC_GA_MEASUREMENT_ID?.trim() &&
        /^G-[A-Z0-9]+$/i.test(process.env.PUBLIC_GA_MEASUREMENT_ID.trim()),
    ),
    detail: process.env.PUBLIC_GA_MEASUREMENT_ID?.trim()
      ? `PUBLIC_GA_MEASUREMENT_ID=${process.env.PUBLIC_GA_MEASUREMENT_ID.trim()}`
      : 'PUBLIC_GA_MEASUREMENT_ID not set (GA4 will not load)',
  },
  {
    id: 'google-verification',
    ok: Boolean(process.env.PUBLIC_GOOGLE_SITE_VERIFICATION?.trim()),
    detail: process.env.PUBLIC_GOOGLE_SITE_VERIFICATION?.trim()
      ? 'Google Search Console HTML tag enabled'
      : 'Set PUBLIC_GOOGLE_SITE_VERIFICATION from GSC → HTML tag method',
  },
  {
    id: 'bing-verification',
    ok: Boolean(process.env.PUBLIC_BING_SITE_VERIFICATION?.trim()),
    detail: process.env.PUBLIC_BING_SITE_VERIFICATION?.trim()
      ? 'Bing Webmaster HTML tag enabled'
      : 'Set PUBLIC_BING_SITE_VERIFICATION from Bing → meta msvalidate.01',
  },
];

const failed = checks.filter((c) => !c.ok);
const strict = process.env.SEO_STRICT === '1' || process.env.SEO_STRICT === 'true';

if (failed.length === 0) {
  console.log('SEO env: all optional integrations configured.');
} else {
  console.log('SEO env: set in `.env`, `config/seo.local.env` (see config/seo.local.env.example), or Cloudflare Build variables:');
  for (const item of failed) {
    console.log(`  - ${item.detail}`);
  }
  console.log('  Sitemap URL to submit after verification: https://cheatsdeadlock.org/sitemap-index.xml');
  if (strict) {
    console.error('SEO_STRICT=1: failing because integrations are not configured.');
    process.exit(1);
  }
}