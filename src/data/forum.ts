export interface ForumComment {
  author: string;
  age: string;
  score: number;
  body: string;
  replies?: ForumComment[];
}

export interface ForumPost {
  slug: string;
  category: string;
  categoryTone: 'purple' | 'blue' | 'green' | 'orange';
  title: string;
  excerpt: string;
  author: string;
  age: string;
  /** Total visible replies (top-level comments + nested replies). Set via `attachReplyCount`. */
  commentsCount: number;
  upvotes: number;
  flair?: string;
  body: string[];
  comments: ForumComment[];
  sourceTitle?: string;
  sourcePath?: string;
}

/** Count every reply rendered in the thread (including nested `replies`). */
export function countForumReplies(comments: ForumComment[]): number {
  let total = 0;
  for (const comment of comments) {
    total += 1;
    if (comment.replies?.length) {
      total += countForumReplies(comment.replies);
    }
  }
  return total;
}

export function attachReplyCount(post: ForumPost): ForumPost {
  return { ...post, commentsCount: countForumReplies(post.comments) };
}

export const forumCategories = [
  { name: 'General', tone: 'purple', icon: 'users' },
  { name: 'Guides & Builds', tone: 'blue', icon: 'navBlog' },
  { name: 'Patch Talk', tone: 'orange', icon: 'refresh' },
  { name: 'Community', tone: 'green', icon: 'messageCircle' },
] as const;

function guideDiscussion(input: {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categoryTone: ForumPost['categoryTone'];
  sourceTitle: string;
  sourcePath: string;
  upvotes: number;
  author?: string;
  age?: string;
  answer: string;
  detail: string;
  tip: string;
  tipAuthor?: string;
  extraBody?: string[];
}): ForumPost {
  const { answer, detail, tip, tipAuthor, extraBody, author, age, ...post } = input;
  return {
    ...post,
    excerpt: answer,
    author: author ?? 'portal_regular',
    age: age ?? '2 days ago',
    commentsCount: 1,
    flair: 'Guide Q&A',
    body: [answer, detail, ...(extraBody ?? [])],
    comments: [{ author: tipAuthor ?? 'late_night_queue', age: '1 day ago', score: 4, body: tip }],
  };
}

