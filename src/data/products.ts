import { t } from '../i18n';
import { checkoutForSlug, checkoutPath } from '../config/checkout';
import {
  HERO_GALLERY_IDS,
  PRODUCT_GALLERY_BY_TIER,
  resolveProductGallery,
  type GallerySlideConfig,
} from '../config/productGallery';
import type { IconName } from '../components/icons/types';

export interface ProductSlide {
  src: string;
  alt: string;
  caption: string;
  captionDesc: string;
}

export interface ProductOverview {
  title: string;
  paragraphs: string[];
}

export interface AcquisitionStep {
  num: string;
  title: string;
  desc: string;
}

export interface ProductAcquisition {
  title: string;
  steps: AcquisitionStep[];
}

export interface SystemRequirement {
  icon: IconName;
  text: string;
}

export interface ProductPage {
  slug: string;
  kind: 'tier' | 'utility';
  badge: string;
  category?: string;
  tier?: string;
  name: string;
  title: string;
  subtitle: string;
  desc: string;
  features: string[];
  more: number;
  variant?: 'essential' | 'popular' | 'limited';
  buyUrl: string;
  images: ProductSlide[];
  overview: ProductOverview;
  acquisition: ProductAcquisition;
  goodToKnow: string;
  limitations: string;
  fullFeatures: string[];
  systemRequirements: SystemRequirement[];
  about?: { type: 'h2' | 'p'; text: string }[];
  body: { type: 'h2' | 'p'; text: string }[];
  relatedBlogSlugs: string[];
}

/** Guides paired with each product detail page */
export const productRelatedBlogSlugs: Record<string, string[]> = {
  lite: ['deadlock-esp-explained', 'deadlock-wallhack-guide', 'esp', 'lite-vs-pro', 'fov', 'security-patch'],
  pro: [
    'script-limits',
    'script',
    'bones',
    'lite-vs-pro',
    'stream-proof',
  ],
  'hwid-spoofer': [
    'hwid',
    'security-error',
    'security-patch',
    'external',
  ],
  ugc: [
    'security-error',
    'hwid',
    'buy-guide',
  ],
  'unlock-all': [
    'skins',
    'features',
    'stream-proof',
  ],
  'cloud-dma': ['external', 'features', 'buy-guide'],
};

const productBase = '/products/deadlock-cheats/';

const defaultAcquisitionSteps: AcquisitionStep[] = [
  {
    num: '01',
    title: 'Review current status',
    desc: 'Check the live status banner on cheatsdeadlock.org before you buy, especially right after a Deadlock or VAC update.',
  },
  {
    num: '02',
    title: 'Choose your access plan',
    desc: 'Select Lite, Pro, or the utility that matches your goal. Review the feature list before checkout via our secure checkout.',
  },
  {
    num: '03',
    title: 'Contact the team',
    desc: 'Open Support and confirm availability, PC platform, and payment details with your order email ready.',
  },
  {
    num: '04',
    title: 'Follow guided setup',
    desc: 'Download from the portal only. Test presets in a practice lobby, then join a casual queue before you run full ranked matches or team matches.',
  },
];

function acquisitionFor(productName: string): ProductAcquisition {
  return {
    title: `How to get ${productName}`,
    steps: defaultAcquisitionSteps,
  };
}

const sharedGoodToKnow =
  'Deadlock and VAC (Steam VAC) receive frequent updates, especially on monthly major patch and patch days. Confirm module availability on the live status panel at cheatsdeadlock.org before you purchase or launch. Overlay behavior may differ between ranked matches & objective lanes, matchmaking and Custom matches after patches.';

const sharedLimitations =
  'Third-party software in Deadlock can violate Deadlock Terms of Service and lead to anti-cheat bans, account restrictions or account action. You use this software at your own risk. Compatibility and availability can change after game, Steam VAC, or Windows updates without notice.';

const deadlockSystemRequirements: SystemRequirement[] = [
  { icon: 'reqWindows', text: 'Supported 64-bit edition of Windows 10 or Windows 11.' },
  { icon: 'reqSteam', text: 'Current Deadlock install (Steam) with latest patches applied.' },
  { icon: 'reqSettings', text: 'Administrator access for loader installation and patch updates.' },
  { icon: 'reqWifi', text: 'Stable internet connection for portal access and patch delivery.' },
  { icon: 'reqCpu', text: 'A system that meets Deadlock published hardware requirements.' },
];

