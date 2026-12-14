# Portfolio — Sahar Ben Abdlemlak

Site personnel de Sahar Ben Abdlemlak, ingénieure Full Stack Java : **https://sahar-blk.github.io/**

Le site reprend les codes d'un terminal de trading : thème sombre par défaut (mode clair disponible),
bandeau défilant des repères clés, parcours présenté comme un blotter, compétences sous forme de watchlist
(chaque compétence avec les expériences où elle a été utilisée) et graphique en chandeliers décoratif.

Application Angular 22 sans zone.js (zoneless), avec composants standalone, signals et syntaxe de contrôle
`@for` / `@if`, déployée sur GitHub Pages par GitHub Actions.

- Polices IBM Plex Sans, IBM Plex Sans Condensed et IBM Plex Mono, auto-hébergées via `@fontsource`
  (licence SIL Open Font License 1.1).
- Projets : LiquidityFX (smartTrade) avec ses captures d'écran, sélecteur de capture et visionneuse plein écran
  (`<dialog>` : clavier, glissement au doigt, retour du focus à la fermeture) ; les autres projets sont illustrés
  par des schémas en CSS (cycle de vie, tableau de tickets, espaces par rôle), et le projet de fin d'études
  est signalé comme confidentiel.
- Accessibilité : navigation au clavier, lien d'évitement, tableaux décrits pour les lecteurs d'écran,
  préférence « réduire les animations » respectée (bandeau immobile, contenu affiché immédiatement).
- SEO : balises Open Graph / Twitter avec image de partage, données structurées JSON-LD (`Person`).
- Test de fumée dans la CI : le build est chargé dans Chrome avant chaque déploiement (30 vérifications).

## Lancer le site en local

Prérequis : Node.js 22.22.3+, 24.15+ ou 26 (versions exigées par Angular 22).

```bash
npm ci
npm start          # http://localhost:4200
npm run build      # build de production dans dist/portfolio/browser
npm run test:smoke # test de fumée du build dans Chrome (Chrome installé, ou CHROME_PATH)
```

## Mettre le contenu à jour

Tout le texte du site est dans un seul fichier : `src/app/data/profile.ts` (profil, bandeau défilant,
expériences, projets, compétences, formation, langues).

- **Compétences** : chaque ligne de la watchlist liste dans `usedAt` les expériences où la compétence a été
  utilisée ; les autres compétences vont dans `otherSkills`.
- **Projets** : avec des captures (`images`, en WebP de 1600 et 720 px de large dans `public/images/projects/`)
  ou avec un schéma (`cover`) ; `featured: true` met la carte sur toute la largeur, `confidential: true`
  affiche la mention « Confidentiel ».
- **CV** : remplacer `public/CV_Sahar_Ben_Abdlemlak.pdf` par le nouveau PDF, sous le même nom.
- **Image de partage** (aperçu sur LinkedIn) : après un changement de titre ou de parcours,
  `npm run og-image` régénère `public/images/og-image.png`.

## Déployer sur GitHub Pages

Le workflow `.github/workflows/deploy.yml` compile le site, le teste dans Chrome puis le publie à chaque push
sur `main`. Si le test échoue, rien n'est publié : le site en ligne reste sur la version précédente.

Réglage à faire une seule fois : **Settings → Pages → Build and deployment → Source : GitHub Actions**.
Si le premier lancement a échoué parce que Pages n'était pas encore activé, relancer le workflow depuis
**Actions → Déploiement sur GitHub Pages → Run workflow**.

## Structure

```
src/
  index.html             métadonnées SEO, thème appliqué avant l'affichage
  styles.css             styles (thèmes sombre et clair, responsive, impression)
  main.ts                démarrage de l'application
  app/
    app.config.ts        configuration (détection de changements zoneless)
    app.ts, app.html     page : en-tête, bandeau, blotter, sections
    chart.ts             graphique en chandeliers décoratif (graine fixe, aucune donnée réelle)
    project-card.*       carte d'un projet : captures ou schéma
    project-viewer.*     visionneuse plein écran des captures
    data/profile.ts      contenu du portfolio
    theme.service.ts     thème sombre / clair
    icon.ts, icons.ts    icônes SVG
public/
  CV_Sahar_Ben_Abdlemlak.pdf
  favicon.svg
  images/og-image.png    image de partage (générée par scripts/og-image.mjs)
  images/projects/       captures d'écran des projets (WebP)
scripts/
  smoke-test.mjs         test de fumée (Playwright + Chrome)
  og-image.mjs           génération de l'image de partage
```
