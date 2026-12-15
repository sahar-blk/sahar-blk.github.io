/**
 * Contenu du portfolio, repris du CV de Sahar Ben Abdlemlak.
 * Pour mettre le site à jour, il suffit de modifier ce fichier.
 */

import type { IconName } from '../icons';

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
  /** Intitulé court du poste, pour le blotter du haut de page. */
  roleShort: string;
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

/** Chiffre clé du haut de page ; `count` anime le nombre jusqu'à sa valeur. */
export interface Stat {
  title: string;
  value: string;
  label: string;
  count?: number;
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

/** Groupe de compétences ; le premier groupe (compétences clés) est mis en avant sur toute la largeur. */
export interface SkillGroup {
  category: string;
  icon: IconName;
  items: string[];
}

export interface Education {
  id: string;
  degree: string;
  honor?: string;
  school: string;
  period: string;
  /** Libellés courts pour le blotter (diplôme mis en avant). */
  shortSchool?: string;
  shortDegree?: string;
}

export interface Language {
  name: string;
  level: string;
  detail?: string;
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
  photo: string;
  photoSmall: string;
  summary: string;
  stats: Stat[];
  experiences: Experience[];
  projects: PortfolioProject[];
  skills: SkillGroup[];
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
  /** CV en PDF : public/CV_Sahar_Ben_Abdlemlak.pdf (voir README). */
  cvFile: 'CV_Sahar_Ben_Abdlemlak.pdf',
  photo: 'images/sahar-ben-abdlemlak-640.webp',
  photoSmall: 'images/sahar-ben-abdlemlak-320.webp',
  summary:
    'Diplômée de l’ENICarthage (mention excellente), je développe depuis août 2025 une plateforme de trading SaaS à haute disponibilité chez SmartTrade Technologies, utilisée par des institutions financières internationales. J’interviens sur des architectures microservices et événementielles (Spring Boot, Kafka) comme en front-end (Angular, React). Mon projet de fin d’études est intégré à MyBIAT Retail, l’application bancaire de la BIAT.',
  stats: [
    { title: 'Expérience', value: 'Plus d’un an', label: 'sur une plateforme de trading SaaS' },
    { title: 'Tests', value: '80 %+', count: 80, label: 'de couverture du code développé, en TDD' },
    { title: 'MyBIAT Retail', value: '415 000+', count: 415000, label: 'clients de l’application où est intégré mon PFE' },
  ],
  experiences: [
    {
      id: 'exp-smarttrade',
      company: 'SmartTrade Technologies',
      role: 'Ingénieure Full Stack Java',
      roleShort: 'Ingénieure Full Stack Java',
      period: 'août 2025 – aujourd’hui',
      periodShort: '08.2025 – auj.',
      location: 'Tunis, Tunisie',
      status: 'live',
      context: 'Plateforme de trading SaaS à haute disponibilité, utilisée par des institutions financières internationales.',
      highlights: [
        {
          title: 'Back-end',
          text: 'Développement de fonctionnalités Java / Spring Boot pour la plateforme de trading.',
        },
        {
          title: 'Production',
          text: 'Diagnostic et correction d’incidents complexes en production, au service de la fiabilité et de la performance.',
        },
        {
          title: 'Événementiel',
          text: 'Implémentation de la communication événementielle entre les composants de la plateforme avec Apache Kafka.',
        },
        {
          title: 'Interfaces de trading',
          text: 'Création de composants front-end réutilisables avec PonySDK et GWT.',
        },
        {
          title: 'Trading Blotter',
          text: 'Évolution du blotter : gestion des ordres historiques et des allocations, optimisation des recherches Elasticsearch.',
        },
        {
          title: 'Elasticsearch',
          text: 'Pagination au-delà de 10 000 résultats grâce à l’implémentation de search_after, pour accéder aux données historiques volumineuses.',
        },
        {
          title: 'Tests automatisés',
          text: 'Tests unitaires (JUnit, Mockito) et fonctionnels en XML (Scenario Runner) validant les workflows métier ; tests d’intégration TAF (Java, JUnit 5, Selenium / Chrome) sur une stack LFX réelle dédiée.',
        },
        {
          title: 'TDD et Agile',
          text: 'Couverture supérieure à 80 % du code développé, en équipe Agile Scrum : sprint planning, daily, revues et rétrospectives.',
        },
      ],
      technologies: [
        'Java', 'Spring Boot', 'Apache Kafka', 'PonySDK', 'GWT', 'Elasticsearch', 'MySQL',
        'JUnit', 'JUnit 5', 'Mockito', 'Scenario Runner', 'TAF', 'Selenium',
      ],
    },
    {
      id: 'exp-value',
      company: 'Value Digital Services',
      client: 'BIAT, application bancaire MyBIAT Retail',
      role: 'Stage de fin d’études : plateforme d’engagement client',
      roleShort: 'Stage de fin d’études, plateforme d’engagement client',
      period: 'février 2025 – juillet 2025',
      periodShort: '02.2025 – 07.2025',
      location: 'Tunis, Tunisie',
      status: 'done',
      context: 'Plateforme de gestion des campagnes d’engagement client, intégrée à MyBIAT Retail (plus de 415 000 clients).',
      highlights: [
        {
          title: 'Full Stack',
          text: 'Développement Angular et Spring Boot des fonctionnalités de création et de suivi des campagnes d’engagement client.',
        },
        {
          title: 'Ciblage',
          text: 'Ciblage et segmentation des clients à partir des données bancaires issues de Temenos T24.',
        },
        {
          title: 'Canaux MyBIAT',
          text: 'Intégration des services Backbase pour diffuser les campagnes sur les canaux mobile et web, avec une communication asynchrone entre microservices via ActiveMQ.',
        },
        {
          title: 'Sécurité et déploiement',
          text: 'Rôles et autorisations avec Keycloak, API REST sécurisées par JWT ; participation au déploiement sur OpenShift.',
        },
      ],
      technologies: [
        'Spring Boot', 'Angular', 'ActiveMQ', 'Backbase', 'Temenos T24', 'Keycloak', 'JWT', 'Docker',
        'Kubernetes', 'OpenShift', 'MSSQL',
      ],
    },
    {
      id: 'exp-omnilink',
      company: 'OMNILINK',
      role: 'Stage d’été : système de gestion des tickets',
      roleShort: 'Stage d’été, gestion des tickets',
      period: 'juillet 2024 – août 2024',
      periodShort: '07.2024 – 08.2024',
      location: 'Tunis, Tunisie',
      status: 'done',
      context: 'Application web de suivi et de traitement des demandes clients.',
      highlights: [
        {
          title: 'Full Stack',
          text: 'Conception et développement de l’application de gestion des tickets avec Spring Boot, React et Material UI.',
        },
        {
          title: 'Rôles',
          text: 'Authentification et gestion des rôles (agents, managers), avec des permissions adaptées à chaque profil.',
        },
        {
          title: 'Données',
          text: 'Modélisation et gestion de la base de données MySQL pour suivre les tickets et leur évolution.',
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
      context: 'SmartTrade Technologies',
      description:
        'Plateforme de trading SaaS à haute disponibilité de SmartTrade, utilisée par des institutions financières internationales : agrégation des prix des fournisseurs de liquidité, prise et suivi des ordres, rapports d’analyse. J’y développe des fonctionnalités back-end Java / Spring Boot et des composants d’interface PonySDK / GWT, je fais évoluer le Trading Blotter (pagination Elasticsearch au-delà de 10 000 résultats avec search_after) et j’écris des tests d’intégration TAF sur une stack LFX réelle.',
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
        'Gestion des campagnes d’engagement client dans MyBIAT Retail, l’application bancaire de la BIAT (plus de 415 000 clients) : création et suivi des campagnes, ciblage et segmentation des clients à partir des données Temenos T24, diffusion sur les canaux web et mobile via Backbase.',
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
      category: 'Langages et back-end',
      icon: 'server',
      items: [
        'Java', 'TypeScript', 'Python', 'SQL', 'Spring Boot', 'Spring Security', 'API REST', 'Microservices',
        'Apache Kafka', 'ActiveMQ', 'JWT', 'Keycloak',
      ],
    },
    { category: 'Front-end', icon: 'layout', items: ['Angular', 'React', 'PonySDK', 'GWT', 'Material UI', 'HTML5', 'CSS'] },
    { category: 'Données', icon: 'database', items: ['MySQL', 'PostgreSQL', 'MSSQL', 'Elasticsearch'] },
    { category: 'Cloud et DevOps', icon: 'cycle', items: ['Docker', 'Kubernetes', 'OpenShift', 'Jenkins', 'CI/CD', 'Linux'] },
    {
      category: 'Tests et qualité',
      icon: 'shield',
      items: ['TDD', 'JUnit', 'JUnit 5', 'Mockito', 'Selenium', 'Scenario Runner', 'TAF', 'SonarQube'],
    },
    {
      category: 'Outils',
      icon: 'sliders',
      items: ['Git', 'Gradle', 'Maven', 'GitLab', 'Jira', 'Confluence', 'IA : Claude Code, Kiro, Amazon Q'],
    },
    { category: 'Banque et trading', icon: 'bank', items: ['LiquidityFX', 'Temenos T24', 'Backbase'] },
  ],
  education: [
    {
      id: 'edu-enicarthage',
      degree: 'Diplôme national d’ingénieur en génie informatique',
      honor: 'Mention excellente',
      school: 'École Nationale d’Ingénieurs de Carthage (ENICarthage)',
      period: '2022 – 2025',
      shortSchool: 'ENICarthage',
      shortDegree: 'Diplôme d’ingénieur en génie informatique',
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
    { name: 'Français', level: 'C1' },
    { name: 'Anglais', level: 'Professionnel', detail: 'TOEIC 860/990' },
  ],
};
