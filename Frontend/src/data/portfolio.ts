import {
  Home,
  User,
  Layers,
  Mail,
  Code2,
  Palette,
  PenTool,
  Wrench,
  Cloud,
  Cpu,
  type LucideIcon,
} from 'lucide-react';

export type TabId = 'home' | 'about' | 'profiles' | 'contact';
export type DomainId = 'dev' | 'design' | 'uiux' | 'maintenance' | 'cloud' | 'ai';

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
  links: {
    github: string;
    linkedin: string;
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
  year: string;
  emoji: string;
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
    label: "Développement Web",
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
    id: "maintenance",
    label: "Maintenance IT",
    short: "IT",
    icon: Wrench,
    accent: "from-amber-400 via-orange-400 to-red-400",
    glow: "rgba(251,191,36,0.45)",
    chip: "#fbbf24",
    tagline: "Vos outils, toujours opérationnels",
    portraitPos: "float-br",
    heroTitle1: "IT & REPAIR",
    heroTitle2: "SERVICES"
  },
  {
    id: "cloud",
    label: "Cloud",
    short: "Cloud",
    icon: Cloud,
    accent: "from-sky-400 via-blue-400 to-indigo-400",
    glow: "rgba(56,189,248,0.45)",
    chip: "#38bdf8",
    tagline: "Certifié Google Cloud",
    portraitPos: "center",
    heroTitle1: "CLOUD",
    heroTitle2: "ENGINEERING"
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
  role: "Ingénieur des travaux informatiques dans le domaine du génie logiciel",
  portrait: "/keyssel.png",
  email: "Kymekeyss19@mail.com",
  phone: "+237 683106556",
  location: "Yaounde, Cameroun · Disponible en remote",
  bio: "Je conçois et je construis des produits numériques complets — du logo au déploiement cloud passant par le développement, l'UI/UX design la creation d'identite visuelle et la maintenance. Polyvalent, curieux et obsédé par le détail.",
  resume: "Un parcours hybride entre création visuelle et d'ingénierie. Je transforme des idées en produits réels, performants et utiles.",
  links: {
    github: "https://github.com/keyssel-ymele",
    linkedin: "https://www.linkedin.com/in/keyssel-ymele",
  },
  cvUrl: "/YMELE-KITIO-Keyssel-CV.pdf"
};

