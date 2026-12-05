import type { IconName } from '../components/icons/types';

export interface ProductHubToolkitFeature {
  title: string;
  desc: string;
}

export interface ProductHubToolkitCard {
  title: string;
  icon: IconName;
  features: ProductHubToolkitFeature[];
}

export const productHubToolkitEyebrow = 'The full toolkit';

/** Colon title → PageHeading primary + secondary */
export const productHubToolkitTitle = 'What Deadlock cheats unlock: combat, ESP & utilities';

export const productHubToolkitSubtitle =
  'Built for Deadlock on Windows 10 and 11. External Lite and Pro cover ESP, radar, and aim; internal vs DMA paths are compared in the guides. Utilities are separate for spoofer, appeals, skins, or Cloud DMA.';

export const productHubToolkitCards: ProductHubToolkitCard[] = [
  {
    title: 'Combat & aim',
    icon: 'toolkitCombat',
    features: [
      {
        title: 'Humanized aim assist',
        desc: 'Soft aim and silent-aim-style smoothing on Pro, with bone priority and FOV limits for Steam matchmaking.',
      },
      {
        title: 'Recoil & spread profiles',
        desc: 'No-recoil-style control per hero weapon—tune down obvious snap before you queue ranked.',
      },
      {
        title: 'Triggerbot',
        desc: 'Fire only when your crosshair is on target—with delay and team checks you configure.',
      },
      {
        title: 'Prediction aim',
        desc: 'Lead moving targets on higher ping servers when you enable prediction on Pro.',
      },
    ],
  },
  {
    title: 'Vision & ESP',
    icon: 'toolkitVision',
    features: [
      {
        title: 'Player wallhack',
        desc: 'Box ESP, names, distance, and optional skeleton ESP so crowded 6v6 lane fights stay readable.',
      },
      {
        title: 'Pickup & soul markers',
        desc: 'Loot ESP for lane pickups, crates, and soul orb timings before you walk into a collapse.',
      },
      {
        title: 'Streamproof mode',
        desc: 'Streamproof overlay settings hide capture on OBS while you keep ESP on your own screen.',
      },
      {
        title: 'Team & distance filters',
        desc: 'Trim noise by ally/enemy, weapon class, and max range per game mode.',
      },
    ],
  },
  {
    title: 'Radar & awareness',
    icon: 'toolkitRadar',
    features: [
      {
        title: '2D radar overlay',
        desc: 'Minimap-style pings with rotation and scale that match your HUD size.',
      },
      {
        title: 'FOV & objective cues',
        desc: 'Widen FOV and surface lane objectives, guardians, and soul fights without tabbing the scoreboard.',
      },
      {
        title: 'Soundless callouts',
        desc: 'Spot flanks early when teammates are not on comms in matchmaking.',
      },
      {
        title: 'Preset ranges',
        desc: 'Conservative defaults for first launch—tighten ESP distance before ranked-style mixes.',
      },
    ],
  },
  {
    title: 'Spoofers & recovery',
    icon: 'shieldCheck',
    features: [
      {
        title: 'HWID Spoofer',
        desc: 'Rotate hardware IDs between accounts when VAC or server bans block a fresh install.',
      },
      {
        title: 'UGC appeals',
        desc: 'Structured Steam and account recovery flows when holds or bans need documentation.',
      },
      {
        title: 'Cloud DMA path',
        desc: 'Deadlock DMA aimbot and ESP on a second-PC path—separate checkout from external Lite and Pro.',
      },
      {
        title: 'Status-first buying',
        desc: 'Check undetected status on cheatsdeadlock.org after a Deadlock patch—not a ban-proof promise.',
      },
    ],
  },
  {
    title: 'Quality of life',
    icon: 'navFeatures',
    features: [
      {
        title: 'Cloud configs',
        desc: 'Save public, ranked, and private-match presets and sync them through the portal.',
      },
      {
        title: 'Skin Changer preview',
        desc: 'Preview weapon and character cosmetics locally—separate utility checkout.',
      },
      {
        title: 'Loader & portal updates',
        desc: 'Download from the official portal only; builds ship with patch notes in Support.',
      },
      {
        title: 'Alt-tab & session stability',
        desc: 'Options aimed at fewer disconnects when you swap monitors or recover from desync.',
      },
    ],
  },
];