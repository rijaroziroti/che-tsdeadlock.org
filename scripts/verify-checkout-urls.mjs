import {
  DEADLOCK_CHECKOUT_URL,
  HWID_SPOOFER_CHECKOUT_URL,
  UGC_CHECKOUT_URL,
  CLOUD_DMA_CHECKOUT_URL,
  SKIN_CHANGER_CHECKOUT_URL,
  CHECKOUT_URLS,
} from '../src/config/checkout-redirects.mjs';

const expected = {
  deadlock: 'https://zadeyo.com/go/RIJA?to=%2Fproducts%2Fdeadlock&sf=zadeyo',
  skinChanger: 'https://zadeyo.com/go/RIJA?to=%2Fproducts%2Fskin-changer&sf=zadeyo',
  hwidSpoofer: 'https://zadeyo.com/go/RIJA?to=%2Fproducts%2Fhwid-spoofer&sf=zadeyo',
  ugc: 'https://zadeyo.com/go/RIJA?to=%2Fproducts%2Fugc&sf=zadeyo',
  cloudDma: 'https://zadeyo.com/go/RIJA?to=%2Fproducts%2Fcloud-dma&sf=zadeyo',
};

let failed = false;
for (const [key, url] of Object.entries(expected)) {
  if (CHECKOUT_URLS[key] !== url) {
    console.error(`CHECKOUT_URLS.${key} mismatch:\n  got:  ${CHECKOUT_URLS[key]}\n  want: ${url}`);
    failed = true;
  }
}

const singles = [
  ['DEADLOCK_CHECKOUT_URL', DEADLOCK_CHECKOUT_URL, expected.deadlock],
  ['SKIN_CHANGER_CHECKOUT_URL', SKIN_CHANGER_CHECKOUT_URL, expected.skinChanger],
  ['HWID_SPOOFER_CHECKOUT_URL', HWID_SPOOFER_CHECKOUT_URL, expected.hwidSpoofer],
  ['UGC_CHECKOUT_URL', UGC_CHECKOUT_URL, expected.ugc],
  ['CLOUD_DMA_CHECKOUT_URL', CLOUD_DMA_CHECKOUT_URL, expected.cloudDma],
];

for (const [name, got, want] of singles) {
  if (got !== want) {
    console.error(`${name} mismatch:\n  got:  ${got}\n  want: ${want}`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log('Checkout URLs OK (5 Zadeyo destinations).');