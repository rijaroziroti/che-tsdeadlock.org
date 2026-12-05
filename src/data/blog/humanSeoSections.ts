import type { BlogBlock } from './types';

/**
 * Reader-first blurbs after each post’s opening paragraph.
 */
export const humanSeoSectionsBySlug: Record<string, BlogBlock[]> = {
  'cheat-codes': [
    { type: 'h2', text: 'Account vs PC in one sentence' },
    {
      type: 'p',
      text: 'Account ban follows your Steam login everywhere. HWID pain sticks to one machine. Do not buy spoofer gear for a typo or a busted VAC install—read [security errors](/blog/security-error/) first.',
    },
  ],
  'console-tips': [
    { type: 'h2', text: 'Practice lobbies vs real matchmaking' },
    {
      type: 'p',
      text: 'Practice lobbies help muscle memory. They do not teach third-lane reads or soul timing. When pub players feel blind, they usually pick Lite. When they lose every close trade, they look at Pro. Run one casual queue before you crank settings.',
    },
  ],
  'use-codes': [
    { type: 'h2', text: 'After checkout, do this once' },
    {
      type: 'p',
      text: 'Log into the portal, grab the newest loader, load a conservative preset, and test in a practice lobby. Check the [status banner](/status/) before you queue. Turn off RGB tools and extra capture apps on the first launch. Add one module at a time if VAC throws errors.',
    },
  ],
  'console-cmds': [
    { type: 'h2', text: 'Debug commands are not matchmaking wallhacks' },
    {
      type: 'p',
      text: 'Host tools only work when you control the lobby. They will not show enemy heroes on Steam ranked servers. For live PC play, plan on Lite or Pro and pull updates from your portal after each patch.',
    },
  ],
  'lite-vs-pro': [
    { type: 'h2', text: 'Ranked is not the place to max FOV' },
    {
      type: 'p',
      text: 'LP players notice snap aim. Start boring, win stable, tweak one slider per night. Tier comparison lives in [features pillar](/blog/deadlock-cheats-features/) if you still need Lite vs Pro.',
    },
  ],
  script: [
    { type: 'h2', text: 'Aim settings that do not scream bot' },
    {
      type: 'p',
      text: 'Small FOV, high smoothing, chest bone first on most heroes. Maxed sliders show up fast in replays. Save a casual preset; tighten only after a few practice lobbies. Triggerbot stays off until you test delay in a safe queue.',
    },
  ],
  esp: [
    { type: 'h2', text: 'Boxes, radar, and health without clutter' },
    {
      type: 'p',
      text: 'Lite stacks player ESP with a 2D top-down radar. Distance and health bars tell you when to commit. Cap range to about one lane in ranked so the HUD stays readable. Deeper pickup filters are in the [wallhack guide](/blog/deadlock-wallhack-guide/).',
    },
  ],
  fov: [
    { type: 'h2', text: 'A little extra FOV goes a long way' },
    {
      type: 'p',
      text: 'A small bump helps on wide lane sightlines. Go too wide and your stream VOD looks wrong. Set it once in a practice lobby and stop fiddling.',
    },
  ],
  skins: [
    { type: 'h2', text: 'Skins without buying combat tiers' },
    {
      type: 'p',
      text: 'Skin preview is client-side only. Teammates still see your real hero build. Good for browsing before you spend currency. Separate checkout from Lite and Pro.',
    },
  ],
  'security-patch': [
    { type: 'h2', text: 'Lag is not always a ban' },
    {
      type: 'p',
      text: 'Choppy frames often mean scaling, drivers, or an old loader build. Fix performance before you panic-buy HWID tools. Still broken only after a game patch? Read [loader update habits](/blog/loader-update-habits/) and [/status/](/status/).',
    },
  ],
  hwid: [
    { type: 'h2', text: 'Hardware ban vs account ban' },
    {
      type: 'p',
      text: 'New account works on laptop but not desktop? That often points to a hardware flag. Follow the spoofer checklist step by step. Pair with [UGC](/products/deadlock-cheats/ugc/) if you are appealing too.',
    },
  ],
  'buy-guide': [
    { type: 'h2', text: 'Buy without sketchy links' },
    {
      type: 'p',
      text: 'One site, [reviews](/reviews/) if you want, Lite vs Pro on the [hub](/products/deadlock-cheats/), pay through checkout, download only from the portal. Real shops post status when patches drop.',
    },
  ],
  bones: [
    { type: 'h2', text: 'Head vs chest on your mains' },
    {
      type: 'p',
      text: 'Head priority for pick heroes; chest for sustained lane fire. Pro lets you save per role. Do that instead of one global rage preset.',
    },
  ],
  'security-error': [
    { type: 'h2', text: 'VAC errors are not always bans' },
    {
      type: 'p',
      text: '“Failed to initialize” is often a busted VAC install or antivirus blocking files. Verify Deadlock game files first. Save HWID tools for when every login fails on the same PC.',
    },
  ],
  external: [
    { type: 'h2', text: 'Why we use an external loader' },
    {
      type: 'p',
      text: 'External means overlays without injecting into the game exe. Updates hit your portal. Internal DLL builds tend to break faster on patch day. Know which model you are buying.',
    },
  ],
  'stream-proof': [
    { type: 'h2', text: 'Test before you stream' },
    {
      type: 'p',
      text: 'Record 30 seconds in OBS, watch it back, fix capture if boxes show. Stream-proof helps but you still check. Dual PC setups behave different from single PC.',
    },
  ],
  'deadlock-esp-explained': [
    { type: 'h2', text: 'Ranked range caps matter' },
    {
      type: 'p',
      text: 'Casual six-stacks need a wider player ESP range than focused ranked. Save two portal presets and match loader build to your Steam client before you copy JSON from Discord.',
    },
  ],
  'deadlock-wallhack-guide': [
    { type: 'h2', text: 'Soul markers you will actually rotate for' },
    {
      type: 'p',
      text: 'Filter objectives to souls and camps you sprint for—not every blip on the map. Pair with player ESP so you are not reading pickups mid-fight. Lane callouts beat pickup spam in LP.',
    },
  ],
  'deadlock-modes-guide': [
    { type: 'h2', text: 'Different queues, different presets' },
    {
      type: 'p',
      text: 'Casual needs a wider radar because fights cross lanes. Ranked wants a lighter overlay. Copy your ranked preset for tournaments and trim the rest.',
    },
  ],
  'hero-scripts-combos': [
    { type: 'h2', text: 'Scripts are hero-specific' },
    {
      type: 'p',
      text: 'Copy a preset file per kit. A combo chain that feels great on one support will fight your muscle memory on a carry. Practice lobby first, ranked later.',
    },
  ],
  'compare-deadlock-cheats': [
    { type: 'h2', text: 'Compare modules, not badges' },
    {
      type: 'p',
      text: '“Best” in a title usually means features you can verify on a hub, not a tier-list video. Prices show on product cards before checkout.',
    },
  ],
  'script-limits': [
    { type: 'h2', text: 'Limits exist for a reason' },
    {
      type: 'p',
      text: 'Huge FOV and zero smoothing get you reported. Cap both, test in practice, then creep settings up if you must. Read [hero scripts guide](/blog/hero-scripts-combos/) before ranked.',
    },
  ],
  'deadlock-cheats-features': [
    { type: 'h2', text: 'External, not injected' },
    {
      type: 'p',
      text: 'The loader sits beside Steam and paints overlays. Close stray capture tools before your first test so you know which app caused a crash.',
    },
  ],
  'portal-troubleshooting': [
    { type: 'h2', text: 'Less HUD, more fights' },
    {
      type: 'p',
      text: 'If you cannot read boxes in a soul fight, drop pickups and shrink radar before you add more colors. Portal login issues? Use [use-codes](/blog/use-codes/)—different article.',
    },
  ],
  'lite-first-week': [
    { type: 'h2', text: 'One combo per night' },
    {
      type: 'p',
      text: 'Hero scripts stack badly when you import a friend’s full JSON on day one. Rename presets so you know which night you added each macro row.',
    },
  ],
  'ranked-casual-presets': [
    { type: 'h2', text: 'Copy with caution' },
    {
      type: 'p',
      text: 'Friend JSON from Discord might be the wrong Steam build. Match changelog notes before you import someone else’s preset.',
    },
  ],
  'obs-stream-checklist': [
    { type: 'h2', text: 'Small channels too' },
    {
      type: 'p',
      text: 'Clips get saved. A ten-viewer stream still needs a clean VOD if you care about your reputation.',
    },
  ],
  'loader-update-habits': [
    { type: 'h2', text: 'Frog curse is reports' },
    {
      type: 'p',
      text: 'Meme labels spread faster than facts after a loss streak. Log whether VAC text is on your profile before you blame the loader build.',
    },
  ],
  'compare-before-checkout': [
    { type: 'h2', text: 'Tracker ads vs settings' },
    {
      type: 'p',
      text: 'Ask sellers which sliders control head bone priority and smoothing. Missing names usually means recycled marketing, not a tested Deadlock profile.',
    },
  ],
};

