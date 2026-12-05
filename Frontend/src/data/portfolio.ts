import {
  Home,
  User,
  Layers,
  Mail,
  Code2,
  Palette,
  PenTool,
  Server,
  Cpu,
  type LucideIcon,
} from 'lucide-react';

export type TabId = 'home' | 'about' | 'profiles' | 'contact';
export type DomainId = 'dev' | 'design' | 'uiux' | 'devops' | 'ai';

export interface Tab {
  id: TabId;
  label: string;
  short: string;
  icon: LucideIcon;
}

export interface DomainMeta {
  id: DomainId;
  label: string;
  short: string;
  icon: LucideIcon;
  accent: string;
  glow: string;
  chip: string;
  tagline: string;
  portraitPos: string;
  heroTitle1: string;
  heroTitle2: string;
}

export interface Skill {
  name: string;
  level: number;
  blurb: string;
}

export interface Service {
  title: string;
  desc: string;
}

export interface ProjectCase {
  title: string;
  emoji: string;
  /** Where the project comes from, e.g. internship, client, personal project. */
  kind?: string;
  status?: 'in_progress';
  context: string;
  approach: string;
  results: string;
  tags: string[];
  links?: {
    repository?: string;
    demo?: string;
  };
}

export interface DomainData {
  intro: string;
  splineUrl: string;
  splineHint: string;
  tools: string[];
  skills: Skill[];
  services: Service[];
  projects: ProjectCase[];
}

export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  role: string;
  portrait: string;
  email: string;
  phone: string;
  location: string;
  bio: string;
  resume: string;
  /** Leave a URL empty to hide that platform's icon on the site. */
  links: {
    github: string;
    linkedin: string;
    upwork: string;
    fiverr: string;
    behance: string;
    dribbble: string;
  };
  cvUrl: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

export interface Certification {
  title: string;
  org: string;
  /** Year obtained; empty while the certification is in progress. */
  year: string;
  emoji: string;
  status: 'obtained' | 'in_progress';
}

export interface ToolGroup {
  title: string;
  tools: string[];
}

export interface SoftSkill {
  name: string;
  desc: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  org: string;
  desc: string;
}


export const TABS: Tab[] = [
  {
    id: "home",
    label: "Accueil",
    short: "Accueil",
    icon: Home
  },
  {
    id: "about",
    label: "À propos",
    short: "À propos",
    icon: User
  },
  {
    id: "profiles",
    label: "Profils",
    short: "Profils",
    icon: Layers
  },
  {
    id: "contact",
    label: "Contact",
    short: "Contact",
    icon: Mail
  }
];

export const DOMAINS_META: DomainMeta[] = [
  {
    id: "dev",
    label: "Développement Web Full-Stack",
    short: "Dev",
    icon: Code2,
    accent: "from-emerald-400 via-teal-400 to-cyan-400",
    glow: "rgba(52,211,153,0.45)",
    chip: "#34d399",
    tagline: "Du pixel au déploiement",
    portraitPos: "right",
    heroTitle1: "WEB FULLSTACK",
    heroTitle2: "DEVELOPER"
  },
  {
    id: "design",
    label: "Design Graphique",
    short: "Design",
    icon: Palette,
    accent: "from-pink-400 via-rose-400 to-orange-300",
    glow: "rgba(244,114,182,0.45)",
    chip: "#f472b6",
    tagline: "Des marques qui marquent",
    portraitPos: "float-tl",
    heroTitle1: "BRANDING",
    heroTitle2: "& GRAPHIC DESIGN"
  },
  {
    id: "uiux",
    label: "UI / UX Design",
    short: "UI/UX",
    icon: PenTool,
    accent: "from-cyan-400 via-sky-400 to-indigo-400",
    glow: "rgba(34,211,238,0.45)",
    chip: "#22d3ee",
    tagline: "L'expérience avant tout",
    portraitPos: "left",
    heroTitle1: "UI & UX",
    heroTitle2: "EXPERIENCE"
  },
  {
    id: "devops",
    label: "DevOps & Déploiement",
    short: "DevOps",
    icon: Server,
    accent: "from-sky-400 via-blue-400 to-indigo-400",
    glow: "rgba(56,189,248,0.45)",
    chip: "#38bdf8",
    tagline: "Du code local à la mise en ligne",
    portraitPos: "center",
    heroTitle1: "DEVOPS &",
    heroTitle2: "DEPLOYMENT"
  },
  {
    id: "ai",
    label: "IA & Automatisation",
    short: "IA & Auto",
    icon: Cpu,
    accent: "from-purple-400 via-indigo-400 to-cyan-400",
    glow: "rgba(168,85,247,0.45)",
    chip: "#a855f7",
    tagline: "Workflows intelligents et connectés",
    portraitPos: "float-tl",
    heroTitle1: "AI & ",
    heroTitle2: "PROCESS AUTOMATION"
  }
];

