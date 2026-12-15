import { Injectable, computed, signal } from '@angular/core';
import { PROFILE, type Profile, type Status } from './data/profile';
import { PROFILE_EN } from './data/profile.en';

export type Lang = 'fr' | 'en';

const STORAGE_KEY = 'lang';

/** Textes de l'interface (le contenu du portfolio est dans data/profile.ts et data/profile.en.ts). */
export interface UiText {
  numberLocale: string;
  docTitle: string;
  docDescription: string;
  skip: string;
  navLabel: string;
  nav: Record<'experience' | 'projets' | 'competences' | 'formation' | 'contact', string>;
  langLabel: string;
  themeToLight: string;
  themeToDark: string;
  themeLight: string;
  themeDark: string;
  menuOpen: string;
  menuClose: string;
  emailMe: string;
  downloadCv: string;
  downloadCvPdf: string;
  portraitOf: string;
  currentlyAt: string;
  career: string;
  careerHint: string;
  columns: Record<'period' | 'company' | 'role' | 'status', string>;
  status: Record<Status, string>;
  experienceTitle: string;
  clientPrefix: string;
  technologies: string;
  sourceCode: string;
  projectsTitle: string;
  projectsIntro: string;
  skillsTitle: string;
  educationTitle: string;
  languagesTitle: string;
  contactTitle: string;
  contactText: string;
  backToTop: string;
  enlarge: string;
  enlargeShot: string;
  screenshotsOf: string;
  shotOf: (index: number, count: number) => string;
  confidential: string;
  lifecycle: string[];
  channels: string[];
  board: string[];
  roles: string[];
  knowledgeBase: string;
  closeViewer: string;
  previousShot: string;
  nextShot: string;
}

export const UI: Record<Lang, UiText> = {
  fr: {
    numberLocale: 'fr-FR',
    docTitle: 'Sahar Ben Abdlemlak — Ingénieure Full Stack Java',
    docDescription:
      'Portfolio de Sahar Ben Abdlemlak, ingénieure Full Stack Java chez SmartTrade Technologies : plateforme de trading SaaS, Spring Boot, Kafka, Angular. Diplômée de l’ENICarthage avec la mention excellente.',
    skip: 'Aller au contenu',
    navLabel: 'Navigation principale',
    nav: { experience: 'Expérience', projets: 'Projets', competences: 'Compétences', formation: 'Formation', contact: 'Contact' },
    langLabel: 'Langue du site',
    themeToLight: 'Activer le mode clair',
    themeToDark: 'Activer le mode sombre',
    themeLight: 'Mode clair',
    themeDark: 'Mode sombre',
    menuOpen: 'Ouvrir le menu',
    menuClose: 'Fermer le menu',
    emailMe: 'M’écrire',
    downloadCv: 'Télécharger le CV',
    downloadCvPdf: 'Télécharger le CV (PDF)',
    portraitOf: 'Portrait de',
    currentlyAt: 'En poste chez',
    career: 'Parcours',
    careerHint: 'Cliquer sur une ligne pour le détail',
    columns: { period: 'Période', company: 'Entreprise', role: 'Poste', status: 'Statut' },
    status: { live: 'En poste', done: 'Terminé', honor: 'Diplômée' },
    experienceTitle: 'Expérience',
    clientPrefix: 'Pour la',
    technologies: 'Technologies utilisées',
    sourceCode: 'Code source sur GitHub',
    projectsTitle: 'Projets',
    projectsIntro: 'Les projets de mes expériences, et deux projets dont le code est sur GitHub.',
    skillsTitle: 'Compétences techniques',
    educationTitle: 'Formation et langues',
    languagesTitle: 'Langues',
    contactTitle: 'Contact',
    contactText: 'Le plus simple est de m’écrire par e-mail. Je suis aussi joignable sur LinkedIn.',
    backToTop: 'Haut de page',
    enlarge: 'Agrandir',
    enlargeShot: 'Agrandir la capture : ',
    screenshotsOf: 'Captures d’écran : ',
    shotOf: (index, count) => `Capture ${index} sur ${count}`,
    confidential: 'Confidentiel',
    lifecycle: ['Création', 'Ciblage', 'Diffusion', 'Suivi'],
    channels: ['Canal web', 'Canal mobile'],
    board: ['En attente', 'En cours', 'Terminé'],
    roles: ['Administrateur', 'Technicien', 'Utilisateur'],
    knowledgeBase: 'Base de connaissances',
    closeViewer: 'Fermer la visionneuse',
    previousShot: 'Capture précédente',
    nextShot: 'Capture suivante',
  },
  en: {
    numberLocale: 'en-US',
    docTitle: 'Sahar Ben Abdlemlak — Full Stack Java Engineer',
    docDescription:
      'Portfolio of Sahar Ben Abdlemlak, Full Stack Java Engineer at SmartTrade Technologies: SaaS trading platform, Spring Boot, Kafka, Angular. Engineering degree from ENICarthage with highest honors.',
    skip: 'Skip to content',
    navLabel: 'Main navigation',
    nav: { experience: 'Experience', projets: 'Projects', competences: 'Skills', formation: 'Education', contact: 'Contact' },
    langLabel: 'Site language',
    themeToLight: 'Switch to light mode',
    themeToDark: 'Switch to dark mode',
    themeLight: 'Light mode',
    themeDark: 'Dark mode',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    emailMe: 'Email me',
    downloadCv: 'Download resume',
    downloadCvPdf: 'Download resume (PDF)',
    portraitOf: 'Portrait of',
    currentlyAt: 'Currently at',
    career: 'Career',
    careerHint: 'Click a row for details',
    columns: { period: 'Period', company: 'Company', role: 'Role', status: 'Status' },
    status: { live: 'Current', done: 'Completed', honor: 'Graduated' },
    experienceTitle: 'Experience',
    clientPrefix: 'For',
    technologies: 'Technologies used',
    sourceCode: 'Source code on GitHub',
    projectsTitle: 'Projects',
    projectsIntro: 'Projects from my roles, plus two projects with their code on GitHub.',
    skillsTitle: 'Technical skills',
    educationTitle: 'Education & languages',
    languagesTitle: 'Languages',
    contactTitle: 'Contact',
    contactText: 'The easiest way to reach me is by email. You can also find me on LinkedIn.',
    backToTop: 'Back to top',
    enlarge: 'Enlarge',
    enlargeShot: 'Enlarge screenshot: ',
    screenshotsOf: 'Screenshots: ',
    shotOf: (index, count) => `Screenshot ${index} of ${count}`,
    confidential: 'Confidential',
    lifecycle: ['Creation', 'Targeting', 'Delivery', 'Tracking'],
    channels: ['Web channel', 'Mobile channel'],
    board: ['Pending', 'In progress', 'Done'],
    roles: ['Administrator', 'Technician', 'User'],
    knowledgeBase: 'Knowledge base',
    closeViewer: 'Close viewer',
    previousShot: 'Previous screenshot',
    nextShot: 'Next screenshot',
  },
};