export const DOMAINS: Record<DomainId, DomainData> = {
  dev: {
    intro: "Développeur web junior freelance, je transforme des maquettes en applications rapides, accessibles et maintenables. Stack moderne, code propre, livrables réels.",
    splineUrl: "https://prod.spline.design/fxAyUTjHYf1387zg/scene.splinecode",
    splineHint: "Scène 3D interactive — glissez pour explorer.",
    skills: [
      {
        name: "HTML5 / CSS3 / Tailwind",
        level: 92,
        blurb: "Sémantique & responsive"
      },
      {
        name: "JavaScript (ES2023)",
        level: 88,
        blurb: "Vanilla & modules"
      },
      {
        name: "TypeScript",
        level: 82,
        blurb: "Typage strict"
      },
      {
        name: "React + Vite",
        level: 86,
        blurb: "Hooks, suspense"
      },
      {
        name: "Node.js / Express",
        level: 75,
        blurb: "APIs REST"
      },
      {
        name: "Supabase / PostgreSQL",
        level: 78,
        blurb: "Auth, RLS, edge functions"
      },
      {
        name: "Git / GitHub Actions",
        level: 80,
        blurb: "CI/CD de base"
      },
      {
        name: "Vercel / Netlify",
        level: 84,
        blurb: "Déploiement continu"
      }
    ],
    services: [
      {
        title: "Sites vitrines",
        desc: "Landing pages performantes, SEO de base."
      },
      {
        title: "Web apps",
        desc: "Dashboards & outils internes avec auth."
      },
      {
        title: "E-commerce",
        desc: "Boutiques Stripe + gestion de stock."
      },
      {
        title: "Refonte",
        desc: "Migration vers React/Vite, audit de perf."
      }
    ],
    projects: [
      {
        title: "Nova Shop",
        emoji: "🛒",
        context: "Boutique en ligne locale avec panier instable et aucun paiement intégré.",
        approach: "React + Supabase + Stripe, state temps réel, tests e2e Playwright.",
        results: "+40 % de conversion, panier 0 bug, déploiement en 3 semaines.",
        tags: [
          "React",
          "Supabase",
          "Stripe"
        ]
      },
      {
        title: "TaskFlow",
        emoji: "✓",
        context: "Équipe dispersée, suivi des tâches sur Excel, pertes de données.",
        approach: "App React + Node + WebSocket, sync temps réel, rôles utilisateurs.",
        results: "6 équipes onboardées, -70 % de tâches perdues, uptime 99,5 %.",
        tags: [
          "React",
          "Node",
          "WebSocket"
        ]
      },
      {
        title: "Portfolio CMS",
        emoji: "🎨",
        context: "Créatifs sans solution simple pour publier leurs œuvres.",
        approach: "Vite + Supabase, éditeur visuel drag & drop, RLS par utilisateur.",
        results: "15 créatifs actifs, mise en ligne en 10 min par portfolio.",
        tags: [
          "Vite",
          "Supabase"
        ]
      },
      {
        title: "DevBlog",
        emoji: "✍",
        context: "Blog technique lent, sans recherche, SEO faible.",
        approach: "React + PostgreSQL, recherche full-text, flux RSS, MDX.",
        results: "Temps de chargement /3, +60 % de trafic organique en 2 mois.",
        tags: [
          "React",
          "PostgreSQL"
        ]
      }
    ]
  },
  design: {
    intro: "Designer graphique, je donne vie aux marques : identité visuelle, logo, charte graphique, déclinaisons print & digital. Créatif, rigoureux, sensible à la typographie.",
    splineUrl: "https://prod.spline.design/fxAyUTjHYf1387zg/scene.splinecode",
    splineHint: "Mascotte 3D — cliquez pour interagir.",
    skills: [
      {
        name: "Identité visuelle",
        level: 90,
        blurb: "Logo + charte complète"
      },
      {
        name: "Branding",
        level: 88,
        blurb: "Plateforme de marque"
      },
      {
        name: "Logo design",
        level: 89,
        blurb: "Vectoriel & déclinable"
      },
      {
        name: "Typographie",
        level: 84,
        blurb: "Pairing & hiérarchie"
      },
      {
        name: "Illustration",
        level: 80,
        blurb: "Flat & éditorial"
      },
      {
        name: "Print / Packaging",
        level: 76,
        blurb: "Mise en page & BAT"
      },
      {
        name: "Adobe Illustrator",
        level: 91,
        blurb: "Logo & vecteurs"
      },
      {
        name: "Photoshop / InDesign",
        level: 85,
        blurb: "Retouche & print"
      }
    ],
    services: [
      {
        title: "Charte graphique",
        desc: "Logo, couleurs, typographies, règles d'usage."
      },
      {
        title: "Branding complet",
        desc: "Naming, plateforme, territoire de marque."
      },
      {
        title: "Déclinaisons",
        desc: "Cartes, flyers, réseaux sociaux, packaging."
      },
      {
        title: "Refonte de logo",
        desc: "Modernisation tout en gardant l'ADN."
      }
    ],
    projects: [
      {
        title: "Maison Baobab",
        emoji: "🌳",
        context: "Marque de mode africaine sans identité forte, logo daté.",
        approach: "Recherche, naming, logo vectoriel, charte complète, déclinaisons print.",
        results: "Identité déployée sur 6 supports, +35 % d'engagement Instagram.",
        tags: [
          "Branding",
          "Logo",
          "Print"
        ]
      },
      {
        title: "Café Lumen",
        emoji: "☕",
        context: "Torréfacteur bio sans packaging cohérent.",
        approach: "Logo, palette, packaging, illustrations, BAT impression.",
        results: "3 références lancées, marge +20 %, visibilité locale doublée.",
        tags: [
          "Logo",
          "Packaging"
        ]
      },
      {
        title: "Festival Téranga",
        emoji: "🎪",
        context: "Festival culturel sans affiche forte, identité éclatée.",
        approach: "Direction artistique, affiche, identité événementielle, signalétique.",
        results: "5 000 visiteurs, identité reconnue, reconduite 2 années.",
        tags: [
          "Affiche",
          "Print"
        ]
      },
      {
        title: "Studio Ndaax",
        emoji: "✦",
        context: "Agence créative en lancement, besoin d'un nom et d'une marque.",
        approach: "Naming, plateforme de marque, logo, charte, templates.",
        results: "Lancement en 1 mois, 4 clients signés dès le premier trimestre.",
        tags: [
          "Naming",
          "Branding"
        ]
      }
    ]
  },
  uiux: {
    intro: "UX/UI designer, je conçois des interfaces claires et des parcours fluides. De la recherche utilisateur au prototype interactif, en passant par le design system.",
    splineUrl: "https://prod.spline.design/fxAyUTjHYf1387zg/scene.splinecode",
    splineHint: "Scène 3D — manipulez la composition.",
    skills: [
      {
        name: "Design thinking",
        level: 88,
        blurb: "Recherche & ideation"
      },
      {
        name: "Wireframing",
        level: 90,
        blurb: "Low & high fidelity"
      },
      {
        name: "Prototypage",
        level: 86,
        blurb: "Figma interactive"
      },
      {
        name: "Design systems",
        level: 84,
        blurb: "Tokens & composants"
      },
      {
        name: "Accessibilité (a11y)",
        level: 80,
        blurb: "WCAG 2.1"
      },
      {
        name: "Micro-interactions",
        level: 82,
        blurb: "Motion & feedback"
      },
      {
        name: "Figma",
        level: 93,
        blurb: "Auto-layout, variants"
      },
      {
        name: "Recherche utilisateur",
        level: 78,
        blurb: "Interviews & tests"
      }
    ],
    services: [
      {
        title: "Audit UX",
        desc: "Diagnostic d'utilisabilité + recommandations."
      },
      {
        title: "Maquettes",
        desc: "Wireframes & UI haute fidélité sur Figma."
      },
      {
        title: "Design system",
        desc: "Bibliothèque de composants & tokens."
      },
      {
        title: "Prototype",
        desc: "Démo cliquable pour validation client."
      }
    ],
    projects: [
      {
        title: "BankApp",
        emoji: "🏦",
        context: "App bancaire avec parcours confus et forte abandon.",
        approach: "Recherche utilisateurs, wireframes, prototype Figma, tests.",
        results: "+40 % de rétention, -25 % de tickets support, NPS +18.",
        tags: [
          "UX",
          "Figma"
        ]
      },
      {
        title: "MediCare",
        emoji: "🩺",
        context: "Téléconsultation complexe, patients perdus.",
        approach: "Parcours patient simplifié, UI, prototype interactif, a11y.",
        results: "Onboarding en 3 étapes, satisfaction 4,7/5, adoption +55 %.",
        tags: [
          "UI",
          "Prototype"
        ]
      },
      {
        title: "Orbit DS",
        emoji: "🪐",
        context: "Produit SaaS sans cohérence visuelle entre équipes.",
        approach: "Design system Figma, tokens, 60+ composants, documentation.",
        results: "Vélocité design x2, cohérence 100 %, 3 équipes alignées.",
        tags: [
          "Design System"
        ]
      },
      {
        title: "FreshFood",
        emoji: "🥗",
        context: "App de livraison, onboarding trop long.",
        approach: "Refonte UX, micro-interactions, motion design, tests A/B.",
        results: "Onboarding -60 % de temps, +30 % de complétion.",
        tags: [
          "UX",
          "Motion"
        ]
      }
    ]
  },
  maintenance: {
    intro: "Technicien IT polyvalent, j'assure la maintenance préventive et corrective, la vente et l'installation de logiciels, et le support matériel. Réactif et pédagogue.",
    splineUrl: "https://prod.spline.design/fxAyUTjHYf1387zg/scene.splinecode",
    splineHint: "Robot 3D — votre assistant maintenance.",
    skills: [
      {
        name: "Maintenance préventive",
        level: 87,
        blurb: "Plan & audits"
      },
      {
        name: "Maintenance corrective",
        level: 85,
        blurb: "Diagnostic & réparation"
      },
      {
        name: "Vente de logiciels",
        level: 80,
        blurb: "Conseil & licences"
      },
      {
        name: "Installation & déploiement",
        level: 84,
        blurb: "Postes & serveurs"
      },
      {
        name: "Support utilisateur",
        level: 89,
        blurb: "Hotline & remote"
      },
      {
        name: "Réseaux (LAN/Wi-Fi)",
        level: 78,
        blurb: "Câblage & config"
      },
      {
        name: "Windows / Linux",
        level: 82,
        blurb: "Postes & serveurs"
      },
      {
        name: "Sauvegarde & sécurité",
        level: 76,
        blurb: "Backup & antivirus"
      }
    ],
    services: [
      {
        title: "Maintenance préventive",
        desc: "Contrats, audits, mises à jour planifiées."
      },
      {
        title: "Dépannage",
        desc: "Intervention sur site ou à distance."
      },
      {
        title: "Vente de logiciels",
        desc: "Conseil, licences, installation."
      },
      {
        title: "Sécurité & backup",
        desc: "Antivirus, sauvegardes, restauration."
      }
    ],
    projects: [
      {
        title: "Clinique Nord",
        emoji: "🏥",
        context: "25 postes vieillissants, pannes fréquentes, données non sauvegardées.",
        approach: "Audit, plan de maintenance, serveur de backups, déploiement antivirus.",
        results: "Pannes -80 %, 0 perte de données, SLA respecté sur 12 mois.",
        tags: [
          "Maintenance",
          "Backup"
        ]
      },
      {
        title: "École Tech",
        emoji: "🏫",
        context: "40 postes à déployer, réseau Wi-Fi instable.",
        approach: "Déploiement image, réseau Wi-Fi mesh, configuration centralisée.",
        results: "40 postes en 3 jours, Wi-Fi couverture 100 %, 0 ticket critique.",
        tags: [
          "Réseau",
          "Déploiement"
        ]
      },
      {
        title: "Boutique SaaS",
        emoji: "📦",
        context: "Revente de licences sans support structuré.",
        approach: "Catalogue, onboarding clients, hotline, suivi des incidents.",
        results: "100+ clients accompagnés, satisfaction 4,8/5, churn -15 %.",
        tags: [
          "Vente",
          "Support"
        ]
      },
      {
        title: "Plan de prévention",
        emoji: "🛡",
        context: "PME sans visibilité sur ses risques IT.",
        approach: "Audit complet, cartographie, planning annuel, KPIs.",
        results: "Risque critique -60 %, 0 incident majeur sur 1 an.",
        tags: [
          "Audit",
          "Préventive"
        ]
      }
    ]
  },
  cloud: {
    intro: "Certifié Google Cloud, j'aide les PME à migrer et optimiser leurs infrastructures : Compute, Storage, IAM, déploiements serverless et observabilité de base.",
    splineUrl: "https://prod.spline.design/fxAyUTjHYf1387zg/scene.splinecode",
    splineHint: "Scène 3D — nuages & data.",
    skills: [
      {
        name: "Google Cloud (GCP)",
        level: 83,
        blurb: "Certifié"
      },
      {
        name: "Compute Engine",
        level: 80,
        blurb: "VMs & scaling"
      },
      {
        name: "Cloud Run",
        level: 84,
        blurb: "Serverless containers"
      },
      {
        name: "Cloud Storage / BigQuery",
        level: 76,
        blurb: "Data & analytics"
      },
      {
        name: "IAM & sécurité",
        level: 82,
        blurb: "Least privilege"
      },
      {
        name: "Cloud Functions",
        level: 78,
        blurb: "Événements serverless"
      },
      {
        name: "Networking (VPC)",
        level: 74,
        blurb: "Firewalls & routes"
      },
      {
        name: "CI/CD Cloud Build",
        level: 77,
        blurb: "Automatisation"
      }
    ],
    services: [
      {
        title: "Migration",
        desc: "De on-prem vers GCP, sans coupure."
      },
      {
        title: "Serverless",
        desc: "Cloud Run + Functions, coût à l'usage."
      },
      {
        title: "Sécurité IAM",
        desc: "Audit des droits, least privilege."
      },
      {
        title: "Observabilité",
        desc: "Logging, monitoring, alerting de base."
      }
    ],
    projects: [
      {
        title: "API Scale",
        emoji: "⚡",
        context: "API monolithique qui ne tenait pas la charge lors des pics.",
        approach: "Refonte en microservices, Cloud Run, autoscale, CI/CD Cloud Build.",
        results: "Autoscale 0→1000 req/s, coût -45 %, 0 downtime en 6 mois.",
        tags: [
          "Cloud Run",
          "Node"
        ]
      },
      {
        title: "Data Lake",
        emoji: "📊",
        context: "Données dispersées, analyses manuelles chronophages.",
        approach: "Pipeline Storage → BigQuery, dashboards Looker Studio.",
        results: "Reporting en temps réel, -80 % de temps d'analyse.",
        tags: [
          "BigQuery",
          "Storage"
        ]
      },
      {
        title: "Secure IAM",
        emoji: "🔐",
        context: "Droits excessifs, risques de sécurité sur GCP.",
        approach: "Audit IAM, refonte des rôles, least privilege, audits automatisés.",
        results: "Droits excessifs -60 %, 0 incident sécurité sur 1 an.",
        tags: [
          "IAM",
          "Sécurité"
        ]
      },
      {
        title: "Zero-Downtime",
        emoji: "☁",
        context: "Migration VM on-prem vers GCP sans interruption de service.",
        approach: "Stratégie blue-green, replication, tests de bascule, rollback.",
        results: "Migration 0 downtime, perf +30 %, coûts -20 %.",
        tags: [
          "Compute",
          "Migration"
        ]
      }
    ]
  },
  ai: {
    intro: "Spécialiste de l'intégration de l'intelligence artificielle et de l'automatisation de processus. Je conçois des workflows intelligents et connectés pour booster votre productivité et libérer du temps.",
    splineUrl: "https://prod.spline.design/fxAyUTjHYf1387zg/scene.splinecode",
    splineHint: "Scène 3D interactive — explorez l'automatisation.",
    skills: [
      {
        name: "Intégration IA (OpenAI, Anthropic)",
        level: 88,
        blurb: "APIs, RAG & Agents"
      },
      {
        name: "n8n / Make / Zapier",
        level: 90,
        blurb: "Workflows complexes & APIs"
      },
      {
        name: "Opal & Web Scraping",
        level: 82,
        blurb: "Extraction & automatisation locale"
      },
      {
        name: "LangChain / Flowise",
        level: 75,
        blurb: "Développement d'agents autonomes"
      },
      {
        name: "Python / Scripting",
        level: 80,
        blurb: "Automatisation & manipulation de données"
      },
      {
        name: "APIs REST & Webhooks",
        level: 86,
        blurb: "Intégration d'applications"
      },
      {
        name: "Bases de données vectorielles",
        level: 78,
        blurb: "Mémoire pour IAs (PGVector)"
      }
    ],
    services: [
      {
        title: "Workflows IA & n8n",
        desc: "Automatisation de vos tâches répétitives avec n8n, Make ou scripts."
      },
      {
        title: "Intégration de LLMs",
        desc: "Développement d'assistants intelligents connectés à vos bases de connaissances."
      },
      {
        title: "Automatisation métier",
        desc: "Synchronisation de données, alertes automatiques et gestion de leads."
      },
      {
        title: "Audit & Conseil IA",
        desc: "Analyse de vos processus pour identifier les opportunités d'automatisation."
      }
    ],
    projects: [
      {
        title: "Support Client RAG",
        emoji: "🤖",
        context: "Support client submergé de demandes répétitives, temps de réponse élevé.",
        approach: "Workflow n8n connecté à l'API OpenAI (GPT-4o) avec recherche sémantique FAQ.",
        results: "-65 % de tickets nécessitant une action humaine, réponse instantanée 24/7.",
        tags: [
          "n8n",
          "OpenAI",
          "RAG"
        ]
      },
      {
        title: "Générateur de Contenu",
        emoji: "✍",
        context: "Besoin de publier quotidiennement sur plusieurs plateformes sans y passer des heures.",
        approach: "Création d'un agent IA autonome avec n8n et Opal pour veiller sur le web, synthétiser et planifier.",
        results: "Présence en ligne doublée, gain de 10h de travail rédactionnel par semaine.",
        tags: [
          "Opal",
          "n8n",
          "OpenAI"
        ]
      },
      {
        title: "CRM Automation",
        emoji: "⚙",
        context: "Saisie manuelle des factures et clients entre Stripe, Airtable et HubSpot.",
        approach: "Workflow Make + Webhooks gérant les transactions et les erreurs en temps réel.",
        results: "0 erreur de saisie, traitement instantané, gain de 5h administratives par semaine.",
        tags: [
          "Make",
          "HubSpot"
        ]
      },
      {
        title: "Scraper de Leads",
        emoji: "⚡",
        context: "Prospection commerciale fastidieuse à partir de listes de sites web.",
        approach: "Script Python + scraper Opal avec enrichissement automatique via Claude API.",
        results: "Base de données de 500 leads qualifiés par jour avec emails vérifiés.",
        tags: [
          "Opal",
          "Python",
          "Claude API"
        ]
      }
    ]
  }
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Keyssel a transformé notre boutique en ligne. Réactif, créatif et professionnel du début à la fin.",
    author: "Awa Diop",
    role: "Gérante, Maison Baobab",
    avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200"
  },
  {
    quote: "Un profil rare : à la fois créatif et rigoureux sur la technique. Notre app n'a jamais été aussi stable.",
    author: "Mamadou Sow",
    role: "CTO, Nova Shop",
    avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200"
  },
  {
    quote: "Le design system livré a divisé par deux notre temps de production. Bluffant.",
    author: "Sarah Lopez",
    role: "Product Manager, Orbit",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200"
  },
  {
    quote: "Maintenance impeccable, interventions rapides, zéro panne depuis 12 mois. Je recommande sans hésiter.",
    author: "Dr. Cheikh Fall",
    role: "Directeur, Clinique Nord",
    avatar: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=200"
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Google Cloud Associate Engineer",
    org: "Google Cloud",
    year: "2024",
    emoji: "☁"
  },
  {
    title: "Licence en Informatique",
    org: "Université Numérique",
    year: "2022",
    emoji: "🎓"
  },
  {
    title: "Certification UX Design",
    org: "Google Career Certificates",
    year: "2023",
    emoji: "✦"
  },
  {
    title: "Formation React Avancée",
    org: "Meta",
    year: "2023",
    emoji: "⚛"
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
    year: "2024",
    title: "Cloud Engineer",
    org: "Freelance",
    desc: "Migration et optimisation d'infrastructures GCP pour PME."
  },
  {
    year: "2023",
    title: "Designer UX / Développeur",
    org: "Studio Ndaax",
    desc: "Branding, UI/UX et développement front pour des marques locales."
  },
  {
    year: "2022",
    title: "Designer Graphique",
    org: "Freelance",
    desc: "Identités visuelles et déclinaisons print pour entrepreneurs."
  },
  {
    year: "2021",
    title: "Technicien IT",
    org: "Clinique Nord",
    desc: "Maintenance préventive, déploiement et support utilisateur."
  }
];
