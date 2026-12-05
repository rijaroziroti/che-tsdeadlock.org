import type { Translations } from './types';
import { PRIMARY_CHECKOUT_PATH } from '../config/checkout';
import { PRODUCT_BASE } from '../config/site';

const productBase = PRODUCT_BASE;

export const en: Translations = {
  site: {
    name: 'Deadlock Cheats',
    domain: 'cheatsdeadlock.org',
    title: 'Buy Deadlock Cheats 2026 | Wallhack & Aim',
    description:
      'Deadlock wallhack, radar, and Pro aim on Windows PC. Compare Lite vs Pro, check status after patches, then run the loader before matchmaking.',
    discord: PRIMARY_CHECKOUT_PATH,
  },
  nav: [
    { href: `${productBase}`, label: 'Products' },
    { href: '/blog/', label: 'Blog' },
    { href: '/reviews/', label: 'Reviews' },
    { href: '/forum/', label: 'Forum' },
    { href: '/faq/', label: 'FAQ' },
    { href: '/support/', label: 'Support' },
  ],
  hero: {
    status: 'Loader build is live',
    statusPill: 'Undetected cheats · Check live status',
    statusPillHref: '/status/',
    eyebrow: '',
    title: 'Deadlock Cheats for PC: Wallhack, Radar & Aim',
    subtitle:
      'Explore Deadlock features and private loader options for Steam PC, with monthly and lifetime plans available. Find dedicated information about HWID Spoofer, UGC, Cloud DMA and Skin Changer, check the latest update status, and review available features before choosing a plan.',
    ctaPrimary: 'Get access',
    ctaPrimaryHref: PRIMARY_CHECKOUT_PATH,
    ctaDiscord: 'Shop products',
    modesLabel: 'Deadlock multiplayer modes',
    modes: ['live matches', 'matchmaking', 'ranked matches & objective lanes', 'practice lobby'],
    metrics: [
      { label: 'Stream-safe', strong: 'Yes' },
      { label: 'Patch speed', strong: 'Status posted' },
      { label: 'Access', strong: 'Features · utilities' },
      { label: 'Live support', strong: '24/7' },
    ],
  },
  features: {
    eyebrow: 'Features',
    title: 'What you buy in one Deadlock cheats package',
    subtitle:
      'Wallhack ESP, 2D radar, soft aim on Pro, and streamproof toggles. One checkout per tier, portal delivery, builds updated after Deadlock patches.',
    footerLinks: [
      { href: '/products/deadlock-cheats/pro/', label: 'See Pro feature list', primary: true },
      { href: '/blog/deadlock-wallhack-guide/', label: 'Wallhack ESP guide' },
      { href: '/products/deadlock-cheats/', label: 'Jump to products' },
    ],
    items: [
      {
        title: 'Soft aim & combat assist',
        subtitle: 'Help in fights without obvious snaps.',
        desc: 'Smoothing, FOV caps, bone priority, and recoil profiles you tune yourself. Keep it tame on matchmaking.',
        bullets: [
          'Script with smoothing and FOV circle limits',
          'movement assist that pulls the crosshair without hard snaps',
          'Target priority: head, chest or nearest bone',
          'Player profiles for rifleman, medic, and marksman role profiles',
          'Humanized delay sliders and visibility checks',
        ],
        tags: ['Deadlock soft aim', 'aim assist', 'recoil control', 'combat assist', 'pro tier'],
        bento: 'sm:col-span-2 lg:col-span-8 lg:col-start-1 lg:row-start-1',
      },
      {
        title: 'Player ESP',
        subtitle: 'See them before they swing.',
        desc: 'Player ESP that stays readable in hot drops, POI fights, and endgame circles.',
        bullets: [
          'Boxes, skeletons, names and distance',
          'Player, enemy and bot ESP',
          'Health and distance readouts with team filters',
        ],
        tags: ['Deadlock ESP', 'wallhack esp', 'player esp', 'name esp', 'radar esp'],
        bento: 'sm:col-span-2 lg:col-span-4 lg:col-start-9 lg:row-start-1',
      },
      {
        title: 'Wallhack & lane objective ESP',
        subtitle: 'Pickups, grenades, ranked.',
        desc: 'Objective and ability markers with distance filters, plus lane and soul cues for casual and ranked Deadlock queues on Steam.',
        bullets: [
          'Weapon pickup and explosive markers',
          'Player distance and team filters',
          'Bomb site and objective markers on rotate',
        ],
        tags: ['wallhack esp', 'lane objective esp', 'weapon filter esp', 'objective esp', 'ranked esp'],
        bento: 'sm:col-span-2 lg:col-span-6 lg:col-start-1 lg:row-start-2',
      },
      {
        title: 'Recoil control macros / Timing precision',
        subtitle: 'Keep the beam on target.',
        desc: 'Recoil help with per-role profiles. Start low and bump up after practice lobby tests.',
        bullets: ['Per-role recoil profiles', 'Smoothing you can dial back', 'Saved presets in the portal'],
        tags: ['recoil control macros', 'recoil control Deadlock', 'hero weapon spray', 'aim profiles', 'pro tier'],
        bento: 'sm:col-span-2 lg:col-span-6 lg:col-start-7 lg:row-start-2',
      },
      {
        title: 'Utility Suite',
        subtitle: 'Stuff on top of ESP.',
        desc: '2D radar, local skin preview, optional triggerbot, and stream-safe toggles.',
        bullets: [
          '2D radar for nearby players',
          'Hero build preview: Preview skins locally on your client',
          'Trigger Bot: Fire when the crosshair lands on a target',
          'Stream Proof: Hide overlays from OBS capture',
        ],
        tags: ['Deadlock radar', '2d radar Deadlock', 'radar Deadlock', 'skin changer', 'trigger bot'],
        bento: 'sm:col-span-2 lg:col-span-8 lg:row-span-2 lg:col-start-1 lg:row-start-3',
      },
      {
        title: 'Queue presets & auto-play helpers',
        subtitle: 'Load a profile, queue, play.',
        desc: 'Save ESP and aim profiles per playlist so you are not rebuilding sliders every night.',
        bullets: [
          'Per-mode distance and FOV defaults',
          'Conservative public server starter preset',
          'Cloud backup in the buyer portal',
          'Quick reset after patch days',
        ],
        tags: ['ranked preset', 'ranked matches & objective lanes', 'matchmaking', 'portal config', 'Deadlock presets'],
        bento: 'sm:col-span-2 lg:col-span-4 lg:row-span-2 lg:col-start-9 lg:row-start-3',
      },
      {
        title: 'Streamproof menu',
        subtitle: 'OBS-safe capture.',
        desc: 'Streamproof menu toggles keep ESP on your display while OBS or Game Bar records a clean Deadlock feed.',
        bullets: ['OBS-safe Deadlock overlays', 'Per-module streamproof menu', 'Test capture before you go live'],
        tags: ['obs safe Deadlock', 'streamproof menu', 'stream proof', 'capture hide'],
        bento: 'sm:col-span-2 lg:col-span-4 lg:col-start-1 lg:row-start-5',
      },
      {
        title: 'FOV Hack',
        subtitle: 'A small bump helps.',
        desc: 'Widen your field of view for better awareness in close quarters and open-field fights.',
        bullets: ['Adjustable FOV range', 'Quick reset to default FOV', 'Pairs with Player ESP and radar'],
        tags: ['fov hack', 'field of view', 'awareness'],
        bento: 'sm:col-span-2 lg:col-span-4 lg:col-start-5 lg:row-start-5',
      },
      {
        title: 'Cloud Config & Updates',
        subtitle: 'Same config on every PC.',
        desc: 'Same presets on every PC. Portal updates follow season patches, client updates, and anti-cheat patch days.',
        bullets: ['Cloud backup for slider profiles', 'Loader push within hours of patches', 'status channel for build notes'],
        tags: ['cloud sync', 'auto update', 'presets'],
        bento: 'sm:col-span-2 lg:col-span-4 lg:col-start-9 lg:row-start-5',
      },
    ],
  },
  whyUs: {
    eyebrow: 'Why us',
    title: 'Why people keep buying from cheatsdeadlock.org',
    subtitle:
      'Dead loaders and cranked sliders get accounts flagged. We post status when patches drop, ship sane defaults, and answer tickets with real steps.',
    usLabel: 'Deadlock Cheats',
    otherLabel: 'Typical provider',
    rows: [
      {
        title: 'Patch-day loader updates',
        desc: 'We push builds within hours of Deadlock patches. Glance at status before you queue.',
      },
      {
        title: 'Humanized aim & delays',
        desc: 'Smoothing and FOV caps with defaults that look human, not instant snaps that draw reports.',
      },
      {
        title: 'Real live support',
        desc: 'Ticket us for loader setup, configs, or HWID resets. Real staff, not copy-paste FAQ replies.',
      },
      {
        title: 'External loader + stream proof',
        desc: 'External loader with OBS-safe modes. No injecting DLLs into the Deadlock process like some older shops still push.',
      },
      {
        title: 'Cloud preset sync',
        desc: 'Weapon, ESP, and per-queue profiles sync in the portal. Same sliders on any PC without starting over.',
      },
      {
        title: 'HWID reset & license moves',
        desc: 'HWID clears and machine moves go through support. A lot of sellers lock one PC or charge per swap.',
      },
    ],
    metrics: [
      {
        value: 'Status',
        title: 'Patch updates',
        desc: 'We post on the banner when a new loader build is ready after Deadlock or VAC changes.',
      },
      {
        value: '24/7',
        title: 'Support tickets',
        desc: 'Open a ticket for setup, configs, and account issues.',
      },
      {
        value: 'Portal',
        title: 'Preset sync',
        desc: 'Save ESP and aim profiles in the buyer portal and reload them on a new PC.',
      },
    ],
  },
  setup: {
    eyebrow: 'Setup guide',
    titleLead: 'From checkout to your first public server session in just',
    titleHighlight: 'three simple steps',
    intro:
      'Checkout, open the portal, grab the loader, load a preset, and jump in. Support is there if something blocks you.',
    ctaPrimary: 'Get access',
    ctaSecondary: 'Pre-purchase FAQ',
    ctaPrimaryHref: PRIMARY_CHECKOUT_PATH,
    ctaSecondaryHref: '/faq/',
    steps: [
      {
        step: 'Step 1',
        title: 'Unlock portal & download loader',
        desc: 'Complete checkout, open your portal dashboard, and pull the latest patch loader build for Windows.',
      },
      {
        step: 'Step 2',
        title: 'Launch & configure modules',
        desc: 'Run the external loader, import player and ESP presets, and tune aim assist plus overlay sliders.',
      },
      {
        step: 'Step 3',
        title: 'Verify status & play Deadlock',
        desc: 'Check the live status banner, launch Deadlock, and play with cloud-backed profiles saved in the portal.',
      },
    ],
  },
  compatibility: {
    eyebrow: 'Platform support',
    title: 'Runs on your rig.',
    subtitle: 'Check the live status banner before launching Deadlock after updates.',
    items: ['Windows 10 & 11', 'Deadlock', 'Steam VAC ready', 'Patch-ready status', 'Auto updater', 'Instant delivery', 'live support', 'HWID spoofer', 'External cheat loader'],
  },
  cheats: {
    eyebrow: 'Combat access',
    title: 'Buy Deadlock Cheats: Lite ESP, Pro Aimbot, Prices',
    subtitle: 'Lite is info on screen. Pro adds aim and recoil help. Glance at status before you queue.',
    viewAll: 'Shop all products',
    explore: 'Get access',
    items: [
      {
        badge: 'Available',
        tier: 'Lite',
        name: 'Lite',
        title: 'Deadlock Lite — ESP & Radar for PC',
        desc: 'See players, pickups, and lane pressure on your screen. Radar and FOV help you rotate without guessing.',
        features: ['Player ESP and name tags', '2D radar overlay', 'Distance and team filters', 'Stream-safe overlay mode'],
        more: 18,
        href: `${productBase}lite/`,
        variant: 'essential',
      },
      {
        badge: 'Popular',
        tier: 'Pro',
        name: 'Pro',
        title: 'Deadlock Pro — ESP, Scripts & Combat Tools',
        desc: 'All Lite visuals plus soft aim, trigger help, and recoil control when fights get close.',
        features: ['Smooth aim assist', 'Triggerbot you can tune', 'Recoil profiles per weapon', 'Every Lite ESP module'],
        more: 28,
        href: `${productBase}pro/`,
        variant: 'popular',
      },
    ],
  },
  products: {
    eyebrow: 'Products',
    title: 'All Deadlock Cheat Products & Utilities',
    subtitle:
      'Combat tiers plus HWID spoofer, UGC, hero build preview, and Cloud DMA. Each page lists what you get before checkout.',
    viewAll: 'Shop all products',
    get: 'Get access',
    explore: 'Get access',
    items: [
      {
        badge: 'Available',
        category: 'System utility',
        title: 'HWID Spoofer — Fresh hardware ID on your PC',
        subtitle: 'For when Steam or anti-cheat flagged your machine',
        desc: 'Rotate disk, MAC, and GPU IDs with guided portal steps before you sign into a new account.',
        features: [
          'Hardware ID spoof tools',
          'Profile rotation wizard',
          'PC compatibility scan',
          'Verify IDs after reboot',
          'Setup guide in the portal',
        ],
        more: 8,
        href: `${productBase}hwid-spoofer/`,
      },
      {
        badge: 'Available',
        category: 'Account recovery',
        title: 'UGC — Account appeal workspace',
        subtitle: 'Organize bans, holds, and recovery cases',
        desc: 'Track appeal steps, save proof, and follow a clear workflow instead of guessing what to send next.',
        features: [
          'Step by step appeal paths',
          'Case notes and timelines',
          'Document checklist',
          'Status board for tickets',
          'Help from support when stuck',
        ],
        more: 5,
        href: `${productBase}ugc/`,
      },
      {
        badge: 'Available',
        category: 'Cosmetic',
        title: 'Skin Changer & Unlock All — Preview on your PC',
        subtitle: 'Try skins and hero looks locally',
        desc: 'Browse weapon and hero skins on your screen only. Friends still see your real loadout in match.',
        features: [
          'Swap cosmetic skins locally',
          'Preview rare and event skins',
          'Save favorite hero builds',
          'Search the skin catalog',
          'Works without combat tiers',
        ],
        more: 6,
        href: `${productBase}unlock-all/`,
      },
      {
        badge: 'Available',
        category: 'DMA hardware',
        title: 'Cloud DMA — Second PC radar path',
        subtitle: 'Cloud-hosted DMA box with portal onboarding',
        desc: 'Remote DMA onboarding with a compatibility scan and portal setup. Sold apart from Lite, Pro, and the other utilities on this site.',
        features: [
          'Cloud DMA provisioning',
          'Portal onboarding checklist',
          'Hardware compatibility scan',
          'Latency & status dashboard',
          'setup help support',
        ],
        more: 4,
        href: `${productBase}cloud-dma/`,
      },
    ],
  },
  blog: {
    eyebrow: 'Blog',
    title: 'Deadlock Cheat Buy Guides',
    subtitle: 'Tier picks, ESP tuning, loader setup, and what to do on patch day. Written for buyers, not search bots.',
    latestTitle: 'Guides for buyers',
    latestSubtitle: 'Pick a tier, pay safely, and launch the loader without guessing what each module does.',
    filterAll: 'All articles',
    sortLabel: 'Sort by',
    sortNewest: 'Newest first',
    sortOldest: 'Oldest first',
    sortShortRead: 'Shortest read',
    sortLongRead: 'Longest read',
    emptyFilter: 'No articles match this filter.',
    viewAll: 'Browse buy guides',
    read: 'Read & buy',
    items: [
      {
        tag: 'Guides',
        title: 'Deadlock HWID ban vs account ban: why it matters',
        slug: 'cheat-codes',
        image: '/images/blog/cheat-codes.png',
        desc: 'Hardware flag vs Steam account ban—symptoms, mistakes, and when HWID or UGC utilities actually fit.',
        date: 'Aug 20, 2026',
        readTime: '10 min read',
      },
      {
        tag: 'Guides',
        title: 'From practice commands to live Deadlock ESP & script',
        slug: 'console-tips',
        image: '/images/blog/console-tips.png',
        desc: 'Moving from practice lobbies to matchmaking? Compare Lite ESP with Pro script options before you buy for live Deadlock matchmaking.',
        date: 'Aug 19, 2026',
        readTime: '6 min read',
      },
      {
        tag: 'Setup',
        title: 'How to get Deadlock cheats working after checkout',
        slug: 'use-codes',
        image: '/images/blog/use-codes.png',
        desc: 'Portal login, loader download, and conservative presets so Deadlock ESP runs on Steam before you join matchmaking.',
        date: 'Aug 18, 2026',
        readTime: '7 min read',
      },
      {
        tag: 'Features',
        title: 'Deadlock Legit Cheat: How does the software work?',
        slug: 'deadlock-cheats-features',
        image: '/images/blog/features.png',
        desc: 'External loaders on Steam PC: how ESP and soft aim attach, portal delivery, presets, Lite vs Pro modules, and live status after patches.',
        date: 'Nov 21, 2026',
        readTime: '9 min read',
      },
      {
        tag: 'Guides',
        title: 'Private loader vs debug commands on live Deadlock servers',
        slug: 'console-cmds',
        image: '/images/blog/console-cmds.png',
        desc: 'Private match admin tools do not work on servers you do not own. Why buyers choose a private loader with ESP and script—tiers, checkout and portal access.',
        date: 'Aug 17, 2026',
        readTime: '8 min read',
      },
      {
        tag: 'Guides',
        title: 'Aim settings for ranked Deadlock play',
        slug: 'lite-vs-pro',
        image: '/images/blog/lite-vs-pro.png',
        desc: 'Pro FOV circle, smoothing, and bone priority tuned for ranked—not highlight-reel snap aim.',
        date: 'Aug 16, 2026',
        readTime: '5 min read',
      },
      {
        tag: 'Setup',
        title: 'Deadlock Pro scripts and recoil control macros explained',
        slug: 'script',
        image: '/images/blog/aimbot.png',
        desc: 'What movement assist, target priority, and timing profiles do on Pro, and how to tune them without obvious snap aim on live servers.',
        date: 'Aug 15, 2026',
        readTime: '6 min read',
      },
      {
        tag: 'Setup',
        title: 'Deadlock Lite ESP and radar setup after purchase',
        slug: 'esp',
        image: '/images/blog/esp.png',
        desc: 'Portal download, first preset, and a practice lobby test before matchmaking. When Lite is enough and when Pro scripts are worth the upgrade.',
        date: 'Aug 15, 2026',
        readTime: '5 min read',
      },
      {
        tag: 'Setup',
        title: 'Deadlock FOV widen with ESP on Lite and Pro',
        slug: 'fov',
        image: '/images/blog/fov.png',
        desc: 'FOV widening ships on Lite and stays on Pro. How much to push the slider before public server fights start to look unnatural.',
        date: 'Aug 14, 2026',
        readTime: '5 min read',
      },
      {
        tag: 'Guides',
        title: 'Buy Deadlock Hero build preview / Unlock All utility',
        slug: 'skins',
        image: '/images/blog/skins.png',
        desc: 'Buy Deadlock Hero build preview standalone or bundled with Pro. Preview cosmetic skins and emotes locally—see what you get and where to check out.',
        date: 'Aug 14, 2026',
        readTime: '6 min read',
      },
      {
        tag: 'Guides',
        title: 'Deadlock crashing or lagging? Quick fixes that work',
        slug: 'security-patch',
        image: '/images/blog/security-patch.png',
        desc: 'Stutter, crashes, and FPS drops—verify files, scaling, overlays, and drivers before you blame bans.',
        date: 'Aug 13, 2026',
        readTime: '5 min read',
      },
      {
        tag: 'Guides',
        title: 'Buy Deadlock HWID Spoofer after a ban',
        slug: 'hwid',
        image: '/images/blog/hwid.png',
        desc: 'Hardware flagged after a anti-cheat ban? Buy Deadlock HWID Spoofer, compare it to a new account, and see when UGC appeal help fits. Checkout at cheatsdeadlock.org.',
        date: 'Aug 13, 2026',
        readTime: '7 min read',
      },
      {
        tag: 'Guides',
        title: 'Checkout buy guide: features, pricing, and access (2026)',
        slug: 'buy-guide',
        image: '/images/blog/buy-guide.png',
        desc: 'Step-by-step buy guide: choose your access level, pay at secure checkout and unlock your portal. The 2026 walkthrough from feature pick to first launch.',
        date: 'Aug 12, 2026',
        readTime: '5 min read',
      },
      {
        tag: 'Setup',
        title: 'Pro script bone priority and role profiles',
        slug: 'bones',
        image: '/images/blog/bones.png',
        desc: 'Head vs chest priority and per-hero build timing on Pro. Examples for aggressive and conservative public server profiles.',
        date: 'Aug 12, 2026',
        readTime: '6 min read',
      },
      {
        tag: 'Guides',
        title: 'Security errors vs buying UGC recovery / HWID help',
        slug: 'security-error',
        image: '/images/blog/external.png',
        desc: 'anti-cheat failed to initialize is usually not a ban. Quick checks first, then when to buy UGC appeal workflows or HWID Spoofer. Then get access to Deadlock cheats.',
        date: 'Aug 11, 2026',
        readTime: '6 min read',
      },
      {
        tag: 'Guides',
        title: 'Buy external Deadlock cheats: safer loader delivery',
        slug: 'external',
        image: '/images/blog/external.png',
        desc: 'Why buyers choose external Deadlock cheats: private loader, portal updates and cloud configs. Compare products and get access instead of risky free downloads.',
        date: 'Aug 11, 2026',
        readTime: '7 min read',
      },
      {
        tag: 'Setup',
        title: 'Buy stream-proof Deadlock cheats for creators',
        slug: 'stream-proof',
        image: '/images/blog/stream-proof.png',
        desc: 'Test OBS and Discord capture before you go live. Stream-proof modes on Lite and Pro for creators who still need overlays on their own screen.',
        date: 'Aug 10, 2026',
        readTime: '5 min read',
      },
    ],
  },
  toolkit: {
    eyebrow: 'Software',
    title: 'Organized, easy to configure',
    subtitle: 'Every module is grouped for quick tuning mid-session without tabbing through chaos.',
    items: [
      { num: '01', label: 'Combat', title: 'Aim assist that adapts to your weapon', desc: 'Script, movement assist, Target priority and smoothing in one combat tab.' },
      { num: '02', label: 'Vision', title: 'ESP that stays readable', desc: 'Filter by distance, team color, and weapon pickups so pub lobbies do not look noisy.' },
      { num: '03', label: 'Radar', title: 'Awareness on a compact overlay', desc: 'Minimap-style radar with rotations, objectives and missing-call hints.' },
      { num: '04', label: 'Roles', title: 'Per-player timing profiles', desc: 'Save rifleman, medic, marksman, and machine gunner kits profiles and swap with hotkeys.' },
      { num: '05', label: 'Movement', title: 'FOV and objective awareness', desc: 'FOV widening plus name tags and distance ESP so you rotate before ticket bleed without tabbing to the map.' },
      { num: '06', label: 'Profiles', title: 'Configs for every server type', desc: 'Separate ranked matches & objective lanes, matchmaking and practice lobby presets with cloud backup.' },
    ],
  },
  workflow: {
    eyebrow: 'How it works',
    badge: '4 easy steps',
    titleBefore: 'From status check to',
    titleHighlight: 'saved profile.',
    subtitle: 'Buy, download, save a profile, play. No mystery steps in between.',
    ctaLabel: 'Get access',
    ctaHref: PRIMARY_CHECKOUT_PATH,
    ctaSecondary: 'Pre-purchase FAQ',
    ctaSecondaryHref: '/faq/',
    items: [
      {
        num: '01',
        phase: 'Before purchase',
        title: 'Check anti-cheat status',
        desc: 'Read the live banner on cheatsdeadlock.org before you buy or launch.',
      },
      {
        num: '02',
        phase: 'Checkout',
        title: 'Choose your access plan',
        desc: 'Pick the access level that matches how you play.',
      },
      {
        num: '03',
        phase: 'Loader',
        title: 'Launch & configure',
        desc: 'Download from the portal, enable modules, and tune smoothing on a test server.',
      },
      {
        num: '04',
        phase: 'In-game',
        title: 'Save your profile',
        desc: 'When settings feel right, Save public server and rush cap presets to the cloud.',
      },
    ],
  },
  fieldNotes: {
    eyebrow: 'Field notes',
    title: 'Built for how Deadlock plays.',
    items: [
      { num: '01', title: 'Patch-day ready', desc: 'Patch notes hit Support and the portal before the official blog—check before you queue for a session.' },
      { num: '02', title: 'Conservative defaults', desc: 'Start with safe smoothing and ESP ranges, then tune up—not the other way around.' },
      { num: '03', title: 'Real live support', desc: 'Stuck on the loader or player configs? support staff walk you through it—not copy-paste FAQs.' },
    ],
  },
  support: {
    eyebrow: 'Support',
    title: 'Deadlock Cheats support',
    subtitle: 'Loader, HWID, checkout and account help.',
    channels: [
      {
        icon: 'navFaq',
        title: 'FAQ',
        desc: 'Compatibility, ban risk and setup answers.',
        linkLabel: 'View FAQ',
        href: '/faq/',
      },
      {
        icon: 'navProducts',
        title: 'Products',
        desc: 'Compare utilities, features, and checkout paths before you buy.',
        linkLabel: 'View products',
        href: '/products/deadlock-cheats/',
      },
      {
        icon: 'messageCircle',
        title: 'Forum',
        desc: 'Buyer-style threads on ESP tuning, loaders, and patch-day status.',
        linkLabel: 'Browse forum',
        href: '/forum/',
      },
      {
        icon: 'navBlog',
        title: 'Guides',
        desc: 'Setup walkthroughs, Lite vs Pro comparisons, and patch-day checklists.',
        linkLabel: 'Browse guides',
        href: '/blog/',
      },
    ],
    buyingGuide: {
      howBuyingTitle: 'How buying works',
      steps: [
        {
          num: '01',
          icon: 'target',
          title: 'Pick your plan',
          desc: 'Open a product on the hub, check live status and feature lists, and choose Lite, Pro, or a utility that fits how you play Deadlock.',
        },
        {
          num: '02',
          icon: 'faqAfterBuy',
          title: 'Pay',
          desc: 'Enter your email on our partner checkout and pay with the method you prefer. Use the same email you want tied to portal access.',
        },
        {
          num: '03',
          icon: 'shieldCheck',
          title: 'Get your portal access',
          desc: 'After payment confirms, your buyer portal unlocks the loader, setup guide, and configs. Bookmark the order confirmation link.',
        },
      ],
      chooseTitle: 'How to choose a Deadlock hack',
      chooseParagraphs: [
        'Compare tiers on the <a href="/products/deadlock-cheats/">products hub</a> and open Lite or Pro for screenshots, system requirements, and module lists. Utilities—HWID Spoofer, UGC, Hero build preview, Cloud DMA—have their own checkout paths when you need hardware, appeals, or cosmetics only.',
        'Check <a href="/status/">live status</a> and key availability before you buy. The status page and homepage banner show when builds were last verified—especially important after Deadlock or anti-cheat patches.',
        'This support page covers loader delivery and tickets; <a href="/terms/">Terms of Sale</a> explain refunds and license rules. Read the <a href="/blog/buy-guide/">buying guide</a> if your preferred plan shows offline while a new build is in progress.',
      ],
    },
    trustSection: {
      title: 'Why our buyers stay',
      cards: [
        {
          icon: 'instantDelivery',
          kicker: 'Instant portal',
          title: 'Worldwide delivery',
          desc: 'Digital checkout unlocks the buyer portal in every region. No physical shipment—grab the loader when payment clears.',
        },
        {
          icon: 'shield',
          kicker: 'Status-checked builds',
          title: 'Secure & reliable',
          desc: 'We post loader status after Deadlock Steam VAC patches. Run modules only when the banner shows online on your tier.',
        },
        {
          icon: 'clock',
          kicker: '< 24h on patch days',
          title: '24/7 ticket help',
          desc: 'Real staff for loader, HWID, and checkout tickets. Include order ID, Windows build, and screenshots when you write in.',
        },
      ],
    },
    checkoutCallout: {
      body:
        'Lite and Pro share checkout with enemy ESP, weapon pickup markers, humanized aim, and 2D radar. HWID Spoofer, UGC, Skin Changer and Cloud DMA each use separate checkout.',
      note: 'Lite & Pro share the same checkout · Spoofer, UGC, Skin Changer and Cloud DMA are separate',
    },
    ticketPlaybook: {
      eyebrow: 'Ticket playbook',
      title: 'What to check before a ticket',
      subtitle:
        'Staff use this same list. Hit status, loader, utilities, checkout, and tier questions first so your ticket stays short.',
      tabs: [
        {
          id: 'before-ticket',
          num: '01',
          label: 'Before you open a ticket',
          steps: [
            'Check the live <a href="/status/">status banner</a> on the homepage and in the status channel—especially after a Deadlock update or anti-cheat patch. If status is offline, wait for the new build instead of forcing an old loader.',
            'Download the loader only from your buyer portal (linked in your order email). Do not run files from DMs, YouTube links, or forum attachments.',
            'Have your checkout order ID, Windows version (10 or 11), Deadlock build, product tier, and a screenshot of the exact error ready. Redact unrelated personal info from screenshots when possible.',
          ],
        },
        {
          id: 'loader',
          num: '02',
          label: 'Loader and in-game issues',
          steps: [
            'Start the loader before Deadlock, use the setup guide for your tier, and test on a private or low-pop server with conservative ESP ranges and script smoothing.',
            'If anti-cheat shows “failed to initialize,” read the <a href="/blog/security-error/">security errors guide</a> on the blog first—many cases are driver or overlay conflicts, not a ban. Include whether the issue started right after a patch.',
            'For script or ESP tuning, say which hero you play and whether you are on casual or ranked. Staff can suggest portal presets; they cannot guarantee ban immunity.',
          ],
        },
        {
          id: 'utilities',
          num: '03',
          label: 'HWID Spoofer and utilities',
          steps: [
            'For HWID Spoofer: say if you already created a restore point and whether identifiers changed after reboot.',
            'For UGC recovery: include ban or restriction type, platform notice text, and what you already submitted.',
            'For Hero build preview or Cloud DMA: specify standalone vs bundled with combat access and your portal onboarding step.',
          ],
        },
        {
          id: 'checkout',
          num: '04',
          label: 'Checkout and portal access',
          steps: [
            'Use the payment email that matches checkout—portal keys are tied to that address.',
            'If login fails, say whether you completed payment, which product slug you bought, and any SmartScreen or antivirus blockers.',
            'For wrong tier purchased, say whether you bought Lite or Pro before asking for a swap. See the <a href="/products/deadlock-cheats/">products hub</a> first.',
          ],
        },
        {
          id: 'pre-purchase',
          num: '05',
          label: 'Buying help (pre-purchase)',
          steps: [
            'Read <a href="/blog/lite-vs-pro/">Lite vs Pro</a>, the <a href="/faq/">FAQ</a>, and <a href="/reviews/">reviews</a>—most tier questions are answered there.',
            'State your goal: ESP-only Lite, script assists on Pro, or a utility-only path (spoofer, UGC, or Hero build preview).',
            'Ask about ban risk and patch-day status only after checking <a href="/status/">live status</a>—staff cannot promise permanent undetected access.',
          ],
        },
        {
          id: 'expect',
          num: '06',
          label: 'What to expect from support',
          steps: [
            'Replies cover loader steps, portal access, and HWID or UGC workflows—not in-game coaching or guaranteed unbans.',
            'Patch days may delay answers while builds are validated—status updates post to the site and portal first.',
            'Keep one thread per order ID; duplicate tickets slow matchmaking for everyone.',
          ],
        },
      ],
    },
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Deadlock cheats FAQ: checkout, tiers, and ban risk',
    subtitle: 'Tiers, loader delivery, Windows reqs, and what can get you banned. Short answers, no fluff.',
    items: [
      {
        num: '01',
        q: 'Where do I check if Deadlock cheats are online?',
        a: 'The live status banner is on cheatsdeadlock.org and in the status channel. Always check after a season patch, patch or anti-cheat update.',
      },
      {
        num: '02',
        q: 'What happens after I buy?',
        a: 'Your portal unlocks the loader, setup guide and config library via our secure checkout. Follow the guide before launching Deadlock.',
      },
      {
        num: '03',
        q: 'Can I get banned using third-party Deadlock cheats?',
        a: 'Yes—any modification carries risk. Steam VAC, server-side checks and matchmaking enforcement keep evolving detection and reports. Read current status and accept the risk before use.',
      },
      {
        num: '04',
        q: 'Which platforms are supported?',
        a: 'Windows 10 or 11, 64-bit only. Consoles, macOS, and Linux are not supported.',
      },
      {
        num: '05',
        q: 'Can I move my license to a new PC?',
        a: 'Yes—use the HWID reset in your portal or open a Support ticket. Limits depend on your access plan.',
      },
      {
        num: '06',
        q: 'Where are products and utilities listed?',
        a: 'Hack tiers, HWID Spoofer, UGC and Hero build preview live at cheatsdeadlock.org/products/deadlock-cheats/ with feature lists and checkout via our partner.',
      },
    ],
  },
  footer: {
    tagline:
      'Buy Deadlock cheats — ESP, aim assist & utilities for PC. Secure checkout at cheatsdeadlock.org',
    exploreTitle: 'Explore Deadlock cheats pages',
    exploreLinksLeft: [
      { href: '/products/deadlock-cheats/', label: 'Open products hub for all tiers' },
      { href: '/products/deadlock-cheats/hwid-spoofer/', label: 'Deadlock HWID Spoofer page' },
      { href: '/products/deadlock-cheats/unlock-all/', label: 'Skin Changer cosmetics page' },
      { href: '/products/deadlock-cheats/utilities/', label: 'Compare Spoofer, UGC, Skin & Cloud DMA' },
      { href: '/blog/lite-vs-pro/', label: 'Compare Lite vs Pro tiers' },
      { href: '/blog/deadlock-wallhack-guide/', label: 'Wallhack & radar ESP guide' },
      { href: '/blog/', label: 'Full blog guides archive' },
      { href: '/reviews/', label: 'Verified buyer reviews' },
      { href: '/about/', label: 'About Deadlock Cheats store' },
    ],
    exploreLinksRight: [
      { href: '/products/deadlock-cheats/pro/', label: 'Buy Deadlock Pro cheats' },
      { href: '/products/deadlock-cheats/ugc/', label: 'UGC Steam recovery tools' },
      { href: '/products/deadlock-cheats/cloud-dma/', label: 'Cloud DMA loader layer' },
      { href: '/blog/buy-guide/', label: 'How to buy Deadlock cheats' },
      { href: '/blog/security-patch/', label: 'Deadlock patch-day checklist' },
      { href: '/blog/hero-scripts-combos/', label: 'Hero scripts and combos guide' },
      { href: '/faq/', label: 'Buying FAQ before checkout' },
      { href: '/forum/', label: 'Buyer forum Q&A threads' },
      { href: '/support/', label: 'Support delivery & tickets' },
    ],
    checkoutCta: 'Go to secure checkout',
    shop: 'Shop',
    shopLinks: [
      { href: '/#features', label: 'What you can buy', scrollTarget: 'features' },
      { href: '/products/deadlock-cheats/', label: 'Buy Deadlock cheats' },
      { href: '/products/deadlock-cheats/', label: 'Shop all products' },
      { href: '/reviews/', label: 'Buyer reviews' },
      { href: '/blog/buy-guide/', label: 'Buy guides & tier tips' },
      { href: '/faq/', label: 'Pre-purchase FAQ' },
    ],
    support: 'Support',
    supportLinks: [
      { href: '/products/deadlock-cheats/', label: 'Deadlock products hub' },
      { href: '/products/deadlock-cheats/pro/', label: 'Pro tier feature list' },
      { href: '/products/deadlock-cheats/utilities/', label: 'Utilities compare hub' },
      { href: '/products/deadlock-cheats/hwid-spoofer/', label: 'HWID Spoofer product' },
      { href: '/blog/buy-guide/', label: 'How to buy Deadlock cheats' },
      { href: '/blog/', label: 'Blog archive' },
      { href: '/reviews/', label: 'Buyer feedback' },
      { href: '/forum/', label: 'Buyer Q&A forum' },
      { href: '/faq/', label: 'Pre-purchase FAQ' },
      { href: '/status/', label: 'Status verification & editorial' },
      { href: '/support/', label: 'Ticket help & delivery' },
    ],
    legal: 'Legal',
    legalLinks: [
      { href: '/about/', label: 'About' },
      { href: '/privacy/', label: 'Privacy Policy' },
      { href: '/terms/', label: 'Terms & Conditions' },
    ],
  },
  legalPages: {
    about: {
      title: 'About Our Cheats Store',
      description:
        'Meet the team behind cheatsdeadlock.org: Deadlock Lite and Pro on PC, plus utilities, with honest guides and support after checkout.',
      sections: [
        {
          heading: 'Who we are',
          paragraphs: [
            'Deadlock Cheats (cheatsdeadlock.org) is a buyer-focused storefront for Deadlock tools on PC. We publish feature comparisons, setup guides, and honest risk notes so you know what you are buying before checkout.',
            'We are not affiliated with the the Deadlock developers or publishers. Product names on this site describe software categories (ESP, script, utilities), not official game features.',
          ],
        },
        {
          heading: 'What we sell',
          paragraphs: [
            'Lite covers player ESP, name tags and distance ESP, radar, and FOV widening. Pro adds script, movement assist, target priority, and recoil control macros on top of every Lite module. Utilities (HWID Spoofer, UGC, Hero build preview, Cloud DMA) checkout separately. Each product page lists modules, screenshots, and Windows 10/11 requirements.',
            'Utilities sold separately: HWID Spoofer for hardware-flag recovery, UGC tools for structured ban and account appeals, and Hero build preview / Unlock All for local cosmetic preview. The utilities comparison page explains which tool fits a ban versus a cosmetic goal.',
            'Every listing links to secure checkout through our payment partner. After purchase, your buyer portal provides the loader, setup guide, and config library for the tier you bought.',
          ],
        },
        {
          heading: 'How buying works',
          paragraphs: [
            'Use Get access on the homepage or product page to open checkout. You will complete payment on our partner checkout, then receive portal access for downloads. Keep your order confirmation email—support tickets ask for that order ID.',
            'Not sure which feature set to pick? Start with the feature comparison guide on the blog, the features guide for every module, or the pre-purchase FAQ. Buyer reviews on /reviews/ describe real setups on live matches matches (ESP tuning, stream-proof overlays, spoofer workflows).',
            'We do not sell loader files through unsolicited DMs or random download links. Only use files from your portal after checkout.',
          ],
        },
        {
          heading: 'How we update after Deadlock patches',
          paragraphs: [
            'season patch days and anti-cheat updates can disable modules until a new build ships. We post status on the homepage banner and in status channel when builds are online, testing, or offline.',
            'When the banner shows offline, do not launch modules. Wait for the updated loader and read the patch-day checklist on the blog before you queue again.',
            'Blog posts cover post-patch workflows: checking status, downloading the latest loader, loading conservative presets, and when HWID Spoofer or UGC help applies after a ban.',
          ],
        },
        {
          heading: 'Proof and self-serve answers',
          paragraphs: [
            'The FAQ answers feature differences, ban risk, Windows/Deadlock requirements, and what happens after checkout. The forum hosts buyer-style Q&A on ESP setup, aim smoothing, and utility choice—search there before opening a ticket.',
            'Product pages include gameplay screenshots updated for current seasons. Reviews are labeled by product (Pro, HWID Spoofer, UGC, Hero build preview) so you can read feedback relevant to your purchase.',
          ],
        },
        {
          heading: 'Support',
          paragraphs: [
            'Loader errors, HWID Spoofer setup, and checkout questions go through Support tickets (linked on the Support page). Include your order ID, Windows build, Deadlock session type, and a screenshot of any error text.',
            'We aim to respond to loader and checkout tickets within one business day (Monday–Friday, UTC+5). On Deadlock patch days, read /status/ before you open a ticket—most “not working” reports are offline builds until we publish an update.',
            'For billing or refund policy questions, read the Terms of Sale first—then open a ticket if your case matches the supported refund criteria (fault on our side on a supported setup with the status banner online).',
          ],
        },
        {
          heading: 'Checkout partner & independence',
          paragraphs: [
            'Payments and card processing run on our checkout partner’s domain—you leave cheatsdeadlock.org during purchase. We never store full card numbers on this marketing site; portal access and loader delivery happen after the partner confirms payment.',
            'Deadlock Cheats is not affiliated with the Deadlock developers, or anti-cheat vendors. Product names describe third-party software categories, not official in-game features.',
          ],
        },
      ],
    },
    brand: {
      title: 'Brand kit & link to us',
      description:
        'Official cheatsdeadlock.org name, logo files, preferred anchor text, and citation URLs for reviews, affiliates, and partners.',
      sections: [
        {
          heading: 'Site identity',
          paragraphs: [
            'Brand name: Deadlock Cheats (storefront on cheatsdeadlock.org). Canonical URL: https://cheatsdeadlock.org/ — always use HTTPS and the cheatsdeadlock.org host (no www).',
            'One-line description: Deadlock PC cheats with Lite ESP/radar and Pro script modules, live status after patches, and setup guides before checkout.',
            'Primary pillar guides to cite: /blog/compare-deadlock-cheats/ (comparison), /blog/use-codes/ (loader setup), /blog/hero-scripts-combos/ (hero scripts and combos), /blog/loader-update-habits/ (anti-cheat and undetected labels), /faq/ (pre-purchase answers).',
          ],
        },
        {
          heading: 'Preferred anchor text',
          paragraphs: [
            'Use natural anchors: “Deadlock Cheats”, “cheatsdeadlock.org”, “Deadlock Lite and Pro guides”, or the exact article title you are referencing. Avoid misleading anchors such as “official Deadlock” or “undetected forever”.',
            'When linking to a product, point to /products/deadlock-cheats/ or the specific tier page (Lite, Pro, utilities) rather than checkout gateways under /go/.',
          ],
        },
        {
          heading: 'Logo assets',
          paragraphs: [
            'DEADLOCK wordmark: /images/brand/deadlock-wordmark.webp (footer, forum, schema). Download /brand/deadlock-wordmark-source.png. Navbar emblem only: /brand/deadlock-nav-mark.png from /brand/deadlock-mark-source.png. Browser tabs: /favicon.ico, /favicon-192.png, /apple-touch-icon.png (generated from the wordmark).',
            'Hotlinking is allowed. Always use object-fit: contain at sufficient size (≥56px); do not crop the ring or lettering or stretch aspect ratio. Attribute as “Deadlock Cheats (cheatsdeadlock.org)” on partner and review pages.',
          ],
        },
        {
          heading: 'Feeds & discovery',
          paragraphs: [
            'RSS: /rss.xml · Sitemap: /sitemap-index.xml · Humans: /humans.txt · LLM policy: /llms.txt.',
            'Discord community (buyer support): link only when your audience expects Discord; set PUBLIC_DISCORD_URL or PUBLIC_ORG_SAME_AS if you need a custom profile list in schema.',
          ],
        },
        {
          heading: 'Backlinks & third-party reviews (E-E-A-T)',
          paragraphs: [
            'We welcome honest comparison posts, YouTube setup walkthroughs, and forum write-ups that link to our pillar guides—not checkout gateways under /go/.',
            'Preferred citations: https://cheatsdeadlock.org/blog/deadlock-cheats-features/ (module list), /blog/compare-deadlock-cheats/ (tier comparison), /status/ (build banner), and /brand/ for logo usage.',
            'Send your draft URL to support@cheatsdeadlock.org if you want a quote added to /reviews/. We do not buy PBN links, reciprocal link wheels, or paid keyword stuffing.',
          ],
        },
        {
          heading: 'Partnership contact',
          paragraphs: [
            'Review copies, comparison listings, and affiliate requests: email support@cheatsdeadlock.org with your site URL, audience, and planned anchor text. We do not pay for paid link schemes or PBN placements.',
            'If you publish a hands-on review, mention /reviews/ so buyers can find your write-up when we syndicate quotes.',
          ],
        },
      ],
    },
    privacy: {
      title: 'Privacy Policy — Data, Cookies & Checkout',
      description:
        'Privacy policy for cheatsdeadlock.org: how we handle cookies, analytics, Support tickets, checkout partners, data retention and your rights as a shopper.',
      sections: [
        {
          heading: 'Scope',
          paragraphs: [
            'This privacy policy covers cheatsdeadlock.org—the marketing site, guides, and product pages. It does not govern third-party checkout, payment processing, or your buyer portal; those services have their own policies when you leave our domain.',
            'Last updated: October 2026. We may revise this page when our analytics or support tools change; material updates will be reflected in the date above.',
          ],
        },
        {
          heading: 'Information we collect',
          paragraphs: [
            'When Google Analytics is enabled, we may receive aggregated metrics such as pages viewed, referral source, device category, browser, and approximate geography. We use this to see which buy guides and product pages help shoppers—not to build individual advertising profiles on this site.',
            'If you open a live support ticket, we see what you send there: Support username, message text, attachments you choose to upload, and any order ID or email you provide for billing lookup.',
            'We do not ask for your Deadlock account password on cheatsdeadlock.org. We do not store payment card numbers, CVV codes, or full billing addresses on this domain.',
          ],
        },
        {
          heading: 'Information we do not sell',
          paragraphs: [
            'We do not sell your personal information to data brokers. Secure checkout links on our partner site may use their own tracking when you complete a purchase on their domain—that processing is governed by the checkout provider’s policy, not this page.',
          ],
        },
        {
          heading: 'How we use data',
          paragraphs: [
            'Analytics inform content updates: which FAQ topics need expansion, which product pages get the most pre-purchase traffic, and whether mobile readers can load guides quickly.',
            'Support data is used only to troubleshoot loader issues, utility setup, or order access. Staff may reference your ticket history if you follow up on the same order ID.',
          ],
        },
        {
          heading: 'Cookies and local storage',
          paragraphs: [
            'Analytics cookies (when enabled) measure traffic volume. You can block or delete cookies in your browser; the site remains readable without them.',
            'We store theme preference (light or dark) in local storage so your choice persists between visits. That value stays on your device unless you clear site data.',
            'We do not use advertising cookies on cheatsdeadlock.org for retargeting across unrelated websites.',
          ],
        },
        {
          heading: 'Checkout and delivery partners',
          paragraphs: [
            'Clicking Get access opens our secure partner checkout in the same browser tab to pay and receive portal credentials. Name, email, payment method, and fraud-prevention signals are handled by that provider.',
            'We may receive confirmation that a purchase completed (for example order ID and product tier) through support workflows you initiate—we do not host the payment form itself.',
          ],
        },
        {
          heading: 'Security',
          paragraphs: [
            'cheatsdeadlock.org is served over HTTPS. Do not send payment details or portal passwords through Support tickets; use the official checkout and portal only.',
          ],
        },
        {
          heading: 'Data retention',
          paragraphs: [
            'Analytics retention follows the configuration in Google Analytics when the service is active. Support ticket content is kept as long as needed to resolve the issue and for reasonable follow-up on the same order.',
            'You may ask us to delete support messages that are no longer needed after a case is closed, subject to legal or fraud-prevention holds.',
          ],
        },
        {
          heading: 'Your choices and rights',
          paragraphs: [
            'You can opt out of analytics cookies via browser settings or extensions. For portal or billing data held by the checkout provider, contact that provider using the links in your order email.',
            'For privacy questions about cheatsdeadlock.org or Support tickets, open a ticket from the Support page. For purchase disputes, see the Terms of Sale.',
          ],
        },
        {
          heading: 'Children',
          paragraphs: [
            'cheatsdeadlock.org is not directed at children under 13, and we do not knowingly collect personal information from children. Deadlock is rated for mature audiences; purchasers must comply with Deadlock account and local age rules.',
          ],
        },
      ],
    },
    terms: {
      title: 'Deadlock Cheats Terms of Sale',
      description:
        'Rules for purchasing Deadlock hack licenses on cheatsdeadlock.org—delivery, personal use, refunds, ban risk and acceptable product use.',
      sections: [
        {
          heading: 'Agreement',
          paragraphs: [
            'Last updated: September 2026. By using cheatsdeadlock.org or completing checkout for any product listed here, you agree to these Terms & Conditions and our Privacy Policy.',
          ],
        },
        {
          heading: 'What you purchase',
          paragraphs: [
            'We sell access to Deadlock combat packages and utility tools (HWID Spoofer, UGC, Hero build preview / Unlock All) delivered through a portal and loader for the Deadlock on Windows.',
            'Feature lists on each product page describe what is included at the time of purchase. Modules can change when Deadlock or anti-cheat updates.',
          ],
        },
        {
          heading: 'Checkout and delivery',
          paragraphs: [
            'Payment and license delivery run on external checkout pages. cheatsdeadlock.org does not process or store payment card numbers.',
            'After purchase, use the portal linked from your order flow to download the current loader and setup guide before launching Deadlock.',
          ],
        },
        {
          heading: 'License use',
          paragraphs: [
            'Licenses are for your personal use only. Do not share loader files, portal logins, or license keys. HWID and device limits depend on your access plan and are enforced in the portal.',
          ],
        },
        {
          heading: 'Refunds and purchases',
          paragraphs: [
            'All sales are final once checkout completes. We do not refund change-of-mind purchases, account bans, anti-cheat or account restrictions, or issues caused by ignoring setup guides or running modules while the status banner shows offline.',
            'If the product does not work as described on a supported setup—Deadlock on Windows 10/11, current loader from the portal, and the live status banner showing online when you started—open a ticket on our Support. Include your order ID, Windows version, Deadlock build, and screenshots or exact error text from the loader.',
            'We may, at our discretion, offer a fix, replacement access, or partial/full refund when we confirm a fault on our side. We are not obligated to approve every request.',
          ],
        },
        {
          heading: 'Availability and risk',
          paragraphs: [
            'Third-party tools for Deadlock can conflict with game updates and anti-cheat patches. Matchmaking enforcement may take action against accounts. You use this software at your own risk, including possible bans.',
            'Check the homepage status banner before every session. Do not join servers while modules are offline or misaligned after a patch.',
          ],
        },
        {
          heading: 'Changes',
          paragraphs: [
            'We may update these terms. The “Last updated” date at the top will change when we do. Continued use of the site after changes means you accept the revised terms.',
          ],
        },
        {
          heading: 'Support',
          paragraphs: [
            'For terms, billing, or loader questions, join our Support and open a ticket via the Support page. See also our Privacy Policy for how we handle site data.',
          ],
        },
      ],
    },
    support: {
      title: 'Deadlock Cheats live support',
      description:
        'Get live support for Deadlock loader errors, HWID Spoofer setup and checkout questions at cheatsdeadlock.org.',
      sections: [
        {
          heading: 'Before you open a ticket',
          paragraphs: [
            'Start on the Support tab workflow above: status check, portal-only downloads, and the error details we need in a ticket.',
            'Terms below cover refunds, licenses, and risk. Loader how-to stays in the blog pillars and FAQ so we do not repeat the same steps in two voices.',
          ],
        },
        {
          heading: 'Loader and in-game issues',
          paragraphs: [
            'Start the loader before Deadlock, use the setup guide tier for your purchase, and test on a private or low-pop server with conservative ESP ranges and aim smoothing.',
            'If Steam VAC shows “failed to initialize,” read the Security errors guide on the blog first—many cases are driver or overlay conflicts, not a ban. Include whether the issue started right after a patch.',
            'For aim or ESP help, name your hero and queue (casual vs ranked). Staff can point at portal presets; they will not promise you cannot be banned.',
          ],
        },
        {
          heading: 'HWID Spoofer and utilities',
          paragraphs: [
            'HWID tickets: note whether you are on a fresh Deadlock account, if anti-cheat flagged hardware, and whether you ran the compatibility scan from the spoofer guide. Follow cleanup steps before relaunching Deadlock.',
            'UGC tickets: describe ban type (Deadlock account, Steam VAC, public server restrictions) and what appeal steps you already tried. UGC tools organize cases—they do not automatically remove bans.',
            'Hero build preview tickets: confirm you purchased the utility or Pro that includes it, and whether the issue is preview-only (client-side) versus a loader error.',
          ],
        },
        {
          heading: 'Checkout and portal access',
          paragraphs: [
            'If payment succeeded but portal access is missing, wait a few minutes and check spam for the order email. Open a ticket with the order ID and the email used at checkout—do not share card numbers in Support.',
            'Wrong tier purchased? Ask in a ticket before rebuying; staff may advise upgrade paths through the portal when available.',
            'Refund requests must match the criteria in our Terms of Sale (fault on our side on a supported setup with status online). Change-of-mind or ban-related refunds are not offered.',
          ],
        },
        {
          heading: 'Buying help (pre-purchase)',
          paragraphs: [
            'Compare combat access and utility options on the products hub, read feature comparison and the features guide, or search the FAQ for tier and ban-risk questions. Reviews on /reviews/ are grouped by product for ESP, Pro, spoofer, and UGC feedback.',
            'Utility shoppers: use the utilities comparison table for HWID Spoofer vs UGC vs Hero build preview, then open the product page for screenshots and requirements before Get access.',
          ],
        },
        {
          heading: 'What to expect from support',
          paragraphs: [
            'Tickets are answered in Support when staff are online—peak times follow EU and US evenings. One ticket per issue keeps threads clear; bump only after 24 hours with new logs if nothing changed.',
            'We do not provide ban guarantees, server unbans, or instructions to evade Deadlock rules. We help with loader delivery, setup, and product behavior described on cheatsdeadlock.org.',
          ],
        },
      ],
    },
  },
  ui: {
    skipLink: 'Skip to main content',
    browseCheats: 'Get access',
    browseCheatsMobile: 'Get access',
    homeAria: 'Deadlock Cheats home',
    checkoutAria: 'Get access to Deadlock Cheats',
    discordAria: 'Join Deadlock Cheats community',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    themeLight: 'Switch to light mode',
    themeDark: 'Switch to dark mode',
  },
};
