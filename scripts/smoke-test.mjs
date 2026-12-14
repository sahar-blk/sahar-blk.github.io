// Test de fumée du build de production.
// Sert dist/portfolio/browser en local, ouvre le site dans Chrome (headless) et vérifie le rendu,
// le blotter, la navigation, les liens, les thèmes et l'absence d'erreurs JavaScript.
//
// Utilisation : npm run build && npm run test:smoke
// Chrome installé est utilisé par défaut ; CHROME_PATH permet d'indiquer un autre exécutable.

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const ROOT = fileURLToPath(new URL('../dist/portfolio/browser/', import.meta.url));
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
};
const NAME = 'Sahar Ben Abdlemlak';
const SECTIONS = ['accueil', 'experience', 'projets', 'competences', 'formation', 'contact'];
const EXPECTED_BLOTTER = ['En poste', 'Terminé', 'Terminé', 'Mention excellente'];
const EXPECTED_PROJECTS = 4;
const FONTS = ['IBM Plex Sans', 'IBM Plex Sans Condensed', 'IBM Plex Mono'];

// Le site est servi sous le même chemin de base que le build (ex. « / » ou « /nom-du-depot/ »).
const BASE_PATH = (await readFile(join(ROOT, 'index.html'), 'utf8')).match(/<base href="([^"]*)"/)?.[1] ?? '/';

