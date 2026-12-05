export interface ProjectCopy {
  kind: string;
  pitch: string;
  context: string;
  role: string[];
  /** Who did what, for team projects (e.g. internships). */
  team?: string;
  outcome: string;
}

export interface ShowcaseProject {
  slug: string;
  name: string;
  period: string;
  accent: string;
  /** Domains (ids from portfolio.ts) this project belongs to. */
  domains: string[];
  repo?: string;
  live?: string;
  inProgress?: boolean;
  stack: string[];
  /** Captures. Without them, the project gets a typographic poster instead. */
  shots?: { desktop: string; detail?: string; mobile: string };
  fr: ProjectCopy;
  en: ProjectCopy;
}

// Source : src/data/portfolio.ts (version « portfolio-improvements »).
// Renseigner `repo` ou `live` dès qu'un lien existe : les boutons apparaissent tout seuls.
export const SHOWCASE: ShowcaseProject[] = [
  {
    slug: 'one4all-connect',
    name: 'ONE4ALL~connect',
    period: '2023 – 2026',
    accent: '#7CC4FF',
    domains: ['dev', 'uiux', 'devops', 'ai'],
    stack: ['Symfony 6.4', 'React 19', 'PostgreSQL / PostGIS', 'Mercure', 'Mobile Money', 'Docker', 'n8n'],
    shots: {
      desktop: '/projects/one4all/hero.webp',
      detail: '/projects/one4all/covoiturage.webp',
      mobile: '/projects/one4all/mobile.webp',
    },
    fr: {
      kind: 'Projet personnel IAI',
      pitch: 'Réserver un bus ou un covoiturage au Cameroun depuis son téléphone, payer en Mobile Money et suivre son trajet.',
      context:
        'Au Cameroun, le transport interurbain se réserve encore au guichet, sans paiement mobile ni suivi des trajets.',
      role: [
        'Analyse, conception UML et documentation complète',
        'API Symfony, front React, base PostgreSQL / PostGIS',
        'Billet QR code, paiement MTN MoMo et Orange Money, suivi temps réel (Mercure)',
        'Un espace par rôle : voyageur, agence, chauffeur, administrateur',
        'Infrastructure Docker Compose et agents n8n (chatbot, prédiction de retards)',
      ],
      outcome: 'MVP mené de bout en bout sur 3 ans.',
    },
    en: {
      kind: 'IAI personal project',
      pitch: 'Book a bus or carpool in Cameroon from your phone, pay with Mobile Money and track your trip.',
      context: 'In Cameroon, intercity transport is still booked at the counter, with no mobile payment and no trip tracking.',
      role: [
        'Analysis, UML design and full documentation',
        'Symfony API, React front end, PostgreSQL / PostGIS database',
        'QR-code tickets, MTN MoMo and Orange Money payments, real-time tracking (Mercure)',
        'One space per role: traveler, agency, driver, administrator',
        'Docker Compose infrastructure and n8n agents (chatbot, delay prediction)',
      ],
      outcome: 'MVP delivered end to end over 3 years.',
    },
  },
  {
    slug: 'az-pulse',
    name: 'AZ PULSE',
    period: '2025 – 2026',
    accent: '#F5C451',
    domains: ['dev', 'uiux', 'devops', 'ai'],
    repo: 'https://github.com/Kymkeyssel/AZ_PULSE',
    inProgress: true,
    stack: ['Symfony 7.4', 'React 19', 'Tailwind 4', 'PostgreSQL', 'FastAPI', 'Docker', 'n8n'],
    shots: {
      desktop: '/projects/az-pulse/hero.webp',
      detail: '/projects/az-pulse/modules.webp',
      mobile: '/projects/az-pulse/mobile.webp',
    },
    fr: {
      kind: 'Stage AZ Corporation, L3 · Développeur',
      pitch: 'Le système d’information interne d’AZ Corporation : CRM, projets, formation, documents et parc IT au même endroit.',
      context:
        'Chez AZ Corporation, prospects, projets, formations, documents et parc informatique étaient suivis dans des outils séparés.',
      role: [
        'Modules CRM, Workspace, Formation, Knowledge Hub et Infrastructure IT (GLPI)',
        'Contrôle d’accès RBAC et tableaux de bord par rôle',
        'Maquettes Google Stitch intégrées en React, audit écran par écran',
        'Service IA FastAPI avec 5 agents spécialisés, appelé par l’API Symfony',
        'Conteneurs PostgreSQL, Redis, Mercure, n8n et guide de déploiement',
      ],
      team: 'Projet d’entreprise : la direction de projet, le cahier des charges et la validation étaient assurés par l’équipe d’AZ Corporation. Mon rôle : développeur.',
      outcome: 'MVP en cours : gestion des accès, CRM et tableaux de bord multi-rôles livrés.',
    },
    en: {
      kind: 'AZ Corporation internship, Bachelor year · Developer',
      pitch: 'AZ Corporation’s internal information system: CRM, projects, training, documents and IT assets in one place.',
      context:
        'At AZ Corporation, leads, projects, training, documents and IT equipment were tracked in separate tools.',
      role: [
        'CRM, Workspace, Training, Knowledge Hub and IT Infrastructure (GLPI) modules',
        'RBAC access control and role-based dashboards',
        'Google Stitch mockups built in React, screen-by-screen audit',
        'FastAPI AI service with 5 specialized agents, called by the Symfony API',
        'PostgreSQL, Redis, Mercure and n8n containers plus a deployment guide',
      ],
      team: 'Company project: project management, specifications and sign-off were handled by AZ Corporation’s team. My role: developer.',
      outcome: 'MVP in progress: access management, CRM and multi-role dashboards delivered.',
    },
  },
  {
    slug: 'az-orienta-ai',
    name: 'AZ ORIENTA AI',
    period: '2024 – 2025',
    accent: '#C792FF',
    domains: ['dev', 'ai'],
    stack: ['Symfony 7.3', 'React', 'Tailwind', 'MariaDB', 'JWT', 'n8n'],
    shots: {
      desktop: '/projects/orienta/hero.webp',
      detail: '/projects/orienta/agents-ia.webp',
      mobile: '/projects/orienta/mobile.webp',
    },
    fr: {
      kind: 'Stage AZ Corporation, DTS · Développeur',
      pitch: 'Aider élèves et parents à choisir le bon parcours grâce à un quiz et un conseiller IA.',
      context: 'Les apprenants d’AZ Corporation et leurs parents manquaient d’un outil pour choisir un parcours adapté.',
      role: [
        'Quiz d’orientation élèves et parents, résultats exportables en PDF',
        'Prise de rendez-vous, messagerie et 4 tableaux de bord',
        'Conseiller IA n8n alimenté par les réponses au quiz, échanges sécurisés par JWT',
      ],
      team: 'Projet d’entreprise : la direction de projet, le cahier des charges et la validation étaient assurés par l’équipe d’AZ Corporation. Mon rôle : développeur.',
      outcome: 'Projet de fin de DTS : des parcours personnalisés générés à partir des réponses.',
    },
    en: {
      kind: 'AZ Corporation internship, DTS · Developer',
      pitch: 'Helping students and parents choose the right study path with a quiz and an AI advisor.',
      context: 'AZ Corporation’s learners and their parents lacked a tool to choose the right study path.',
      role: [
        'Guidance quizzes for students and parents, PDF export of results',
        'Appointment booking, messaging and 4 dashboards',
        'n8n AI advisor fed by quiz answers, JWT-secured exchanges',
      ],
      team: 'Company project: project management, specifications and sign-off were handled by AZ Corporation’s team. My role: developer.',
      outcome: 'Final DTS project: personalized paths generated from the answers.',
    },
  },
  {
    slug: 'la-mej',
    name: 'La MEJ',
    period: '2025',
    accent: '#F0B65A',
    domains: ['dev', 'uiux', 'devops', 'design'],
    repo: 'https://github.com/Kymkeyssel/Projet-MEJ',
    live: 'https://lamej-cm.org',
    stack: ['React', 'TypeScript', 'Tailwind', 'shadcn/ui'],
    shots: {
      desktop: '/projects/mej/hero.webp',
      detail: '/projects/mej/projets.webp',
      mobile: '/projects/mej/mobile.webp',
    },
    fr: {
      kind: 'Client',
      pitch: 'Le site de La MEJ, qui accompagne les jeunes entrepreneurs.',
      context: 'La MEJ n’avait pas de site pour présenter ses programmes.',
      role: [
        'Site React + TypeScript : présentation, axes stratégiques, gouvernance, projets',
        'Photothèque en fenêtre modale et formulaire de contact',
        'Mise en ligne et configuration du nom de domaine',
        'Identité visuelle en cours de réalisation',
      ],
      outcome: 'Site en ligne : lamej-cm.org.',
    },
    en: {
      kind: 'Client',
      pitch: 'The website of La MEJ, which supports young entrepreneurs.',
      context: 'La MEJ had no website to present its programs.',
      role: [
        'React + TypeScript site: about, strategy, governance, projects',
        'Modal photo library and contact form',
        'Deployment and domain name setup',
        'Visual identity in progress',
      ],
      outcome: 'Live website: lamej-cm.org.',
    },
  },
  {
    slug: 'ecoair',
    name: 'EcoAir',
    period: '2025',
    accent: '#5BD68A',
    domains: ['dev', 'uiux', 'devops', 'design'],
    repo: 'https://github.com/Kymkeyssel/Projet-Ecoair',
    live: 'https://ecoair-cm.org',
    stack: ['React', 'Vite', 'Tailwind', 'i18next', 'Framer Motion'],
    shots: {
      desktop: '/projects/ecoair/hero.webp',
      mobile: '/projects/ecoair/mobile.webp',
    },
    fr: {
      kind: 'Client',
      pitch: 'Le site multilingue d’une association écologiste camerounaise.',
      context: 'EcoAir voulait présenter ses programmes, publications et partenaires.',
      role: [
        'Site React + Tailwind multilingue (i18next)',
        'Programmes, projets, publications, équipe, partenaires et contact',
        'Mise en ligne et configuration du nom de domaine',
        'Identité visuelle en cours de réalisation',
      ],
      outcome: 'Site en ligne : ecoair-cm.org.',
    },
    en: {
      kind: 'Client',
      pitch: 'The multilingual website of a Cameroonian environmental association.',
      context: 'EcoAir wanted to present its programs, publications and partners.',
      role: [
        'Multilingual React + Tailwind site (i18next)',
        'Programs, projects, publications, team, partners and contact',
        'Deployment and domain name setup',
        'Visual identity in progress',
      ],
      outcome: 'Live website: ecoair-cm.org.',
    },
  },
  {
    slug: 'portfolio-koda',
    name: 'KODA & Portfolio',
    period: '2025 – 2026',
    accent: '#B8A9FF',
    domains: ['ai', 'dev', 'uiux', 'devops'],
    repo: 'https://github.com/Kymkeyssel/PORTFOLIO',
    stack: ['Gemini', 'Supabase Edge Functions', 'PostgreSQL', 'React', 'TypeScript', 'Framer Motion', 'Spline', 'Resend'],
    shots: {
      desktop: '/projects/portfolio/koda.webp',
      detail: '/projects/portfolio/hero.webp',
      mobile: '/projects/portfolio/mobile.webp',
    },
    fr: {
      kind: 'Projet personnel · Assistant IA',
      pitch: 'KODA (Keyssel’s On-Demand Assistant), l’assistant IA qui répond aux recruteurs et aux clients sur mon parcours, intégré à ce portfolio.',
      context:
        'Un recruteur doit comprendre un profil en moins d’une minute, souvent en dehors de mes heures de disponibilité. Il lui faut des réponses précises, tout de suite.',
      role: [
        'KODA : assistant Gemini servi par une Supabase Edge Function, réponses en streaming, en français ou en anglais',
        'Connaissance de mon profil (projets, compétences, parcours) et actions proposées : ouvrir une page, me contacter, préparer un résumé recruteur en PDF',
        'Sécurité : clés côté serveur uniquement, contrôle des origines, limitation de débit en base, historique de conversation privé',
        'Le portfolio lui-même : design sur mesure, animations, scène 3D Spline, formulaire de contact via Resend',
      ],
      outcome: 'Un assistant disponible 24 h/24 qui présente mon travail à ma place. Essayez-le : bouton en bas à droite de l’écran.',
    },
    en: {
      kind: 'Personal project · AI assistant',
      pitch: 'KODA (Keyssel’s On-Demand Assistant), the AI assistant that answers recruiters and clients about my background, built into this portfolio.',
      context:
        'A recruiter needs to understand a profile in under a minute, often outside my working hours. They need precise answers, right away.',
      role: [
        'KODA: Gemini assistant served by a Supabase Edge Function, streamed answers in French or English',
        'Knows my profile (projects, skills, background) and suggests actions: open a page, contact me, build a recruiter summary PDF',
        'Security: server-side keys only, origin checks, database-backed rate limiting, private conversation history',
        'The portfolio itself: custom design, animations, Spline 3D scene, contact form through Resend',
      ],
      outcome: 'An assistant available 24/7 that presents my work for me. Try it: button at the bottom right of the screen.',
    },
  },
  {
    slug: 'identites-visuelles',
    name: 'Identités visuelles',
    period: '2025 – 2026',
    accent: '#FF8FB8',
    domains: ['design'],
    inProgress: true,
    stack: ['Illustrator', 'Photoshop', 'InDesign', 'Canva'],
    fr: {
      kind: 'Clients',
      pitch: 'Logos et chartes graphiques pour La MEJ, EcoAir et une entreprise de BTP.',
      context: 'Trois organisations qui veulent une image cohérente sur tous leurs supports.',
      role: [
        'La MEJ : logo, palette, typographies et déclinaisons',
        'EcoAir : palette inspirée de la nature et supports de sensibilisation',
        'Entreprise de BTP : signalétique de chantier, cartes de visite, en-têtes de devis',
      ],
      outcome: 'En cours de réalisation.',
    },
    en: {
      kind: 'Clients',
      pitch: 'Logos and brand guidelines for La MEJ, EcoAir and a construction company.',
      context: 'Three organizations that want a consistent image across all their materials.',
      role: [
        'La MEJ: logo, palette, typography and assets',
        'EcoAir: nature-inspired palette and awareness materials',
        'Construction company: site signage, business cards, quote letterheads',
      ],
      outcome: 'In progress.',
    },
  },
];
