/** Marketing status table for /status/ — update after patch days; not live telemetry. */
export type StatusLevel = 'online' | 'updating' | 'maintenance';

export interface StatusModule {
  id: string;
  name: string;
  tiers: string;
  status: StatusLevel;
  note: string;
}

export const STATUS_LAST_REVIEWED = '2026-11-21';

export const STATUS_MODULES: StatusModule[] = [
  {
    id: 'lite-esp',
    name: 'Player ESP & radar',
    tiers: 'combat and utility listings',
    status: 'online',
    note: 'Boxes, spawn timers, 2D radar, FOV helper',
  },
  {
    id: 'pro-script',
    name: 'Script & movement macro',
    tiers: 'Pro',
    status: 'online',
    note: 'Skillshot aim, target priority, recoil profiles',
  },
  {
    id: 'hwid',
    name: 'HWID Spoofer utility',
    tiers: 'Standalone',
    status: 'online',
    note: 'Hardware ID reset workflow after anti-cheat flags',
  },
  {
    id: 'loader',
    name: 'External loader & portal',
    tiers: 'All access levels',
    status: 'online',
    note: 'Portal download and config sync',
  },
];