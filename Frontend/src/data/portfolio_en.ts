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
    label: "Home",
    short: "Home",
    icon: Home
  },
  {
    id: "about",
    label: "About",
    short: "About",
    icon: User
  },
  {
    id: "profiles",
    label: "Profiles",
    short: "Profiles",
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
    label: "Web Development",
    short: "Dev",
    icon: Code2,
    accent: "from-emerald-400 via-teal-400 to-cyan-400",
    glow: "rgba(52,211,153,0.45)",
    chip: "#34d399",
    tagline: "From pixel to deployment",
    portraitPos: "right",
    heroTitle1: "FULLSTACK WEB",
    heroTitle2: "DEVELOPER"
  },
  {
    id: "design",
    label: "Graphic Design",
    short: "Design",
    icon: Palette,
    accent: "from-pink-400 via-rose-400 to-orange-300",
    glow: "rgba(244,114,182,0.45)",
    chip: "#f472b6",
    tagline: "Brands that leave a mark",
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
    tagline: "Experience above all",
    portraitPos: "left",
    heroTitle1: "UI & UX",
    heroTitle2: "EXPERIENCE"
  },
  {
    id: "maintenance",
    label: "IT Maintenance",
    short: "IT",
    icon: Wrench,
    accent: "from-amber-400 via-orange-400 to-red-400",
    glow: "rgba(251,191,36,0.45)",
    chip: "#fbbf24",
    tagline: "Your tools, always operational",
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
    tagline: "Google Cloud Certified",
    portraitPos: "center",
    heroTitle1: "CLOUD",
    heroTitle2: "ENGINEERING"
  },
  {
    id: "ai",
    label: "AI & Automation",
    short: "AI & Auto",
    icon: Cpu,
    accent: "from-purple-400 via-indigo-400 to-cyan-400",
    glow: "rgba(168,85,247,0.45)",
    chip: "#a855f7",
    tagline: "Smart and connected workflows",
    portraitPos: "float-tl",
    heroTitle1: "AI & ",
    heroTitle2: "PROCESS AUTOMATION"
  }
];

export const PROFILE: Profile = {
  name: "Keyssel YMELE",
  firstName: "Keyssel",
  lastName: "YMELE",
  role: "IT Engineer in the field of Software Engineering",
  portrait: "/keyssel.png",
  email: "hello@keysselymele.studio",
  phone: "+237 683106556",
  location: "Yaoundé, Cameroon · Available for remote work",
  bio: "I design and build complete digital products — from logo to cloud deployment. Versatile, curious, and detail-obsessed.",
  resume: "A hybrid path between visual creation and engineering. I transform ideas into real, high-performance, and useful products.",
  links: {
    github: "https://github.com/keyssel-ymele",
    linkedin: "https://www.linkedin.com/in/keyssel-ymele",
  },
  cvUrl: "/YMELE-KITIO-Keyssel-CV.pdf"
};

