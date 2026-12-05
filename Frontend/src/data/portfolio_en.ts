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
    label: "Full-Stack Web Development",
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
    id: "devops",
    label: "DevOps & Deployment",
    short: "DevOps",
    icon: Server,
    accent: "from-sky-400 via-blue-400 to-indigo-400",
    glow: "rgba(56,189,248,0.45)",
    chip: "#38bdf8",
    tagline: "From local code to production",
    portraitPos: "center",
    heroTitle1: "DEVOPS &",
    heroTitle2: "DEPLOYMENT"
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
  role: "Software Engineering Graduate (IAI Cameroon) · Full-Stack Web Developer",
  portrait: "/keyssel.png",
  email: "kym-keyssel19@outlook.com",
  phone: "+237 683106556",
  location: "Yaounde, Cameroon · Available for remote work",
  bio: "Software engineering graduate from IAI Cameroon, I design and build complete web applications: Symfony APIs, React interfaces, databases, AI integrations and deployment. Curious, rigorous and driven by useful projects.",
  resume: "Three stints at AZ Corporation, a personal project matured over three years and two live client websites: I turn real needs into products that work.",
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
    intro: "Full-stack web developer, I build complete applications: REST APIs with Symfony, React interfaces, relational databases, authentication and role management.",
    splineUrl: "https://prod.spline.design/fxAyUTjHYf1387zg/scene.splinecode",
    splineHint: "Interactive 3D scene — drag to explore.",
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
        blurb: "Components, hooks, routing"
      },
      {
        name: "JavaScript / TypeScript",
        level: 80,
        blurb: "ES2023, typing"
      },
      {
        name: "Symfony / PHP 8",
        level: 80,
        blurb: "REST APIs, Doctrine ORM"
      },
      {
        name: "PostgreSQL / MariaDB",
        level: 75,
        blurb: "Modeling, PostGIS"
      },
      {
        name: "Authentication & roles",
        level: 78,
        blurb: "JWT, RBAC"
      },
      {
        name: "Git / GitHub",
        level: 85,
        blurb: "Versioning & collaboration"
      },
      {
        name: "Testing (PHPUnit, Vitest)",
        level: 60,
        blurb: "Code quality"
      }
    ],
    services: [
      {
        title: "Showcase websites",
        desc: "Fast, responsive, multilingual websites, live on your own domain."
      },
      {
        title: "Web applications",
        desc: "Business platforms with accounts, roles and dashboards."
      },
      {
        title: "APIs & back end",
        desc: "Secure, documented Symfony REST APIs."
      },
      {
        title: "Redesign",
        desc: "Modernizing an existing website with React + Tailwind."
      }
    ],
    projects: [
      {
        title: "ONE4ALL~connect",
        emoji: "🚌",
        kind: "IAI personal project",
        context: "In Cameroon, intercity transport is still booked at the counter, with no mobile payment and no trip tracking.",
        approach: "Bus + carpooling platform: Symfony 6.4 API, React 19, PostgreSQL / PostGIS, booking with QR-code tickets, Mobile Money payments (MTN MoMo, Orange Money), real-time tracking (Mercure) and one space per role: traveler, agency, driver, administrator.",
        results: "MVP delivered end to end over 3 years: analysis, UML design, development and documentation.",
        tags: ["Symfony", "React", "PostgreSQL", "Mobile Money"]
      },
      {
        title: "AZ PULSE",
        emoji: "🏢",
        kind: "Internship · AZ Corporation",
        context: "At AZ Corporation, leads, projects, training, documents and IT equipment were tracked in separate tools, making it hard to see the whole picture.",
        approach: "Modular internal information system: CRM, Workspace (projects and tasks), Training, Knowledge Hub, IT Infrastructure (GLPI integration) and role-based dashboards. Symfony 7.4, React 19, Tailwind 4, PostgreSQL, RBAC access control.",
        results: "MVP in progress: access management (request, approval, activation), CRM and multi-role dashboards delivered.",
        tags: ["Symfony", "React", "PostgreSQL", "RBAC"]
      },
      {
        title: "AZ ORIENTA AI",
        emoji: "🧭",
        kind: "Internship · AZ Corporation",
        context: "AZ Corporation's learners and their parents lacked a tool to choose the right study path.",
        approach: "Guidance quizzes for students and parents, PDF export of results, appointment booking, messaging and an AI assistant (n8n). Symfony 7.3, React, Tailwind, MariaDB, JWT, 4 dashboards.",
        results: "Final DTS project: personalized study paths generated from quiz answers.",
        tags: ["Symfony", "React", "MariaDB", "n8n"]
      },
      {
        title: "La MEJ website",
        emoji: "🤝",
        kind: "Client",
        context: "La MEJ, which supports young entrepreneurs, had no website to present its programs.",
        approach: "React + TypeScript website: about, strategic focus, governance, projects, photo library and contact.",
        results: "Live website: lamej-cm.org.",
        tags: ["React", "TypeScript", "Tailwind"],
        links: { demo: "https://lamej-cm.org" }
      },
      {
        title: "EcoAir website",
        emoji: "🌿",
        kind: "Client",
        context: "EcoAir, a Cameroonian environmental association, wanted to present its programs, publications and partners.",
        approach: "Multilingual React + Tailwind website (i18next): programs, projects, publications, team, partners and a contact form.",
        results: "Live website: ecoair-cm.org.",
        tags: ["React", "i18n", "Tailwind"],
        links: { demo: "https://ecoair-cm.org" }
      }
    ]
  },
  design: {
    intro: "Freelance graphic designer since 2025, I create consistent visual identities: logo, palette, typography, and print and digital assets.",
    splineUrl: "https://prod.spline.design/fxAyUTjHYf1387zg/scene.splinecode",
    splineHint: "3D mascot — click to interact.",
    tools: ["Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign", "Adobe Firefly", "Canva", "Figma"],
    skills: [
      {
        name: "Visual identity",
        level: 75,
        blurb: "Logo + guidelines"
      },
      {
        name: "Logo design",
        level: 75,
        blurb: "Vector & scalable"
      },
      {
        name: "Typography",
        level: 70,
        blurb: "Pairing & hierarchy"
      },
      {
        name: "Branding",
        level: 70,
        blurb: "Brand consistency"
      },
      {
        name: "Print",
        level: 65,
        blurb: "Cards, flyers, posters"
      },
      {
        name: "Adobe Illustrator",
        level: 75,
        blurb: "Logos & vectors"
      },
      {
        name: "Adobe Photoshop",
        level: 75,
        blurb: "Retouching & visuals"
      },
      {
        name: "Canva",
        level: 85,
        blurb: "Social media visuals"
      }
    ],
    services: [
      {
        title: "Logo & brand guidelines",
        desc: "Logo, colors, typography and usage rules."
      },
      {
        title: "Print materials",
        desc: "Business cards, flyers, posters, roll-up banners."
      },
      {
        title: "Social media visuals",
        desc: "Consistent templates for regular posting."
      },
      {
        title: "Logo redesign",
        desc: "Modernizing while keeping the brand's DNA."
      }
    ],
    projects: [
      {
        title: "Visual identity — La MEJ",
        emoji: "🤝",
        kind: "Client",
        status: "in_progress",
        context: "After its website launch, La MEJ needs a consistent image across all its materials.",
        approach: "Logo, palette, typography, brand guidelines and assets for social media, documents and print.",
        results: "In progress.",
        tags: ["Branding", "Logo", "Guidelines"]
      },
      {
        title: "Visual identity — EcoAir",
        emoji: "🌿",
        kind: "Client",
        status: "in_progress",
        context: "An environmental association whose image must reflect its commitment to nature.",
        approach: "Logo, nature-inspired palette, brand guidelines and awareness-campaign materials.",
        results: "In progress.",
        tags: ["Branding", "Logo", "Print"]
      },
      {
        title: "Visual identity — construction company",
        emoji: "🏗",
        kind: "Client",
        status: "in_progress",
        context: "A construction and public works company that wants a solid, professional image.",
        approach: "Logo, brand guidelines, site signage, business cards and quote / invoice headers.",
        results: "In progress.",
        tags: ["Branding", "Signage"]
      }
    ]
  },
  uiux: {
    intro: "I design clear interfaces for varied audiences: role-based journeys, readable dashboards, responsive and multilingual websites. I think about the experience before writing code.",
    splineUrl: "https://prod.spline.design/fxAyUTjHYf1387zg/scene.splinecode",
    splineHint: "3D scene — play with the composition.",
    tools: ["Figma", "FigJam", "Google Stitch", "Miro", "Lighthouse"],
    skills: [
      {
        name: "Wireframing",
        level: 75,
        blurb: "Low & high fidelity"
      },
      {
        name: "Role-based journeys",
        level: 80,
        blurb: "One screen per need"
      },
      {
        name: "Dashboards",
        level: 80,
        blurb: "Readable data"
      },
      {
        name: "Responsive design",
        level: 90,
        blurb: "Mobile first"
      },
      {
        name: "Figma / Google Stitch",
        level: 70,
        blurb: "Mockups"
      },
      {
        name: "Design system (Tailwind)",
        level: 75,
        blurb: "Visual consistency"
      },
      {
        name: "Micro-interactions",
        level: 75,
        blurb: "Framer Motion"
      },
      {
        name: "Accessibility (WCAG)",
        level: 65,
        blurb: "Contrast, keyboard"
      }
    ],
    services: [
      {
        title: "Mockups",
        desc: "Wireframes and high-fidelity mockups before development."
      },
      {
        title: "User journeys",
        desc: "Mapping roles, screens and actions."
      },
      {
        title: "Dashboards",
        desc: "Clear, well-structured management interfaces."
      },
      {
        title: "UX audit",
        desc: "Review of an existing site with recommendations."
      }
    ],
    projects: [
      {
        title: "ONE4ALL~connect — Role-based spaces",
        emoji: "🧭",
        kind: "IAI personal project",
        context: "Travelers, agencies, drivers and administrators don't share the same needs or screens.",
        approach: "One dashboard per role, trip search, guided booking up to the QR-code ticket, interactive maps (Leaflet) and charts (Recharts).",
        results: "A complete booking journey, from search to ticket.",
        tags: ["UX", "Dashboards", "Maps"]
      },
      {
        title: "AZ PULSE — Management cockpit",
        emoji: "📊",
        kind: "Internship · AZ Corporation",
        context: "Management, staff, trainers and learners must find their key information at a glance.",
        approach: "Mockups designed with Google Stitch, then built in React, with a screen-by-screen audit between mockup and final result.",
        results: "Dashboards tailored to each role, aligned with the approved mockups.",
        tags: ["Google Stitch", "React", "Dashboards"]
      },
      {
        title: "La MEJ & EcoAir websites",
        emoji: "📱",
        kind: "Client",
        context: "Visitors mostly browse on mobile, sometimes in English.",
        approach: "Simple navigation, responsive layout, language switcher (EcoAir) and a modal photo library (La MEJ).",
        results: "Two live websites, pleasant on mobile and desktop.",
        tags: ["Responsive", "i18n"],
        links: { demo: "https://lamej-cm.org" }
      },
      {
        title: "This portfolio",
        emoji: "✨",
        kind: "Personal project",
        context: "A recruiter must understand a profile in under a minute.",
        approach: "Profile-based navigation, a color per domain, a conversational assistant, FR / EN versions and support for reduced motion.",
        results: "A discovery journey tailored to each visitor.",
        tags: ["UX", "Motion", "Accessibility"]
      }
    ]
  },
  devops: {
    intro: "I make my applications reproducible and production-ready: Docker containerization, databases, reverse proxy, secrets management and deployment.",
    splineUrl: "https://prod.spline.design/fxAyUTjHYf1387zg/scene.splinecode",
    splineHint: "3D scene — from code to server.",
    tools: ["Docker Desktop", "GitHub Actions", "Vercel", "Netlify", "Supabase", "Cloudflare"],
    skills: [
      {
        name: "Docker & Docker Compose",
        level: 75,
        blurb: "Multi-service environments"
      },
      {
        name: "Git & GitHub",
        level: 85,
        blurb: "Branches, reviews, collaboration"
      },
      {
        name: "PostgreSQL / MariaDB",
        level: 75,
        blurb: "Modeling & migrations"
      },
      {
        name: "Linux & command line",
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
        blurb: "Website deployment"
      },
      {
        name: "Supabase",
        level: 70,
        blurb: "Edge Functions, migrations"
      },
      {
        name: "Application security",
        level: 70,
        blurb: "Secrets, CORS, rate limiting"
      }
    ],
    services: [
      {
        title: "Containerization",
        desc: "A reproducible Docker Compose environment for the whole team."
      },
      {
        title: "Going live",
        desc: "Deployment, domain name and HTTPS."
      },
      {
        title: "Databases",
        desc: "PostgreSQL / MariaDB schema, migrations and backups."
      },
      {
        title: "Hardening",
        desc: "Secrets management, CORS and rate limiting."
      }
    ],
    projects: [
      {
        title: "ONE4ALL~connect — Infrastructure",
        emoji: "🐳",
        kind: "IAI personal project",
        context: "A transport platform made of many services: Symfony API, geospatial database, real time, cache.",
        approach: "Docker Compose: PostgreSQL + PostGIS, Redis, Mercure hub, PHP-FPM 8.3, Nginx + Caddy reverse proxy.",
        results: "The full environment starts with a single command, identical on every machine.",
        tags: ["Docker", "PostgreSQL", "Caddy"]
      },
      {
        title: "AZ PULSE — Service architecture",
        emoji: "🧩",
        kind: "Internship · AZ Corporation",
        context: "AZ Corporation's internal information system, bringing several modules together with a separate AI service.",
        approach: "Containers for PostgreSQL, Redis, Mercure, n8n and the FastAPI AI service, with a separate production configuration and a deployment guide.",
        results: "Independent, documented services, ready for server deployment.",
        tags: ["Docker", "FastAPI", "n8n"]
      },
      {
        title: "This portfolio",
        emoji: "🚀",
        kind: "Personal project",
        context: "A personal site with an AI assistant that must never expose a secret key.",
        approach: "Front end on Vercel, assistant on Supabase Edge Functions, SQL migrations, server-side secrets, CORS and rate limiting.",
        results: "API keys stay protected and the assistant is protected against abuse.",
        tags: ["Vercel", "Supabase", "Security"]
      },
      {
        title: "La MEJ & EcoAir websites",
        emoji: "🌍",
        kind: "Client",
        context: "Two Cameroonian organizations with no web presence.",
        approach: "Vite production builds, deployment and domain name configuration.",
        results: "Two live websites: lamej-cm.org and ecoair-cm.org.",
        tags: ["Vite", "Deployment", "DNS"],
        links: { demo: "https://ecoair-cm.org" }
      }
    ]
  },
  ai: {
    intro: "I integrate artificial intelligence into real applications: conversational assistants, specialized agents and n8n automations, always bounded by business rules.",
    splineUrl: "https://prod.spline.design/fxAyUTjHYf1387zg/scene.splinecode",
    splineHint: "Interactive 3D scene — explore automation.",
    tools: ["n8n", "Claude", "ChatGPT", "Gemini", "Google AI Studio", "GitHub Copilot", "Make", "Zapier"],
    skills: [
      {
        name: "n8n",
        level: 80,
        blurb: "Workflows & webhooks"
      },
      {
        name: "LLM integration",
        level: 78,
        blurb: "Gemini, OpenAI"
      },
      {
        name: "Prompt engineering",
        level: 80,
        blurb: "Instructions & JSON output"
      },
      {
        name: "Python / FastAPI",
        level: 70,
        blurb: "AI services"
      },
      {
        name: "Specialized agents",
        level: 70,
        blurb: "Analysis, documents, projects"
      },
      {
        name: "REST APIs & webhooks",
        level: 85,
        blurb: "Integration"
      },
      {
        name: "Streaming",
        level: 70,
        blurb: "Progressive responses (SSE)"
      }
    ],
    services: [
      {
        title: "n8n workflows",
        desc: "Automating repetitive tasks: alerts, syncing, follow-ups."
      },
      {
        title: "AI assistants",
        desc: "Assistants connected to your data and business rules."
      },
      {
        title: "AI in your apps",
        desc: "Adding AI features to an existing web application."
      },
      {
        title: "Consulting",
        desc: "Spotting the tasks that would benefit from automation."
      }
    ],
    projects: [
      {
        title: "AZ PULSE — AI Workspace",
        emoji: "🧠",
        kind: "Internship · AZ Corporation",
        context: "Managers want summaries and alerts without digging through every module.",
        approach: "Python FastAPI service with 5 specialized agents (chat, analytics, documents, projects, strategy), called by the Symfony API within the user's permissions.",
        results: "Working Symfony → FastAPI pipeline; AI interface being finalized.",
        tags: ["FastAPI", "Python", "Agents"]
      },
      {
        title: "ONE4ALL~connect — n8n agents",
        emoji: "🚌",
        kind: "IAI personal project",
        context: "A transport service must answer travelers, anticipate delays and recommend trips.",
        approach: "n8n agents connected to the Symfony back end: chatbot, delay prediction, recommendations, with fallback rules when the AI is unavailable.",
        results: "13 services analyzed and documented for AI integration, with a prioritized rollout plan.",
        tags: ["n8n", "Symfony", "LLM"]
      },
      {
        title: "AZ ORIENTA — AI guidance counselor",
        emoji: "🧭",
        kind: "Internship · AZ Corporation",
        context: "After the quiz, students need personalized explanations of the suggested paths.",
        approach: "n8n chat fed by quiz answers, data sent securely (JWT) and conversation history.",
        results: "Personalized guidance, available at any time.",
        tags: ["n8n", "AI chat", "JWT"]
      },
      {
        title: "KODA — this portfolio's assistant",
        emoji: "🤖",
        kind: "Personal project",
        context: "KODA stands for Keyssel's On-Demand Assistant. Recruiters have little time to explore a portfolio.",
        approach: "Gemini through a Supabase Edge Function: streamed answers, structured JSON output, navigation actions confirmed by the visitor, rate limiting and stored history.",
        results: "An assistant that presents my profile and guides visitors at any hour.",
        tags: ["Gemini", "Supabase", "Streaming"]
      }
    ]
  },
};

