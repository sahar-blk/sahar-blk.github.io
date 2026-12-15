// Page d'entrée anglaise, générée après chaque build (script « postbuild ») :
// dist/portfolio/browser/en/index.html, copie de la page française avec les métadonnées en anglais
// (titre, description, aperçu LinkedIn, données structurées). L'application affiche l'anglais sur /en/.
//
// Les remplacements sont stricts : si un texte attendu manque, le script échoue au lieu de publier
// une page anglaise à moitié traduite.

import { mkdir, readFile, writeFile } from 'node:fs/promises';

const root = new URL('../dist/portfolio/browser/', import.meta.url);
const SITE = 'https://sahar-blk.github.io/';

const TITLE = 'Sahar Ben Abdlemlak — Full Stack Java Engineer';
const DESCRIPTION =
  'Portfolio of Sahar Ben Abdlemlak, Full Stack Java Engineer at SmartTrade Technologies: SaaS trading platform, Spring Boot, Kafka, Angular. Engineering degree from ENICarthage with highest honors.';
const SHARE =
  'High-availability SaaS trading platform at SmartTrade Technologies, final-year project integrated into MyBIAT Retail. Java, Spring Boot, Kafka, Angular.';

const replacements = [
  ['<html lang="fr"', '<html lang="en"'],
  ['<title>Sahar Ben Abdlemlak — Ingénieure Full Stack Java</title>', `<title>${TITLE}</title>`],
  [/<meta name="description" content="[^"]*">/, `<meta name="description" content="${DESCRIPTION}">`],
  [`<link rel="canonical" href="${SITE}">`, `<link rel="canonical" href="${SITE}en/">`],
  ['<meta property="og:locale" content="fr_FR">', '<meta property="og:locale" content="en_US">'],
  ['<meta property="og:locale:alternate" content="en_US">', '<meta property="og:locale:alternate" content="fr_FR">'],
  [`<meta property="og:url" content="${SITE}">`, `<meta property="og:url" content="${SITE}en/">`],
  [/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${TITLE}">`],
  [/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${SHARE}">`],
  [`<meta property="og:image" content="${SITE}images/og-image.png">`, `<meta property="og:image" content="${SITE}images/og-image-en.png">`],
  [/<meta property="og:image:alt" content="[^"]*">/, '<meta property="og:image:alt" content="Sahar Ben Abdlemlak, Full Stack Java Engineer">'],
  [/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${TITLE}">`],
  [/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${SHARE}">`],
  [`<meta name="twitter:image" content="${SITE}images/og-image.png">`, `<meta name="twitter:image" content="${SITE}images/og-image-en.png">`],
  ['"jobTitle": "Ingénieure Full Stack Java"', '"jobTitle": "Full Stack Java Engineer"'],
  [`"url": "${SITE}"`, `"url": "${SITE}en/"`],
  ['"name": "École Nationale d’Ingénieurs de Carthage (ENICarthage)"', '"name": "ENICarthage, National Engineering School of Carthage"'],
  [/<noscript>[\s\S]*?<\/noscript>/, '<noscript>\n    <p>Sahar Ben Abdlemlak — Full Stack Java Engineer.\n      <a href="Sahar_Ben_Abdlemlak_Resume.pdf">Download resume (PDF)</a></p>\n  </noscript>'],
];

let html = await readFile(new URL('index.html', root), 'utf8');
for (const [from, to] of replacements) {
  const found = typeof from === 'string' ? html.includes(from) : from.test(html);
  if (!found) {
    console.error(`Page anglaise : texte introuvable dans index.html : ${from}`);
    process.exit(1);
  }
  html = html.replace(from, to);
}

await mkdir(new URL('en/', root), { recursive: true });
await writeFile(new URL('en/index.html', root), html);
console.log('Page anglaise générée : en/index.html');