/** Guide Q&A aligned to blog pillar H1s (humanized questions). */
const blogTopicGuidePosts: ForumPost[] = [
  guideDiscussion({
    slug: 'buy-features-access-delivery',
    title: 'Checkout has features, access, delivery — what is each row?',
    upvotes: 71,
    excerpt: 'Checkout page has a dozen rows. Trying to understand what I pay for before the card goes through.',
    category: 'Community',
    categoryTone: 'green',
    sourceTitle: 'Deadlock Legit Cheat: How does the software work?',
    sourcePath: '/blog/deadlock-cheats-features/',
    author: 'first_cart',
    answer:
      'Features are the modules in your tier table. Access is your portal login plus how long the sub runs. Delivery is the loader download and update channel after payment clears.',
    detail:
      'I thought “instant access” meant the game would change by itself. It does not — you still install from the portal and pick presets like any other PC tool.',
    tip: 'Read the features pillar once, then match three rows you will actually toggle in week one.',
    tipAuthor: 'patient_buyer',
  }),
  guideDiscussion({
    slug: 'cheat-features-esp-aim-utilities',
    title: 'ESP vs aim vs utilities — which tab is which tier?',
    upvotes: 64,
    excerpt: 'Friend keeps naming tabs I do not see on Lite. What is combat vs utility checkout?',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    sourceTitle: 'How to compare Deadlock cheats before you buy',
    sourcePath: '/blog/compare-deadlock-cheats/',
    author: 'tier_confused',
    answer:
      'ESP and radar are awareness. Aim assist and recoil stuff sit on Pro. Utilities like skin preview or HWID help are separate products with their own limits.',
    detail:
      'I almost bought Pro for ESP only because the marketing screenshots showed everything at once. Comparison blog broke it into columns that made sense.',
    tip: 'Highlight only rows you wish you had in your last loss. Ignore the rest for now.',
    tipAuthor: 'lite_to_pro',
  }),
  guideDiscussion({
    slug: 'purchase-guide-feature-overview',
    title: 'Deadlock cheats purchase guide — where is the honest feature overview?',
    upvotes: 58,
    excerpt: 'About to buy but I want one walkthrough that is not a hype reel.',
    category: 'Community',
    categoryTone: 'green',
    sourceTitle: 'Checkout buy guide: features, pricing, and access (2026)',
    sourcePath: '/blog/buy-guide/',
    author: 'checkout_nervous',
    answer:
      'Start at the buy guide: pick tier, pay, open portal, download loader, test in practice lobby. Feature overview tables link from that post to ESP, Pro, and utility pages.',
    detail:
      'I skipped straight to combat checkout and missed that utilities bill separately. Not tragic, just an extra email thread.',
    tip: 'Screenshot your order confirmation. Support asks for it more than you expect.',
    tipAuthor: 'portal_regular',
  }),
  guideDiscussion({
    slug: 'aimbot-targeting-fov-settings',
    title: 'Deadlock aimbot settings — targeting, FOV circle and smoothing where do I start?',
    upvotes: 49,
    excerpt: 'Pro on day one felt like aim glued to heads. Guessing FOV and smoothing fought each other.',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    sourceTitle: 'Buy Deadlock Pro script and recoil control macros',
    sourcePath: '/blog/script/',
    author: 'snap_back',
    answer:
      'Shrink FOV first so assist only helps when you are already on target. Then raise smoothing until the pull feels like your wrist, not a magnet.',
    detail:
      'I cranked both at once and blamed the game. Script blog has a sane order: FOV, bone priority, smoothing last.',
    tip: 'Pair with the FOV hack guide if you also bumped in-game FOV — two wide angles stack weird.',
    tipAuthor: 'pro_day_one',
    extraBody: ['Bone priority matters on heroes with big hitboxes. Chest-first saved me from headshot whiff weeks.'],
  }),
  guideDiscussion({
    slug: 'cheat-updates-compatibility',
    title: 'Deadlock cheat updates — how do new features and game compatibility usually land?',
    upvotes: 46,
    excerpt: 'Patch week and everyone in Discord has a different story. What is the normal update flow?',
    category: 'Patch Talk',
    categoryTone: 'orange',
    sourceTitle: 'Security patch day checklist before checkout',
    sourcePath: '/blog/security-patch/',
    author: 'patch_veteran',
    answer:
      'Game patches hit first. Status page flips yellow while staff rebuild. Green plus a build note means download fresh loader — old presets often still load but read changelog anyway.',
    detail:
      'New features show in portal changelog, not random forum posts. I learned to wait for the second green ping after Tuesday maintenance.',
    tip: 'Pin the status page during patch season. Rumors age badly in an hour.',
    tipAuthor: 'status_watcher',
  }),
  guideDiscussion({
    slug: 'how-to-buy-deadlock-cheats-2026',
    title: 'How to buy Deadlock cheats in 2026 without picking the wrong tier?',
    upvotes: 52,
    excerpt: 'Menus changed since last year’s videos. Current checkout still Lite / Pro / utilities?',
    category: 'Community',
    categoryTone: 'green',
    sourceTitle: 'Checkout buy guide: features, pricing, and access (2026)',
    sourcePath: '/blog/buy-guide/',
    author: 'returning_buyer',
    answer:
      'Yes — combat tiers are still Lite vs Pro, utilities are separate buttons. 2026 guide covers payment, portal, first launch, and where HWID or skin tools live.',
    detail:
      'Crypto and card both still route through the same portal email. Do not share that inbox with roommates.',
    tip: 'If you only play weekends, check sub length before you auto-renew a tier you barely touch.',
    tipAuthor: 'weekend_queue',
  }),
  guideDiscussion({
    slug: 'esp-player-boxes-health-bars',
    title: 'Deadlock ESP — player boxes, health bars and tracking without HUD soup?',
    upvotes: 67,
    excerpt: 'Want to see HP and position but my screen turned into a spreadsheet first night.',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    sourceTitle: 'Deadlock ESP explained: players, radar, and weapon pickups',
    sourcePath: '/blog/deadlock-esp-explained/',
    author: 'box_check',
    answer:
      'Thin boxes plus health text beat thick outlines when fights stack. Distance filter keeps far heroes as dots instead of wall clutter.',
    detail:
      'I ran every pickup marker on night one and stopped listening to audio. One lane of player info was enough for ranked.',
    tip: 'Practice lobby for colors, live queue for distance — swap one setting per session.',
    tipAuthor: 'quiet_hud',
  }),
  guideDiscussion({
    slug: 'security-errors-ugc-hwid-help',
    title: 'Security errors — when is it UGC recovery or HWID help vs just fixing the install?',
    upvotes: 39,
    excerpt: 'anti-cheat failed to initialize spam had me ready to buy everything at once.',
    category: 'Patch Talk',
    categoryTone: 'orange',
    sourceTitle: 'Security errors vs buying UGC recovery / HWID help',
    sourcePath: '/blog/security-error/',
    author: 'error_spam',
    answer:
      'Fresh Steam verify and a clean reboot fix a lot of init errors. UGC is paperwork for enforced bans. HWID help is for when the same PC fails every login after a hardware flag.',
    detail:
      'I bought spoofer before verifying game files. Embarrassing, support was polite about it.',
    tip: 'Note whether vanilla Deadlock launches with zero extras. That one test sorts 80% of panic buys.',
    tipAuthor: 'ticket_newbie',
  }),
  guideDiscussion({
    slug: 'stream-proof-deadlock-creators',
    title: 'Stream-proof overlay — what do you test before going live?',
    upvotes: 28,
    excerpt: 'Small channel. One leaked box on VOD ends the career metaphorically.',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    sourceTitle: 'Buy stream-proof Deadlock cheats for creators',
    sourcePath: '/blog/stream-proof/',
    author: 'stream_jenna',
    answer:
      'Record a short VOD with your real OBS scene — not just preview — and watch the file. Stream-proof hides overlay from capture paths viewers see.',
    detail:
      'Display vs game capture behaved different on my dual GPU laptop. Blog checklist is boring and worth it.',
    tip: 'Re-test after every OBS or GPU driver update. Ask me how I know.',
    tipAuthor: 'obs_tinker',
  }),
  guideDiscussion({
    slug: 'cheats-working-after-checkout',
    title: 'How do I get Deadlock cheats working right after checkout?',
    upvotes: 61,
    excerpt: 'Paid, got email, portal looks empty. Probably user error.',
    category: 'General',
    categoryTone: 'purple',
    sourceTitle: 'How to get Deadlock cheats working after checkout',
    sourcePath: '/blog/use-codes/',
    author: 'checkout_nervous',
    answer:
      'Same email as payment → portal login → download loader → run once as admin → load default preset → practice lobby ten minutes.',
    detail:
      'Spam folder snagged my first link. Second login everything showed up fine.',
    tip: 'SmartScreen block? Use the hash on the portal and ticket support instead of random mirrors.',
    tipAuthor: 'raid_legend',
  }),
  guideDiscussion({
    slug: 'buy-hwid-spoofer-after-ban',
    title: 'Buy Deadlock HWID spoofer after a ban — what should I read first?',
    upvotes: 41,
    excerpt: 'Main tower hard fails, laptop alt works. Hardware flag or just angry Steam?',
    category: 'General',
    categoryTone: 'purple',
    sourceTitle: 'Buy Deadlock HWID Spoofer after a ban',
    sourcePath: '/blog/hwid/',
    author: 'tower_only',
    answer:
      'HWID blog explains what gets flagged and what the spoofer actually toggles. New account on clean hardware might be enough — same box failing every time is the spoofer conversation.',
    detail:
      'I panic-changed three things at once and support could not tell which step mattered.',
    tip: 'Order ID plus exact error text beats a Discord novel every time.',
    tipAuthor: 'new_deadlock_acct',
  }),
  guideDiscussion({
    slug: 'hwid-spoofer-features-setup',
    title: 'Deadlock HWID spoofer — features and setup without bricking my box?',
    upvotes: 35,
    excerpt: 'Need the feature list and install order spelled like I am five.',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    sourceTitle: 'Buy Deadlock HWID Spoofer after a ban',
    sourcePath: '/blog/hwid/',
    author: 'hardware_curious',
    answer:
      'Follow portal steps in order: read limits, run tool once, reboot when told, test vanilla game before layering combat loader again.',
    detail:
      'Skipping reboot steps is the most common “it did nothing” report in threads like this.',
    tip: 'One change per session. Document what you touched.',
    tipAuthor: 'lane_mod',
  }),
  guideDiscussion({
    slug: 'deadlock-script-smoothing-limits',
    title: 'Deadlock script — smoothing, limits and what Pro will not do for you?',
    upvotes: 33,
    excerpt: 'Thought script meant full lock-on. Reality was softer and still needs aim.',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    sourceTitle: 'Deadlock script: features, smoothing and limits after purchase',
    sourcePath: '/blog/script-limits/',
    author: 'macro_curious',
    answer:
      'Scripts assist tracking inside a FOV cap — they do not play the game. Limits blog lists max smoothing sane for public queues and what toggles are stream-visible.',
    detail:
      'Auto-parry style macros are hero-specific and patch-sensitive. I treat them like seasoning, not the whole meal.',
    tip: 'If it feels like an aimbot clip on replay, widen FOV or add smoothing before you queue ranked.',
    tipAuthor: 'clip_safe',
  }),
  guideDiscussion({
    slug: 'external-vs-internal-cheats',
    title: 'Deadlock external vs internal cheats — real difference or marketing?',
    upvotes: 50,
    excerpt: 'YouTube comments fight about inject vs overlay. Which matches this shop?',
    category: 'General',
    categoryTone: 'purple',
    sourceTitle: 'Buy external Deadlock cheats: safer loader delivery',
    sourcePath: '/blog/external/',
    author: 'inject_skeptic',
    answer:
      'This stack is external — overlay and reader live outside the game process. Updates ship through portal builds instead of reinjecting a DLL every hotfix.',
    detail:
      'Internal sounds edgier until the game updates twice in one week and your loader is offline longer.',
    tip: 'Compare risk framing on the ban-risk post before you romanticize either architecture.',
    tipAuthor: 'patch_veteran',
  }),
  guideDiscussion({
    slug: 'deadlock-cheats-safe-ban-risk',
    title: 'Are Deadlock cheats safe? Honest ban risk before I buy?',
    upvotes: 55,
    excerpt: 'Not looking for a yes-man answer. What risk am I actually signing up for?',
    category: 'General',
    categoryTone: 'purple',
    sourceTitle: 'Deadlock Hero Scripts and Combos: A Practical Guide',
    sourcePath: '/blog/hero-scripts-combos/',
    author: 'risk_aware',
    answer:
      'Hero scripts help timing, but Valve rules still apply. VAC and reports are real; loud macros get clipped on death cam. Read the hero scripts pillar before you stack combos in ranked.',
    detail:
      'I bought for combo assists, not invincibility. Practice preset one hero at a time so reports are the only surprise.',
    tip: 'Casual first with one ability pair. Ranked comes after comms feel normal.',
    tipAuthor: 'portal_ace',
  }),
  guideDiscussion({
    slug: 'undetected-stealth-loader-clean',
    title: 'What does “stealth loader” actually mean day to day?',
    upvotes: 44,
    excerpt: 'Marketing says stealth. I want a plain explanation of what that means operationally.',
    category: 'Patch Talk',
    categoryTone: 'orange',
    sourceTitle: 'Buy external Deadlock cheats: safer loader delivery',
    sourcePath: '/blog/external/',
    author: 'status_watcher',
    answer:
      'Staff rebuild signatures after anti-cheat updates. You stay clean by downloading current portal builds, not running leaked older loaders from random discsords.',
    detail:
      'Stealth is a process — status green, fresh binary, no sketchy side downloads — not a magic checkbox in settings.',
    tip: 'When status is yellow, assume your old exe is stale even if it still launches.',
    tipAuthor: 'preset_guy',
  }),
  guideDiscussion({
    slug: 'what-are-deadlock-cheats-ranked',
    title: 'What are Deadlock cheats — private tools for ranked and high MMR?',
    upvotes: 48,
    excerpt: 'New to the scene. Are these public mods or invite loader stuff?',
    category: 'Community',
    categoryTone: 'green',
    sourceTitle: 'Deadlock Legit Cheat: How does the software work?',
    sourcePath: '/blog/deadlock-cheats-features/',
    author: 'mmr_climber',
    answer:
      'Private loader with ESP, radar and optional aim modules — sold by sub, not Steam Workshop. High MMR players still use presets; the game does not care about your badge.',
    detail:
      'Nothing makes you invisible to report systems or manual review. Tools widen info and consistency, not immunity.',
    tip: 'Read compare-cheats if you are shopping multiple sites — same words, different update speeds.',
    tipAuthor: 'duo_cartographer',
  }),
  guideDiscussion({
    slug: 'deadlock-auto-parry-scripts-macros',
    title: 'Deadlock auto parry, scripts and movement macros — what is realistic after purchase?',
    upvotes: 31,
    excerpt: 'Saw a clip with perfect parries. Is that one toggle or skill plus assist?',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    sourceTitle: 'Deadlock script: features, smoothing and limits after purchase',
    sourcePath: '/blog/script-limits/',
    author: 'parry_dreamer',
    answer:
      'Movement macros are mostly timing helpers on certain heroes. Parry assists are capped and hero-dependent — they punish lazy timing as much as they help.',
    detail:
      'I expected cheat-button invincibility. Got a coach whispering “too early” instead.',
    tip: 'Practice range first. Macros without muscle memory fall apart in real lag.',
    tipAuthor: 'carry_main',
  }),
  guideDiscussion({
    slug: 'patch-day-checklist-undetected',
    title: 'Deadlock patch day checklist — wait for undetected builds before buying?',
    upvotes: 40,
    excerpt: 'Tuesday maintenance. Yellow status. Friend says buy anyway. I am hesitant.',
    category: 'Patch Talk',
    categoryTone: 'orange',
    sourceTitle: 'Security patch day checklist before checkout',
    sourcePath: '/blog/security-patch/',
    author: 'preset_guy',
    answer:
      'Buying during yellow is fine — you need portal access. Playing ranked on an old build while yellow is the mistake. Wait for green plus changelog.',
    detail:
      'Patch-day blog is literally: status, download, practice lobby, one casual, then grind.',
    tip: 'Do not let FOMO queue you into the first flicker of green without a build note.',
    tipAuthor: 'patch_day_vet',
  }),
  guideDiscussion({
    slug: 'buy-cheats-vs-console-codes',
    title: 'Buy Deadlock cheats vs console codes — what works online?',
    upvotes: 74,
    excerpt: 'Found a god-mode paste on a forum. Buddy says I still need the loader.',
    category: 'General',
    categoryTone: 'purple',
    sourceTitle: 'Deadlock loader vs fake code lists: what works on live sessions',
    sourcePath: '/blog/cheat-codes/',
    author: 'paste_hunter',
    answer:
      'Console codes and debug commands are for offline or practice contexts. Live matchmaking needs the external loader — codes from other games are noise.',
    detail:
      'I wasted a night typing junk into the console and got zero radar. Cheat-codes blog killed the myth fast.',
    tip: 'If it is not on the official features list for this shop, assume scam or wrong title.',
    tipAuthor: 'loot_legend',
  }),
  guideDiscussion({
    slug: 'cheat-setup-practice-to-ranked',
    title: 'Deadlock cheat setup — practice range to live ranked without clowning?',
    upvotes: 43,
    excerpt: 'Want a ramp that is not “install and instantly hard queue.”',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    sourceTitle: 'From practice commands to live Deadlock ESP & script',
    sourcePath: '/blog/console-tips/',
    author: 'lane_mod',
    answer:
      'Practice lobby for overlay scale and colors, casual for comms pressure, ranked only when presets feel boring.',
    detail:
      'Console-tips post is basically habit stacking — same hero, same preset, add one module per night.',
    tip: 'Screenshot settings that felt good. Patches sometimes reset sliders quietly.',
    tipAuthor: 'map_reader',
  }),
  guideDiscussion({
    slug: 'buy-activate-deadlock-after-checkout',
    title: 'How to buy and activate Deadlock cheats after checkout — portal acting weird?',
    upvotes: 57,
    excerpt: 'Card charged, activation email slow. Normal or ticket time?',
    category: 'General',
    categoryTone: 'purple',
    sourceTitle: 'How to get Deadlock cheats working after checkout',
    sourcePath: '/blog/use-codes/',
    author: 'bank_dispute',
    answer:
      'Give the email five to fifteen minutes, check spam, log portal in incognito once. Activation is login-bound, not a separate serial in most tiers.',
    detail:
      'VPN on corporate Wi‑Fi blocked CDN for me. Paused VPN, refresh, download appeared.',
    tip: 'Keep payment email == portal email. Mismatches cause half of “not activated” tickets.',
    tipAuthor: 'corp_laptop',
  }),
  guideDiscussion({
    slug: 'deadlock-cheats-safe-ban-risk-again',
    title: 'Still on the fence — ban risk if I only use ESP in casual?',
    upvotes: 29,
    excerpt: 'Friend says Lite is “low risk.” I want a second opinion that is not sales talk.',
    category: 'Community',
    categoryTone: 'green',
    sourceTitle: 'Deadlock Hero Scripts and Combos: A Practical Guide',
    sourcePath: '/blog/hero-scripts-combos/',
    author: 'casual_only',
    answer:
      'Scripts plus ESP still run on live anti-cheat servers. Casual is lower ego than ranked, not a separate ruleset.',
    detail:
      'I follow the first-week hero script ramp from the blog—one macro row per night—and skip ranked until practice feels boring.',
    tip: 'Undetected stickers on Discord are not dated status. Pin the site banner instead.',
    tipAuthor: 'family_gamer',
  }),
  guideDiscussion({
    slug: 'vac-errors-vs-ugc-hwid-help',
    title: 'Valve anti-cheat errors vs buying Deadlock UGC or HWID help?',
    upvotes: 36,
    excerpt: 'VAC dialog on boot. Not sure if appeal, spoofer, or verify files.',
    category: 'Patch Talk',
    categoryTone: 'orange',
    sourceTitle: 'Security errors vs buying UGC recovery / HWID help',
    sourcePath: '/blog/security-error/',
    author: 'vac_popup',
    answer:
      'Init errors often fix with verify integrity. Actual VAC bans need UGC workflow time. Hardware locks after repeated failures point to HWID product page — not the same SKU.',
    detail:
      'Security-error blog has a decision tree. I wish I read it before buying two utilities at once.',
    tip: 'Paste exact error strings into support search before checkout impulse.',
    tipAuthor: 'ugc_timeline_fan',
  }),
];

