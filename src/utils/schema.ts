import type { FaqItem } from '../i18n/types';
import { SITE_LOGO, SUPPORT_EMAIL } from '../config/site';
import { SITE_ORIGIN, absoluteAssetUrl, canonicalUrl, getOrganizationSameAs } from '../config/seo';
import { productPlanPriceRange } from '../data/productPricing';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_ORIGIN}/#website`,
    name: 'Deadlock Cheats',
    url: `${SITE_ORIGIN}/`,
    inLanguage: 'en-US',
    description:
      'Deadlock on Steam PC cheats—Lite ESP and radar, Pro aim tools, live status, and setup guides at cheatsdeadlock.org. Deadlock-only storefront; no other game catalogs.',
    publisher: { '@id': `${SITE_ORIGIN}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_ORIGIN}/forum/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

const ORGANIZATION_KNOWS_ABOUT = [
  'Deadlock',
  'Deadlock multiplayer cheats',
  'Deadlock wallhack and ESP',
  'Deadlock aimbot and no recoil',
  'Steam VAC',
] as const;

export function organizationSchema() {
  const sameAs = getOrganizationSameAs();

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_ORIGIN}/#organization`,
    name: 'Deadlock Cheats',
    alternateName: ['cheatsdeadlock.org', 'Deadlock Cheats'],
    url: `${SITE_ORIGIN}/`,
    logo: {
      '@type': 'ImageObject',
      url: absoluteAssetUrl(SITE_LOGO),
    },
    email: SUPPORT_EMAIL,
    knowsAbout: [...ORGANIZATION_KNOWS_ABOUT],
    ...(sameAs.length > 0 ? { sameAs } : {}),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: SUPPORT_EMAIL,
        url: canonicalUrl('/support/'),
        availableLanguage: ['English'],
        areaServed: 'Worldwide',
      },
    ],
  };
}

export function collectionPageSchema(input: { name: string; description: string; url: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: input.name,
    description: input.description,
    url: canonicalUrl(input.url),
    inLanguage: 'en-US',
    isPartOf: {
      '@type': 'WebSite',
      name: 'Deadlock Cheats',
      url: `${SITE_ORIGIN}/`,
    },
  };
}

export function webPageSchema(input: { name: string; description: string; url: string }) {
  const pageUrl = canonicalUrl(input.url);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    name: input.name,
    description: input.description,
    url: pageUrl,
    inLanguage: 'en-US',
    isPartOf: {
      '@type': 'WebSite',
      '@id': `${SITE_ORIGIN}/#website`,
      name: 'Deadlock Cheats',
      url: `${SITE_ORIGIN}/`,
    },
  };
}

export function faqPageSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

export function itemListSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: canonicalUrl(item.url),
    })),
  };
}

export function discussionForumPostingSchema(input: {
  headline: string;
  text: string;
  url: string;
  author: string;
  comments: number;
  datePublished: string;
  /** Long-form guide this Q&A supports (reduces duplicate-content signals). */
  sourceGuideUrl?: string;
}) {
  const pageUrl = canonicalUrl(input.url);
  const about = input.sourceGuideUrl
    ? {
        about: {
          '@type': 'Article',
          '@id': `${canonicalUrl(input.sourceGuideUrl)}#article`,
          url: canonicalUrl(input.sourceGuideUrl),
        },
      }
    : {};
  return {
    '@context': 'https://schema.org',
    '@type': 'DiscussionForumPosting',
    '@id': `${pageUrl}#discussion`,
    headline: input.headline,
    articleBody: input.text,
    url: pageUrl,
    datePublished: input.datePublished,
    author: { '@type': 'Person', name: input.author },
    commentCount: input.comments,
    inLanguage: 'en-US',
    isPartOf: {
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl('/forum/')}#webpage`,
      name: 'Deadlock Cheats Forum — Discussions & Tips',
      url: canonicalUrl('/forum/'),
    },
    ...about,
  };
}

const productOfferSeller = {
  '@type': 'Organization' as const,
  name: 'Deadlock Cheats',
};

function productOffersBlock(productSlug: string, productPageUrl: string) {
  const resolvedUrl = canonicalUrl(productPageUrl);
  const { low, high, count } = productPlanPriceRange(productSlug);
  const common = {
    url: resolvedUrl,
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
    seller: productOfferSeller,
  };

  if (count === 1) {
    return {
      '@type': 'Offer',
      ...common,
      price: String(low),
    };
  }

  return {
    '@type': 'AggregateOffer',
    ...common,
    lowPrice: String(low),
    highPrice: String(high),
    offerCount: count,
  };
}