export const PROFILE: Profile = {
  name: "Keyssel YMELE",
  firstName: "Keyssel",
  lastName: "YMELE",
  role: "Ingénieur des Travaux Informatiques (Génie Logiciel) · Développeur Web Full-Stack",
  portrait: "/keyssel.png",
  email: "kym-keyssel19@outlook.com",
  phone: "+237 683106556",
  location: "Yaoundé, Cameroun · Disponible en remote",
  bio: "Diplômé en génie logiciel de l'IAI Cameroun, je conçois et développe des applications web complètes : API Symfony, interfaces React, bases de données, intégrations IA et mise en ligne. Curieux, rigoureux et attaché aux projets utiles.",
  resume: "Trois passages chez AZ Corporation, un projet personnel mûri pendant trois ans et deux sites clients en ligne : je transforme des besoins réels en produits qui fonctionnent.",
  links: {
    github: "https://github.com/Kymkeyssel",
    linkedin: "https://www.linkedin.com/in/keyssel-ymele-kitio-805a0a453/",
    upwork: "",
    fiverr: "",
    behance: "",
    dribbble: "",
  },
  cvUrl: "/YMELE-KITIO-Keyssel-CV.pdf"
};

export const DOMAINS: Record<DomainId, DomainData> = {
  dev: {
    intro: "Développeur web full-stack, je conçois des applications complètes : API REST avec Symfony, interfaces React, bases de données relationnelles, authentification et gestion des rôles.",
    splineUrl: "https://prod.spline.design/fxAyUTjHYf1387zg/scene.splinecode",
    splineHint: "Scène 3D interactive — glissez pour explorer.",
    tools: ["VS Code", "Git & GitHub", "Postman", "Composer", "npm", "Symfony CLI", "Chrome DevTools", "phpMyAdmin / pgAdmin"],
    skills: [
      {
        name: "HTML5 / CSS3 / Tailwind",
        level: 90,
        blurb: "Responsive & accessible"
      },
      {
        name: "React + Vite",
        level: 85,
        blurb: "Composants, hooks, routing"
      },
      {
        name: "JavaScript / TypeScript",
        level: 80,
        blurb: "ES2023, typage"
      },
      {
        name: "Symfony / PHP 8",
        level: 80,
        blurb: "API REST, Doctrine ORM"
      },
      {
        name: "PostgreSQL / MariaDB",
        level: 75,
        blurb: "Modélisation, PostGIS"
      },
      {
        name: "Authentification & rôles",
        level: 78,
        blurb: "JWT, RBAC"
      },
      {
        name: "Git / GitHub",
        level: 85,
        blurb: "Versionnage & collaboration"
      },
      {
        name: "Tests (PHPUnit, Vitest)",
        level: 60,
        blurb: "Qualité du code"
      }
    ],
    services: [
      {
        title: "Sites vitrines",
        desc: "Sites rapides, responsives et multilingues, mis en ligne avec votre nom de domaine."
      },
      {
        title: "Applications web",
        desc: "Plateformes métier avec comptes, rôles et tableaux de bord."
      },
      {
        title: "API & back-end",
        desc: "API REST Symfony sécurisées et documentées."
      },
      {
        title: "Refonte",
        desc: "Modernisation d'un site existant vers React + Tailwind."
      }
    ],
    projects: [
      {
        title: "ONE4ALL~connect",
        emoji: "🚌",
        kind: "Projet personnel IAI",
        context: "Au Cameroun, le transport interurbain se réserve encore au guichet, sans paiement mobile ni suivi des trajets.",
        approach: "Plateforme bus + covoiturage : API Symfony 6.4, React 19, PostgreSQL / PostGIS, réservation avec billet QR code, paiement Mobile Money (MTN MoMo, Orange Money), suivi en temps réel (Mercure) et un espace par rôle : voyageur, agence, chauffeur, administrateur.",
        results: "MVP mené de bout en bout sur 3 ans : analyse, conception UML, développement et documentation.",
        tags: ["Symfony", "React", "PostgreSQL", "Mobile Money"]
      },
      {
        title: "AZ PULSE",
        emoji: "🏢",
        kind: "Stage AZ Corporation · L3",
        context: "Chez AZ Corporation, prospects, projets, formations, documents et parc informatique étaient suivis dans des outils séparés : difficile d'avoir une vue claire de l'activité.",
        approach: "Système d'information interne modulaire : CRM, Workspace (projets et tâches), Formation, Knowledge Hub, Infrastructure IT (intégration GLPI) et tableaux de bord par rôle. Symfony 7.4, React 19, Tailwind 4, PostgreSQL, contrôle d'accès RBAC.",
        results: "MVP en cours : gestion des accès (demande, validation, activation), CRM et tableaux de bord multi-rôles livrés.",
        tags: ["Symfony", "React", "PostgreSQL", "RBAC"]
      },
      {
        title: "AZ ORIENTA AI",
        emoji: "🧭",
        kind: "Stage AZ Corporation · DTS",
        context: "Les apprenants d'AZ Corporation et leurs parents manquaient d'un outil pour choisir un parcours adapté.",
        approach: "Quiz d’orientation élèves et parents, résultats exportables en PDF, prise de rendez-vous, messagerie et assistant IA (n8n). Symfony 7.3, React, Tailwind, MariaDB, JWT, 4 tableaux de bord.",
        results: "Projet de fin de DTS : des parcours personnalisés générés à partir des réponses au quiz.",
        tags: ["Symfony", "React", "MariaDB", "n8n"]
      },
      {
        title: "Site de La MEJ",
        emoji: "🤝",
        kind: "Client",
        context: "La MEJ, qui accompagne les jeunes entrepreneurs, n'avait pas de site pour présenter ses programmes.",
        approach: "Site React + TypeScript : présentation, axes stratégiques, gouvernance, projets, photothèque et contact.",
        results: "Site en ligne : lamej-cm.org.",
        tags: ["React", "TypeScript", "Tailwind"],
        links: { demo: "https://lamej-cm.org" }
      },
      {
        title: "Site d'EcoAir",
        emoji: "🌿",
        kind: "Client",
        context: "EcoAir, association écologiste camerounaise, voulait présenter ses programmes, publications et partenaires.",
        approach: "Site React + Tailwind multilingue (i18next) : programmes, projets, publications, équipe, partenaires et formulaire de contact.",
        results: "Site en ligne : ecoair-cm.org.",
        tags: ["React", "i18n", "Tailwind"],
        links: { demo: "https://ecoair-cm.org" }
      }
    ]
  },
  design: {
    intro: "Designer graphique freelance depuis 2025, je crée des identités visuelles cohérentes : logo, palette, typographies et déclinaisons print et digitales.",
    splineUrl: "https://prod.spline.design/fxAyUTjHYf1387zg/scene.splinecode",
    splineHint: "Mascotte 3D — cliquez pour interagir.",
    tools: ["Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign", "Adobe Firefly", "Canva", "Figma"],
    skills: [
      {
        name: "Identité visuelle",
        level: 75,
        blurb: "Logo + charte"
      },
      {
        name: "Logo design",
        level: 75,
        blurb: "Vectoriel & déclinable"
      },
      {
        name: "Typographie",
        level: 70,
        blurb: "Choix & hiérarchie"
      },
      {
        name: "Branding",
        level: 70,
        blurb: "Cohérence de marque"
      },
      {
        name: "Print",
        level: 65,
        blurb: "Cartes, flyers, affiches"
      },
      {
        name: "Adobe Illustrator",
        level: 75,
        blurb: "Logo & vecteurs"
      },
      {
        name: "Adobe Photoshop",
        level: 75,
        blurb: "Retouche & visuels"
      },
      {
        name: "Canva",
        level: 85,
        blurb: "Visuels réseaux sociaux"
      }
    ],
    services: [
      {
        title: "Logo & charte graphique",
        desc: "Logo, couleurs, typographies et règles d'usage."
      },
      {
        title: "Supports print",
        desc: "Cartes de visite, flyers, affiches, kakémonos."
      },
      {
        title: "Visuels réseaux sociaux",
        desc: "Modèles cohérents pour publier régulièrement."
      },
      {
        title: "Refonte de logo",
        desc: "Modernisation tout en gardant l'ADN de la marque."
      }
    ],
    projects: [
      {
        title: "Identité visuelle — La MEJ",
        emoji: "🤝",
        kind: "Client",
        status: "in_progress",
        context: "Après la création de son site, La MEJ a besoin d’une image cohérente sur tous ses supports.",
        approach: "Logo, palette, typographies, charte graphique et déclinaisons : réseaux sociaux, documents et print.",
        results: "En cours de réalisation.",
        tags: ["Branding", "Logo", "Charte"]
      },
      {
        title: "Identité visuelle — EcoAir",
        emoji: "🌿",
        kind: "Client",
        status: "in_progress",
        context: "Une association écologiste dont l’image doit refléter son engagement pour l’environnement.",
        approach: "Logo, palette inspirée de la nature, charte graphique et supports de sensibilisation.",
        results: "En cours de réalisation.",
        tags: ["Branding", "Logo", "Print"]
      },
      {
        title: "Identité visuelle — entreprise de BTP",
        emoji: "🏗",
        kind: "Client",
        status: "in_progress",
        context: "Une entreprise de bâtiment et travaux publics qui veut une image solide et professionnelle.",
        approach: "Logo, charte graphique, signalétique de chantier, cartes de visite et en-têtes de devis et factures.",
        results: "En cours de réalisation.",
        tags: ["Branding", "Signalétique"]
      }
    ]
  },
  uiux: {
    intro: "Je conçois des interfaces claires pour des publics variés : parcours par rôle, tableaux de bord lisibles, sites responsives et multilingues. Je pense l'expérience avant d'écrire le code.",
    splineUrl: "https://prod.spline.design/fxAyUTjHYf1387zg/scene.splinecode",
    splineHint: "Scène 3D — manipulez la composition.",
    tools: ["Figma", "FigJam", "Google Stitch", "Miro", "Lighthouse"],
    skills: [
      {
        name: "Wireframing",
        level: 75,
        blurb: "Basse & haute fidélité"
      },
      {
        name: "Parcours par rôle",
        level: 80,
        blurb: "Un écran par besoin"
      },
      {
        name: "Tableaux de bord",
        level: 80,
        blurb: "Lisibilité des données"
      },
      {
        name: "Responsive design",
        level: 90,
        blurb: "Mobile d’abord"
      },
      {
        name: "Figma / Google Stitch",
        level: 70,
        blurb: "Maquettes"
      },
      {
        name: "Design system (Tailwind)",
        level: 75,
        blurb: "Cohérence visuelle"
      },
      {
        name: "Micro-interactions",
        level: 75,
        blurb: "Framer Motion"
      },
      {
        name: "Accessibilité (WCAG)",
        level: 65,
        blurb: "Contrastes, clavier"
      }
    ],
    services: [
      {
        title: "Maquettes",
        desc: "Wireframes et maquettes haute fidélité avant le développement."
      },
      {
        title: "Parcours utilisateurs",
        desc: "Cartographie des rôles, des écrans et des actions."
      },
      {
        title: "Tableaux de bord",
        desc: "Interfaces de pilotage claires et hiérarchisées."
      },
      {
        title: "Audit UX",
        desc: "Diagnostic d'un site existant et recommandations."
      }
    ],
    projects: [
      {
        title: "ONE4ALL~connect — Espaces par rôle",
        emoji: "🧭",
        kind: "Projet personnel IAI",
        context: "Voyageurs, agences, chauffeurs et administrateurs n'ont ni les mêmes besoins ni les mêmes écrans.",
        approach: "Un tableau de bord par rôle, recherche de trajets, réservation guidée jusqu’au billet QR code, cartes interactives (Leaflet) et graphiques (Recharts).",
        results: "Un parcours de réservation complet, de la recherche au billet.",
        tags: ["UX", "Dashboards", "Cartographie"]
      },
      {
        title: "AZ PULSE — Cockpit de pilotage",
        emoji: "📊",
        kind: "Stage AZ Corporation · L3",
        context: "Direction, collaborateurs, formateurs et apprenants doivent trouver leurs informations clés en un coup d’œil.",
        approach: "Maquettes réalisées avec Google Stitch puis intégrées en React, avec un audit écran par écran entre maquette et rendu final.",
        results: "Des tableaux de bord adaptés à chaque rôle, alignés sur les maquettes validées.",
        tags: ["Google Stitch", "React", "Dashboards"]
      },
      {
        title: "Sites La MEJ & EcoAir",
        emoji: "📱",
        kind: "Client",
        context: "Des visiteurs qui consultent surtout sur mobile, parfois en anglais.",
        approach: "Navigation simple, mise en page responsive, sélecteur de langue (EcoAir) et photothèque en fenêtre modale (La MEJ).",
        results: "Deux sites en ligne, agréables sur mobile comme sur ordinateur.",
        tags: ["Responsive", "i18n"],
        links: { demo: "https://lamej-cm.org" }
      },
      {
        title: "Ce portfolio",
        emoji: "✨",
        kind: "Projet personnel",
        context: "Un recruteur doit comprendre un profil en moins d’une minute.",
        approach: "Navigation par profils, couleur propre à chaque domaine, assistant conversationnel, version FR / EN et respect du mode « animations réduites ».",
        results: "Un parcours de découverte adapté à chaque visiteur.",
        tags: ["UX", "Motion", "Accessibilité"]
      }
    ]
  },
  devops: {
    intro: "Je rends mes applications reproductibles et prêtes pour la production : conteneurisation Docker, bases de données, reverse proxy, gestion des secrets et mise en ligne.",
    splineUrl: "https://prod.spline.design/fxAyUTjHYf1387zg/scene.splinecode",
    splineHint: "Scène 3D — du code au serveur.",
    tools: ["Docker Desktop", "GitHub Actions", "Vercel", "Netlify", "Supabase", "Cloudflare"],
    skills: [
      {
        name: "Docker & Docker Compose",
        level: 75,
        blurb: "Environnements multi-services"
      },
      {
        name: "Git & GitHub",
        level: 85,
        blurb: "Branches, revues, collaboration"
      },
      {
        name: "PostgreSQL / MariaDB",
        level: 75,
        blurb: "Modélisation & migrations"
      },
      {
        name: "Linux & ligne de commande",
        level: 70,
        blurb: "Shell, scripts, services"
      },
      {
        name: "Nginx / Caddy",
        level: 60,
        blurb: "Reverse proxy & HTTPS"
      },
      {
        name: "Vercel / Netlify",
        level: 80,
        blurb: "Déploiement de sites"
      },
      {
        name: "Supabase",
        level: 70,
        blurb: "Edge Functions, migrations"
      },
      {
        name: "Sécurité applicative",
        level: 70,
        blurb: "Secrets, CORS, rate limiting"
      }
    ],
    services: [
      {
        title: "Conteneurisation",
        desc: "Environnement Docker Compose reproductible pour toute une équipe."
      },
      {
        title: "Mise en ligne",
        desc: "Déploiement, nom de domaine et HTTPS."
      },
      {
        title: "Bases de données",
        desc: "Schéma, migrations et sauvegardes PostgreSQL / MariaDB."
      },
      {
        title: "Sécurisation",
        desc: "Gestion des secrets, CORS et limitation de débit."
      }
    ],
    projects: [
      {
        title: "ONE4ALL~connect — Infrastructure",
        emoji: "🐳",
        kind: "Projet personnel IAI",
        context: "Une plateforme de transport composée de nombreux services : API Symfony, base géospatiale, temps réel, cache.",
        approach: "Docker Compose : PostgreSQL + PostGIS, Redis, hub Mercure, PHP-FPM 8.3, reverse proxy Nginx + Caddy.",
        results: "Environnement complet lancé avec une seule commande, identique sur chaque poste.",
        tags: ["Docker", "PostgreSQL", "Caddy"]
      },
      {
        title: "AZ PULSE — Architecture de services",
        emoji: "🧩",
        kind: "Stage AZ Corporation · L3",
        context: "Système d'information interne d'AZ Corporation réunissant plusieurs modules et un service IA séparé.",
        approach: "Conteneurs pour PostgreSQL, Redis, Mercure, n8n et le service IA FastAPI, avec une configuration de production distincte et un guide de déploiement.",
        results: "Services indépendants et documentés, prêts pour un déploiement sur serveur.",
        tags: ["Docker", "FastAPI", "n8n"]
      },
      {
        title: "Ce portfolio",
        emoji: "🚀",
        kind: "Projet personnel",
        context: "Un site personnel avec un assistant IA qui ne doit jamais exposer de clé secrète.",
        approach: "Front sur Vercel, assistant sur Supabase Edge Functions, migrations SQL, secrets côté serveur, CORS et limitation de débit.",
        results: "Clés API protégées et assistant protégé contre les abus.",
        tags: ["Vercel", "Supabase", "Sécurité"]
      },
      {
        title: "Sites La MEJ & EcoAir",
        emoji: "🌍",
        kind: "Client",
        context: "Deux organisations camerounaises sans présence web.",
        approach: "Build de production Vite, mise en ligne et configuration des noms de domaine.",
        results: "Deux sites en ligne : lamej-cm.org et ecoair-cm.org.",
        tags: ["Vite", "Déploiement", "DNS"],
        links: { demo: "https://ecoair-cm.org" }
      }
    ]
  },
  ai: {
    intro: "J'intègre l'intelligence artificielle dans des applications réelles : assistants conversationnels, agents spécialisés et automatisations n8n, toujours encadrés par les règles métier.",
    splineUrl: "https://prod.spline.design/fxAyUTjHYf1387zg/scene.splinecode",
    splineHint: "Scène 3D interactive — explorez l'automatisation.",
    tools: ["n8n", "Claude", "ChatGPT", "Gemini", "Google AI Studio", "GitHub Copilot", "Make", "Zapier"],
    skills: [
      {
        name: "n8n",
        level: 80,
        blurb: "Workflows & webhooks"
      },
      {
        name: "Intégration de LLM",
        level: 78,
        blurb: "Gemini, OpenAI"
      },
      {
        name: "Prompt engineering",
        level: 80,
        blurb: "Consignes & sorties JSON"
      },
      {
        name: "Python / FastAPI",
        level: 70,
        blurb: "Services IA"
      },
      {
        name: "Agents spécialisés",
        level: 70,
        blurb: "Analyse, documents, projets"
      },
      {
        name: "APIs REST & webhooks",
        level: 85,
        blurb: "Interconnexion"
      },
      {
        name: "Streaming",
        level: 70,
        blurb: "Réponses progressives (SSE)"
      }
    ],
    services: [
      {
        title: "Workflows n8n",
        desc: "Automatisation de tâches répétitives : alertes, synchronisation, relances."
      },
      {
        title: "Assistants IA",
        desc: "Assistants connectés à vos données et à vos règles métier."
      },
      {
        title: "Intégration dans vos apps",
        desc: "Ajout de fonctions IA dans une application web existante."
      },
      {
        title: "Conseil",
        desc: "Repérer les tâches qui gagneraient à être automatisées."
      }
    ],
    projects: [
      {
        title: "AZ PULSE — AI Workspace",
        emoji: "🧠",
        kind: "Stage AZ Corporation · L3",
        context: "Les responsables veulent des synthèses et des alertes sans fouiller chaque module.",
        approach: "Service Python FastAPI avec 5 agents spécialisés (conversation, analyse, documents, projets, stratégie), appelé par l'API Symfony dans la limite des droits de l'utilisateur.",
        results: "Chaîne Symfony → FastAPI fonctionnelle ; interface IA en cours de finalisation.",
        tags: ["FastAPI", "Python", "Agents"]
      },
      {
        title: "ONE4ALL~connect — Agents n8n",
        emoji: "🚌",
        kind: "Projet personnel IAI",
        context: "Un service de transport doit répondre aux voyageurs, anticiper les retards et recommander des trajets.",
        approach: "Agents n8n branchés sur le back-end Symfony : chatbot, prédiction de retards, recommandations, avec des règles de repli si l'IA est indisponible.",
        results: "13 services analysés et documentés pour l'intégration IA, avec un plan de branchement priorisé.",
        tags: ["n8n", "Symfony", "LLM"]
      },
      {
        title: "AZ ORIENTA — Conseiller d'orientation IA",
        emoji: "🧭",
        kind: "Stage AZ Corporation · DTS",
        context: "Après le quiz, l'élève a besoin d'explications personnalisées sur les parcours proposés.",
        approach: "Chat n8n alimenté par les réponses au quiz, données transmises de façon sécurisée (JWT) et historique des conversations.",
        results: "Un accompagnement personnalisé, disponible à tout moment.",
        tags: ["n8n", "Chat IA", "JWT"]
      },
      {
        title: "KODA — l'assistant de ce portfolio",
        emoji: "🤖",
        kind: "Projet personnel",
        context: "KODA, pour Keyssel's On-Demand Assistant. Les recruteurs ont peu de temps pour explorer un portfolio.",
        approach: "Gemini via une Supabase Edge Function : réponses en streaming, sorties JSON structurées, actions de navigation confirmées par le visiteur, limitation de débit et historique en base.",
        results: "Un assistant qui présente mon profil et guide le visiteur à toute heure.",
        tags: ["Gemini", "Supabase", "Streaming"]
      }
    ]
  },
};