/** Extra community threads (~one forum page) — added without removing player discussions. */
const extraForumPageThreads: ForumPost[] = [
  {
    slug: 'late-night-preset-swap',
    category: 'Community',
    categoryTone: 'green',
    title: 'Anyone else rename presets after midnight queues?',
    excerpt: '“Tuesday ranked” hits different when you forget which file is minimal ESP.',
    author: 'night_owl_dl',
    age: '3 hours ago',
    commentsCount: 2,
    upvotes: 19,
    body: [
      'I have four JSON backups and only two labels I trust. Considering a boring naming scheme like map + tier.',
    ],
    comments: [
      { author: 'preset_guy', age: '2 hours ago', score: 7, body: 'Date in the filename saved me after a bad patch.' },
      { author: 'duo_calls', age: '2 hours ago', score: 3, body: 'Share preset codes with duo in Support pins, not DMs.' },
    ],
  },
  {
    slug: 'ranked-ready-anxiety',
    category: 'General',
    categoryTone: 'purple',
    title: 'Green status but still scared to queue ranked — just me?',
    excerpt: 'Practice lobby felt fine. Live ranked brain says wait one more day.',
    author: 'mmr_anxious',
    age: '5 hours ago',
    commentsCount: 2,
    upvotes: 34,
    body: [
      'Status green, loader updated, still did three casual games before ranked. Cowardice or wisdom?',
    ],
    comments: [
      { author: 'patch_veteran', age: '4 hours ago', score: 11, body: 'Casual buffer after patch is standard ops.' },
      { author: 'solo_trio', age: '3 hours ago', score: 5, body: 'Ranked can wait. LP returns, nerves do not.' },
    ],
  },
  {
    slug: 'obs-game-bar-retest',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Game Bar update broke my stream test again',
    excerpt: 'Thought I was clean. New Windows build proved otherwise.',
    author: 'stream_jenna',
    age: '6 hours ago',
    commentsCount: 2,
    upvotes: 22,
    flair: 'Streaming',
    body: [
      'Ran stream-proof checklist last month. February Windows patch brought back a corner artifact in recordings.',
    ],
    comments: [
      { author: 'obs_tinker', age: '5 hours ago', score: 8, body: 'Retest after OS updates is rule one.' },
      { author: 'clip_safe', age: '4 hours ago', score: 4, body: 'Record-to-file, never trust preview pane.' },
    ],
  },
  {
    slug: 'portal-incognito-trick',
    category: 'General',
    categoryTone: 'purple',
    title: 'Portal login fixed in incognito — cache issue?',
    excerpt: 'Downloads missing until I cleared site data.',
    author: 'checkout_nervous',
    age: '7 hours ago',
    commentsCount: 2,
    upvotes: 26,
    body: [
      'Normal Chrome showed empty library. Incognito pulled loader instantly. Guess an old session cookie fought me.',
    ],
    comments: [
      { author: 'corp_laptop', age: '6 hours ago', score: 9, body: 'Clear cheatsdeadlock cookies once, saves tickets.' },
      { author: 'vpn_user', age: '5 hours ago', score: 4, body: 'Extensions can block CDN too — try without.' },
    ],
  },
  {
    slug: 'duo-lite-pro-split',
    category: 'Community',
    categoryTone: 'green',
    title: 'Duo runs Lite + Pro — comms still carry us',
    excerpt: 'IGL on Lite radar, fragger on Pro. Weird but works.',
    author: 'duo_calls',
    age: '8 hours ago',
    commentsCount: 2,
    upvotes: 41,
    body: [
      'We stopped arguing about matching tiers. Calls and timing beat two people cranking aim sliders.',
    ],
    comments: [
      { author: 'igl_main', age: '7 hours ago', score: 12, body: 'Lite caller + Pro entry is common in our stack.' },
      { author: 'budget_aware', age: '6 hours ago', score: 6, body: 'Cheaper than two Pro subs if one player already aims fine.' },
    ],
  },
  {
    slug: 'fov-with-esp-stack',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'FOV bump plus wide ESP — too much peripheral noise?',
    excerpt: 'Wide FOV made radar feel tiny. Reverted both.',
    author: 'wide_angle_try',
    age: '9 hours ago',
    commentsCount: 2,
    upvotes: 18,
    body: [
      'Plus ten FOV and max radar range turned fights into star fields. Back to default FOV, medium radar.',
    ],
    comments: [
      { author: 'quiet_hud', age: '8 hours ago', score: 5, body: 'Change one variable per night. Classic advice because it works.' },
      { author: 'thermal_maps', age: '7 hours ago', score: 3, body: 'Thin outlines help when FOV is wide.' },
    ],
  },
  {
    slug: 'hwid-read-before-buy',
    category: 'General',
    categoryTone: 'purple',
    title: 'Read HWID page twice before checkout — worth it',
    excerpt: 'Almost bought spoofer when I needed verify files.',
    author: 'tower_only',
    age: '10 hours ago',
    commentsCount: 2,
    upvotes: 37,
    flair: 'HWID',
    body: [
      'Support thread plus blog sorted init error vs hardware ban. Saved money and stress.',
    ],
    comments: [
      { author: 'new_deadlock_acct', age: '9 hours ago', score: 10, body: 'Verify game files gang represent.' },
      { author: 'patient_buyer', age: '8 hours ago', score: 4, body: 'HWID is last resort, not first click.' },
    ],
  },
  {
    slug: 'utility-checkout-surprise',
    category: 'Community',
    categoryTone: 'green',
    title: 'Bought skin utility thinking it was Lite bundle — user error',
    excerpt: 'Separate cart for utilities is real.',
    author: 'dress_up',
    age: '11 hours ago',
    commentsCount: 2,
    upvotes: 24,
    body: [
      'Checkout flow shows combat vs utility buttons. I mashed the shiny skin card. Support clarified in one email.',
    ],
    comments: [
      { author: 'skin_flex', age: '10 hours ago', score: 6, body: 'Read product title twice. Mirror only, not server-side.' },
      { author: 'first_buyer', age: '9 hours ago', score: 3, body: 'Features pillar lists what each button unlocks.' },
    ],
  },
  {
    slug: 'patch-notes-speedrun',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'Who actually reads full patch notes before launching loader?',
    excerpt: 'I skim until I see “anti-cheat” then open status.',
    author: 'patch_veteran',
    age: '12 hours ago',
    commentsCount: 2,
    upvotes: 29,
    flair: 'Patch',
    body: [
      'Ctrl+F anti-cheat and networking. Everything else is balance noise for my preset workflow.',
    ],
    comments: [
      { author: 'deadlock-update-tool-compatibility', age: '11 hours ago', score: 8, body: 'Yellow status before skim is the wrong order.' },
      { author: 'loot_rush', age: '10 hours ago', score: 4, body: 'I learned that the hard way last season.' },
    ],
  },
  {
    slug: 'practice-lobby-colors',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Practice lobby lighting broke my ESP colors — remap night',
    excerpt: 'Map swap without retuning is a rookie mistake I keep making.',
    author: 'first_week_lite',
    age: '13 hours ago',
    commentsCount: 2,
    upvotes: 21,
    body: [
      'Day map preset invisible on night contract art. Keep per-map color slots like sens profiles.',
    ],
    comments: [
      { author: 'cave_rat', age: '12 hours ago', score: 5, body: 'Second monitor wiki map plus minimal ESP is my crutch.' },
      { author: 'minimal_esp', age: '11 hours ago', score: 3, body: 'Saved three presets: day, night, event.' },
    ],
  },
  {
    slug: 'support-ticket-trio',
    category: 'General',
    categoryTone: 'purple',
    title: 'Support answered fast when I sent the magic trio',
    excerpt: 'Order email, Windows build, exact error string.',
    author: 'ticket_newbie',
    age: '14 hours ago',
    commentsCount: 2,
    upvotes: 33,
    body: [
      'Skipped screenshots of entire desktop. Three lines in ticket body, reply same day.',
    ],
    comments: [
      { author: 'discord-ticket-speed', age: '13 hours ago', score: 9, body: 'Forum agrees — trio beats novels.' },
      { author: 'vet_queue', age: '12 hours ago', score: 4, body: 'Hash from portal if SmartScreen blocks.' },
    ],
  },
  {
    slug: 'lite-radar-second-monitor',
    category: 'Community',
    categoryTone: 'green',
    title: 'Moved radar to iPad — main monitor finally breathable',
    excerpt: 'Capture card hack for overlay placement.',
    author: 'duo_cartographer',
    age: '15 hours ago',
    commentsCount: 2,
    upvotes: 27,
    body: [
      'Not everyone has second PC. iPad browser full-screen radar mirror via OBS worked for our squad.',
    ],
    comments: [
      { author: 'dual-monitor-overlay', age: '14 hours ago', score: 7, body: 'Watch scaling — 125% Windows wrecks offsets.' },
      { author: 'StreakHunter', age: '13 hours ago', score: 5, body: 'Radar off main is underrated for aim focus.' },
    ],
  },
  {
    slug: 'script-not-magic',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Pro script will not fix bad crosshair placement — confirming',
    excerpt: 'Still whiffing until I pre-aim corners.',
    author: 'pro_day_one',
    age: '16 hours ago',
    commentsCount: 2,
    upvotes: 30,
    body: [
      'Assist only grabs when you are already close. Game sense still matters and I am mediocre.',
    ],
    comments: [
      { author: 'recoil_nerd', age: '15 hours ago', score: 8, body: 'Learn gun rhythm without assist one night a week.' },
      { author: 'snap_back', age: '14 hours ago', score: 5, body: 'Smaller FOV taught me to aim first.' },
    ],
  },
  {
    slug: 'compare-sites-thread',
    category: 'Community',
    categoryTone: 'green',
    title: 'Compared three cheat sites — update speed won',
    excerpt: 'Not naming competitors. Changelog honesty mattered.',
    author: 'returning_buyer',
    age: '17 hours ago',
    commentsCount: 2,
    upvotes: 45,
    body: [
      'Feature parity looked identical. Status page updated within hours after Deadlock patch here. That sold me.',
    ],
    comments: [
      { author: 'deadlock-tool-features-discussion', age: '16 hours ago', score: 11, body: 'Support reply test before buy is underrated.' },
      { author: 'risk_aware', age: '15 hours ago', score: 6, body: 'Still assume ban risk everywhere.' },
    ],
  },
  {
    slug: 'ugc-not-instant',
    category: 'General',
    categoryTone: 'purple',
    title: 'UGC appeal is weeks not hours — setting expectations',
    excerpt: 'Thought appeal SKU was magic undo button.',
    author: 'bank_dispute',
    age: '18 hours ago',
    commentsCount: 2,
    upvotes: 28,
    flair: 'UGC',
    body: [
      'Paperwork organizer, not teleport unban. Timeline blog should be mandatory reading.',
    ],
    comments: [
      { author: 'ugc-timeline', age: '17 hours ago', score: 9, body: 'Weeks is normal. Plan alt account meanwhile.' },
      { author: 'vac_popup', age: '16 hours ago', score: 4, body: 'Different product from HWID entirely.' },
    ],
  },
  {
    slug: 'external-loader-update',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'External loader update bigger than game patch this week',
    excerpt: 'Changelog thicker than Valve notes.',
    author: 'inject_skeptic',
    age: '19 hours ago',
    commentsCount: 2,
    upvotes: 31,
    body: [
      'Downloaded new build before queue. Old exe launched but ESP offset was wrong — practice lobby caught it.',
    ],
    comments: [
      { author: 'patch_day_vet', age: '18 hours ago', score: 7, body: 'Green without changelog read is fake confidence.' },
      { author: 'status_watcher', age: '17 hours ago', score: 4, body: 'Offset issues = always rehearsal queue first.' },
    ],
  },
  {
    slug: 'ban-risk-family-pc',
    category: 'Community',
    categoryTone: 'green',
    title: 'Family PC — explained ban risk to my brother before install',
    excerpt: 'Shared Steam machine needs honest conversation.',
    author: 'family_gamer',
    age: '20 hours ago',
    commentsCount: 2,
    upvotes: 23,
    body: [
      'Separate Windows user helped, separate Steam account did not stop terms risk. He opted out — respect.',
    ],
    comments: [
      { author: 'shared-family-pc', age: '19 hours ago', score: 6, body: 'Portal login isolation matters too.' },
      { author: 'casual_only', age: '18 hours ago', score: 3, body: 'Kids plus cheats = bad combo anyway.' },
    ],
  },
  {
    slug: 'stream-small-audience',
    category: 'Community',
    categoryTone: 'green',
    title: 'Twelve viewers still worth stream-proof setup?',
    excerpt: 'Clip bots do not care about follower count.',
    author: 'stream_jenna',
    age: '21 hours ago',
    commentsCount: 2,
    upvotes: 20,
    flair: 'Streaming',
    body: [
      'VOD retention means one frame can haunt you. I test capture either way.',
    ],
    comments: [
      { author: 'obs-game-bar-retest', age: '20 hours ago', score: 5, body: 'Small channel gang does the same checklist.' },
      { author: 'clip_safe', age: '19 hours ago', score: 3, body: 'Preview lies. File does not.' },
    ],
  },
  {
    slug: 'buy-guide-printed',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Printed the 2026 buy guide like a dinosaur — helped',
    excerpt: 'PDF on second monitor during first portal login.',
    author: 'first_cart',
    age: '22 hours ago',
    commentsCount: 2,
    upvotes: 17,
    body: [
      'Old habit from tax season. Step checklist meant I did not skip practice lobby.',
    ],
    comments: [
      { author: 'checkout_nervous', age: '21 hours ago', score: 4, body: 'Buy guide flow is boring on purpose. Good.' },
      { author: 'patient_buyer', age: '20 hours ago', score: 2, body: 'Digital is fine if you actually read it.' },
    ],
  },
  {
    slug: 'esp-distance-filter',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Distance filter on ESP saved my ranked focus',
    excerpt: 'Hid far heroes until fights mattered.',
    author: 'quiet_hud',
    age: '23 hours ago',
    commentsCount: 2,
    upvotes: 36,
    body: [
      'Used to stare at map edges. Cap at mid range let me watch crosshair again.',
    ],
    comments: [
      { author: 'box_check', age: '22 hours ago', score: 8, body: 'ESP explained blog mentions this — tried late.' },
      { author: 'esp-vs-radar', age: '21 hours ago', score: 5, body: 'Pair with quieter radar refresh.' },
    ],
  },
  {
    slug: 'wrong-card-email',
    category: 'General',
    categoryTone: 'purple',
    title: 'Paid with wife’s card, email mine — portal empty',
    excerpt: 'Receipt email mismatch tripped me.',
    author: 'checkout_nervous',
    age: '1 day ago',
    commentsCount: 2,
    upvotes: 32,
    flair: 'Billing',
    body: [
      'Support merged order after I sent receipt PDF. Next time same email everywhere.',
    ],
    comments: [
      { author: 'wrong-tier-refund', age: '23 hours ago', score: 9, body: 'Billing tickets need order ID from receipt.' },
      { author: 'chargeback-warning', age: '22 hours ago', score: 5, body: 'Never chargeback before email support.' },
    ],
  },
  {
    slug: 'auto-parry-hype',
    category: 'Community',
    categoryTone: 'green',
    title: 'Auto parry clips lie — hero cooldowns still slap you',
    excerpt: 'Macro did not make me Haze main.',
    author: 'parry_dreamer',
    age: '1 day ago',
    commentsCount: 2,
    upvotes: 25,
    body: [
      'Limits blog said assist not autopilot. Ranked still punished greedy parries.',
    ],
    comments: [
      { author: 'macro_curious', age: '23 hours ago', score: 6, body: 'Practice timing without toggle first.' },
      { author: 'carry_main', age: '22 hours ago', score: 4, body: 'Movement macros age on patches faster than ESP.' },
    ],
  },
  {
    slug: 'status-discord-vs-site',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'Discord said green, site yellow for ten minutes — which wins?',
    excerpt: 'Mods posted early. Site lagged.',
    author: 'preset_guy',
    age: '1 day ago',
    commentsCount: 2,
    upvotes: 38,
    body: [
      'Waited for site plus changelog before download. Discord celebrated early build.',
    ],
    comments: [
      { author: 'patch-day-status', age: '23 hours ago', score: 10, body: 'Second green ping gang.' },
      { author: 'NightRaid', age: '22 hours ago', score: 5, body: 'Site is source of truth when they disagree.' },
    ],
  },
  {
    slug: 'lite-first-month',
    category: 'Community',
    categoryTone: 'green',
    title: 'Month one on Lite only — do I need Pro yet?',
    excerpt: 'Winning trades, losing map info sometimes.',
    author: 'budget_aware',
    age: '1 day ago',
    commentsCount: 2,
    upvotes: 42,
    body: [
      'Radar and boxes enough for now. Pro trial might be week six if KD plateaus.',
    ],
    comments: [
      { author: 'lite_to_pro', age: '23 hours ago', score: 11, body: 'Upgrade when aim is the choke point, not vision.' },
      { author: 'one_more_raid', age: '22 hours ago', score: 4, body: 'Highlight Pro rows you would click nightly.' },
    ],
  },
  {
    slug: 'vac-verify-win',
    category: 'General',
    categoryTone: 'purple',
    title: 'Verify files fixed VAC init — no extra purchase',
    excerpt: 'Posting so the next panic searcher sees it.',
    author: 'vac_popup',
    age: '1 day ago',
    commentsCount: 2,
    upvotes: 51,
    flair: 'VAC',
    body: [
      'Reboot, verify, launch vanilla. Error gone. HWID cart closed.',
    ],
    comments: [
      { author: 'error_spam', age: '23 hours ago', score: 14, body: 'Security-error thread canon.' },
      { author: 'tower_only', age: '22 hours ago', score: 6, body: 'Still read HWID page if login fails after that.' },
    ],
  },
  {
    slug: 'creator-overlay-minimal',
    category: 'Community',
    categoryTone: 'green',
    title: 'Creators — minimal overlay still reads cleaner on cam',
    excerpt: 'Face cam corner needs less HUD chrome.',
    author: 'stream_jenna',
    age: '1 day ago',
    commentsCount: 2,
    upvotes: 19,
    body: [
      'Stream-proof hides capture, minimal preset hides my embarrassment when chat watches minimap.',
    ],
    comments: [
      { author: 'deadlock-minimal-overlay', age: '23 hours ago', score: 5, body: 'Audio up, radar down — same vibe.' },
      { author: 'stream-proof-deadlock-creators', age: '22 hours ago', score: 3, body: 'Guide Q&A links full checklist.' },
    ],
  },
];

