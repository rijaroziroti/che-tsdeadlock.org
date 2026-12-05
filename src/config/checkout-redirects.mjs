/**
 * Partner checkout URLs (Zadeyo / RIJA).
 * All visible Get access / Buy CTAs resolve through src/config/checkout.ts — do not hardcode elsewhere.
 */

/** Lite, Pro, hub, header, blog combat CTAs, and generic “Get access” buttons */
export const DEADLOCK_CHECKOUT_URL =
  'https://zadeyo.com/go/RIJA?to=%2Fproducts%2Fdeadlock&sf=zadeyo';

/** HWID Spoofer product buttons only */
export const HWID_SPOOFER_CHECKOUT_URL =
  'https://zadeyo.com/go/RIJA?to=%2Fproducts%2Fhwid-spoofer&sf=zadeyo';

/** UGC product buttons only */
export const UGC_CHECKOUT_URL =
  'https://zadeyo.com/go/RIJA?to=%2Fproducts%2Fugc&sf=zadeyo';

/** Cloud DMA product buttons only */
export const CLOUD_DMA_CHECKOUT_URL =
  'https://zadeyo.com/go/RIJA?to=%2Fproducts%2Fcloud-dma&sf=zadeyo';

/** Skin Changer / Unlock All product buttons only */
export const SKIN_CHANGER_CHECKOUT_URL =
  'https://zadeyo.com/go/RIJA?to=%2Fproducts%2Fskin-changer&sf=zadeyo';

/** Checkout destinations keyed by internal product id. */
export const CHECKOUT_URLS = {
  deadlock: DEADLOCK_CHECKOUT_URL,
  skinChanger: SKIN_CHANGER_CHECKOUT_URL,
  hwidSpoofer: HWID_SPOOFER_CHECKOUT_URL,
  ugc: UGC_CHECKOUT_URL,
  cloudDma: CLOUD_DMA_CHECKOUT_URL,
};