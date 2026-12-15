// Génère les images de partage (Open Graph, 1200 × 630) : public/images/og-image.png (français)
// et public/images/og-image-en.png (anglais).
// À relancer après un changement de nom, de titre ou de parcours : npm run og-image
// Chrome installé est utilisé par défaut ; CHROME_PATH permet d'indiquer un autre exécutable.

import { mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = new URL('../', import.meta.url);
const font = async (path) =>
  (await readFile(new URL(`node_modules/@fontsource/${path}`, root))).toString('base64');

const photo = (await readFile(new URL('public/images/sahar-ben-abdlemlak-640.webp', root))).toString('base64');

const [sans, condensed, condensedMedium, mono] = await Promise.all([
  font('ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2'),
  font('ibm-plex-sans-condensed/files/ibm-plex-sans-condensed-latin-600-normal.woff2'),
  font('ibm-plex-sans-condensed/files/ibm-plex-sans-condensed-latin-500-normal.woff2'),
  font('ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2'),
]);

// Bougies décoratives (même principe que src/app/chart.ts).
let state = 2508;
const random = () => {
  state = (state + 0x6d2b79f5) >>> 0;
  let t = state;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const series = [];
let price = 100;
for (let i = 0; i < 48; i++) {
  const open = price;
  const close = open + (random() - 0.42) * 7;
  series.push({ open, close, high: Math.max(open, close) + random() * 3, low: Math.min(open, close) - random() * 3 });
  price = close;
}
const min = Math.min(...series.map((c) => c.low));
const max = Math.max(...series.map((c) => c.high));
const y = (v) => 150 - 8 - ((v - min) / (max - min)) * 134;
const candles = series
  .map((c, i) => {
    const x = i * 25 + 12.5;
    const color = c.close >= c.open ? '#34d399' : '#f2647e';
    const top = y(Math.max(c.open, c.close));
    const height = Math.max(y(Math.min(c.open, c.close)) - top, 2);
    return `<line x1="${x}" x2="${x}" y1="${y(c.high)}" y2="${y(c.low)}" stroke="${color}" stroke-width="1.5"/><rect x="${x - 7}" y="${top}" width="14" height="${height}" fill="${color}"/>`;
  })
  .join('');

const TEXTS = {
  fr: { file: 'og-image.png', lang: 'fr', role: 'Ingénieure Full Stack Java', live: 'En poste chez SmartTrade Technologies' },
  en: { file: 'og-image-en.png', lang: 'en', role: 'Full Stack Java Engineer', live: 'Currently at SmartTrade Technologies' },
};

const page = ({ lang, role, live }) => `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><style>
@font-face { font-family: Sans; src: url(data:font/woff2;base64,${sans}) format('woff2'); }
@font-face { font-family: Cond; font-weight: 600; src: url(data:font/woff2;base64,${condensed}) format('woff2'); }
@font-face { font-family: Cond; font-weight: 500; src: url(data:font/woff2;base64,${condensedMedium}) format('woff2'); }
@font-face { font-family: Mono; src: url(data:font/woff2;base64,${mono}) format('woff2'); }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; overflow: hidden; background: #070d1a; color: #e6ecf5; font-family: Sans; position: relative; }
.grid { position: absolute; inset: 0; background-image: linear-gradient(rgba(121,163,255,.09) 1px, transparent 1px), linear-gradient(90deg, rgba(121,163,255,.09) 1px, transparent 1px); background-size: 48px 48px; -webkit-mask-image: radial-gradient(ellipse 55% 70% at 80% 35%, #000 20%, transparent 72%); }
.glow { position: absolute; top: -200px; right: -120px; width: 620px; height: 620px; border-radius: 50%; background: radial-gradient(circle, rgba(121,163,255,.18), transparent 68%); }
.main { position: relative; padding: 78px 64px 0; display: grid; grid-template-columns: 1fr 300px; gap: 56px; align-items: start; }
h1 { font-family: Cond; font-weight: 600; font-size: 96px; line-height: 0.95; letter-spacing: -0.02em; }
.role { margin-top: 22px; font-family: Cond; font-weight: 500; font-size: 40px; color: #79a3ff; }
.live { margin-top: 26px; display: inline-flex; align-items: center; gap: 12px; padding: 10px 18px; border: 1px solid #2a3a57; border-radius: 12px; background: #0d1729; font-family: Cond; font-weight: 500; font-size: 24px; }
.live i { width: 12px; height: 12px; border-radius: 50%; background: #34d399; box-shadow: 0 0 0 5px rgba(52,211,153,.2); }
.url { margin-top: 24px; font-family: Mono; font-size: 22px; color: #8a98b0; }
.photo { position: relative; margin-top: 4px; }
.photo::before { content: ""; position: absolute; inset: 18px -18px -18px 18px; border-radius: 26px; background: linear-gradient(150deg, #79a3ff, #34d399); opacity: .85; }
.photo img { position: relative; display: block; width: 300px; height: 375px; border-radius: 26px; object-fit: cover; }
svg { position: absolute; left: 0; bottom: 0; width: 1200px; height: 130px; opacity: 0.5; }
</style></head><body>
<div class="grid"></div><div class="glow"></div>
<div class="main"><div><h1>Sahar Ben<br>Abdlemlak</h1><p class="role">${role}</p><p class="live"><i></i>${live}</p><p class="url">sahar-blk.github.io</p></div>
<div class="photo"><img src="data:image/webp;base64,${photo}" alt=""></div></div>
<svg viewBox="0 0 1200 150" preserveAspectRatio="none">${candles}</svg>
</body></html>`;

const outDir = new URL('public/images/', root);
await mkdir(outDir, { recursive: true });
const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' },
);
const browserPage = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const text of Object.values(TEXTS)) {
  await browserPage.setContent(page(text), { waitUntil: 'load' });
  await browserPage.evaluate(() => document.fonts.ready);
  const output = fileURLToPath(new URL(text.file, outDir));
  await browserPage.screenshot({ path: output });
  console.log(`Image de partage enregistrée : ${output}`);
}
await browser.close();
