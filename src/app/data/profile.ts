/**
 * Contenu du portfolio, repris du CV de Sahar Ben Abdlemlak.
 * Pour mettre le site à jour, il suffit de modifier ce fichier.
 */

/** État d'une ligne du parcours : poste actuel, expérience terminée ou diplôme. */
export type Status = 'live' | 'done' | 'honor';

export interface Highlight {
  title: string;
  text: string;
}

export interface Experience {
  /** Ancre de la section (#exp-…), utilisée par le blotter du haut de page. */
  id: string;
  company: string;
  client?: string;
  role: string;
  /** Période complète, affichée dans la section Expérience. */
  period: string;
  /** Période compacte, affichée dans le blotter. */
  periodShort: string;
  location: string;
  status: Status;
  context: string;
  highlights: Highlight[];
  technologies: string[];
  codeUrl?: string;
}

/** Capture d'écran d'un projet : grande image (aussi affichée dans la visionneuse) et variante de 720 px. */
export interface Screenshot {
  src: string;
  small: string;
  width: number;
  height: number;
  alt: string;
}

/**
 * Projet présenté dans la section « Projets » : avec des captures d'écran (`images`),
 * sinon avec un schéma de son fonctionnement (`cover`).
 */
export interface PortfolioProject {
  name: string;
  kind: string;
  context: string;
  description: string;
  technologies: string[];
  images?: Screenshot[];
  cover?: 'lifecycle' | 'kanban' | 'roles';
  /** Courte remarque sous la description (origine des captures, etc.). */
  note?: string;
  /** Projet confidentiel : mention « Confidentiel » et cadenas. */
  confidential?: boolean;
  /** Carte sur toute la largeur, en tête de la section. */
  featured?: boolean;
  codeUrl?: string;
}

/** Ligne de la watchlist des compétences : où chaque compétence a été utilisée. */
export interface SkillRow {
  name: string;
  /** Identifiants des expériences (voir `experiences`) où la compétence a été utilisée. */
  usedAt: string[];
}

export interface SkillGroup {
  category: string;
  rows: SkillRow[];
}

export interface Education {
  id: string;
  degree: string;
  honor?: string;
  school: string;
  period: string;
}

export interface Language {
  name: string;
  level: string;
  detail?: string;
}

export interface TickerItem {
  symbol: string;
  value: string;
  trend?: 'live' | 'up';
}

export interface Profile {
  name: string;
  title: string;
  location: string;
  email: string;
  linkedin: string;
  github: string;
  githubLabel: string;
  cvFile: string;
  summary: string;
  ticker: TickerItem[];
  experiences: Experience[];
  projects: PortfolioProject[];
  skills: SkillGroup[];
  otherSkills: string[];
  education: Education[];
  languages: Language[];
}