/** Short closing blocks appended to every guide (extra scroll depth without repeating tier tables). */
const blogArticleTailBySlug: Partial<Record<string, BlogBlock[]>> = {
  'portal-troubleshooting': [
    { type: 'h2', text: 'When to open a ticket' },
    {
      type: 'p',
      text: 'If portal login, download, or activation still fails after cache clear and a reboot, email support with order ID, Windows version, and the exact error string. Screenshots of the whole desktop slow replies down.',
    },
  ],
  'lite-first-week': [
    { type: 'h2', text: 'Week-two decision' },
    {
      type: 'p',
      text: 'If combos feel smooth in practice but messy in ranked, tighten FOV before you add another macro row. [Lite vs Pro](/blog/lite-vs-pro/) still answers tier questions.',
    },
  ],
  'ranked-casual-presets': [
    { type: 'h2', text: 'Name your presets' },
    {
      type: 'p',
      text: 'Use boring filenames like `ranked-november` and `casual-friday` in the portal. You will thank yourself after the next patch resets a slider you forgot about.',
    },
  ],
  'obs-stream-checklist': [
    { type: 'h2', text: 'After every OBS update' },
    {
      type: 'p',
      text: 'Re-run a 30-second recording test. Capture paths change more often than game patches. The [stream-proof product guide](/blog/stream-proof/) stays the long-form version.',
    },
  ],
  'loader-update-habits': [
    { type: 'h2', text: 'Do not queue on stale builds' },
    {
      type: 'p',
      text: 'Yellow status plus frog-curse Discord threads means wait for changelog text, not folklore. Practice lobby catches offset bugs before LP pays for them.',
    },
  ],
  'compare-before-checkout': [
    { type: 'h2', text: 'Still shopping elsewhere?' },
    {
      type: 'p',
      text: 'Third-party head-aim ads should map to named modules on a status page. Our [comparison framework](/blog/compare-deadlock-cheats/) works off-site too.',
    },
  ],
};

/** Insert reader-first blurbs immediately after the post’s opening paragraph. */
export function injectHumanSeoSections(slug: string, body: BlogBlock[]): BlogBlock[] {
  const extra = humanSeoSectionsBySlug[slug];
  let merged = body;
  if (extra?.length) {
    const firstParagraph = body.findIndex((block) => block.type === 'p');
    if (firstParagraph < 0) merged = [...extra, ...body];
    else {
      const before = body.slice(0, firstParagraph + 1);
      const after = body.slice(firstParagraph + 1);
      merged = [...before, ...extra, ...after];
    }
  }
  const tail = blogArticleTailBySlug[slug];
  if (!tail?.length) return merged;
  return [...merged, ...tail];
}