export const TESTIMONIALS: Testimonial[] = [];

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Diplôme d'Ingénieur des Travaux Informatiques — Génie Logiciel (attestation)",
    org: "IAI Cameroun",
    year: "2026",
    emoji: "🎓",
    status: "obtained"
  },
  {
    title: "Licence en Informatique (attestation)",
    org: "IAI Cameroun",
    year: "2026",
    emoji: "🎓",
    status: "obtained"
  },
  {
    title: "DTS — Génie Logiciel",
    org: "IAI Cameroun",
    year: "2025",
    emoji: "📜",
    status: "obtained"
  },
  {
    title: "Google Cloud — Associate Cloud Engineer",
    org: "Google Cloud",
    year: "",
    emoji: "☁",
    status: "in_progress"
  },
  {
    title: "Google UX Design — Certificat professionnel",
    org: "Google · Coursera",
    year: "",
    emoji: "✦",
    status: "in_progress"
  },
  {
    title: "Meta Front-End Developer (React avancé)",
    org: "Meta · Coursera",
    year: "",
    emoji: "⚛",
    status: "in_progress"
  }
];

export const SOFT_SKILLS: SoftSkill[] = [
  {
    name: "Communication",
    desc: "Vulgariser le technique pour tous"
  },
  {
    name: "Autonomie",
    desc: "Devenir propriétaire de bout en bout"
  },
  {
    name: "Curiosité",
    desc: "Apprendre en continu, tous domaines"
  },
  {
    name: "Résolution de problèmes",
    desc: "Découper le complexe en actions simples"
  },
  {
    name: "Esprit d'équipe",
    desc: "Collaborer avec créatifs & ingénieurs"
  },
  {
    name: "Adaptabilité",
    desc: "Pivoter selon le besoin et le contexte"
  }
];