export const DOMAINS: Record<DomainId, DomainData> = {
  dev: {
    intro: "Freelance junior web developer, I transform mockups into fast, accessible, and maintainable applications. Modern stack, clean code, real deliverables.",
    splineUrl: "https://prod.spline.design/fxAyUTjHYf1387zg/scene.splinecode",
    splineHint: "Interactive 3D scene — drag to explore.",
    skills: [
      {
        name: "HTML5 / CSS3 / Tailwind",
        level: 92,
        blurb: "Semantic & responsive"
      },
      {
        name: "JavaScript (ES2023)",
        level: 88,
        blurb: "Vanilla & modules"
      },
      {
        name: "TypeScript",
        level: 82,
        blurb: "Strict typing"
      },
      {
        name: "React + Vite",
        level: 86,
        blurb: "Hooks, suspense"
      },
      {
        name: "Node.js / Express",
        level: 75,
        blurb: "REST APIs"
      },
      {
        name: "Supabase / PostgreSQL",
        level: 78,
        blurb: "Auth, RLS, edge functions"
      },
      {
        name: "Git / GitHub Actions",
        level: 80,
        blurb: "Basic CI/CD"
      },
      {
        name: "Vercel / Netlify",
        level: 84,
        blurb: "Continuous deployment"
      }
    ],
    services: [
      {
        title: "Showcase Websites",
        desc: "High-performance landing pages, basic SEO."
      },
      {
        title: "Web Apps",
        desc: "Dashboards & internal tools with auth."
      },
      {
        title: "E-commerce",
        desc: "Stripe stores + inventory management."
      },
      {
        title: "Redesign",
        desc: "Migration to React/Vite, performance audit."
      }
    ],
    projects: [
      {
        title: "Nova Shop",
        emoji: "🛒",
        context: "Local online store with unstable cart and no integrated payment.",
        approach: "React + Supabase + Stripe, real-time state, Playwright e2e tests.",
        results: "+40% conversion rate, 0-bug cart, deployed in 3 weeks.",
        tags: [
          "React",
          "Supabase",
          "Stripe"
        ]
      },
      {
        title: "TaskFlow",
        emoji: "✓",
        context: "Dispersed team, task tracking on Excel, data loss.",
        approach: "React + Node + WebSocket app, real-time sync, user roles.",
        results: "6 teams onboarded, -70% lost tasks, 99.5% uptime.",
        tags: [
          "React",
          "Node",
          "WebSocket"
        ]
      },
      {
        title: "Portfolio CMS",
        emoji: "🎨",
        context: "Creatives with no simple solution to publish their work.",
        approach: "Vite + Supabase, visual drag & drop editor, RLS per user.",
        results: "15 active creatives, live in 10 min per portfolio.",
        tags: [
          "Vite",
          "Supabase"
        ]
      },
      {
        title: "DevBlog",
        emoji: "✍",
        context: "Slow technical blog, no search, weak SEO.",
        approach: "React + PostgreSQL, full-text search, RSS feed, MDX.",
        results: "Load time divided by 3, +60% organic traffic in 2 months.",
        tags: [
          "React",
          "PostgreSQL"
        ]
      }
    ]
  },
  design: {
    intro: "Graphic designer, I bring brands to life: visual identity, logo, brand guidelines, print & digital materials. Creative, rigorous, typography-sensitive.",
    splineUrl: "https://prod.spline.design/fxAyUTjHYf1387zg/scene.splinecode",
    splineHint: "3D mascot — click to interact.",
    skills: [
      {
        name: "Visual Identity",
        level: 90,
        blurb: "Logo + complete guidelines"
      },
      {
        name: "Branding",
        level: 88,
        blurb: "Brand platform"
      },
      {
        name: "Logo Design",
        level: 89,
        blurb: "Vectorial & declinable"
      },
      {
        name: "Typography",
        level: 84,
        blurb: "Pairing & hierarchy"
      },
      {
        name: "Illustration",
        level: 80,
        blurb: "Flat & editorial"
      },
      {
        name: "Print / Packaging",
        level: 76,
        blurb: "Layout & press proof"
      },
      {
        name: "Adobe Illustrator",
        level: 91,
        blurb: "Logo & vectors"
      },
      {
        name: "Photoshop / InDesign",
        level: 85,
        blurb: "Retouching & print"
      }
    ],
    services: [
      {
        title: "Brand Guidelines",
        desc: "Logo, colors, typography, usage rules."
      },
      {
        title: "Full Branding",
        desc: "Naming, platform, brand universe."
      },
      {
        title: "Collaterals",
        desc: "Cards, flyers, social media, packaging."
      },
      {
        title: "Logo Redesign",
        desc: "Modernization while keeping the DNA."
      }
    ],
    projects: [
      {
        title: "Maison Baobab",
        emoji: "🌳",
        context: "African fashion brand with no strong identity, outdated logo.",
        approach: "Research, naming, vector logo, full guidelines, print collaterals.",
        results: "Identity deployed on 6 channels, +35% Instagram engagement.",
        tags: [
          "Branding",
          "Logo",
          "Print"
        ]
      },
      {
        title: "Café Lumen",
        emoji: "☕",
        context: "Organic coffee roaster with no cohesive packaging.",
        approach: "Logo, palette, packaging, illustrations, print proof.",
        results: "3 lines launched, +20% margin, local visibility doubled.",
        tags: [
          "Logo",
          "Packaging"
        ]
      },
      {
        title: "Festival Teranga",
        emoji: "🎪",
        context: "Cultural festival with no strong poster, scattered identity.",
        approach: "Art direction, poster, event identity, signage.",
        results: "5,000 visitors, recognized identity, renewed for 2 years.",
        tags: [
          "Poster",
          "Print"
        ]
      },
      {
        title: "Studio Ndaax",
        emoji: "✦",
        context: "Creative agency launching, in need of a name and a brand.",
        approach: "Naming, brand platform, logo, guidelines, templates.",
        results: "Launched in 1 month, 4 clients signed in the first quarter.",
        tags: [
          "Naming",
          "Branding"
        ]
      }
    ]
  },
  uiux: {
    intro: "UX/UI designer, I design clear interfaces and fluid user journeys. From user research to interactive prototype, through the design system.",
    splineUrl: "https://prod.spline.design/fxAyUTjHYf1387zg/scene.splinecode",
    splineHint: "3D scene — manipulate the composition.",
    skills: [
      {
        name: "Design Thinking",
        level: 88,
        blurb: "Research & ideation"
      },
      {
        name: "Wireframing",
        level: 90,
        blurb: "Low & high fidelity"
      },
      {
        name: "Prototyping",
        level: 86,
        blurb: "Interactive Figma"
      },
      {
        name: "Design Systems",
        level: 84,
        blurb: "Tokens & components"
      },
      {
        name: "Accessibility (a11y)",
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
        name: "User Research",
        level: 78,
        blurb: "Interviews & tests"
      }
    ],
    services: [
      {
        title: "UX Audit",
        desc: "Usability diagnostic + recommendations."
      },
      {
        title: "UI/UX Design",
        desc: "Wireframes & high-fidelity UI on Figma."
      },
      {
        title: "Design System",
        desc: "Component library & tokens."
      },
      {
        title: "Prototyping",
        desc: "Clickable demo for client validation."
      }
    ],
    projects: [
      {
        title: "BankApp",
        emoji: "🏦",
        context: "Banking app with confusing user flows and high abandonment rate.",
        approach: "User research, wireframes, Figma prototype, testing.",
        results: "+40% retention, -25% support tickets, NPS +18.",
        tags: [
          "UX",
          "Figma"
        ]
      },
      {
        title: "MediCare",
        emoji: "🩺",
        context: "Complex teleconsultation, patients getting lost.",
        approach: "Simplified patient journey, UI, interactive prototype, a11y.",
        results: "Onboarding in 3 steps, 4.7/5 satisfaction, +55% adoption.",
        tags: [
          "UI",
          "Prototype"
        ]
      },
      {
        title: "Orbit DS",
        emoji: "🪐",
        context: "SaaS product with no visual consistency between teams.",
        approach: "Figma design system, tokens, 60+ components, documentation.",
        results: "Design velocity doubled, 100% consistency, 3 teams aligned.",
        tags: [
          "Design System"
        ]
      },
      {
        title: "FreshFood",
        emoji: "🥗",
        context: "Delivery app, too long onboarding.",
        approach: "UX redesign, micro-interactions, motion design, A/B testing.",
        results: "Onboarding time reduced by 60%, +30% completion rate.",
        tags: [
          "UX",
          "Motion"
        ]
      }
    ]
  },
  maintenance: {
    intro: "Versatile IT technician, I provide preventive and corrective maintenance, software sales & installation, and hardware support. Responsive and educational.",
    splineUrl: "https://prod.spline.design/fxAyUTjHYf1387zg/scene.splinecode",
    splineHint: "3D robot — your maintenance assistant.",
    skills: [
      {
        name: "Preventive Maintenance",
        level: 87,
        blurb: "Planning & audits"
      },
      {
        name: "Corrective Maintenance",
        level: 85,
        blurb: "Diagnosis & repair"
      },
      {
        name: "Software Sales",
        level: 80,
        blurb: "Consultancy & licensing"
      },
      {
        name: "Installation & Deployment",
        level: 84,
        blurb: "Workstations & servers"
      },
      {
        name: "User Support",
        level: 89,
        blurb: "Helpdesk & remote"
      },
      {
        name: "Networking (LAN/Wi-Fi)",
        level: 78,
        blurb: "Cabling & config"
      },
      {
        name: "Windows / Linux",
        level: 82,
        blurb: "Workstations & servers"
      },
      {
        name: "Backup & Security",
        level: 76,
        blurb: "Backup & antivirus"
      }
    ],
    services: [
      {
        title: "Preventive Maintenance",
        desc: "Contracts, audits, scheduled updates."
      },
      {
        title: "Troubleshooting",
        desc: "On-site or remote intervention."
      },
      {
        title: "Software Sales",
        desc: "Advice, licensing, installation."
      },
      {
        title: "Security & Backup",
        desc: "Antivirus, backups, restoration."
      }
    ],
    projects: [
      {
        title: "Clinique Nord",
        emoji: "🏥",
        context: "25 aging workstations, frequent crashes, unsaved data.",
        approach: "Audit, maintenance plan, backup server, antivirus deployment.",
        results: "Crashes reduced by 80%, zero data loss, SLA met over 12 months.",
        tags: [
          "Maintenance",
          "Backup"
        ]
      },
      {
        title: "Ecole Tech",
        emoji: "🏫",
        context: "40 workstations to deploy, unstable Wi-Fi network.",
        approach: "Image deployment, Wi-Fi mesh network, centralized configuration.",
        results: "40 workstations in 3 days, 100% Wi-Fi coverage, 0 critical tickets.",
        tags: [
          "Network",
          "Deployment"
        ]
      },
      {
        title: "Boutique SaaS",
        emoji: "📦",
        context: "License resale with no structured support.",
        approach: "Catalog, client onboarding, hotline, incident tracking.",
        results: "100+ clients supported, 4.8/5 satisfaction, churn reduced by 15%.",
        tags: [
          "Sales",
          "Support"
        ]
      },
      {
        title: "Prevention Plan",
        emoji: "🛡",
        context: "SME with no visibility on IT risks.",
        approach: "Complete audit, mapping, annual planning, KPIs.",
        results: "Critical risks reduced by 60%, zero major incidents in 1 year.",
        tags: [
          "Audit",
          "Preventive"
        ]
      }
    ]
  },
  cloud: {
    intro: "Google Cloud certified, I help SMEs migrate and optimize their infrastructure: Compute, Storage, IAM, serverless deployments, and basic observability.",
    splineUrl: "https://prod.spline.design/fxAyUTjHYf1387zg/scene.splinecode",
    splineHint: "3D scene — clouds & data.",
    skills: [
      {
        name: "Google Cloud (GCP)",
        level: 83,
        blurb: "Certified"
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
        name: "IAM & Security",
        level: 82,
        blurb: "Least privilege"
      },
      {
        name: "Cloud Functions",
        level: 78,
        blurb: "Serverless events"
      },
      {
        name: "Networking (VPC)",
        level: 74,
        blurb: "Firewalls & routes"
      },
      {
        name: "CI/CD Cloud Build",
        level: 77,
        blurb: "Automation"
      }
    ],
    services: [
      {
        title: "Migration",
        desc: "From on-premise to GCP, without downtime."
      },
      {
        title: "Serverless",
        desc: "Cloud Run + Functions, pay-as-you-go."
      },
      {
        title: "IAM Security",
        desc: "Access rights audit, least privilege."
      },
      {
        title: "Observability",
        desc: "Basic logging, monitoring, alerting."
      }
    ],
    projects: [
      {
        title: "API Scale",
        emoji: "⚡",
        context: "Monolithic API that couldn't handle load during peaks.",
        approach: "Redesign into microservices, Cloud Run, autoscale, Cloud Build CI/CD.",
        results: "Autoscale from 0 to 1000 req/s, -45% cost, zero downtime in 6 months.",
        tags: [
          "Cloud Run",
          "Node"
        ]
      },
      {
        title: "Data Lake",
        emoji: "📊",
        context: "Scattered data, time-consuming manual analysis.",
        approach: "Storage to BigQuery pipeline, Looker Studio dashboards.",
        results: "Real-time reporting, -80% analysis time.",
        tags: [
          "BigQuery",
          "Storage"
        ]
      },
      {
        title: "Secure IAM",
        emoji: "🔐",
        context: "Excessive privileges, security risks on GCP.",
        approach: "IAM audit, roles redesign, least privilege, automated audits.",
        results: "Excessive rights reduced by 60%, zero security incidents in 1 year.",
        tags: [
          "IAM",
          "Security"
        ]
      },
      {
        title: "Zero-Downtime",
        emoji: "☁",
        context: "VM migration from on-prem to GCP without service interruption.",
        approach: "Blue-green strategy, replication, failover tests, rollback.",
        results: "0-downtime migration, +30% performance, -20% cost.",
        tags: [
          "Compute",
          "Migration"
        ]
      }
    ]
  },
  ai: {
    intro: "Specialist in artificial intelligence integration and process automation. I design smart and connected workflows to boost your productivity and free up time.",
    splineUrl: "https://prod.spline.design/fxAyUTjHYf1387zg/scene.splinecode",
    splineHint: "Interactive 3D scene — explore automation.",
    skills: [
      {
        name: "AI Integration (OpenAI, Anthropic)",
        level: 88,
        blurb: "APIs, RAG & Agents"
      },
      {
        name: "n8n / Make / Zapier",
        level: 90,
        blurb: "Complex workflows & APIs"
      },
      {
        name: "Opal & Web Scraping",
        level: 82,
        blurb: "Local extraction & automation"
      },
      {
        name: "LangChain / Flowise",
        level: 75,
        blurb: "Autonomous agent development"
      },
      {
        name: "Python / Scripting",
        level: 80,
        blurb: "Automation & data manipulation"
      },
      {
        name: "REST APIs & Webhooks",
        level: 86,
        blurb: "Applications integration"
      },
      {
        name: "Vector Databases",
        level: 78,
        blurb: "Memory for AIs (PGVector)"
      }
    ],
    services: [
      {
        title: "AI Workflows & n8n",
        desc: "Automation of repetitive tasks with n8n, Make, or custom scripts."
      },
      {
        title: "LLM Integration",
        desc: "Development of smart assistants connected to your knowledge bases."
      },
      {
        title: "Business Automation",
        desc: "Data synchronization, automated alerts, and lead management."
      },
      {
        title: "AI Audit & Consulting",
        desc: "Analysis of your processes to identify automation opportunities."
      }
    ],
    projects: [
      {
        title: "RAG Client Support",
        emoji: "🤖",
        context: "Client support overwhelmed by repetitive requests, high response time.",
        approach: "n8n workflow connected to OpenAI API (GPT-4o) with FAQ semantic search.",
        results: "-65% tickets requiring human action, instant 24/7 response.",
        tags: [
          "n8n",
          "OpenAI",
          "RAG"
        ]
      },
      {
        title: "Content Generator",
        emoji: "✍",
        context: "Need to publish daily on multiple platforms without spending hours.",
        approach: "Creation of an autonomous AI agent with n8n and Opal to monitor the web, synthesize and schedule.",
        results: "Online presence doubled, 10h of writing work saved per week.",
        tags: [
          "Opal",
          "n8n",
          "OpenAI"
        ]
      },
      {
        title: "CRM Automation",
        emoji: "⚙",
        context: "Manual entry of invoices and clients between Stripe, Airtable, and HubSpot.",
        approach: "Make + Webhooks workflow managing transactions and errors in real-time.",
        results: "0 data entry errors, instant processing, 5h administrative hours saved per week.",
        tags: [
          "Make",
          "HubSpot"
        ]
      },
      {
        title: "Leads Scraper",
        emoji: "⚡",
        context: "Tedious sales prospecting from website lists.",
        approach: "Python script + Opal scraper with automatic enrichment via Claude API.",
        results: "Database of 500 qualified leads per day with verified emails.",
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
    quote: "Keyssel transformed our online store. Responsive, creative, and professional from start to finish.",
    author: "Awa Diop",
    role: "Owner, Maison Baobab",
    avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200"
  },
  {
    quote: "A rare profile: both creative and rigorous on technology. Our app has never been so stable.",
    author: "Mamadou Sow",
    role: "CTO, Nova Shop",
    avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200"
  },
  {
    quote: "The delivered design system halved our production time. Stunning.",
    author: "Sarah Lopez",
    role: "Product Manager, Orbit",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200"
  },
  {
    quote: "Impeccable maintenance, quick interventions, zero breakdown in 12 months. I recommend without hesitation.",
    author: "Dr. Cheikh Fall",
    role: "Director, Clinique Nord",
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
    title: "Bachelor in Computer Science",
    org: "Digital University",
    year: "2022",
    emoji: "🎓"
  },
  {
    title: "UX Design Certification",
    org: "Google Career Certificates",
    year: "2023",
    emoji: "✦"
  },
  {
    title: "Advanced React Training",
    org: "Meta",
    year: "2023",
    emoji: "⚛"
  }
];

export const SOFT_SKILLS: SoftSkill[] = [
  {
    name: "Communication",
    desc: "Simplify the technical for everyone"
  },
  {
    name: "Autonomy",
    desc: "Take ownership from end to end"
  },
  {
    name: "Curiosity",
    desc: "Continuous learning across all domains"
  },
  {
    name: "Problem Solving",
    desc: "Break down complex into simple actions"
  },
  {
    name: "Team Spirit",
    desc: "Collaborate with creatives & engineers"
  },
  {
    name: "Adaptability",
    desc: "Pivot according to need and context"
  }
];

export const TIMELINE: TimelineItem[] = [
  {
    year: "2024",
    title: "Cloud Engineer",
    org: "Freelance",
    desc: "Migration and optimization of GCP infrastructures for SMEs."
  },
  {
    year: "2023",
    title: "UX Designer / Developer",
    org: "Studio Ndaax",
    desc: "Branding, UI/UX and front-end development for local brands."
  },
  {
    year: "2022",
    title: "Graphic Designer",
    org: "Freelance",
    desc: "Visual identities and print layouts for entrepreneurs."
  },
  {
    year: "2021",
    title: "IT Technician",
    org: "Clinique Nord",
    desc: "Preventive maintenance, deployment, and user support."
  }
];