export const PROFILE: Profile = {
  name: 'Sahar Ben Abdlemlak',
  title: 'Ingénieure Full Stack Java',
  location: 'Tunis, Tunisie',
  email: 'benabdlemlaksahar@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sahar-ben-abdlemlak-95a24524b/',
  github: 'https://github.com/sahar-blk',
  githubLabel: 'github.com/sahar-blk',
  /** CV en PDF : déposé à la racine du dépôt, copié sous ce nom au moment du déploiement (voir README). */
  cvFile: 'CV_Sahar_Ben_Abdlemlak.pdf',
  summary:
    'Diplômée de l’ENICarthage avec la mention excellente, je développe et maintiens depuis août 2025 une plateforme de trading SaaS à haute disponibilité chez smartTrade Technologies, utilisée par des institutions financières internationales. Mon projet de fin d’études, une plateforme d’engagement client, est intégré à MyBIAT, l’application bancaire de la BIAT.',
  ticker: [
    { symbol: 'smartTrade', value: 'En poste', trend: 'live' },
    { symbol: 'Trading SaaS', value: 'Haute disponibilité' },
    { symbol: 'Tests', value: '80 %+ de couverture', trend: 'up' },
    { symbol: 'Kafka', value: 'Événementiel' },
    { symbol: 'Elasticsearch', value: 'Trading Blotter' },
    { symbol: 'MyBIAT', value: 'Projet de fin d’études' },
    { symbol: 'Temenos T24', value: 'Core banking' },
    { symbol: 'ENICarthage', value: 'Mention excellente' },
    { symbol: 'TOEIC', value: '860/990', trend: 'up' },
  ],
  experiences: [
    {
      id: 'exp-smarttrade',
      company: 'smartTrade Technologies',
      role: 'Ingénieure Full Stack Java',
      period: 'août 2025 – aujourd’hui',
      periodShort: '08.2025 – auj.',
      location: 'Tunis, Tunisie',
      status: 'live',
      context:
        'Plateforme de trading SaaS à haute disponibilité, utilisée par des institutions financières internationales. Équipe Agile Scrum.',
      highlights: [
        {
          title: 'Back-end',
          text: 'Développement de fonctionnalités Java / Spring Boot pour la plateforme de trading.',
        },
        {
          title: 'Trading Blotter',
          text: 'Évolution du blotter : gestion des ordres historiques et des allocations, optimisation des recherches Elasticsearch.',
        },
        {
          title: 'Événementiel',
          text: 'Communication entre les composants de la plateforme avec Apache Kafka.',
        },
        {
          title: 'Interfaces de trading',
          text: 'Composants front-end réutilisables avec PonySDK et GWT.',
        },
        {
          title: 'Production',
          text: 'Analyse et résolution d’incidents en production, avec un focus sur la fiabilité et la performance de la plateforme.',
        },
        {
          title: 'Tests',
          text: 'Développement piloté par les tests (TDD), avec plus de 80 % de couverture sur mon périmètre : tests unitaires JUnit et Mockito, scénarios fonctionnels automatisés en XML (Scenario Runner) et tests d’intégration TAF en Java, JUnit 5 et Selenium / Chrome sur une stack LFX réelle.',
        },
      ],
      technologies: [
        'Java', 'Spring Boot', 'Apache Kafka', 'Elasticsearch', 'PonySDK', 'GWT', 'MySQL',
        'JUnit 5', 'Mockito', 'Scenario Runner', 'TAF', 'Selenium',
      ],
    },
    {
      id: 'exp-value',
      company: 'Value Digital Services',
      client: 'BIAT, application bancaire MyBIAT',
      role: 'Stage de fin d’études : plateforme d’engagement client',
      period: 'février 2025 – juillet 2025',
      periodShort: '02.2025 – 07.2025',
      location: 'Tunis, Tunisie',
      status: 'done',
      context: 'Plateforme de gestion des campagnes d’engagement client, intégrée à MyBIAT.',
      highlights: [
        {
          title: 'Full Stack',
          text: 'Développement Angular et Spring Boot de tout le cycle de vie des campagnes : création, ciblage des clients, diffusion multicanal et suivi des performances.',
        },
        {
          title: 'Core banking',
          text: 'Intégration avec Temenos T24 pour cibler et segmenter les clients selon leurs données bancaires.',
        },
        {
          title: 'Canaux MyBIAT',
          text: 'Intégration des services Backbase pour communiquer avec les canaux web et mobile de l’application bancaire MyBIAT.',
        },
        {
          title: 'Microservices et sécurité',
          text: 'Microservices communiquant de façon asynchrone avec ActiveMQ ; rôles et autorisations avec Keycloak, API REST sécurisées par JWT.',
        },
        {
          title: 'Déploiement',
          text: 'Conteneurisation avec Docker et déploiement sur Kubernetes / OpenShift.',
        },
      ],
      technologies: [
        'Angular', 'Spring Boot', 'API REST', 'ActiveMQ', 'Temenos T24', 'Backbase', 'Keycloak', 'JWT',
        'Docker', 'Kubernetes', 'OpenShift', 'MSSQL',
      ],
    },
    {
      id: 'exp-omnilink',
      company: 'OMNILINK',
      role: 'Stage d’été : système de gestion des tickets',
      period: 'juillet 2024 – août 2024',
      periodShort: '07.2024 – 08.2024',
      location: 'Tunis, Tunisie',
      status: 'done',
      context: 'Application web de suivi et de traitement des demandes clients.',
      highlights: [
        {
          title: 'Full Stack',
          text: 'Conception et développement de l’application : back-end Spring Boot, front-end React et Material UI, base de données MySQL pour suivre les tickets et leur évolution.',
        },
        {
          title: 'Rôles',
          text: 'Authentification et gestion des rôles (agents et managers), avec des permissions adaptées à chaque profil.',
        },
      ],
      technologies: ['Spring Boot', 'React', 'Material UI', 'MySQL'],
      codeUrl: 'https://github.com/sahar-blk/InternshipProject',
    },
  ],
  projects: [
    {
      name: 'LiquidityFX',
      kind: 'Poste actuel',
      context: 'smartTrade Technologies',
      description:
        'Plateforme de trading SaaS à haute disponibilité de smartTrade, utilisée par des institutions financières internationales : agrégation des prix des fournisseurs de liquidité, prise et suivi des ordres, rapports d’analyse. J’y développe des fonctionnalités back-end Java / Spring Boot et des composants d’interface PonySDK / GWT, je fais évoluer le Trading Blotter et j’écris des tests d’intégration TAF sur une stack LFX réelle.',
      technologies: ['Java', 'Spring Boot', 'Apache Kafka', 'Elasticsearch', 'PonySDK', 'GWT', 'JUnit 5', 'Selenium'],
      images: [
        {
          src: 'images/projects/liquidityfx-agregation-1600.webp',
          small: 'images/projects/liquidityfx-agregation-720.webp',
          width: 1600,
          height: 866,
          alt: 'Écran d’agrégation de LiquidityFX : prix en streaming par paire de devises, profondeur de marché par fournisseur de liquidité, tickets d’ordres et blotter des ordres',
        },
        {
          src: 'images/projects/liquidityfx-ticket-1600.webp',
          small: 'images/projects/liquidityfx-ticket-720.webp',
          width: 1600,
          height: 847,
          alt: 'Ticket de trading de LiquidityFX : échelle des ténors EUR/USD, détail d’un ordre à terme exécuté et blotter des ordres',
        },
        {
          src: 'images/projects/liquidityfx-analyses-1600.webp',
          small: 'images/projects/liquidityfx-analyses-720.webp',
          width: 1600,
          height: 877,
          alt: 'Rapport d’analyse « LP Overview » de LiquidityFX : volumes par client et par paire de devises',
        },
      ],
      note: 'Captures de la plateforme, avec des données de démonstration.',
      featured: true,
    },
    {
      name: 'Plateforme d’engagement client',
      kind: 'Projet de fin d’études',
      context: 'Value Digital Services, pour la BIAT',
      description:
        'Gestion des campagnes d’engagement client, de la création au suivi des performances. Les clients sont ciblés à partir de leurs données bancaires (Temenos T24) et les campagnes sont diffusées sur les canaux web et mobile de MyBIAT (Backbase).',
      technologies: ['Angular', 'Spring Boot', 'ActiveMQ', 'Keycloak', 'Temenos T24', 'Backbase'],
      cover: 'lifecycle',
      confidential: true,
      note: 'Projet confidentiel : pas de captures d’écran, le schéma résume son fonctionnement.',
    },
    {
      name: 'Système de gestion des tickets',
      kind: 'Stage d’été',
      context: 'OMNILINK, 2024',
      description:
        'Suivi des demandes clients : création des tickets, affectation aux agents avec notification par e-mail et changement d’état par glisser-déposer. Rôles agents et managers.',
      technologies: ['Spring Boot', 'React', 'TypeScript', 'Material UI', 'MySQL'],
      cover: 'kanban',
      codeUrl: 'https://github.com/sahar-blk/InternshipProject',
    },
    {
      name: 'Helpdesk Ticket',
      kind: 'Projet académique',
      context: '2024',
      description:
        'Application desktop JavaFX de gestion des incidents logiciels et matériels en entreprise : espaces administrateur, technicien et utilisateur, affectation des tickets aux techniciens et base de connaissances.',
      technologies: ['Java', 'JavaFX', 'MySQL', 'JDBC'],
      cover: 'roles',
      codeUrl: 'https://github.com/sahar-blk/Helpdesk-Ticket',
    },
  ],
  skills: [
    {
      category: 'Back-end',
      rows: [
        { name: 'Java', usedAt: ['exp-smarttrade', 'exp-value', 'exp-omnilink'] },
        { name: 'Spring Boot', usedAt: ['exp-smarttrade', 'exp-value', 'exp-omnilink'] },
        { name: 'API REST, microservices', usedAt: ['exp-value'] },
        { name: 'Apache Kafka', usedAt: ['exp-smarttrade'] },
        { name: 'ActiveMQ', usedAt: ['exp-value'] },
        { name: 'Keycloak, JWT', usedAt: ['exp-value'] },
      ],
    },
    {
      category: 'Front-end',
      rows: [
        { name: 'Angular', usedAt: ['exp-value'] },
        { name: 'React, Material UI', usedAt: ['exp-omnilink'] },
        { name: 'TypeScript', usedAt: ['exp-value', 'exp-omnilink'] },
        { name: 'PonySDK, GWT', usedAt: ['exp-smarttrade'] },
      ],
    },
    {
      category: 'Données',
      rows: [
        { name: 'Elasticsearch', usedAt: ['exp-smarttrade'] },
        { name: 'MySQL', usedAt: ['exp-smarttrade', 'exp-omnilink'] },
        { name: 'MSSQL', usedAt: ['exp-value'] },
      ],
    },
    {
      category: 'Banque',
      rows: [
        { name: 'Temenos T24', usedAt: ['exp-value'] },
        { name: 'Backbase', usedAt: ['exp-value'] },
      ],
    },
    {
      category: 'Cloud et DevOps',
      rows: [{ name: 'Docker, Kubernetes, OpenShift', usedAt: ['exp-value'] }],
    },
    {
      category: 'Qualité et méthodes',
      rows: [
        { name: 'TDD', usedAt: ['exp-smarttrade'] },
        { name: 'JUnit 5, Mockito', usedAt: ['exp-smarttrade'] },
        { name: 'Selenium, TAF', usedAt: ['exp-smarttrade'] },
        { name: 'Scenario Runner (XML)', usedAt: ['exp-smarttrade'] },
        { name: 'Agile Scrum', usedAt: ['exp-smarttrade'] },
      ],
    },
  ],
  otherSkills: ['SQL', 'Spring Security', 'HTML5 / CSS', 'Git / GitLab', 'CI/CD', 'Linux', 'Développement assisté par IA (Claude)'],
  education: [
    {
      id: 'edu-enicarthage',
      degree: 'Diplôme national d’ingénieur en génie informatique',
      honor: 'Mention excellente',
      school: 'École Nationale d’Ingénieurs de Carthage (ENICarthage)',
      period: '2022 – 2025',
    },
    {
      id: 'edu-ipeit',
      degree: 'Cycle préparatoire, Physique-Chimie (PC)',
      school: 'Institut Préparatoire aux Études d’Ingénieurs de Tunis (IPEIT)',
      period: '2020 – 2022',
    },
  ],
  languages: [
    { name: 'Arabe', level: 'Langue maternelle' },
    { name: 'Français', level: 'B2' },
    { name: 'Anglais', level: 'Professionnel', detail: 'TOEIC 860/990' },
  ],
};