export const TESTIMONIALS: Testimonial[] = [];

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Software Engineering Degree — Ingénieur des Travaux Informatiques (certificate of completion)",
    org: "IAI Cameroon",
    year: "2026",
    emoji: "🎓",
    status: "obtained"
  },
  {
    title: "Bachelor's Degree in Computer Science (certificate of completion)",
    org: "IAI Cameroon",
    year: "2026",
    emoji: "🎓",
    status: "obtained"
  },
  {
    title: "Higher Technician Diploma (DTS) — Software Engineering",
    org: "IAI Cameroon",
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
    title: "Google UX Design Professional Certificate",
    org: "Google · Coursera",
    year: "",
    emoji: "✦",
    status: "in_progress"
  },
  {
    title: "Meta Front-End Developer (Advanced React)",
    org: "Meta · Coursera",
    year: "",
    emoji: "⚛",
    status: "in_progress"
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
    year: "2025 – 2026",
    title: "Full-stack developer intern",
    org: "AZ Corporation",
    desc: "Designed and built AZ PULSE, an internal information system. Certificate of completion for the Ingénieur des Travaux Informatiques degree and the Licence in computer science."
  },
  {
    year: "2025 – present",
    title: "Freelance graphic designer",
    org: "Freelance",
    desc: "Logos, brand guidelines and professional visuals."
  },
  {
    year: "2024 – 2025",
    title: "Web developer intern",
    org: "AZ Corporation",
    desc: "Built AZ ORIENTA AI, a study-guidance platform. Earned the DTS in Software Engineering."
  },
  {
    year: "2024 – present",
    title: "Freelance web developer",
    org: "Freelance",
    desc: "Custom websites and web solutions for La MEJ and EcoAir."
  },
  {
    year: "2023 – 2026",
    title: "Software Engineering program",
    org: "IAI Cameroon",
    desc: "Engineering program after a science baccalaureate (2023); personal project ONE4ALL~connect developed over 3 years."
  },
  {
    year: "2022",
    title: "Summer internship — IT maintenance",
    org: "AZ Corporation",
    desc: "First work experience: diagnosing and servicing computers."
  }
];

export const TOOLBOX: ToolGroup[] = [
  {
    title: "Development",
    tools: ["VS Code", "Git", "GitHub", "Postman", "Docker Desktop", "Terminal (PowerShell / Bash)"]
  },
  {
    title: "Design & creative",
    tools: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign", "Adobe Premiere Pro", "Canva"]
  },
  {
    title: "Office",
    tools: ["Microsoft Word", "Microsoft Excel", "Microsoft PowerPoint", "Outlook", "Google Workspace"]
  },
  {
    title: "AI & productivity",
    tools: ["Claude", "ChatGPT", "Gemini", "GitHub Copilot", "NotebookLM", "Perplexity"]
  },
  {
    title: "Project management",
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
