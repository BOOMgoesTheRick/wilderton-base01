// Builds the hero surfer image from the original illustration.
//
//   node scripts/make-surfer.mjs
//
// Input:  design_handoff_wilderton_site/assets/hero-surfer-source.png (opaque, white sky)
// Output: public/img/hero-surfer.webp — same art with the white sky made transparent.
//
// The sky is flood-filled from the image border through near-white pixels only, so
// white foam inside the wave (not connected to the sky) is kept. Edge pixels get
// partial alpha and are un-blended from white, so there is no white fringe.

import sharp from 'sharp';

const SRC = 'design_handoff_wilderton_site/assets/hero-surfer-source.png';
const FILL_MIN = 236;   // a pixel joins the sky if its darkest channel is at least this
const SOLID = 238;      // darkest channel at or below this → fully opaque
const CLEAR = 251;      // darkest channel at or above this → fully transparent

const { data, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height;
const minc = (p) => Math.min(data[p * 3], data[p * 3 + 1], data[p * 3 + 2]);

// Flood fill from the top and side borders (the bottom edge is all water)
const sky = new Uint8Array(W * H);
const stack = [];
const seed = (x, y) => { const p = y * W + x; if (!sky[p] && minc(p) >= FILL_MIN) { sky[p] = 1; stack.push(p); } };
for (let x = 0; x < W; x++) seed(x, 0);
for (let y = 0; y < H; y++) { seed(0, y); seed(W - 1, y); }
while (stack.length) {
  const p = stack.pop(), x = p % W, y = (p / W) | 0;
  if (x > 0) seed(x - 1, y);
  if (x < W - 1) seed(x + 1, y);
  if (y > 0) seed(x, y - 1);
  if (y < H - 1) seed(x, y + 1);
}

// Enclosed pocket of sky between the surfer's legs. It touches the foam, so it is
// seeded by hand and filled through near-pure white only (foam stays untouched).
// Update these if the source illustration changes.
const POCKETS = [[1250, 475]];
const POCKET_MIN = 246;
for (const [px, py] of POCKETS) {
  const s = py * W + px;
  if (minc(s) < POCKET_MIN) { console.warn(`pocket seed ${px},${py} is not sky`); continue; }
  const q = [s]; sky[s] = 1;
  while (q.length) {
    const p = q.pop(), x = p % W, y = (p / W) | 0;
    for (const n of [x > 0 ? p - 1 : -1, x < W - 1 ? p + 1 : -1, y > 0 ? p - W : -1, y < H - 1 ? p + W : -1]) {
      if (n >= 0 && !sky[n] && minc(n) >= POCKET_MIN) { sky[n] = 1; q.push(n); }
    }
  }
}

const out = Buffer.alloc(W * H * 4);
for (let p = 0; p < W * H; p++) {
  let r = data[p * 3], g = data[p * 3 + 1], b = data[p * 3 + 2], a = 255;
  if (sky[p]) {
    const t = (minc(p) - SOLID) / (CLEAR - SOLID);
    a = Math.round(255 * Math.max(0, Math.min(1, 1 - t)));
    if (a > 0 && a < 255) {
      // un-blend from the white background
      const k = a / 255;
      r = (r - 255 * (1 - k)) / k; g = (g - 255 * (1 - k)) / k; b = (b - 255 * (1 - k)) / k;
    }
  }
  out[p * 4] = Math.max(0, Math.min(255, Math.round(r)));
  out[p * 4 + 1] = Math.max(0, Math.min(255, Math.round(g)));
  out[p * 4 + 2] = Math.max(0, Math.min(255, Math.round(b)));
  out[p * 4 + 3] = a;
}

const res = await sharp(out, { raw: { width: W, height: H, channels: 4 } })
  .webp({ quality: 84, alphaQuality: 95 })
  .toFile('public/img/hero-surfer.webp');
console.log(`hero-surfer.webp ${res.width}x${res.height}, ${(res.size / 1024).toFixed(0)} KB`);