function toProductSlide(slide: GallerySlideConfig): ProductSlide {
  return {
    src: slide.src,
    alt: slide.alt,
    caption: slide.caption,
    captionDesc: slide.captionDesc,
  };
}

/** Product page galleries — unique images only; order per tier in `src/config/productGallery.ts`. */
function slidesForProduct(slug: string): ProductSlide[] {
  const ids = PRODUCT_GALLERY_BY_TIER[slug] ?? HERO_GALLERY_IDS;
  return resolveProductGallery(ids).map(toProductSlide);
}

function slugFromHref(href: string): string {
  const segment = href.replace(productBase, '').replace(/^\//, '').replace(/\/$/, '');
  return segment || 'deadlock-cheats';
}

const tierAbout: Record<string, ProductPage['about']> = {
  lite: [
    {
      type: 'p',
      text: 'Deadlock Lite is built for players who want information first. Knowing enemy positions, objective timers, and pickups before you commit beats guessing in fog. Lite keeps aim manual while ESP and radar do the reading.',
    },
    { type: 'h2', text: 'Low-profile by design' },
    {
      type: 'p',
      text: 'Lite skips script modules entirely. Your inputs stay yours while player ESP, radar, and FOV widening keep you informed. Stream-proof mode hides overlays from OBS when you record.',
    },
  ],
  pro: [
    {
      type: 'p',
      text: 'Deadlock Pro fits players who fight often. Script, movement assist, and timing profiles help you win trades when you tune smoothing and FOV from portal presets instead of max sliders.',
    },
    { type: 'h2', text: 'Combat tools + awareness combined' },
    {
      type: 'p',
      text: 'Pro inherits every Lite module and adds script, target selector, speed control, and hero build profiles. You read the fight with ESP, then let assist modules work within human-looking limits.',
    },
  ],
};

const tierBodies: Record<string, ProductPage['body']> = {
  lite: [
    { type: 'h2', text: 'Included modules' },
    {
      type: 'p',
      text: 'Player ESP with distance and name tags, name tags and distance ESP, kill feed alerts, radar, FOV changer, and stream-safe overlay hiding. Config presets for ranked matches & objective lanes, matchmaking and practice lobbies ship in the portal—load before you queue.',
    },
    { type: 'h2', text: 'Upgrade path' },
    {
      type: 'p',
      text: 'Lite buyers can upgrade to Pro through the portal without losing config backups. Compare tiers on the products hub before a second checkout.',
    },
  ],
  pro: [
    { type: 'h2', text: 'Combat tools and automation' },
    {
      type: 'p',
      text: 'Script, speed control, Smart Aim with path lead prediction, target selector and player profiles for rifleman, medic, and marksman role profiles. Smoothing and FOV limits keep aim natural on live matches matches. Start with portal presets, not max sliders.',
    },
    { type: 'h2', text: 'Recommended pairing' },
    {
      type: 'p',
      text: 'Pro is the most popular tier at cheatsdeadlock.org for players who queue public often. Read the script guide on the blog before your first live session.',
    },
  ],
};

const utilityBodies: Record<string, ProductPage['body']> = {
  'hwid-spoofer': [
    { type: 'h2', text: 'When you need it' },
    {
      type: 'p',
      text: 'Use when fresh Deadlock accounts fail instantly on one PC but work elsewhere—classic hardware ban enforcement after a anti-cheat action. Do not use for account-only bans; see [UGC](/products/deadlock-cheats/ugc/) instead.',
    },
    { type: 'h2', text: 'Full workflow' },
    {
      type: 'p',
      text: 'Restore point, driver cleanup, spoof application, cold reboot, identifier verification, then conservative cheat profile before joining a server. Full checklist ships in the portal and in our HWID blog guide.',
    },
  ],
  'ugc': [
    { type: 'h2', text: 'What UGC covers' },
    {
      type: 'p',
      text: 'UGC (Unban & Governance Control) is an appeal workspace for Deadlock account restrictions, anti-cheat flags, trade holds and security flags. Build custom workflows, automate dispute steps and track case status from one dashboard—not a guaranteed unban service.',
    },
    { type: 'h2', text: 'Realistic expectations' },
    {
      type: 'p',
      text: 'Some anti-cheat bans cannot be reversed. UGC organizes evidence and follow-ups for Deadlock Steam VAC appeal review. Pair with [HWID Spoofer](/products/deadlock-cheats/hwid-spoofer/) when hardware is flagged, or a new account when reputation is burned.',
    },
  ],
  'unlock-all': [
    { type: 'h2', text: 'Local preview only' },
    {
      type: 'p',
      text: 'Skins display on your client for testing and content creation. Other players on the server see your actual inventory, not preview skins.',
    },
    {
      type: 'p',
      text: 'Hero build preview is a standalone utility. Buy here if you want cosmetic preview without combat modules.',
    },
  ],
  'cloud-dma': [
    { type: 'h2', text: 'What Cloud DMA includes' },
    {
      type: 'p',
      text: 'Cloud DMA is a separate hardware path from our external loader tiers. The portal walks you through provisioning, compatibility checks and first connection tests before you join for objective pushes.',
    },
    { type: 'h2', text: 'Who it is for' },
    {
      type: 'p',
      text: 'Choose Cloud DMA when you want remote hardware access with onboarding support—not as a substitute for combat-access modules. Read requirements on this page and Open Support if your rig fails the scan.',
    },
  ],
};

const productContent: Record<
  string,
  Pick<ProductPage, 'overview' | 'images' | 'fullFeatures' | 'goodToKnow' | 'limitations' | 'systemRequirements'>
> = {
  lite: {
    images: slidesForProduct('lite'),
    goodToKnow: sharedGoodToKnow,
    limitations: sharedLimitations,
    systemRequirements: deadlockSystemRequirements,
    fullFeatures: [
      'Player ESP & skeleton boxes',
      'Player wallhack & name ESP',
      'Weapon pickup & grenade ESP',
      'Loot filter & objective markers',
      'Quest & trap highlights',
      'Recall & missing-enemy callouts',
      'Objective & kill feed markers',
      'Item & weapon labels',
      'Radar overlay',
      'Streamproof overlay mode',
      'Distance readouts',
      'Team color filter',
      'Objective lane & spawn alerts',
      'FOV changer',
      'ranked matches & objective lanes / matchmaking preset config',
      'Public server / custom layer preset config',
      'Cloud config backup',
      'Patch auto-updater',
    ],
    overview: {
      title: 'Built around a clear Deadlock awareness workflow',
      paragraphs: [
        'Deadlock ESP focuses on player wallhack callouts in Steam matchmaking, plus soul and objective markers, distance filters, radar, and FOV helper without aim automation. Tune distance, colors, and stream-proof mode in the portal before ranked or casual queues.',
        'Lite skips script modules entirely. Your inputs stay yours while ESP and radar keep you informed on respawns and enemy positions. Stream-proof mode hides overlays on many capture setups—test OBS before you go live.',
      ],
    },
  },
  pro: {
    images: slidesForProduct('pro'),
    goodToKnow: sharedGoodToKnow,
    limitations:
      'Pro does not include infinite ammo, fullbright, or instant-hit rage presets competitors advertise. Focus is humanized aim, prediction, triggerbot, and recoil help on top of Lite ESP.',
    systemRequirements: deadlockSystemRequirements,
    fullFeatures: [
      'All ESP & radar modules',
      'Script with smoothing',
      'Humanized aimbot & prediction aim',
      'Triggerbot & bullet-drop tuning',
      'Combo control',
      'Smart Aim & path lead prediction',
      'Target selector',
      'Player-specific profiles',
      'Heal & ability helper',
      'FOV circle drawing',
      'Smoothing & delay tuning',
      'Silent-safe default presets',
      'Ultimate & ability alerts',
      'practice lobby profile',
      'Cloud config backup',
      'Patch auto-updater',
      'Support operator support',
    ],
    overview: {
      title: 'Built around a clear Deadlock combat workflow',
      paragraphs: [
        'Deadlock Pro adds humanized aimbot, prediction aim, triggerbot, movement assist, and hero build profiles on top of every Lite module—including player ESP and weapon pickup markers. Smoothing, FOV limits, and streamproof menu toggles live in one combat tab.',
        'Pro is the default pick for busy session weeks and custom lobbies. Target selector and timing helpers keep fights efficient while defaults still look human on killcam review.',
      ],
    },
  },
  'hwid-spoofer': {
    images: slidesForProduct('hwid-spoofer'),
    goodToKnow:
      'Run the compatibility scan in the portal before spoofing. Create a Windows restore point first. Verify identifiers changed after a cold reboot before launching Deadlock.',
    limitations:
      'Spoofing does not help account-only bans. Never stack two spoof tools. Shared or work PCs may not be suitable. You accept all risk from driver-level changes.',
    systemRequirements: [
      { icon: 'reqWindows', text: 'Windows 10 or 11 64-bit with administrator access.' },
      { icon: 'reqRestorePoint', text: 'Ability to create a system restore point before running.' },
      { icon: 'reqShieldGuide', text: 'Follow the portal setup guide before launching Deadlock after spoofing.' },
      { icon: 'reqWifi', text: 'Stable connection for portal verification tools.' },
    ],
    fullFeatures: [
      'Disk serial profile tools',
      'MAC address rotation',
      'Restore point checklist',
      'Compatibility scan',
      'Driver conflict detection',
      'Post-spoof verification',
      'Identifier diff report',
      'Cold reboot guide',
      'Portal step-by-step workflow',
      'Support recovery support',
    ],
    overview: {
      title: 'Built around a clear hardware recovery workflow',
      paragraphs: [
        'This Deadlock HWID spoofer helps players recover when anti-cheat flags PC hardware but the Deadlock account is still clean. Disk and MAC profile tools ship with a restore-point checklist, compatibility scan, and post-spoof verification steps.',
        'Use this path when fresh accounts fail instantly on one machine but work elsewhere—not for account-only bans. After spoofing, load a conservative cheat profile from cheatsdeadlock.org before joining a server.',
      ],
    },
  },
  ugc: {
    images: slidesForProduct('ugc'),
    goodToKnow:
      'Gather order email, platform account details and restriction screenshots before opening a ticket. UGC structures appeals—it does not bypass platform review.',
    limitations:
      'UGC does not guarantee account restoration. Results vary by case type. Permanent anti-cheat bans may require a new account path instead of appeal.',
    systemRequirements: [
      { icon: 'reqMailOrder', text: 'Order email used at checkout on cheatsdeadlock.org.' },
      { icon: 'reqShieldAccount', text: 'Account details and ban or restriction notification if available.' },
      { icon: 'reqWifiPortal', text: 'Internet access for live support and case dashboard.' },
    ],
    fullFeatures: [
      'Custom appeal workflows',
      'Restriction dispute automation',
      'Case documentation templates',
      'Status tracking dashboard',
      'Identity verification guide',
      'Evidence upload structure',
      'Timeline tracker',
      'Follow-up response templates',
      'Multi-platform support',
    ],
    overview: {
      title: 'Built around account recovery and appeal workflows',
      paragraphs: [
        'UGC (Unban & Governance Control) is our Deadlock account recovery workspace—structured appeal workflows for platform holds, anti-cheat actions and server restrictions, not instant unban guarantees.',
        'Build custom dispute paths, track case status and rebuild your presence with smart restriction-management tools. Support walks you through each step via Support when you need hands-on help.',
      ],
    },
  },
  'unlock-all': {
    images: slidesForProduct('unlock-all'),
    goodToKnow:
      'Unlock All previews skins locally on your client. Other players on the server see your real inventory—not preview skins.',
    limitations:
      'Local preview only—does not modify in-game avatar or store state. Other players cannot see previewed skins, emotes or cosmetic overlays.',
    systemRequirements: deadlockSystemRequirements,
    fullFeatures: [
      'Cosmetic skin swap',
      'Clothing & armor skin preview',
      'Deployable & building skin preview',
      'Tool & weapon effect customizer',
      'Loading screen editor',
      'Crosshair & HUD theme',
      'Skin search & catalog',
      'Favorites list',
      'Hero build export',
    ],
    overview: {
      title: 'Built around a local cosmetic preview workflow',
      paragraphs: [
        'This Hero build preview / Unlock All utility lets you browse weapon, chromas and weapon skins locally in Deadlock—searchable catalog, favorites, and hero build export without modifying live Deadlock inventory.',
        'Skins display on your client for testing and content creation. Other players see your actual inventory, not preview skins. Available standalone for cosmetic preview without combat modules.',
      ],
    },
  },
  'cloud-dma': {
    images: slidesForProduct('cloud-dma'),
    goodToKnow:
      'Cloud DMA is sold separately from combat access. Complete the portal onboarding and compatibility scan before expecting live overlay features.',
    limitations:
      'Requires stable internet and hardware that passes the published compatibility scan. Cloud DMA does not include combat-access modules unless you buy those products separately.',
    systemRequirements: [
      { icon: 'reqWindows', text: 'Windows 10 or 11 64-bit with administrator access.' },
      { icon: 'reqWifi', text: 'Stable broadband for cloud session handoff and status checks.' },
      { icon: 'reqSettings', text: 'Follow portal onboarding before first hardware bind.' },
      { icon: 'reqShieldGuide', text: 'live support available for setup blockers with order email.' },
    ],
    fullFeatures: [
      'Cloud DMA provisioning',
      'Portal onboarding workflow',
      'Hardware compatibility scan',
      'Latency monitoring',
      'Status dashboard',
      'Session handoff guide',
      'Driver checklist',
      'setup help support',
      'Post-setup verification',
    ],
    overview: {
      title: 'Built around remote DMA onboarding',
      paragraphs: [
        'Cloud DMA is our Deadlock DMA path: DMA card provisioning, compatibility scans, and optional second-PC radar wiring—not a browser web-radar tab. Portal onboarding covers status checks and support when provisioning stalls.',
        'Choose DMA when you need hardware isolation from the game PC. Lite and Pro stay on the external loader with on-screen ESP. Pair tiers only if you also want wallhack overlays from those product pages.',
      ],
    },
  },
};

function buildTierPages(): ProductPage[] {
  return t.cheats.items.map((cheat) => {
    const slug = slugFromHref(cheat.href);
    const content = productContent[slug];
    const displayNameByPackage: Record<string, string> = {
      Lite: 'Deadlock Lite',
      Pro: 'Deadlock Pro',
    };
    const displayName = displayNameByPackage[cheat.name] ?? cheat.name;
    return {
      slug,
      kind: 'tier',
      badge: cheat.badge,
      tier: cheat.tier,
      name: cheat.name,
      title: cheat.title,
      subtitle: cheat.desc,
      desc: cheat.desc,
      features: cheat.features,
      more: cheat.more,
      variant: cheat.variant,
      buyUrl: checkoutForSlug(slug),
      images: content.images,
      overview: content.overview,
      acquisition: acquisitionFor(displayName),
      goodToKnow: content.goodToKnow,
      limitations: content.limitations,
      fullFeatures: content.fullFeatures,
      systemRequirements: content.systemRequirements,
      about: tierAbout[slug],
      body: tierBodies[slug] ?? [],
      relatedBlogSlugs: productRelatedBlogSlugs[slug] ?? [],
    };
  });
}

function buildUtilityPages(): ProductPage[] {
  return t.products.items
    .filter((p) => p.href !== productBase)
    .map((product) => {
      const slug = slugFromHref(product.href);
      const content = productContent[slug];
      return {
        slug,
        kind: 'utility',
        badge: product.badge,
        category: product.category,
        name: product.title,
        title: product.title,
        subtitle: product.subtitle,
        desc: product.desc,
        features: product.features,
        more: product.more,
        buyUrl: checkoutForSlug(slug),
        images: content.images,
        overview: content.overview,
        acquisition: acquisitionFor(product.title),
        goodToKnow: content.goodToKnow,
        limitations: content.limitations,
        fullFeatures: content.fullFeatures,
        systemRequirements: content.systemRequirements,
        body: utilityBodies[slug] ?? [],
        relatedBlogSlugs: productRelatedBlogSlugs[slug] ?? [],
      };
    });
}

export const productPages: ProductPage[] = [...buildTierPages(), ...buildUtilityPages()];

export const cheatPages = productPages.filter((p) => p.kind === 'tier');

export function getProductPage(slug: string) {
  return productPages.find((p) => p.slug === slug);
}

export function getCheatPage(slug: string) {
  return cheatPages.find((p) => p.slug === slug);
}

export function getAllProductSlugs() {
  return productPages.map((p) => p.slug);
}

export function getAllCheatSlugs() {
  return cheatPages.map((p) => p.slug);
}

export const heroSlides: ProductSlide[] = resolveProductGallery(HERO_GALLERY_IDS).map(toProductSlide);

export const productHub = {
  path: productBase,
  title: t.products.title,
  subtitle: t.products.subtitle,
  description:
    'Products hub for PC—compare combat access and utility options plus HWID Spoofer, UGC and Unlock All utilities with secure checkout.',
  buyUrl: checkoutPath('deadlock'),
};
