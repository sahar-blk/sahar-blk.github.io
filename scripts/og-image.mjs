// Génère l'image de partage (Open Graph, 1200 × 630) : public/images/og-image.png.
// À relancer après un changement de nom, de titre ou de parcours : npm run og-image
// Chrome installé est utilisé par défaut ; CHROME_PATH permet d'indiquer un autre exécutable.

import { mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = new URL('../', import.meta.url);
const font = async (path) =>
  (await readFile(new URL(`node_modules/@fontsource/${path}`, root))).toString('base64');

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

const rows = [
  ['08.2025 – auj.', 'smartTrade Technologies', 'En poste', '#34d399'],
  ['02.2025 – 07.2025', 'Value Digital Services · PFE', 'Terminé', '#8a98b0'],
  ['2022 – 2025', 'ENICarthage', 'Mention excellente', '#f3b74a'],
]
  .map(
    ([period, company, status, color]) =>
      `<div class="row"><span class="mono">${period}</span><strong>${company}</strong><span style="color:${color}">${status}</span></div>`,
  )
  .join('');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Sans; src: url(data:font/woff2;base64,${sans}) format('woff2'); }
@font-face { font-family: Cond; font-weight: 600; src: url(data:font/woff2;base64,${condensed}) format('woff2'); }
@font-face { font-family: Cond; font-weight: 500; src: url(data:font/woff2;base64,${condensedMedium}) format('woff2'); }
@font-face { font-family: Mono; src: url(data:font/woff2;base64,${mono}) format('woff2'); }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; overflow: hidden; background: #070d1a; color: #e6ecf5; font-family: Sans; position: relative; }
.ticker { height: 52px; display: flex; align-items: center; gap: 36px; padding: 0 64px; border-bottom: 1px solid #1b2840; background: #0d1729; font-family: Mono; font-size: 19px; color: #8a98b0; white-space: nowrap; }
.ticker b { color: #e6ecf5; font-weight: 400; letter-spacing: 0.04em; margin-right: 10px; }
.ticker .up { color: #34d399; }
.main { padding: 56px 64px 0; display: grid; grid-template-columns: 1fr 470px; gap: 48px; }
h1 { font-family: Cond; font-weight: 600; font-size: 92px; line-height: 0.95; letter-spacing: -0.02em; }
.role { margin-top: 20px; font-family: Cond; font-weight: 500; font-size: 38px; color: #79a3ff; }
.url { margin-top: 26px; font-family: Mono; font-size: 21px; color: #8a98b0; }
.panel { margin-top: 8px; border: 1px solid #1b2840; border-radius: 14px; background: #0d1729; overflow: hidden; }
.bar { padding: 14px 22px; background: #111d33; border-bottom: 1px solid #1b2840; font-family: Cond; font-weight: 600; font-size: 22px; }
.row { display: grid; grid-template-columns: 185px 1fr; gap: 2px 16px; padding: 14px 22px; border-bottom: 1px solid #1b2840; font-size: 19px; }
.row:last-child { border-bottom: 0; }
.row .mono { grid-row: span 2; font-family: Mono; font-size: 16px; color: #8a98b0; padding-top: 3px; }
.row strong { font-weight: 400; color: #e6ecf5; }
.row span:last-child { font-family: Cond; font-weight: 500; font-size: 18px; }
svg { position: absolute; left: 0; bottom: 0; width: 1200px; height: 150px; opacity: 0.55; }
</style></head><body>
<div class="ticker"><span><b>SMARTTRADE</b><span class="up">● En poste</span></span><span><b>KAFKA</b>Événementiel</span><span><b>TESTS</b><span class="up">▲ 80 %+</span></span><span><b>TEMENOS T24</b>Core banking</span><span><b>TOEIC</b><span class="up">▲ 860/990</span></span></div>
<div class="main"><div><h1>Sahar Ben<br>Abdlemlak</h1><p class="role">Ingénieure Full Stack Java</p><p class="url">sahar-blk.github.io</p></div>
<div class="panel"><div class="bar">Parcours</div>${rows}</div></div>
<svg viewBox="0 0 1200 150" preserveAspectRatio="none">${candles}</svg>
</body></html>`;

const outDir = new URL('public/images/', root);
await mkdir(outDir, { recursive: true });
const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' },
);
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
const output = fileURLToPath(new URL('og-image.png', outDir));
await page.screenshot({ path: output });
await browser.close();
console.log(`Image de partage enregistrée : ${output}`);