const PROFILES: Record<Lang, Profile> = { fr: PROFILE, en: PROFILE_EN };

/** Chemin de base du site (« / », ou « /depot/ » pour un site de projet). */
function basePath(): string {
  return new URL(document.baseURI).pathname;
}

/**
 * Langue au chargement :
 * 1. la page anglaise (/en/) affiche l'anglais ;
 * 2. sinon le choix mémorisé ;
 * 3. sinon la première langue du navigateur entre français et anglais (français par défaut).
 */
function initialLang(): Lang {
  const path = location.pathname;
  const base = basePath();
  const rest = path.startsWith(base) ? path.slice(base.length) : path;
  if (rest === 'en' || rest.startsWith('en/')) {
    return 'en';
  }
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'fr' || saved === 'en') {
      return saved;
    }
  } catch {
    // Stockage indisponible : on passe à la langue du navigateur.
  }
  for (const tag of navigator.languages?.length ? navigator.languages : [navigator.language]) {
    const code = (tag ?? '').toLowerCase().slice(0, 2);
    if (code === 'fr' || code === 'en') {
      return code;
    }
  }
  return 'fr';
}

/**
 * Langue du site (français ou anglais). Le français est servi à la racine, l'anglais sous /en/ :
 * l'adresse suit la langue affichée, pour qu'un lien partagé ouvre la bonne version.
 */
@Injectable({ providedIn: 'root' })
export class LanguageService {
  readonly lang = signal<Lang>(initialLang());
  readonly t = computed(() => UI[this.lang()]);
  readonly profile = computed(() => PROFILES[this.lang()]);
  /** Chemin de la page de la langue affichée : les ancres (#section) restent sur la même page. */
  readonly pagePath = computed(() => (this.lang() === 'en' ? `${basePath()}en/` : basePath()));

  constructor() {
    this.apply(this.lang());
  }

  /** Change de langue ; `remember` mémorise le choix pour les prochaines visites. */
  set(lang: Lang, remember = true): void {
    if (remember) {
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        // Stockage indisponible : le choix vaut pour la visite en cours.
      }
    }
    if (lang === this.lang()) {
      return;
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const update = () => {
      this.lang.set(lang);
      this.apply(lang);
    };
    if (reduceMotion || !('startViewTransition' in document)) {
      update();
      return;
    }
    // Fondu enchaîné entre les deux langues (voir .lang-switching dans styles.css).
    const root = document.documentElement;
    root.classList.add('lang-switching');
    const transition = document.startViewTransition(update);
    transition.finished.finally(() => root.classList.remove('lang-switching'));
  }

  private apply(lang: Lang): void {
    const text = UI[lang];
    document.documentElement.lang = lang;
    document.title = text.docTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', text.docDescription);

    const page = lang === 'en' ? `${basePath()}en/` : basePath();
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', new URL(page, location.origin).href);
    if (location.pathname !== page) {
      history.replaceState(history.state, '', page + location.search + location.hash);
    }
  }
}