export const TIMELINE: TimelineItem[] = [
  {
    year: "2025 – 2026",
    title: "Stagiaire développeur full-stack",
    org: "AZ Corporation",
    desc: "Conception et développement d'AZ PULSE, système d'information interne. Attestation de diplôme d'Ingénieur des Travaux Informatiques et de Licence en informatique."
  },
  {
    year: "2025 – aujourd’hui",
    title: "Designer graphique freelance",
    org: "Freelance",
    desc: "Logos, chartes graphiques et visuels professionnels."
  },
  {
    year: "2024 – 2025",
    title: "Stagiaire développeur web",
    org: "AZ Corporation",
    desc: "Développement d'AZ ORIENTA AI, plateforme d'orientation. Obtention du DTS Génie Logiciel."
  },
  {
    year: "2024 – aujourd’hui",
    title: "Développeur web freelance",
    org: "Freelance",
    desc: "Sites sur mesure et solutions web pour La MEJ et EcoAir."
  },
  {
    year: "2023 – 2026",
    title: "Cycle Génie Logiciel",
    org: "IAI Cameroun",
    desc: "Formation d’ingénieur des travaux informatiques après un bac scientifique (2023) ; projet personnel ONE4ALL~connect mûri sur 3 ans."
  },
  {
    year: "2022",
    title: "Stage de vacances — maintenance informatique",
    org: "AZ Corporation",
    desc: "Première expérience en entreprise : diagnostic et entretien de postes."
  }
];

export const TOOLBOX: ToolGroup[] = [
  {
    title: "Développement",
    tools: ["VS Code", "Git", "GitHub", "Postman", "Docker Desktop", "Terminal (PowerShell / Bash)"]
  },
  {
    title: "Design & création",
    tools: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign", "Adobe Premiere Pro", "Canva"]
  },
  {
    title: "Bureautique",
    tools: ["Microsoft Word", "Microsoft Excel", "Microsoft PowerPoint", "Outlook", "Google Workspace"]
  },
  {
    title: "IA & productivité",
    tools: ["Claude", "ChatGPT", "Gemini", "GitHub Copilot", "NotebookLM", "Perplexity"]
  },
  {
    title: "Gestion de projet",
    tools: ["Jira", "Trello", "Notion", "GitHub Projects", "Slack", "Microsoft Teams"]
  }
];

/** Projects highlighted on the home page, referenced by domain and position in that domain's list. */
export const FEATURED_PROJECTS: { domain: DomainId; index: number }[] = [
  { domain: "dev", index: 0 },
  { domain: "dev", index: 1 },
  { domain: "dev", index: 2 },
  { domain: "dev", index: 3 },
  { domain: "dev", index: 4 },
  { domain: "ai", index: 3 }
];
