// Builds the raster icons from public/favicon.svg.
//
//   node scripts/make-icons.mjs
//
// Output: public/favicon.ico (16, 32, 48 — PNG-in-ICO) and public/apple-touch-icon.png (180).

import sharp from 'sharp';
import fs from 'node:fs';

const SVG = 'public/favicon.svg';
const png = (n) => sharp(SVG, { density: 600 }).resize(n, n).png().toBuffer();

// ICO container holding PNG images (supported by every current browser)
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map(png));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);            // reserved
header.writeUInt16LE(1, 2);            // type: icon
header.writeUInt16LE(sizes.length, 4); // image count
let offset = header.length;
sizes.forEach((n, i) => {
  const e = 6 + i * 16;
  header.writeUInt8(n, e);             // width
  header.writeUInt8(n, e + 1);         // height
  header.writeUInt8(0, e + 2);         // palette
  header.writeUInt8(0, e + 3);         // reserved
  header.writeUInt16LE(1, e + 4);      // colour planes
  header.writeUInt16LE(32, e + 6);     // bits per pixel
  header.writeUInt32LE(images[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += images[i].length;
});
fs.writeFileSync('public/favicon.ico', Buffer.concat([header, ...images]));

// Home-screen icon: square, no transparency (iOS adds its own rounding)
await sharp(SVG, { density: 600 })
  .resize(180, 180)
  .flatten({ background: '#b7cce5' })
  .png()
  .toFile('public/apple-touch-icon.png');

console.log('favicon.ico (16/32/48) and apple-touch-icon.png (180) written');
