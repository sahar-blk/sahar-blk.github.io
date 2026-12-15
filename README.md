# Portfolio — Sahar Ben Abdlemlak

Site personnel de Sahar Ben Abdlemlak, ingénieure Full Stack Java : **https://sahar-blk.github.io/**

Le site reprend les codes d'un terminal de trading : thème sombre par défaut (mode clair disponible),
parcours présenté comme un blotter, chiffres clés en tuiles, graphique en chandeliers décoratif,
vert pour le poste actuel et ambre pour les distinctions.

Le site existe en français (à la racine) et en anglais (**https://sahar-blk.github.io/en/**), avec un sélecteur
FR / EN dans l'en-tête.

Application Angular 22 sans zone.js (zoneless), avec composants standalone, signals et syntaxe de contrôle
`@for` / `@if`, déployée sur GitHub Pages par GitHub Actions.

- Haut de page : portrait avec badge « en poste », blotter du parcours (chaque ligne mène au détail),
  chiffres clés animés (directive `appCountUp`), graphique en chandeliers rejoué au chargement.
- Animations : entrée du haut de page en cascade, lignes du blotter qui arrivent une à une, apparition des
  sections au défilement (directive `appReveal`), frise d'expérience dont les points apparaissent,
  barre de progression de lecture, navigation qui suit la section affichée, cartes qui se soulèvent au survol.
  Toutes respectent la préférence système « réduire les animations ».
- Projets : LiquidityFX (SmartTrade) avec ses captures d'écran, sélecteur de capture et visionneuse plein écran
  (`<dialog>` : clavier, glissement au doigt, retour du focus à la fermeture) ; les autres projets sont illustrés
  par des schémas en CSS, et le projet de fin d'études est signalé comme confidentiel.
- Compétences en cartes avec icônes, reprenant les groupes du CV ; langages et back-end mis en avant.
- Polices IBM Plex Sans, IBM Plex Sans Condensed et IBM Plex Mono, auto-hébergées via `@fontsource`
  (licence SIL Open Font License 1.1).
- SEO : balises Open Graph / Twitter avec image de partage, données structurées JSON-LD (`Person`).
- Bilingue : changement de langue sur place (fondu enchaîné), choix mémorisé ; l'adresse suit la langue
  (`/` ou `/en/`) pour qu'un lien partagé ouvre la bonne version. Sans choix mémorisé, la langue du navigateur
  décide (français par défaut). La page `/en/` a ses propres métadonnées et son aperçu de partage en anglais.
- Test de fumée dans la CI : le build est chargé dans Chrome avant chaque déploiement (43 vérifications).

## Lancer le site en local

Prérequis : Node.js 22.22.3+, 24.15+ ou 26 (versions exigées par Angular 22).

```bash
npm ci
npm start          # http://localhost:4200
npm run build      # build de production dans dist/portfolio/browser
npm run test:smoke # test de fumée du build dans Chrome (Chrome installé, ou CHROME_PATH)
```

## Mettre le contenu à jour

Le contenu est dans deux fichiers de même structure : `src/app/data/profile.ts` (français) et
`src/app/data/profile.en.ts` (anglais) : profil, chiffres clés, expériences, projets, compétences, formation,
langues. Les textes de l'interface (menus, boutons, titres de sections) sont dans `src/app/i18n.ts`.
Après une modification, mettre à jour les deux langues.

- **Chiffres clés** (`stats`) : `count` anime le nombre jusqu'à sa valeur ; sans `count`, le texte s'affiche tel quel.
- **Compétences** (`skills`) : un groupe par carte, avec son icône (voir `src/app/icons.ts`) ;
  le premier groupe est mis en avant sur toute la largeur.
- **Projets** : avec des captures (`images`, en WebP de 1600 et 720 px de large dans `public/images/projects/`)
  ou avec un schéma (`cover`) ; `featured: true` met la carte sur toute la largeur, `confidential: true`
  affiche la mention « Confidentiel ».
- **Photo** : `public/images/sahar-ben-abdlemlak-640.webp` et `-320.webp` (format 4:5).
- **CV** : remplacer `public/CV_Sahar_Ben_Abdlemlak.pdf` (français) ou `public/Sahar_Ben_Abdlemlak_Resume.pdf`
  (anglais) par le nouveau PDF, sous le même nom.
- **Image de partage** (aperçu sur LinkedIn) : après un changement de photo, de titre ou de poste,
  `npm run og-image` régénère `public/images/og-image.png` et `og-image-en.png`.

## Déployer sur GitHub Pages

Le workflow `.github/workflows/deploy.yml` compile le site, génère la page anglaise (`scripts/en-page.mjs`,
aussi lancé par `npm run build`), le teste dans Chrome puis le publie à chaque push sur `main`. Si le test échoue, rien n'est publié : le site en ligne reste sur la version précédente.

Réglage à faire une seule fois : **Settings → Pages → Build and deployment → Source : GitHub Actions**.

## Structure

```
src/
  index.html               métadonnées SEO, thème appliqué avant l'affichage
  styles.css               styles (thèmes sombre et clair, responsive, impression)
  main.ts                  démarrage de l'application
  app/
    app.config.ts          configuration (détection de changements zoneless)
    app.ts, app.html       page : en-tête, haut de page, sections
    chart.ts               graphique en chandeliers décoratif (graine fixe, aucune donnée réelle)
    project-card.*         carte d'un projet : captures ou schéma
    project-viewer.*       visionneuse plein écran des captures
    reveal.directive.ts    apparition au défilement
    count-up.directive.ts  compteurs animés
    motion.ts              préférence « réduire les animations »
    data/profile.ts        contenu du portfolio (français)
    data/profile.en.ts     contenu du portfolio (anglais)
    i18n.ts                langue du site et textes de l'interface
    theme.service.ts       thème sombre / clair
    icon.ts, icons.ts      icônes SVG
public/
  CV_Sahar_Ben_Abdlemlak.pdf
  Sahar_Ben_Abdlemlak_Resume.pdf
  favicon.svg
  images/                  photo (WebP), image de partage Open Graph
  images/projects/         captures d'écran des projets (WebP)
scripts/
  smoke-test.mjs           test de fumée (Playwright + Chrome)
  og-image.mjs             génération des images de partage (français, anglais)
  en-page.mjs              page d'entrée anglaise (en/index.html) après le build
```