export function productSchema(input: {
  name: string;
  description: string;
  url: string;
  offerUrl: string;
  productSlug: string;
  image?: string;
  sku?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: input.name,
    description: input.description,
    url: canonicalUrl(input.url),
    sku: input.sku ?? input.url.replace(/\//g, '-'),
    brand: {
      '@type': 'Brand',
      name: 'Deadlock Cheats',
    },
    ...(input.image ? { image: absoluteAssetUrl(input.image) } : {}),
    offers: productOffersBlock(input.productSlug, input.url),
  };
}

/** @deprecated Prefer productSchema for product/cheat detail pages. */
export function softwareApplicationSchema(input: {
  name: string;
  description: string;
  url: string;
  image?: string;
  offerUrl?: string;
  productSlug?: string;
}) {
  const slugMatch = input.url.replace(/\/$/, '').match(/\/([^/]+)$/);
  return productSchema({
    name: input.name,
    description: input.description,
    url: input.url,
    offerUrl: input.offerUrl ?? input.url,
    productSlug: input.productSlug ?? slugMatch?.[1] ?? 'lite',
    image: input.image,
  });
}

export function articleSchema(input: {
  name: string;
  description: string;
  url: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
}) {
  const pageUrl = canonicalUrl(input.url);
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${pageUrl}#article`,
    headline: input.name,
    description: input.description,
    url: pageUrl,
    ...(input.image ? { image: absoluteAssetUrl(input.image) } : {}),
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    inLanguage: 'en-US',
    author: {
      '@type': 'Organization',
      '@id': `${SITE_ORIGIN}/#organization`,
      name: 'Deadlock Cheats',
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_ORIGIN}/#organization`,
      name: 'Deadlock Cheats',
      logo: {
        '@type': 'ImageObject',
        url: absoluteAssetUrl(SITE_LOGO),
      },
    },
    isPartOf: {
      '@type': 'Blog',
      '@id': `${canonicalUrl('/blog/')}#blog`,
      name: 'Deadlock Cheat Guides',
      url: canonicalUrl('/blog/'),
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
    },
  };
}

/** Loader setup steps for the use-codes pillar (paired with articleSchema on that URL). */
export function useCodesHowToSchema() {
  const pageUrl = canonicalUrl('/blog/use-codes/');
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    '@id': `${pageUrl}#howto`,
    name: 'Set up Deadlock cheats after checkout',
    description:
      'Complete checkout, open the buyer portal, download the loader, test in practice lobby, confirm live status, then queue public.',
    url: pageUrl,
    inLanguage: 'en-US',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Complete checkout',
        text: 'Finish payment on the secure checkout page linked from the product or homepage Get access button.',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Open the buyer portal',
        text: 'Use the order confirmation link to sign in and verify the tier (Lite, Pro, or utility) matches your purchase.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Download the latest loader',
        text: 'Download only from the portal—not from DMs or random mirrors—and pick the build that matches your Windows version.',
      },
      {
        '@type': 'HowToStep',
        position: 4,
        name: 'Test in practice lobby',
        text: 'Load a conservative preset, confirm ESP or script modules in practice lobby, and adjust hotkeys before public matchmaking.',
      },
      {
        '@type': 'HowToStep',
        position: 5,
        name: 'Check live status',
        text: 'Confirm the status banner on cheatsdeadlock.org is online for your tier before launching into ranked matches or matchmaking.',
      },
      {
        '@type': 'HowToStep',
        position: 6,
        name: 'Queue with realistic settings',
        text: 'Start in training or low-pop servers, avoid rage presets, and read the ban risk guide before stacking loud settings in pubs.',
      },
    ],
  };
}

export function parseBlogDate(date: string): string {
  const parsed = Date.parse(date);
  if (Number.isNaN(parsed)) return new Date().toISOString().slice(0, 10);
  return new Date(parsed).toISOString().slice(0, 10);
}

/** Reference “now” for forum relative ages (aligned with newest static content). */
export const FORUM_DATE_REFERENCE = new Date('2026-11-21T12:00:00Z');

/** Turn forum UI ages (“2 days ago”, “Yesterday”) into ISO dates for JSON-LD. */
export function parseForumRelativeAge(age: string, reference = FORUM_DATE_REFERENCE): string {
  const text = age.trim().toLowerCase();
  const d = new Date(reference);

  if (text === 'yesterday') {
    d.setUTCDate(d.getUTCDate() - 1);
    return d.toISOString().slice(0, 10);
  }

  const daysMatch = text.match(/(\d+)\s*day/);
  if (daysMatch) {
    d.setUTCDate(d.getUTCDate() - Number(daysMatch[1]));
    return d.toISOString().slice(0, 10);
  }

  const hoursMatch = text.match(/(\d+)\s*hour/);
  if (hoursMatch) {
    d.setUTCHours(d.getUTCHours() - Number(hoursMatch[1]));
    return d.toISOString().slice(0, 10);
  }

  if (text.includes('hour') || text.includes('min')) {
    return d.toISOString().slice(0, 10);
  }

  if (text.includes('day')) {
    d.setUTCDate(d.getUTCDate() - 1);
    return d.toISOString().slice(0, 10);
  }

  return d.toISOString().slice(0, 10);
}

/** Plain text for FAQ JSON-LD (strip HTML from linked answers). */
export function faqAnswerPlainText(htmlOrText: string, htmlOverride?: string): string {
  const raw = htmlOverride?.trim() ? htmlOverride : htmlOrText;
  return raw.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}
