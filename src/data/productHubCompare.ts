import { blogPostPath, productPath } from '../utils/path';

export interface ProductHubCompareSection {
  id: string;
  heading: string;
  /** HTML with internal links */
  html: string;
}

export const productHubIntroHtml = `Everything you can buy for Deadlock on Windows 10 and 11 lives here. Lite and Pro are the combat tiers: ESP and radar first, then aim help on Pro. <a href="${productPath('hwid-spoofer')}">HWID Spoofer</a>, <a href="${productPath('ugc')}">UGC recovery</a>, <a href="${productPath('unlock-all')}">Hero build preview</a>, and <a href="${productPath('cloud-dma')}">Cloud DMA</a> are separate when you need hardware, appeals, skins, or DMA instead of a tier upgrade.`;

export const productHubCompareSections: ProductHubCompareSection[] = [
  {
    id: 'lite-walkthrough',
    heading: 'ESP and radar: Lite tier walkthrough',
    html: `<a href="${productPath('lite')}">Deadlock Lite</a> is the awareness tier: player ESP, spawn callouts, objective markers, and a 2D radar for pubs and objective queues. No aim automation, so you still play your own fights. Status and setup notes sit on the Lite page before checkout.`,
  },
  {
    id: 'pro-walkthrough',
    heading: 'Combat: Pro tier walkthrough',
    html: `<a href="${productPath('pro')}">Deadlock Pro</a> is Lite plus fight tools: movement assist, target priority, FOV caps, and recoil profiles when you want help winning trades, not just seeing them. The Pro page walks through presets and what patch days usually look like.`,
  },
  {
    id: 'lite-vs-pro',
    heading: 'Lite vs Pro: which tier fits your queues?',
    html: `Pick Lite if you want callouts and rotate reads. Pick Pro if you see fights early but still lose them. Plenty of players stay on Lite daily; solo queues who take every fight often move to Pro. Both checkout through <a href="/go/deadlock/">combat access</a>. Still unsure? The <a href="${blogPostPath('lite-vs-pro')}">Lite vs Pro guide</a> lists modules side by side.`,
  },
  {
    id: 'dma-vs-external',
    heading: 'DMA vs external loader + web radar',
    html: `<a href="${productPath('cloud-dma')}">Cloud DMA</a> is a hardware path—DMA card provisioning, portal scans, and optional second-PC radar for buyers who need that stack. <a href="${productPath('lite')}">Lite</a> and <a href="${productPath('pro')}">Pro</a> run our external loader on your gaming PC with on-screen ESP, player wallhack callouts, weapon pickup markers, and 2D radar. Competitors push browser “web radar” as a substitute; we treat it as thin compared to a real overlay or a proper DMA setup. Read <a href="${blogPostPath('compare-deadlock-cheats')}">DMA vs external + web radar</a> before you pick a tier.`,
  },
];