const playerDiscussionThreads: ForumPost[] = [
  {
    slug: 'esp-vs-radar',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'ESP vs radar — which do you actually run?',
    excerpt: 'Lite bundles both but I keep turning one off. Curious what other stacks use nightly.',
    author: 'RogueHunter',
    age: '5 hours ago',
    commentsCount: 11,
    upvotes: 88,
    flair: 'Discussion',
    body: [
      'Lite gives you both and I keep toggling like an idiot.',
      'Boxes help in lane. The 2D radar pulls my eyes off crosshair every team fight. Maybe I just need practice.',
    ],
    comments: [
      { author: 'StreakHunter', age: '4 hours ago', score: 21, body: 'Radar on a second monitor for me. ESP only on main screen or I stop aiming.' },
      { author: 'solo_trio', age: '3 hours ago', score: 16, body: 'Friend calls rotates, I run minimal ESP. Comms beat another overlay line.' },
    ],
  },
  {
    slug: 'deadlock-update-tool-compatibility',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'Does a Deadlock patch usually break loaders?',
    excerpt: 'Tuesday patch, yellow status, friends still queueing. Do you wait or YOLO?',
    author: 'NightRaid',
    age: 'Yesterday',
    commentsCount: 14,
    upvotes: 72,
    body: [
      'Patch dropped, status still yellow, and my duo is already in casual.',
      'Last season I ran a stale loader and spent all night reinstalling. Trying not to be that guy again.',
    ],
    comments: [
      { author: 'patch_veteran', age: 'Yesterday', score: 19, body: 'Wait for the stable note, not the first green dot. Learned that twice.' },
      { author: 'WildMain', age: 'Yesterday', score: 14, body: 'Use the downtime to export presets. Beats scrolling Twitter angry.' },
    ],
  },
  {
    slug: 'best-deadlock-maps-for-beginners',
    category: 'Community',
    categoryTone: 'green',
    title: 'Which map should a new player learn first?',
    excerpt: 'Three lanes, six heroes, I am lost. One map to grind routes?',
    author: 'NewRecruit',
    age: 'Yesterday',
    commentsCount: 10,
    upvotes: 55,
    flair: 'New players',
    body: [
      'Lanes, souls, six enemies I cannot name yet. Brain full.',
      'Fine grinding casual until one map makes sense. Ranked can wait until I stop face-checking alone.',
    ],
    comments: [
      { author: 'map_owl', age: 'Yesterday', score: 18, body: 'Pick whichever map you queue most and walk it in customs. Muscle memory beats guide essays.' },
      { author: 'OldWild', age: 'Yesterday', score: 12, body: 'Learn soul timing on one map before you chase rank. Boring advice that works.' },
    ],
  },
  {
    slug: 'deadlock-account-security',
    category: 'General',
    categoryTone: 'purple',
    title: 'How do you keep your Steam account safe with tools?',
    excerpt: 'Saw a buddy lose access after a random exe. What habits actually help?',
    author: 'LootRunner',
    age: '2 days ago',
    commentsCount: 9,
    upvotes: 63,
    body: [
      'Friend ran a random loader from a Discord link and lost Steam access. Shook me.',
      'I only download from the buyer portal now. Still paranoid about guard codes and shared passwords.',
    ],
    comments: [
      { author: 'SafeExtract', age: '2 days ago', score: 22, body: 'Unique email for checkout, 2FA on Steam, never share portal login. Basic but people skip it.' },
      { author: 'bank_dispute', age: '2 days ago', score: 15, body: 'Chargebacks lock portals. Ticket billing issues before the bank.' },
    ],
  },
  {
    slug: 'deadlock-tool-features-discussion',
    category: 'General',
    categoryTone: 'purple',
    title: 'What do you compare first when shopping tools?',
    excerpt: 'Feature lists all look the same. What do you actually verify?',
    author: 'NightRaid',
    age: '2 days ago',
    commentsCount: 13,
    upvotes: 49,
    flair: 'Discussion',
    body: [
      'Every shop page has ESP, aim, “undetected.” Hard to tell who is real.',
      'I stopped caring about color sliders. I want a status page that moves after Deadlock patches and support that answers when it is yellow.',
    ],
    comments: [
      { author: 'compare_buyer', age: '2 days ago', score: 17, body: 'Dated changelog beats “updated 2026” badges. Screenshots lie.' },
      { author: 'RaidReady', age: '2 days ago', score: 13, body: 'Support reply time when status is yellow. That is when you need them.' },
    ],
  },
  {
    slug: 'favorite-map',
    category: 'General',
    categoryTone: 'purple',
    title: 'Favorite map / queue combo right now?',
    excerpt: 'Casual for chill, ranked when trio is on. What is your default?',
    author: 'RaidRunner',
    age: '2 hours ago',
    commentsCount: 18,
    upvotes: 94,
    flair: 'Active',
    body: [
      'Casual when solo, ranked when the trio is voice comms. That is the whole strategy.',
      'I know one map cold and fake it on the others. Working on that before I blame randos.',
    ],
    comments: [
      { author: 'StreakHunter', age: '1 hour ago', score: 22, body: 'Ranked when friends online, casual solo. Less voice yelling.' },
      { author: 'gpu_old', age: '55 min. ago', score: 15, body: 'FPS dips on one night map. I dodge it, not proud.' },
      { author: 'SoloQueue', age: '40 min. ago', score: 11, body: 'Casual all day. Ranked stress not worth it after work.' },
    ],
  },
  {
    slug: 'budget-weapons',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Budget hero builds that still win lanes?',
    excerpt: 'Trying not to full greed every soul. Cheap builds that work?',
    author: 'build_scout',
    age: '5 hours ago',
    commentsCount: 12,
    upvotes: 67,
    flair: 'Discussion',
    body: [
      'I keep buying luxury items and losing lane at ten minutes.',
      'Looking for marksman routes that spike off two items so early fights are not charity.',
    ],
    comments: [
      { author: 'BudgetHunter', age: '4 hours ago', score: 19, body: 'Two-item spike into utility. Boring but wins pubs.' },
      { author: 'RunVeteran', age: '3 hours ago', score: 14, body: 'Starter kits underrated first week of a patch.' },
      { author: 'NewRecruit', age: '2 hours ago', score: 8, body: 'Saving thread. Broke until payday.' },
    ],
  },
  {
    slug: 'esp-radar-basics',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'ESP / radar basics for someone new to overlays',
    excerpt: 'Not asking for a sermon — what should a first-timer expect?',
    author: 'CuriousRunner',
    age: 'Yesterday',
    commentsCount: 9,
    upvotes: 52,
    flair: 'Discussion',
    body: [
      'Never used an overlay on Steam before. What does Lite actually put on my monitor?',
      'I read the ban risk stuff. Still curious what boxes and radar look like in a real queue.',
    ],
    comments: [
      { author: 'box_check', age: 'Yesterday', score: 16, body: 'Boxes show who is where. Radar is top-down dots. Neither aims for you on Lite.' },
      { author: 'ban_realist', age: 'Yesterday', score: 12, body: 'Read ban risk post once. Sobering and honest.' },
      { author: 'RaidReady', age: 'Yesterday', score: 9, body: 'ESP explained blog is short. Start there.' },
    ],
  },
  {
    slug: 'fps-drops-patch',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'FPS tanked after latest patch — you too?',
    excerpt: 'Stutters when team fights stack. Drivers reinstalled already.',
    author: 'FPSHunter',
    age: 'Yesterday',
    commentsCount: 15,
    upvotes: 78,
    body: [
      'Stutters when team fights stack. Drivers reinstalled already.',
      'Overlay on conservative preset still dips after 90 minutes. Might be me, might be patch.',
    ],
    comments: [
      { author: 'PixelPlays', age: 'Yesterday', score: 18, body: 'Discord hardware accel off helped random stutters for me.' },
      { author: 'long_raid', age: 'Yesterday', score: 11, body: 'Restart loader + game hour three. Old habit from other titles.' },
      { author: 'OneTap', age: 'Yesterday', score: 10, body: 'Clean install of GPU driver, not “update on top”.' },
    ],
  },
  {
    slug: 'beginner-mistakes',
    category: 'Community',
    categoryTone: 'green',
    title: 'Biggest mistakes you see from new Deadlock players?',
    excerpt: 'Week two and I still feed souls. What should I fix first?',
    author: 'NewSeason',
    age: '2 days ago',
    commentsCount: 11,
    upvotes: 61,
    flair: 'New players',
    body: [
      'Two weeks in and I am still donating souls like it is a charity.',
      'Too many heroes, too many items, chat yelling “rotate.” What do I fix first?',
    ],
    comments: [
      { author: 'OldWild', age: '2 days ago', score: 20, body: 'One hero pool first. Three heroes poorly beats one well.' },
      { author: 'igl_main', age: '2 days ago', score: 15, body: 'Map awareness before flashy builds. Minimap is free.' },
      { author: 'LootAndRun', age: '2 days ago', score: 13, body: 'Soul timing wins low elo more than crack aim.' },
    ],
  },
];

