/**
 * English content of the portfolio, taken from Sahar Ben Abdlemlak's English resume.
 * Same structure as the French content in profile.ts (same ids, same order).
 */

import type { Profile } from './profile';

export const PROFILE_EN: Profile = {
  name: 'Sahar Ben Abdlemlak',
  title: 'Full Stack Java Engineer',
  location: 'Tunis, Tunisia',
  email: 'benabdlemlaksahar@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sahar-ben-abdlemlak-95a24524b/',
  github: 'https://github.com/sahar-blk',
  githubLabel: 'github.com/sahar-blk',
  /** English resume: public/Sahar_Ben_Abdlemlak_Resume.pdf. */
  cvFile: 'Sahar_Ben_Abdlemlak_Resume.pdf',
  photo: 'images/sahar-ben-abdlemlak-640.webp',
  photoSmall: 'images/sahar-ben-abdlemlak-320.webp',
  summary:
    'I graduated from ENICarthage with highest honors, and since August 2025 I have been developing a high-availability SaaS trading platform at SmartTrade Technologies, used by international financial institutions. I work across microservices and event-driven architectures (Spring Boot, Kafka) and front-end development (Angular, React). My final-year project is integrated into MyBIAT Retail, BIAT’s banking app.',
  stats: [
    { title: 'Experience', value: 'Over one year', label: 'on a SaaS trading platform' },
    { title: 'Testing', value: '80%+', count: 80, label: 'coverage of developed code, with TDD' },
    { title: 'MyBIAT Retail', value: '415,000+', count: 415000, label: 'customers on the app that includes my final-year project' },
  ],
  experiences: [
    {
      id: 'exp-smarttrade',
      company: 'SmartTrade Technologies',
      role: 'Full Stack Java Engineer',
      roleShort: 'Full Stack Java Engineer',
      period: 'Aug. 2025 – present',
      periodShort: '08.2025 – now',
      location: 'Tunis, Tunisia',
      status: 'live',
      context: 'High-availability SaaS trading platform used by international financial institutions.',
      highlights: [
        {
          title: 'Back-end',
          text: 'Developed back-end features in Java / Spring Boot for the trading platform.',
        },
        {
          title: 'Production',
          text: 'Diagnosed and resolved complex production incidents, safeguarding platform reliability and performance.',
        },
        {
          title: 'Event-driven',
          text: 'Implemented event-driven communication between platform components with Apache Kafka.',
        },
        {
          title: 'Trading interfaces',
          text: 'Built reusable front-end components with PonySDK and GWT.',
        },
        {
          title: 'Trading Blotter',
          text: 'Enhanced the Trading Blotter (historical orders, allocations) and optimized Elasticsearch searches.',
        },
        {
          title: 'Elasticsearch',
          text: 'Overcame Elasticsearch’s 10,000-result pagination limit by implementing search_after to access large historical datasets.',
        },
        {
          title: 'Test automation',
          text: 'Automated unit tests (JUnit, Mockito) and XML-based functional tests (Scenario Runner) validating business workflows; designed and ran TAF integration tests (Java, JUnit 5, Selenium / Chrome) against a real, dedicated LFX stack.',
        },
        {
          title: 'TDD and Agile',
          text: '80%+ coverage of developed code with TDD, in an Agile Scrum team: sprint planning, stand-ups, reviews and retrospectives.',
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
      client: 'BIAT, MyBIAT Retail banking app',
      role: 'Final-year engineering internship: customer engagement platform',
      roleShort: 'Final-year internship, customer engagement platform',
      period: 'Feb. 2025 – Jul. 2025',
      periodShort: '02.2025 – 07.2025',
      location: 'Tunis, Tunisia',
      status: 'done',
      context: 'Customer engagement campaign platform, integrated into MyBIAT Retail (over 415,000 customers).',
      highlights: [
        {
          title: 'Full stack',
          text: 'Delivered full-stack features (Angular, Spring Boot) for creating and tracking customer engagement campaigns.',
        },
        {
          title: 'Targeting',
          text: 'Built customer targeting and segmentation features based on banking data from Temenos T24.',
        },
        {
          title: 'MyBIAT channels',
          text: 'Integrated Backbase services to deliver campaigns across mobile and web channels, with asynchronous communication between microservices via ActiveMQ.',
        },
        {
          title: 'Security and deployment',
          text: 'Set up role-based access control with Keycloak, secured REST APIs with JWT, and contributed to deployment on OpenShift.',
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
      role: 'Summer internship: ticket management system',
      roleShort: 'Summer internship, ticket management',
      period: 'Jul. 2024 – Aug. 2024',
      periodShort: '07.2024 – 08.2024',
      location: 'Tunis, Tunisia',
      status: 'done',
      context: 'Web app to track and handle customer requests.',
      highlights: [
        {
          title: 'Full stack',
          text: 'Designed and built a full-stack ticketing web app with Spring Boot, React and Material UI.',
        },
        {
          title: 'Roles',
          text: 'Implemented authentication and role management (agents, managers) with permissions tailored to each profile.',
        },
        {
          title: 'Data',
          text: 'Modeled and managed the MySQL database to track tickets and their progress.',
        },
      ],
      technologies: ['Spring Boot', 'React', 'Material UI', 'MySQL'],
      codeUrl: 'https://github.com/sahar-blk/InternshipProject',
    },
  ],
  projects: [
    {
      name: 'LiquidityFX',
      kind: 'Current role',
      context: 'SmartTrade Technologies',
      description:
        'SmartTrade’s high-availability SaaS trading platform, used by international financial institutions: price aggregation from liquidity providers, order entry and tracking, analytics reports. I build back-end features in Java / Spring Boot and PonySDK / GWT interface components, enhance the Trading Blotter (Elasticsearch pagination beyond 10,000 results with search_after) and write TAF integration tests against a real LFX stack.',
      technologies: ['Java', 'Spring Boot', 'Apache Kafka', 'Elasticsearch', 'PonySDK', 'GWT', 'JUnit 5', 'Selenium'],
      images: [
        {
          src: 'images/projects/liquidityfx-agregation-1600.webp',
          small: 'images/projects/liquidityfx-agregation-720.webp',
          width: 1600,
          height: 866,
          alt: 'LiquidityFX aggregation screen: streaming prices by currency pair, market depth by liquidity provider, order tickets and order blotter',
        },
        {
          src: 'images/projects/liquidityfx-ticket-1600.webp',
          small: 'images/projects/liquidityfx-ticket-720.webp',
          width: 1600,
          height: 847,
          alt: 'LiquidityFX trade ticket: EUR/USD tenor ladder, details of a filled forward order and order blotter',
        },
        {
          src: 'images/projects/liquidityfx-analyses-1600.webp',
          small: 'images/projects/liquidityfx-analyses-720.webp',
          width: 1600,
          height: 877,
          alt: 'LiquidityFX “LP Overview” analytics report: volumes by client and by currency pair',
        },
      ],
      note: 'Platform screenshots with demo data.',
      featured: true,
    },
    {
      name: 'Customer engagement platform',
      kind: 'Final-year project',
      context: 'Value Digital Services, for BIAT',
      description:
        'Customer engagement campaigns in MyBIAT Retail, BIAT’s banking app (over 415,000 customers): campaign creation and tracking, customer targeting and segmentation from Temenos T24 data, delivery on web and mobile channels via Backbase.',
      technologies: ['Angular', 'Spring Boot', 'ActiveMQ', 'Keycloak', 'Temenos T24', 'Backbase'],
      cover: 'lifecycle',
      confidential: true,
      note: 'Confidential project: no screenshots, the diagram summarizes how it works.',
    },
    {
      name: 'Ticket management system',
      kind: 'Summer internship',
      context: 'OMNILINK, 2024',
      description:
        'Customer request tracking: ticket creation, assignment to agents with email notification, and status changes by drag and drop. Agent and manager roles.',
      technologies: ['Spring Boot', 'React', 'TypeScript', 'Material UI', 'MySQL'],
      cover: 'kanban',
      codeUrl: 'https://github.com/sahar-blk/InternshipProject',
    },
    {
      name: 'Helpdesk Ticket',
      kind: 'Academic project',
      context: '2024',
      description:
        'JavaFX desktop app for managing software and hardware incidents in a company: administrator, technician and user spaces, ticket assignment to technicians and a knowledge base.',
      technologies: ['Java', 'JavaFX', 'MySQL', 'JDBC'],
      cover: 'roles',
      codeUrl: 'https://github.com/sahar-blk/Helpdesk-Ticket',
    },
  ],
  skills: [
    {
      category: 'Programming & back-end',
      icon: 'server',
      items: [
        'Java', 'TypeScript', 'Python', 'SQL', 'Spring Boot', 'Spring Security', 'REST APIs', 'Microservices',
        'Apache Kafka', 'ActiveMQ', 'JWT', 'Keycloak',
      ],
    },
    { category: 'Front-end', icon: 'layout', items: ['Angular', 'React', 'PonySDK', 'GWT', 'Material UI', 'HTML5', 'CSS'] },
    { category: 'Data', icon: 'database', items: ['MySQL', 'PostgreSQL', 'MSSQL', 'Elasticsearch'] },
    { category: 'Cloud & DevOps', icon: 'cycle', items: ['Docker', 'Kubernetes', 'OpenShift', 'Jenkins', 'CI/CD', 'Linux'] },
    {
      category: 'Testing & quality',
      icon: 'shield',
      items: ['TDD', 'JUnit', 'JUnit 5', 'Mockito', 'Selenium', 'Scenario Runner', 'TAF', 'SonarQube'],
    },
    {
      category: 'Tools',
      icon: 'sliders',
      items: ['Git', 'Gradle', 'Maven', 'GitLab', 'Jira', 'Confluence', 'AI: Claude Code, Kiro, Amazon Q'],
    },
    { category: 'Banking & trading', icon: 'bank', items: ['LiquidityFX', 'Temenos T24', 'Backbase'] },
  ],
  education: [
    {
      id: 'edu-enicarthage',
      degree: 'National Engineering Degree in Computer Engineering',
      honor: 'Highest Honors',
      school: 'ENICarthage, National Engineering School of Carthage',
      period: '2022 – 2025',
      shortSchool: 'ENICarthage',
      shortDegree: 'Computer Engineering degree',
    },
    {
      id: 'edu-ipeit',
      degree: 'Preparatory Engineering Program, Physics & Chemistry',
      school: 'Preparatory Institute for Engineering Studies of Tunis (IPEIT)',
      period: '2020 – 2022',
    },
  ],
  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'English', level: 'Professional', detail: 'TOEIC 860/990' },
    { name: 'French', level: 'C1' },
  ],
};