const server = createServer(async (request, response) => {
  let pathname = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
  if (pathname.startsWith(BASE_PATH)) {
    pathname = `/${pathname.slice(BASE_PATH.length)}`;
  }
  const file = normalize(join(ROOT, pathname.endsWith('/') ? `${pathname}index.html` : pathname));
  if (!file.startsWith(ROOT)) {
    response.writeHead(403).end();
    return;
  }
  try {
    const body = await readFile(file);
    response.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(body);
  } catch {
    response.writeHead(404).end('Not found');
  }
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const BASE = `http://127.0.0.1:${server.address().port}${BASE_PATH}`;

const results = [];
const problems = [];
const check = (name, ok, detail = '') => results.push({ name, ok: Boolean(ok), detail });
const normalizeSpaces = (text) => (text ?? '').replace(/\s+/g, ' ').trim();
const wait = (page, ms) => page.waitForTimeout(ms);

function watch(page, label) {
  page.on('pageerror', (error) => problems.push(`[${label}] exception : ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(`[${label}] console : ${message.text()}`);
  });
  page.on('response', (response) => {
    if (response.status() >= 400) problems.push(`[${label}] HTTP ${response.status()} : ${response.url()}`);
  });
}

const readBlotter = (page) =>
  page.$$eval('.blotter-table tbody tr', (rows) =>
    rows.map((row) => ({
      status: row.querySelector('.status')?.textContent?.replace(/\s+/g, ' ').trim() ?? '',
      opacity: getComputedStyle(row).opacity,
    })),
  );

const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' },
);

try {
  // ---------- Ordinateur ----------
  const desktop = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await desktop.newPage();
  watch(page, 'bureau');
  await page.goto(BASE, { waitUntil: 'networkidle' });
  await wait(page, 2600);

  check('Titre de la page', (await page.title()).includes(NAME));
  check('Nom affiché', normalizeSpaces(await page.textContent('h1')) === NAME);
  check('Thème sombre par défaut', (await page.evaluate(() => document.documentElement.dataset.theme)) === 'dark');

  const sections = await page.$$eval('main section[id]', (elements) => elements.map((element) => element.id));
  check('Sections présentes', SECTIONS.every((id) => sections.includes(id)), sections.join(', '));

  const fonts = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].filter((face) => face.status === 'loaded').map((face) => face.family.replace(/["']/g, ''));
  });
  check('Polices IBM Plex chargées', FONTS.every((family) => fonts.includes(family)), [...new Set(fonts)].join(', '));

  const blotter = await readBlotter(page);
  check(
    'Blotter : lignes et statuts',
    JSON.stringify(blotter.map((row) => row.status)) === JSON.stringify(EXPECTED_BLOTTER) && blotter.every((row) => row.opacity === '1'),
    blotter.map((row) => `${row.status} (${row.opacity})`).join(' | '),
  );

  const chart = await page.$$eval('.hero-chart .candle', (candles) => ({
    count: candles.length,
    up: candles.filter((candle) => candle.classList.contains('up')).length,
    opacity: candles.length ? getComputedStyle(candles[candles.length - 1]).opacity : '0',
  }));
  check('Graphique en chandeliers affiché', chart.count > 40 && chart.up > 0 && chart.opacity === '1', JSON.stringify(chart));

  const ticker = await page.evaluate(() => ({
    items: document.querySelectorAll('.ticker-list:not([aria-hidden]) li').length,
    copies: document.querySelectorAll('.ticker-list[aria-hidden="true"]').length,
    moving: getComputedStyle(document.querySelector('.ticker-track')).animationName,
  }));
  check('Bandeau défilant', ticker.items >= 5 && ticker.copies === 1 && ticker.moving === 'ticker', JSON.stringify(ticker));

  await page.click('.blotter-table tbody tr:nth-child(2) .row-link');
  await wait(page, 900);
  const jumped = await page.evaluate(() => ({
    hash: location.hash,
    top: Math.round(document.getElementById('exp-value')?.getBoundingClientRect().top ?? -1),
  }));
  check('Blotter : lien vers l’expérience', jumped.hash === '#exp-value' && jumped.top >= 0 && jumped.top < 200, JSON.stringify(jumped));

  const ledger = await page.$$eval('.ledger-row', (rows) => rows.map((row) => row.id));
  check('Expériences', ledger.length === 3 && ledger[0] === 'exp-smarttrade', ledger.join(', '));

  // ---------- Projets ----------
  await page.evaluate(() => document.querySelector('app-project-card.featured')?.scrollIntoView({ behavior: 'instant', block: 'center' }));
  await wait(page, 1200);
  const projects = await page.$$eval('app-project-card', (cards) =>
    cards.map((card) => ({
      title: card.querySelector('h3')?.textContent?.trim() ?? '',
      featured: card.classList.contains('featured'),
      images: [...card.querySelectorAll('.project-shot img')].map((img) => img.complete && img.naturalWidth > 0),
      cover: card.querySelector('.cover')?.getBoundingClientRect().height ?? 0,
      confidential: Boolean(card.querySelector('.project-note.confidential')) && Boolean(card.querySelector('.cover-stamp')),
      code: card.querySelector('a.code-link')?.getAttribute('href') ?? '',
    })),
  );
  const featured = projects.filter((project) => project.featured);
  check(
    'Projets : LiquidityFX en tête avec ses captures, schémas pour les autres',
    projects.length === EXPECTED_PROJECTS && featured.length === 1 && featured[0].title === 'LiquidityFX' &&
      featured[0].images.length === 3 && featured[0].images.every(Boolean) &&
      projects.filter((project) => !project.featured).every((project) => project.cover > 100) &&
      projects.filter((project) => project.code.startsWith('https://github.com/sahar-blk/')).length === 2,
    projects.map((project) => `${project.title} (${project.images.filter(Boolean).length}/${project.images.length} captures)`).join(', '),
  );
  check(
    'Projets : projet de fin d’études marqué confidentiel',
    projects.filter((project) => project.confidential).map((project) => project.title).join() === 'Plateforme d’engagement client',
  );

  const gallery = page.locator('app-project-card.featured');
  await gallery.locator('.shot-switch button').nth(1).click();
  await wait(page, 600);
  const switched = await gallery.evaluate((card) => ({
    active: [...card.querySelectorAll('.project-shot img')].findIndex((img) => img.classList.contains('active')),
    pressed: card.querySelector('.shot-switch button:nth-child(2)')?.getAttribute('aria-pressed'),
    opacity: getComputedStyle(card.querySelector('.project-shot img.active')).opacity,
  }));
  check('Captures : changement de capture', switched.active === 1 && switched.pressed === 'true' && switched.opacity === '1', JSON.stringify(switched));

  await gallery.locator('.project-shot').click();
  await page.waitForSelector('dialog.viewer[open] .viewer-figure img', { timeout: 5000 });
  await wait(page, 600);
  const readViewer = () =>
    page.evaluate(() => {
      const dialog = document.querySelector('dialog.viewer');
      const img = dialog?.querySelector('.viewer-figure img');
      return {
        open: Boolean(dialog?.open),
        title: dialog?.querySelector('.viewer-title')?.textContent?.trim() ?? '',
        count: (dialog?.querySelector('.viewer-count')?.textContent ?? '').replace(/\s+/g, ' ').trim(),
        loaded: Boolean(img && img.complete && img.naturalWidth >= 1600),
        focus: document.activeElement?.className ?? '',
        locked: getComputedStyle(document.documentElement).overflow === 'hidden',
      };
    });
  const viewer = await readViewer();
  check(
    'Visionneuse : ouverture sur la capture affichée, en grande taille',
    viewer.open && viewer.title === 'LiquidityFX' && viewer.count === '2 / 3' && viewer.loaded && viewer.focus.includes('viewer-close') && viewer.locked,
    JSON.stringify(viewer),
  );
  await page.keyboard.press('ArrowRight');
  await wait(page, 400);
  const afterArrow = await readViewer();
  check('Visionneuse : navigation au clavier', afterArrow.count === '3 / 3' && afterArrow.loaded, afterArrow.count);
  await page.keyboard.press('Escape');
  await wait(page, 400);
  const afterClose = await page.evaluate(() => ({
    open: Boolean(document.querySelector('dialog.viewer')?.open),
    focusOnCard: document.activeElement?.classList.contains('project-shot') ?? false,
    locked: getComputedStyle(document.documentElement).overflow === 'hidden',
  }));
  check('Visionneuse : fermeture avec Échap et retour du focus', !afterClose.open && afterClose.focusOnCard && !afterClose.locked, JSON.stringify(afterClose));

  const watchlist = await page.evaluate(() => ({
    columns: document.querySelectorAll('.watchlist thead th').length,
    rows: document.querySelectorAll('.watchlist tbody tr:not(.group-row)').length,
    hits: document.querySelectorAll('.watchlist .hit').length,
  }));
  check('Watchlist des compétences', watchlist.columns === 4 && watchlist.rows >= 15 && watchlist.hits >= watchlist.rows, JSON.stringify(watchlist));

  await page.evaluate(() => document.getElementById('competences')?.scrollIntoView({ behavior: 'instant', block: 'start' }));
  await wait(page, 500);
  const active = await page.$$eval('.menu a.active', (elements) => elements.map((element) => element.textContent.trim()));
  check('Lien actif dans la navigation', active.length === 1 && active[0] === 'Compétences', active.join(', ') || 'aucun');
  check('Ombre de l’en-tête après défilement', await page.$eval('.site-header', (element) => element.classList.contains('scrolled')));

  const links = await page.evaluate(() => ({
    mail: [...document.querySelectorAll('a[href^="mailto:"]')].map((link) => link.getAttribute('href')),
    linkedin: [...document.querySelectorAll('a[href*="linkedin.com/in/"]')].length,
    github: [...document.querySelectorAll('a[href="https://github.com/sahar-blk"]')].length,
  }));
  check(
    'Liens de contact',
    links.mail.length >= 2 && links.mail.every((href) => href === 'mailto:benabdlemlaksahar@gmail.com') && links.linkedin >= 2 && links.github >= 2,
    JSON.stringify({ mail: links.mail.length, linkedin: links.linkedin, github: links.github }),
  );

  const cvHref = await page.$eval('a[download]', (link) => link.href);
  const cv = await page.request.get(cvHref);
  check('CV PDF accessible', cv.ok() && (cv.headers()['content-type'] ?? '').includes('pdf'), `${cv.status()} ${new URL(cvHref).pathname}`);

  const ogImage = await page.request.get(new URL('images/og-image.png', BASE).href);
  check('Image de partage (Open Graph) accessible', ogImage.ok() && (ogImage.headers()['content-type'] ?? '').includes('png'), String(ogImage.status()));

  // ---------- Thème clair / sombre ----------
  await page.click('.theme-toggle');
  await wait(page, 900);
  const themeAfter = await page.evaluate(() => ({
    theme: document.documentElement.dataset.theme,
    background: getComputedStyle(document.body).backgroundColor,
  }));
  check('Bascule vers le mode clair', themeAfter.theme === 'light' && themeAfter.background === 'rgb(245, 247, 251)', JSON.stringify(themeAfter));
  await page.reload({ waitUntil: 'networkidle' });
  check('Thème mémorisé après rechargement', (await page.evaluate(() => document.documentElement.dataset.theme)) === 'light');

  // ---------- En-tête aux largeurs intermédiaires ----------
  const tabletContext = await browser.newContext({ viewport: { width: 1024, height: 800 } });
  const tablet = await tabletContext.newPage();
  watch(tablet, 'tablette');
  await tablet.goto(BASE, { waitUntil: 'networkidle' });
  const readHeader = () =>
    tablet.evaluate(() => ({
      brandHeight: Math.round(document.querySelector('.brand')?.getBoundingClientRect().height ?? 0),
      inlineMenu: getComputedStyle(document.getElementById('menu')).position !== 'absolute',
      burger: getComputedStyle(document.querySelector('.menu-toggle')).display !== 'none',
      overflow: document.documentElement.scrollWidth - window.innerWidth,
    }));
  const wide = await readHeader();
  await tablet.setViewportSize({ width: 900, height: 800 });
  await wait(tablet, 300);
  const narrow = await readHeader();
  check(
    'En-tête sur une ligne (1024 px : menu complet, 900 px : menu replié)',
    wide.inlineMenu && !wide.burger && wide.brandHeight <= 40 && wide.overflow <= 0 &&
      !narrow.inlineMenu && narrow.burger && narrow.brandHeight <= 40 && narrow.overflow <= 0,
    `${JSON.stringify(wide)} / ${JSON.stringify(narrow)}`,
  );

  // ---------- Mobile ----------
  const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const mobile = await mobileContext.newPage();
  watch(mobile, 'mobile');
  await mobile.goto(BASE, { waitUntil: 'networkidle' });
  await wait(mobile, 600);
  await mobile.click('.menu-toggle');
  await wait(mobile, 450);
  const opened = await mobile.evaluate(() => ({
    expanded: document.querySelector('.menu-toggle')?.getAttribute('aria-expanded'),
    visibility: getComputedStyle(document.getElementById('menu')).visibility,
  }));
  check('Menu mobile : ouverture', opened.expanded === 'true' && opened.visibility === 'visible', JSON.stringify(opened));
  await mobile.keyboard.press('Escape');
  await wait(mobile, 450);
  check('Menu mobile : fermeture avec Échap', (await mobile.getAttribute('.menu-toggle', 'aria-expanded')) === 'false');
  const overflow = await mobile.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check('Pas de débordement horizontal sur mobile', overflow <= 0, `${overflow} px`);

  // ---------- « Réduire les animations » ----------
  const reducedContext = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
  const reduced = await reducedContext.newPage();
  watch(reduced, 'animations réduites');
  await reduced.goto(BASE, { waitUntil: 'networkidle' });
  await wait(reduced, 300);
  const reducedBlotter = await readBlotter(reduced);
  const reducedTicker = await reduced.evaluate(() => getComputedStyle(document.querySelector('.ticker-list[aria-hidden="true"]')).display);
  check(
    '« Réduire les animations » : contenu affiché sans attendre, bandeau immobile',
    reducedBlotter.every((row) => row.opacity === '1') && reducedTicker === 'none',
    `${reducedBlotter.map((row) => row.opacity).join(' ')} / copie du bandeau : ${reducedTicker}`,
  );

  check('Aucune erreur JavaScript ni ressource manquante', problems.length === 0, problems.join(' ; '));
} catch (error) {
  check('Exécution du test', false, error instanceof Error ? error.stack ?? error.message : String(error));
} finally {
  await browser.close();
  server.close();
}

for (const result of results) {
  console.log(`${result.ok ? '✓' : '✗'} ${result.name}${result.detail ? ` — ${result.detail}` : ''}`);
}
const failed = results.filter((result) => !result.ok);
if (failed.length > 0) {
  console.error(`\n${failed.length} vérification(s) en échec sur ${results.length}.`);
  process.exit(1);
}
console.log(`\nTest de fumée réussi : ${results.length} vérifications.`);