const communityThreads: ForumPost[] = [
  {
    slug: 'overlay-too-busy',
    category: 'Community',
    categoryTone: 'green',
    title: 'Overlay feels crowded — what do you turn off first?',
    excerpt: 'Day-one me turned on every checkbox. Screen looked like a flight deck.',
    author: 'quiet_solo',
    age: '3 hours ago',
    commentsCount: 3,
    upvotes: 41,
    flair: 'Setup',
    body: [
      'First night I maxed ESP distance and every pickup ping. Could not see the fight.',
      'Cut distance in half, killed distant weapon markers, kept boxes for heroes I might actually shoot. Readable again.',
      'Teammates got a cool blue; enemies stayed warm orange so my eyes knew who to track.',
    ],
    comments: [
      { author: 'loot_rat_91', age: '2 hours ago', score: 14, body: 'I run “casual chill” and “ranked serious” presets. Swap before queue, not mid-fight.' },
      { author: 'mod_riley', age: '1 hour ago', score: 9, body: 'ESP blog has a sane starter layout. One slider per session beats panic toggling.' },
      { author: 'night_owl', age: '45 min. ago', score: 6, body: 'Night maps? Dim boxes before you touch distance. Neon hurts.' },
    ],
  },
  {
    slug: 'smartscreen-loader',
    category: 'General',
    categoryTone: 'purple',
    title: 'SmartScreen blocked the loader on first download',
    excerpt: 'Big scary blue screen. Almost deleted the file.',
    author: 'fresh_install',
    age: '5 hours ago',
    commentsCount: 2,
    upvotes: 36,
    flair: 'Support',
    body: [
      'Windows yelled about an unknown publisher. I compared the hash on the portal page to my download, then More info → Run anyway.',
      'If it still bricks, copy the exact error into a ticket. Nobody needs twelve monitor screenshots.',
    ],
    comments: [
      { author: 'portal_ace', age: '4 hours ago', score: 11, body: 'Hash first. Sometimes a fresh build just dropped and forums lag.' },
      { author: 'dual_boot', age: '3 hours ago', score: 4, body: 'Whitelisted the loader folder. Prompts stopped nagging.' },
    ],
  },
  {
    slug: 'patch-wait-time',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'How long do you wait after a big patch?',
    excerpt: 'Yellow banner and itchy hands. Trying to learn patience.',
    author: 'patient_wild',
    age: '8 hours ago',
    commentsCount: 3,
    upvotes: 52,
    flair: 'Patch day',
    body: [
      'Tiny hotfixes sometimes show up in a few hours. Big VAC-adjacent bumps can eat the whole afternoon.',
      'I do not load combat modules into ranked until there is a green build note with words, not just a dot on the banner.',
      'Patch days are for exporting JSON and walking the dog, not YOLO queue.',
    ],
    comments: [
      { author: 'ops_watcher', age: '7 hours ago', score: 16, body: 'I keep last-good settings in a txt file. Paste after every update.' },
      { author: 'vet_queue', age: '6 hours ago', score: 12, body: 'Security-patch blog is literally my checklist. Boring saves accounts.' },
      { author: 'duo_queue', age: '5 hours ago', score: 5, body: 'Me and duo ping each other in Support before either queues. Peer pressure helps.' },
    ],
  },
  {
    slug: 'share-presets',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Sharing configs with a friend — safe way?',
    excerpt: 'He asked for my portal password. Hard no.',
    author: 'duo_icarus',
    age: '11 hours ago',
    commentsCount: 2,
    upvotes: 28,
    body: [
      'License stays on your account. We export JSON from the portal and he imports on his PC.',
      'Strip Pro-only rows if he is on Lite or his menu fills with grayed toggles and confusion.',
    ],
    comments: [
      { author: 'buyer_echo', age: '10 hours ago', score: 8, body: 'Never share login. Support exists for license weirdness.' },
      { author: 'dl_lead', age: '9 hours ago', score: 5, body: 'We drop versioned exports in Support pins after patches. Flex team lifesaver.' },
    ],
  },
  {
    slug: 'cave-preset',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Separate preset for lane brawls vs late objective fights?',
    excerpt: 'Tight ESP in alleys, wider radar when souls get noisy.',
    author: 'key_legend',
    age: '14 hours ago',
    commentsCount: 2,
    upvotes: 33,
    flair: 'Presets',
    body: [
      'Lane preset: short player distance, barely any pickup spam. Late-game preset: wider radar, soul timers on, still no Christmas-tree HUD.',
      'Name them like adults. “preset_final_v3” caused a panic swap in ranked once.',
    ],
    comments: [
      { author: 'map_owl', age: '12 hours ago', score: 9, body: 'Bind swap before fight. Menu mid-teamfight is how you die.' },
      { author: 'status_watcher', age: '11 hours ago', score: 6, body: 'Compare-cheats post lists which modules each tier even unlocks.' },
    ],
  },
  {
    slug: 'discord-ticket-speed',
    category: 'Community',
    categoryTone: 'green',
    title: 'What gets tickets answered faster?',
    excerpt: 'My novel got ignored. Three lines got a same-day reply.',
    author: 'ticket_newbie',
    age: '1 day ago',
    commentsCount: 2,
    upvotes: 22,
    body: [
      'First ticket was screenshots and vibes. No order ID.',
      'Second ticket: checkout email, Windows build, exact loader error paste. Answered that night.',
    ],
    comments: [
      { author: 'preset_guy', age: '22 hours ago', score: 10, body: 'Support page literally lists the fields. Wild concept.' },
      { author: 'returning_buyer', age: '20 hours ago', score: 4, body: 'One problem per ticket. Megathreads slow everyone down.' },
    ],
  },
  {
    slug: 'deadlock-radar-tip',
    category: 'Community',
    categoryTone: 'green',
    title: 'Radar settings that do not fry your brain in ranked',
    excerpt: 'Shrunk the widget, turned footsteps back up.',
    author: 'wild_life',
    age: '1 day ago',
    commentsCount: 2,
    upvotes: 19,
    body: [
      'Casual queue: tiny radar, slower refresh, ears doing real work. Ally dots on, soul phase spam off so mid lane stays readable.',
    ],
    comments: [
      { author: 'solo_main', age: '18 hours ago', score: 7, body: 'Streamers: OBS test still mandatory. Wrong capture leaks boxes.' },
      { author: 'support_ping', age: '16 hours ago', score: 5, body: 'Stream-proof blog has capture modes that actually matter.' },
    ],
  },
  {
    slug: 'aim-smoothing-start',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Starter smoothing that still looks natural',
    excerpt: 'Looked like a aimbot clip day one. Toned it down.',
    author: 'pro_day_one',
    age: '2 days ago',
    commentsCount: 3,
    upvotes: 37,
    flair: 'Pro tier',
    body: [
      'High smoothing, tiny FOV, one hero in practice lobby until flicks stopped snapping on replay.',
      'Chest bone only until recoil felt mine, not the script fighting my mouse.',
    ],
    comments: [
      { author: 'recoil control_nerd', age: '1 day ago', score: 12, body: 'Notebook doc of each tweak. Brain forgets after a weekend off.' },
      { author: 'lane_mod', age: '1 day ago', score: 8, body: 'Script blog defaults are conservative for a reason. Start there.' },
      { author: 'cave_hunter', age: '20 hours ago', score: 4, body: 'Mobility hero profile ≠ sniper profile. Different JSON files.' },
    ],
  },
  {
    slug: 'dual-monitor-overlay',
    category: 'General',
    categoryTone: 'purple',
    title: 'Overlay offset on dual monitors',
    excerpt: 'ESP boxes lived in the wallpaper. Fun.',
    author: 'two_screen',
    age: '2 days ago',
    commentsCount: 2,
    upvotes: 26,
    body: [
      'Game on 1440p, Windows scaling 125%. Boxes drifted half a screen right.',
      'Borderless, 100% scaling on the gaming panel, recalibrate in practice lobby. Fixed.',
    ],
    comments: [
      { author: 'dpi_fixer', age: '36 hours ago', score: 9, body: 'Check which GPU drives which cable. Dumb until it is not.' },
      { author: 'patch_mod', age: '30 hours ago', score: 5, body: 'Any res change = rerun alignment. Non-negotiable.' },
    ],
  },
  {
    slug: 'backup-before-update',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'Back up presets before Windows updates',
    excerpt: 'Patch Tuesday ate my profile folder.',
    author: 'sysadmin_pc',
    age: '2 days ago',
    commentsCount: 2,
    upvotes: 31,
    flair: 'Tip',
    body: [
      'Cumulative update reset a custom path I had been tuning for weeks.',
      'Now I export from portal into Documents with the date in the filename before Microsoft does Microsoft things.',
    ],
    comments: [
      { author: 'cloud_sync', age: '40 hours ago', score: 8, body: 'Cloud sync helps. Local zip is my panic button.' },
      { author: 'mod_riley', age: '38 hours ago', score: 4, body: 'Ticket with OS build number saves back-and-forth.' },
    ],
  },
  {
    slug: 'lite-upgrade-path',
    category: 'Community',
    categoryTone: 'green',
    title: 'Upgrading Lite to Pro mid-season',
    excerpt: 'Month on Lite, caved for aim tab.',
    author: 'awareness_only',
    age: '3 days ago',
    commentsCount: 2,
    upvotes: 34,
    body: [
      'Started Lite for boxes and radar. Upgraded through portal a month later.',
      'ESP presets survived. New script panel did not magically configure itself. Another weekend of tuning.',
    ],
    comments: [
      { author: 'portal_ace', age: '2 days ago', score: 11, body: 'Pricing weird? Ticket before you pay twice.' },
      { author: 'mid_season', age: '2 days ago', score: 6, body: 'Export JSON anyway. Trust issues justified.' },
    ],
  },
  {
    slug: 'ugc-timeline',
    category: 'General',
    categoryTone: 'purple',
    title: 'How long does UGC paperwork usually take?',
    excerpt: 'Eleven days for first reply. Not a same-day undo.',
    author: 'appeal_wait',
    age: '3 days ago',
    commentsCount: 3,
    upvotes: 29,
    flair: 'UGC',
    body: [
      'Filed through the UGC workspace, watched the dashboard like a hawk.',
      'First platform response at day eleven. End state was partial lift, not a shiny fresh account.',
      'Tool helped organize mail threads. Still not a teleport unban button.',
    ],
    comments: [
      { author: 'vet_queue', age: '3 days ago', score: 9, body: 'Read limits on the product page. Sets expectations.' },
      { author: 'new_account', age: '2 days ago', score: 5, body: 'Sometimes new account + HWID path beats months of appeal.' },
      { author: 'paper_trail', age: '2 days ago', score: 4, body: 'PDF receipts with dates. Boring wins.' },
    ],
  },
  {
    slug: 'camo-local-only',
    category: 'Community',
    categoryTone: 'green',
    title: 'Skin preview utility — do friends see it?',
    excerpt: 'Looked god tier to me. Duo saw defaults.',
    author: 'dress_up',
    age: '3 days ago',
    commentsCount: 2,
    upvotes: 21,
    body: [
      'Cosmetic preview for clip b-roll. Gorgeous on my client.',
      'Friend in party said I still wore stock skins. Local mirror only. Skins blog spells it out if you skim.',
    ],
    comments: [
      { author: 'stream_clip', age: '2 days ago', score: 7, body: 'Great for thumbnails. Useless for lobby flex.' },
      { author: 'buyer_echo', age: '2 days ago', score: 5, body: 'Utility product page has a limits block. Read it once.' },
    ],
  },
  {
    slug: 'cloud-dma-question',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Cloud DMA vs external tier — overlap?',
    excerpt: 'Assumed DMA cart included ESP. Nope.',
    author: 'hardware_curious',
    age: '4 days ago',
    commentsCount: 2,
    upvotes: 27,
    flair: 'Cloud DMA',
    body: [
      'I thought Cloud DMA checkout meant full combat stack. Onboarding is the hardware path only.',
      'Still bought Pro for live-match modules. Read both pages or wallet cries.',
    ],
    comments: [
      { author: 'status_watcher', age: '3 days ago', score: 10, body: 'DMA page scope ≠ Lite/Pro page scope. Intentional split.' },
      { author: 'build_planner', age: '3 days ago', score: 5, body: 'Screenshot what you think you are buying. Prevents double cart rage.' },
    ],
  },
  {
    slug: 'fps-drop-long-session',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'FPS dips after three-hour sessions',
    excerpt: 'Restart loader and game; check overlay logging.',
    author: 'long_raid',
    age: '4 days ago',
    commentsCount: 2,
    upvotes: 23,
    body: [
      'Third hour stutters. Full restart of loader + game fixes it temporarily. Disabled verbose debug logging in portal and it helped a bit.',
    ],
    comments: [
      { author: 'vram_watch', age: '3 days ago', score: 8, body: 'Also lower texture settings if you run HD packs.' },
      { author: 'preset_guy', age: '3 days ago', score: 4, body: 'Ticket with approximate session length if it keeps happening.' },
    ],
  },
  {
    slug: 'keybind-clash',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Menu key stole my dash bind',
    excerpt: 'Opened loader menu instead of sliding. Died twice.',
    author: 'bind_chaos',
    age: '4 days ago',
    commentsCount: 2,
    upvotes: 18,
    body: [
      'Default loader hotkey sat on the same key as my mobility ability.',
      'Moved menu to Home, left Deadlock binds alone. Tiny fix, two throws before I noticed.',
    ],
    comments: [
      { author: 'lefty', age: '3 days ago', score: 6, body: 'Lefty mice: side buttons love to collide too.' },
      { author: 'support_ping', age: '3 days ago', score: 3, body: 'Export binds once happy. Future you says thanks.' },
    ],
  },
  {
    slug: 'spawn-overlay-timing',
    category: 'Community',
    categoryTone: 'green',
    title: 'When do you enable radar after respawn?',
    excerpt: 'Full overlay on hero pick screen was chaos.',
    author: 'spawn_main',
    age: '5 days ago',
    commentsCount: 2,
    upvotes: 16,
    body: [
      'Old habit: toggle everything during hero select. Screen cluttered while I read abilities.',
      'Now I wait until I spawn in lane, then flip the full preset. Cleaner load-in.',
    ],
    comments: [
      { author: 'vault_rat', age: '4 days ago', score: 5, body: 'Draft preset vs in-match preset. Two files.' },
      { author: 'lane_mod', age: '4 days ago', score: 3, body: 'Name them obvious in portal. Future panic avoided.' },
    ],
  },
  {
    slug: 'wrong-tier-refund',
    category: 'General',
    categoryTone: 'purple',
    title: 'Bought Pro but only needed Lite: options?',
    excerpt: 'Support ticket with order email; do not chargeback blindly.',
    author: 'buyer_regret',
    age: '5 days ago',
    commentsCount: 2,
    upvotes: 20,
    body: [
      'Misread comparison table. Support asked for order ID and explained downgrade policy. Took a few days but we moved to Lite instead of eating Pro cost.',
    ],
    comments: [
      { author: 'patch_mod', age: '4 days ago', score: 8, body: 'Read comparison and FAQ before paying when unsure.' },
      { author: 'patient_buyer', age: '4 days ago', score: 4, body: 'Chargebacks burn portal access—ticket first.' },
    ],
  },
  {
    slug: 'cave-night-colors',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Color palette for low-light Deadlock maps',
    excerpt: 'Neon greens blow out on dark map lighting.',
    author: 'cqb_eyes',
    age: '5 days ago',
    commentsCount: 2,
    upvotes: 24,
    flair: 'ESP',
    body: [
      'Switched player boxes to soft cyan, distance text to off-white, objective pings to amber under 40m. Readable without blooming in low-light games.',
    ],
    comments: [
      { author: 'color_blind', age: '4 days ago', score: 7, body: 'Protanopia-friendly palettes exist in the ESP guide.' },
      { author: 'mod_riley', age: '4 days ago', score: 4, body: 'Save a night preset; do not tweak mid-fight.' },
    ],
  },
  {
    slug: 'mac-parallels-no',
    category: 'General',
    categoryTone: 'purple',
    title: 'Anyone run this on Mac via Parallels?',
    excerpt: 'Official requirements are Windows native.',
    author: 'mac_try',
    age: '6 days ago',
    commentsCount: 2,
    upvotes: 15,
    body: [
      'Tried anyway—loader errors and Steam VAC never stabilized. Built a small Windows box instead. Compatibility page matches what I saw.',
    ],
    comments: [
      { author: 'portal_ace', age: '5 days ago', score: 6, body: 'Windows 10/11 only per product requirements.' },
      { author: 'linux_dual', age: '5 days ago', score: 3, body: 'Dual boot is the cheaper fix if you already have the license.' },
    ],
  },
  {
    slug: 'audio-vs-esp',
    category: 'Community',
    categoryTone: 'green',
    title: 'Relying on ESP instead of sound — bad habit?',
    excerpt: 'I turned footsteps up again and played better.',
    author: 'ear_training',
    age: '6 days ago',
    commentsCount: 3,
    upvotes: 38,
    body: [
      'Stopped wearing good headphones for a month, leaned on radar only. Deaths up. Back to proper audio, radar as backup—not replacement.',
    ],
    comments: [
      { author: 'audio_nerd', age: '5 days ago', score: 11, body: 'EQ profile for footsteps helped more than another ESP line.' },
      { author: 'vet_queue', age: '5 days ago', score: 5, body: 'Awareness tier shines when it adds to info you already use.' },
      { author: 'solo_trio', age: '5 days ago', score: 4, body: 'Comms > extra name ESP for our trio.' },
    ],
  },
  {
    slug: 'wifi-vs-ethernet',
    category: 'Community',
    categoryTone: 'green',
    title: 'Loader downloads fine on Wi‑Fi but feels laggy in matches',
    excerpt: 'Switched to ethernet for the gaming PC only.',
    author: 'wifi_life',
    age: '6 days ago',
    commentsCount: 2,
    upvotes: 22,
    body: [
      'Portal downloads were slow but okay. In-session micro-stutter on wireless. Cable to the router fixed latency jitter—not magic, just stable ping.',
    ],
    comments: [
      { author: 'mesh_hater', age: '5 days ago', score: 6, body: 'Mesh extenders added lag for me too.' },
      { author: 'buyer_echo', age: '5 days ago', score: 3, body: 'Mention connection type in tickets if status is green but play feels off.' },
    ],
  },
  {
    slug: 'mission-loot-filters',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Pickup ESP filters — what stays on in busy casual?',
    excerpt: 'Every soul icon on screen. Could not shoot.',
    author: 'mission_legend',
    age: '7 days ago',
    commentsCount: 2,
    upvotes: 19,
    body: [
      'Turned on all objective markers in a packed casual match. HUD melted.',
      'Muted far souls, kept ability telegraphs and lane pickups I actually contest. Radar still showed heroes without fireworks.',
      'Pickup ESP blog has filter ideas if you want a starting point.',
    ],
    comments: [
      { author: 'minimal_esp', age: '6 days ago', score: 5, body: 'Saved mine as “event week” because Valve loves chaos weeks.' },
      { author: 'status_watcher', age: '6 days ago', score: 4, body: 'ESP explained post has sane filter screenshots.' },
    ],
  },
  {
    slug: 'duo-comms-overlay',
    category: 'Community',
    categoryTone: 'green',
    title: 'Do callouts match your radar colors?',
    excerpt: 'He said north red. My key said north blue.',
    author: 'duo_calls',
    age: '7 days ago',
    commentsCount: 2,
    upvotes: 27,
    body: [
      'Voice comms fried us because radar colors did not match mouth words.',
      'We pinned a ugly legend in Support. Problem gone.',
    ],
    comments: [
      { author: 'igl_main', age: '6 days ago', score: 8, body: 'IGL writes callouts on paper once per season.' },
      { author: 'random_solo', age: '6 days ago', score: 3, body: 'Solo players can ignore this drama.' },
    ],
  },
  {
    slug: 'patch-day-status',
    category: 'Patch Talk',
    categoryTone: 'orange',
    title: 'Patch day — loader status flipped three times',
    excerpt: 'Wait for a stable green note, not the first green.',
    author: 'patch_veteran',
    age: '8 days ago',
    commentsCount: 2,
    upvotes: 44,
    flair: 'Patch',
    body: [
      'Banner went green, then yellow, then green again within an hour. Staff posted a “stable build” message after—learned to wait for that second note.',
    ],
    comments: [
      { author: 'preset_guy', age: '7 days ago', score: 12, body: 'Pin #status during patch weekends.' },
      { author: 'loot_rush', age: '7 days ago', score: 6, body: 'I lost LP rushing the first green status dot without reading the build note.' },
    ],
  },
  {
    slug: 'thermal-map-colors',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'ESP colors when ranked team fights get messy',
    excerpt: 'Fat boxes vanished into ability VFX.',
    author: 'thermal_maps',
    age: '8 days ago',
    commentsCount: 2,
    upvotes: 21,
    body: [
      'Thick outlines disappeared in bloom and particle spam.',
      'Thin outline plus distance text near crosshair. Still see targets without painting the map.',
    ],
    comments: [
      { author: 'cave_rat', age: '7 days ago', score: 5, body: 'Same fix on night maps when fights glow.' },
      { author: 'support_ping', age: '7 days ago', score: 3, body: 'Per-map presets if you rotate a lot.' },
    ],
  },
  {
    slug: 'shared-family-pc',
    category: 'General',
    categoryTone: 'purple',
    title: 'Family PC — separate Windows user for playing?',
    excerpt: 'Second account keeps profiles isolated.',
    author: 'family_gamer',
    age: '9 days ago',
    commentsCount: 2,
    upvotes: 17,
    body: [
      'Kid uses same tower for homework. Made a Windows user just for gaming, portal login only there. Fewer random shutdowns mid-download.',
    ],
    comments: [
      { author: 'lane_mod', age: '8 days ago', score: 6, body: 'Do not share portal email across people.' },
      { author: 'dad_raid', age: '8 days ago', score: 4, body: 'Password manager entry for order email helps.' },
    ],
  },
  {
    slug: 'chargeback-warning',
    category: 'General',
    categoryTone: 'purple',
    title: 'Chargeback locked portal — how to fix?',
    excerpt: 'Ticket with payment proof beats disputing with bank.',
    author: 'bank_dispute',
    age: '9 days ago',
    commentsCount: 2,
    upvotes: 31,
    flair: 'Billing',
    body: [
      'Disputed with card issuer before emailing support. Portal locked until support verified the sale manually. Took a week and patience.',
    ],
    comments: [
      { author: 'patch_mod', age: '8 days ago', score: 14, body: 'Always ticket first for billing issues.' },
      { author: 'patient_buyer', age: '8 days ago', score: 5, body: 'Learned the hard way.' },
    ],
  },
  {
    slug: 'deadlock-minimal-overlay',
    category: 'Community',
    categoryTone: 'green',
    title: 'Short casual sessions — radar off, audio up?',
    excerpt: 'Twenty-minute queue before bed. Lighter HUD.',
    author: 'quickplay_main',
    age: '10 days ago',
    commentsCount: 2,
    upvotes: 18,
    body: [
      'Full radar on quick ranked nights meant I ignored footsteps. Bad trade.',
      'Minimal preset: player ESP only, no weapon spam. Ears back online.',
    ],
    comments: [
      { author: 'dl_stack', age: '9 days ago', score: 4, body: 'Our four-stack still runs fat radar in ranked. De gustibus.' },
      { author: 'mod_riley', age: '9 days ago', score: 3, body: 'Named presets beat flipping fifteen checkboxes half asleep.' },
    ],
  },
  {
    slug: 'second-monitor-map',
    category: 'Guides & Builds',
    categoryTone: 'blue',
    title: 'Wiki map on second monitor — legal enough?',
    excerpt: 'Community maps alongside overlay are fine; trust your comfort level.',
    author: 'map_notes',
    age: '10 days ago',
    commentsCount: 2,
    upvotes: 25,
    body: [
      'Browser map on iPad beside monitor. Overlay on game screen only. No conflict, just personal workflow.',
    ],
    comments: [
      { author: 'old_school', age: '9 days ago', score: 6, body: 'Paper map era nostalgia.' },
      { author: 'portal_ace', age: '9 days ago', score: 3, body: 'Workflow tips are personal—focus on what you can read mid-fight.' },
    ],
  },
  {
    slug: 'vpn-portal-login',
    category: 'General',
    categoryTone: 'purple',
    title: 'VPN on when opening the portal?',
    excerpt: 'Some buyers toggle VPN off for downloads.',
    author: 'vpn_user',
    age: '11 days ago',
    commentsCount: 3,
    upvotes: 20,
    body: [
      'Corporate VPN blocked portal CDN. Paused VPN for download, re-enabled after. Home users say split tunneling works too.',
    ],
    comments: [
      { author: 'corp_laptop', age: '10 days ago', score: 7, body: 'IT whitelist might be needed on work machines.' },
      { author: 'vet_queue', age: '10 days ago', score: 5, body: 'Paste VPN provider in ticket if downloads fail intermittently.' },
      { author: 'no_vpn', age: '10 days ago', score: 2, body: 'Never needed VPN here.' },
    ],
  },
  {
    slug: 'objective-radar-timing',
    category: 'Community',
    categoryTone: 'green',
    title: 'Timing spawn wave rotations with radar distance ticks',
    excerpt: 'Countdown plus player dots reduced third-party surprises.',
    author: 'upload_timer',
    age: '11 days ago',
    commentsCount: 2,
    upvotes: 23,
    body: [
      'Watch dots inside 150m when the next wave spawns. If empty for twenty seconds, I push. Saved me from sliding into a third party at the edge.',
    ],
    comments: [
      { author: 'late_spawn', age: '10 days ago', score: 6, body: 'Still check corners—dots are not wall hacks.' },
      { author: 'buyer_echo', age: '10 days ago', score: 3, body: 'Pair awareness tools with normal rotation habits.' },
    ],
  },
];

const forumPostsSource: ForumPost[] = [
  ...playerDiscussionThreads,
  ...communityThreads,
  ...extraForumPageThreads,
  ...blogTopicGuidePosts,
];

export const forumPosts: ForumPost[] = forumPostsSource.map(attachReplyCount);

export function getForumPost(slug: string): ForumPost | undefined {
  return forumPosts.find((post) => post.slug === slug);
}
