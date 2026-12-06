// Renders the link-preview images from scripts/og/og.html with headless Edge/Chrome.
//
//   node scripts/make-og.mjs
//
// Output: public/og-en.png, public/og-fr.png (1200×630). Needs internet for the
// Google Font. Set BROWSER=/path/to/chrome to use another Chromium browser.

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const candidates = [
  process.env.BROWSER,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].filter(Boolean);
const browser = candidates.find((p) => fs.existsSync(p));
if (!browser) throw new Error('No Chromium browser found; set BROWSER=/path/to/chrome');

const template = pathToFileURL(path.resolve('scripts/og/og.html')).href;
for (const lang of ['en', 'fr']) {
  const out = path.resolve(`public/og-${lang}.png`);
  execFileSync(browser, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--allow-file-access-from-files', '--virtual-time-budget=6000',
    '--window-size=1200,630', `--screenshot=${out}`, `${template}#${lang}`,
  ], { stdio: 'ignore' });
  console.log(`og-${lang}.png written`);
}
