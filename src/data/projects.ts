/**
 * Project copy is written from each repository's README and dependency
 * manifest. Only functionality that is implemented there is listed.
 * evidenceNotes are for maintainers only — never render in the UI.
 */

export type ProjectStatus = 'Live' | 'Prototype' | 'Open source';
export type ProjectCategory = 'AI Engineering' | 'Full-Stack';

export type ProjectPlatform =
  | 'Web Application'
  | 'Mobile-first Web'
  | 'Mobile App'
  | 'Desktop / Electron'
  | 'AI-powered'
  | 'MVP / Prototype';

export type ProjectFilterTag =
  | 'AI & Agents'
  | 'Web Apps'
  | 'Mobile'
  | 'Desktop'
  | 'Automation';

export interface ProjectPreviewClip {
  label: string;
  src: string;
  alt: string;
}

export interface ProjectPreview {
  /** Screen recording, played on hover or tap. */
  video?: string;
  /** Still screenshot shown by default. */
  poster: string;
  /** Animated walkthrough (GIF) shown in the lightbox. */
  animated?: string;
  clips?: ProjectPreviewClip[];
}

export interface ProjectLinks {
  repo?: string;
  live?: string;
  /** Public mobile companion repo when distinct from the web product. */
  mobileBuild?: string;
}

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  problem: string;
  solution: string;
  techStack: string[];
  /** Implemented functionality, verified against the repository. */
  features: string[];
  aiFeatures?: string[];
  platforms: ProjectPlatform[];
  filterTags: ProjectFilterTag[];
  links: ProjectLinks;
  /** @deprecated Prefer links.repo — kept for gradual migration. */
  githubUrl?: string;
  /** @deprecated Prefer links.live */
  liveUrl?: string;
  /** Omitted when the repository has no real screenshot to show. */
  preview?: ProjectPreview;
  /** Shown in place of a screenshot when there is no preview. */
  outline?: { heading: string; items: string[] };
  status: ProjectStatus;
  category: ProjectCategory;
  featured: boolean;
  featuredOrder: number;
  /** Internal notes — never render publicly. */
  evidenceNotes?: string;
}

const GITHUB = 'https://github.com/salmanjoyiaa';

/** Assets recorded from the live site by scripts/capture-project-demos.mjs. */
const capturedDemo = (slug: string, title: string, labels: [string, string, string]) => ({
  video: `/project-demos/${slug}/demo.mp4`,
  poster: `/project-demos/${slug}/poster.png`,
  clips: labels.map((label, index) => ({
    label,
    src: `/project-demos/${slug}/clip-${index + 1}.png`,
    alt: `${title}: ${label.toLowerCase()} view`,
  })),
});

function withLinkAliases<T extends { links: ProjectLinks }>(project: T): T & {
  githubUrl?: string;
  liveUrl?: string;
} {
  return {
    ...project,
    githubUrl: project.links.repo,
    liveUrl: project.links.live,
  };
}

const projectCatalog: Omit<Project, 'githubUrl' | 'liveUrl'>[] = [
  {
    id: 'support-atlas',
    title: 'Support Atlas',
    shortDescription:
      'RAG workspace for support teams: upload documents, ask a question, and get an answer together with the source chunks it came from.',
    problem:
      'Support answers drift when agents work from memory across scattered PDFs and policy notes, and answer quality is hard to review in one place.',
    solution:
      'A FastAPI application that chunks uploaded documents, indexes them in ChromaDB, retrieves the relevant chunks for each question, generates a grounded answer with Groq, and records feedback.',
    techStack: [
      'Python',
      'FastAPI',
      'ChromaDB',
      'LangChain',
      'Groq',
      'Jinja2',
      'Docker',
      'Playwright',
    ],
    features: [
      'PDF, text, and markdown upload with chunking and indexing in ChromaDB',
      'Answers returned with the retrieved source chunks',
      'Feedback capture with usage and source analytics',
      'Searchable document library in a server-rendered dashboard',
      'Dockerfile, API tests, and a Playwright flow that regenerates the screenshots',
    ],
    aiFeatures: ['Document RAG', 'Grounded answers with source chunks', 'Groq generation'],
    platforms: ['Web Application', 'AI-powered'],
    filterTags: ['AI & Agents', 'Web Apps'],
    links: { repo: `${GITHUB}/Support-Atlas` },
    preview: {
      poster: '/github-demos/support-atlas/support-atlas-01-dashboard.png',
      animated: '/github-demos/support-atlas/support-atlas-demo.gif',
      clips: [
        {
          label: 'Dashboard',
          src: '/github-demos/support-atlas/support-atlas-01-dashboard.png',
          alt: 'Support Atlas: dashboard',
        },
        {
          label: 'Upload',
          src: '/github-demos/support-atlas/support-atlas-02-upload.png',
          alt: 'Support Atlas: document upload state',
        },
        {
          label: 'Answer',
          src: '/github-demos/support-atlas/support-atlas-03-answer.png',
          alt: 'Support Atlas: answer with source chunks',
        },
        {
          label: 'Feedback',
          src: '/github-demos/support-atlas/support-atlas-04-feedback.png',
          alt: 'Support Atlas: feedback state',
        },
      ],
    },
    status: 'Open source',
    category: 'AI Engineering',
    featured: true,
    featuredOrder: 1,
  },
  {
    id: 'agent-evals',
    title: 'Agent Evals Benchmark Lab',
    shortDescription:
      'Benchmark framework for evaluating AI agents: task definitions, agent runs, deterministic graders, and a dashboard for inspecting each result.',
    problem:
      'Agent demos are hard to compare without a repeatable way to check output structure, business constraints, and the action the agent chose.',
    solution:
      'A FastAPI service that defines tasks with an expected output schema and grading rules, runs an agent attempt, grades it with deterministic verifiers, stores the run, and serves a React dashboard.',
    techStack: [
      'Python',
      'FastAPI',
      'Pydantic',
      'SQLAlchemy',
      'React',
      'TypeScript',
      'Docker',
      'Pytest',
      'GitHub Actions',
    ],
    features: [
      'Task registry with four sample workflow tasks and expected output schemas',
      'Mock agent runner that needs no API key, with optional OpenAI and Groq runners',
      'Graders for schema validation, exact match, field accuracy, constraints, and unit-style checks',
      'Scores from 0 to 100 with the failed checks listed for every run',
      'SQLite storage, Docker Compose, and Pytest coverage for graders and endpoints',
    ],
    aiFeatures: ['Agent evaluation harness', 'Deterministic graders', 'Optional LLM runners'],
    platforms: ['Web Application', 'AI-powered'],
    filterTags: ['AI & Agents', 'Web Apps'],
    links: { repo: `${GITHUB}/AgentEvals-Benchmarklab` },
    preview: {
      poster: '/github-demos/agent-evals-benchmarklab/demo-top.png',
      clips: [
        {
          label: 'Overview',
          src: '/github-demos/agent-evals-benchmarklab/demo-top.png',
          alt: 'Agent Evals Benchmark Lab: overview and demo data',
        },
        {
          label: 'Run and results',
          src: '/github-demos/agent-evals-benchmarklab/demo-bottom.png',
          alt: 'Agent Evals Benchmark Lab: run panel and results',
        },
      ],
    },
    status: 'Open source',
    category: 'AI Engineering',
    featured: true,
    featuredOrder: 2,
  },
  {
    id: 'urban-saudi',
    title: 'The Urban Real Estate',
    shortDescription:
      'Saudi real estate marketplace with property listings, visit scheduling, WhatsApp contact, and role-based dashboards — mobile-first web, with a separate Expo admin companion.',
    problem:
      'Renters and agents relied on fragmented channels with no unified booking flow, trust signals, or role-based tooling.',
    solution:
      'A Next.js App Router application on Supabase (Postgres, Auth, Storage, Realtime, and row-level security) with property marketplaces, a visit scheduler, and agent/admin dashboards. A separate Expo app supports admin visit and notification workflows.',
    techStack: [
      'Next.js',
      'TypeScript',
      'Supabase',
      'Upstash Redis',
      'Twilio WhatsApp',
      'TanStack Query',
      'Tailwind CSS',
      'Playwright',
      'Expo',
    ],
    features: [
      'Property listings with filters and real-time visit slot availability',
      'Contact on WhatsApp and Call actions that record anonymous contact events',
      'Agent dashboard for property and product management with multi-image upload',
      'Admin approval workflow, visit confirmations, and audit logging',
      'Separate Expo admin companion for visits and notifications (not a consumer storefront native app)',
    ],
    platforms: ['Web Application', 'Mobile-first Web', 'Mobile App'],
    filterTags: ['Web Apps', 'Mobile'],
    links: {
      live: 'https://www.theurbanrealestate.com/',
      repo: `${GITHUB}/TheUrbanRealEstateSaudi`,
      mobileBuild: `${GITHUB}/urbansaudiapp`,
    },
    preview: capturedDemo('urban-saudi', 'The Urban Real Estate', [
      'Hero',
      'Listings',
      'Features',
    ]),
    status: 'Live',
    category: 'Full-Stack',
    featured: true,
    featuredOrder: 3,
    evidenceNotes:
      'Marketplace is responsive Next.js. React Native on marketplace README is unchecked roadmap. Native Expo code is urbansaudiapp (admin companion).',
  },
  {
    id: 'phoenix-os',
    title: 'Phoenix OS',
    shortDescription:
      'Veterinary clinic operating system covering appointments, consultations, prescriptions, inventory, and invoicing, with an Expo companion for customers.',
    problem:
      'Vet clinics juggled disconnected tools for scheduling, records, and inventory with no single operational view.',
    solution:
      'A multi-tenant Next.js application on Supabase with role-based workspaces and tenant isolation through Postgres row-level security, plus a separate Expo customer app (phoenix-care).',
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'Resend',
      'Playwright',
      'Expo',
    ],
    features: [
      'Admin, doctor, and receptionist dashboards',
      'Appointment scheduler, walk-in queue, and public booking through a rate-limited RPC',
      'Inventory tracking and invoicing with PDF receipts',
      'Email notifications for appointments and invoices through Resend',
      'Expo customer companion (phoenix-care) for mobile workflows',
    ],
    platforms: ['Web Application', 'Mobile App', 'MVP / Prototype'],
    filterTags: ['Web Apps', 'Mobile'],
    links: {
      live: 'https://vetflow-psi.vercel.app/',
      repo: `${GITHUB}/vetflow`,
    },
    preview: capturedDemo('phoenix-os', 'Phoenix OS', ['Hero', 'Product', 'Workflow']),
    status: 'Prototype',
    category: 'Full-Stack',
    featured: true,
    featuredOrder: 4,
    evidenceNotes:
      'Local package name phoenix-os-app; public GH README still says ClinixDev. Not the same as salmanjoyiaa/vetclinic (Salik). Mobile is Expo phoenix-care under Vetflow/mobileappforcustomers — not store-published.',
  },
  {
    id: 'sheriff-security',
    title: 'Sheriff Security',
    shortDescription:
      'Security company web platform with an AI enquiry assistant and branch operations dashboards, plus a separately packaged Electron desktop companion.',
    problem:
      'Security clients needed quote access and service discovery outside business hours, and operations were spread across branches.',
    solution:
      'A Next.js site with a voice and text assistant for lead capture and a Supabase-backed dashboard. Desktop operations use a separately developed Electron + electron-builder Windows build (not shipped from the public web repository).',
    techStack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'shadcn/ui',
      'Supabase',
      'Groq',
      'Electron',
      'electron-builder',
    ],
    features: [
      'AI assistant with voice and text chat on the public site',
      'Guard roster, place assignments, and shift management',
      'Daily attendance tracking and reports',
      'Inventory and client invoicing modules',
      'Electron desktop companion with NSIS packaging for offline/desktop workflows',
    ],
    aiFeatures: ['Public-site AI enquiry assistant (Groq)'],
    platforms: ['Web Application', 'Desktop / Electron', 'AI-powered'],
    filterTags: ['Web Apps', 'Desktop', 'AI & Agents'],
    links: {
      live: 'https://sheriffsecuritywithai.vercel.app/',
      repo: `${GITHUB}/sheriffsecuritywithai`,
    },
    preview: capturedDemo('sheriff-security', 'Sheriff Security', ['Hero', 'AI Chat', 'Services']),
    status: 'Live',
    category: 'Full-Stack',
    featured: true,
    featuredOrder: 5,
    evidenceNotes:
      'Electron verified at D:\\Vibe\\Sheriff Security\\sheriff-security (electron, electron-builder, dist-electron). Public GH repos are web-only — do not imply Electron is in the public repo. No public installer link.',
  },
  {
    id: 'pryme-teams',
    title: 'Pryme Teams',
    shortDescription:
      'Marketing site and admin CRM for a customer-success staffing company, with validated lead intake and AI-assisted admin tools.',
    problem:
      'A staffing business needs a public site that captures leads safely and an internal console to work them, without exposing data through public forms.',
    solution:
      'Next.js App Router pages for the public site and an authenticated admin console on Supabase. Public writes go only through a rate-limited RPC, and admin access is enforced by row-level security.',
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'Groq',
      'Vitest',
      'Playwright',
    ],
    features: [
      'Lead intake form with Zod validation, a honeypot, and a rate-limited RPC',
      'Admin CRM for leads, companies, talent, jobs, placements, tasks, and finance',
      'Supabase Auth with an admin allowlist enforced by row-level security',
      'Groq-backed helpers for lead insight, job descriptions, and talent bios',
      'Security headers in the Next.js config, with Vitest and Playwright tests',
    ],
    aiFeatures: ['Admin helpers for leads, job descriptions, and talent bios'],
    platforms: ['Web Application', 'AI-powered'],
    filterTags: ['Web Apps', 'AI & Agents'],
    links: {
      live: 'https://prymeteams.com/',
      repo: `${GITHUB}/prymeteams`,
    },
    preview: capturedDemo('pryme-teams', 'Pryme Teams', ['Hero', 'Services', 'Detail']),
    status: 'Live',
    category: 'Full-Stack',
    featured: true,
    featuredOrder: 6,
  },
  {
    id: 'ai-support-ops',
    title: 'AI Support Ops Platform',
    shortDescription:
      'Human-in-the-loop support operations platform that triages tickets, retrieves knowledge-base articles, drafts replies, and escalates risky cases.',
    problem:
      'Support teams want AI help with triage and drafting, but an unreviewed reply on a refund, legal, or payment issue is a real risk.',
    solution:
      'A FastAPI backend with a React dashboard. Tickets are classified and matched to knowledge-base articles, replies are stored as drafts with citations, and escalation rules route risky tickets to a person.',
    techStack: [
      'Python',
      'FastAPI',
      'SQLAlchemy',
      'ChromaDB',
      'Groq',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Docker',
      'GitHub Actions',
    ],
    features: [
      'Ticket classification with category, priority, and sentiment on intake',
      'Semantic retrieval of knowledge-base articles with source citations',
      'Suggested replies stored as drafts; no endpoint sends customer messages',
      'Escalation rules for refunds, legal or payment risk, and low confidence',
      'Analytics dashboard, Pytest coverage, Docker Compose, and CI',
    ],
    aiFeatures: ['Ticket triage', 'KB retrieval', 'Draft replies with human review'],
    platforms: ['Web Application', 'AI-powered'],
    filterTags: ['AI & Agents', 'Web Apps', 'Automation'],
    links: { repo: `${GITHUB}/AI-Operational-Support-with-Dashboard` },
    preview: {
      poster: '/github-demos/ai-operational-support/poster.png',
      animated: '/github-demos/ai-operational-support/demo.gif',
    },
    status: 'Open source',
    category: 'AI Engineering',
    featured: false,
    featuredOrder: 20,
  },
  {
    id: 'constructiq',
    title: 'ConstructIQ AgentOps',
    shortDescription:
      'Demo of an AI operations platform for construction that turns unstructured field notes into structured reports, material requests, and QA/QC issues, with human approval.',
    problem:
      'Site reports, material requests, and safety issues arrive as chat messages and voice notes, so they are slow to act on and easy to lose.',
    solution:
      'A Next.js application with independent agent workflows behind route handlers, a provider router across OpenAI, Gemini, and Groq, and a Supabase schema with row-level security and pgvector.',
    techStack: [
      'Next.js',
      'TypeScript',
      'Supabase',
      'pgvector',
      'Vercel AI SDK',
      'Zod',
      'Tailwind CSS',
      'Vitest',
    ],
    features: [
      'Seven workflow modules, each callable through POST /api/agents/[workflow]',
      'Provider routing across OpenAI, Gemini, and Groq with a fallback order',
      'Deterministic mock output, validated by Zod, when no provider key is set',
      'Multi-tenant Supabase schema with row-level security and pgvector document search',
      'Approval centre for reviewing AI-generated actions',
    ],
    aiFeatures: ['Multi-provider agent workflows', 'Human approval centre', 'RAG document assistant'],
    platforms: ['Web Application', 'AI-powered', 'MVP / Prototype'],
    filterTags: ['AI & Agents', 'Web Apps', 'Automation'],
    links: { repo: `${GITHUB}/ConstructIQ-AgentOps` },
    outline: {
      heading: 'Workflow modules',
      items: [
        'AI site reporting assistant',
        'Material request automation',
        'QA/QC issue detection',
        'Equipment rental management',
        'AI client communication',
        'RAG document assistant',
        'Human-in-the-loop approval centre',
      ],
    },
    status: 'Open source',
    category: 'AI Engineering',
    featured: false,
    featuredOrder: 21,
  },
  {
    id: 'iskan-homes',
    title: 'ISKAN Homes',
    shortDescription:
      'Marketing and operations platform for a manufactured-homes brand, with collections, inventory, a quote flow, and concierge chat.',
    problem:
      'Manufactured-home buyers lacked a premium digital experience showing factory quality, timelines, and available inventory.',
    solution:
      'An editorial Next.js site on Supabase with full-bleed photography, collection splits, featured inventory cards, and a quote funnel.',
    techStack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'Radix UI',
      'Framer Motion',
      'Playwright',
    ],
    features: [
      'Editorial architectural hero with serif headline',
      'Small Living and RTM collection split with pricing context',
      'Featured inventory cards',
      'Concierge chat button and book-a-visit flow',
    ],
    platforms: ['Web Application'],
    filterTags: ['Web Apps'],
    links: {
      live: 'https://iskanhome.vercel.app/',
      repo: `${GITHUB}/iskanhome`,
    },
    preview: capturedDemo('iskan-homes', 'ISKAN Homes', ['Hero', 'Collections', 'Inventory']),
    status: 'Live',
    category: 'Full-Stack',
    featured: false,
    featuredOrder: 22,
  },
  {
    id: 'dream-state-ai',
    title: 'Dream State AI',
    shortDescription:
      'AI solutions agency site presenting automation, agent, dashboard, and RAG chatbot services, with a service dispatch dashboard behind sign-in.',
    problem:
      'Businesses needed a credible front door to explore AI automation services without unclear capability scope.',
    solution:
      'A Next.js landing experience with a service grid, animated hero, theme toggle, and signup funnel, backed by Supabase for the authenticated dashboard.',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Radix UI', 'Recharts'],
    features: [
      'Service capability grid covering automation, agents, RAG, and dashboards',
      'Light and dark theme toggle',
      'Lead capture and project showcase routes',
      'Multi-tenant dashboard for requests, providers, and analytics with row-level security',
    ],
    platforms: ['Web Application', 'AI-powered'],
    filterTags: ['Web Apps', 'AI & Agents', 'Automation'],
    links: {
      live: 'https://dshelpline.vercel.app/',
      repo: `${GITHUB}/dshelpline`,
    },
    preview: capturedDemo('dream-state-ai', 'Dream State AI', ['Hero', 'Services', 'Features']),
    status: 'Live',
    category: 'Full-Stack',
    featured: false,
    featuredOrder: 23,
    evidenceNotes: 'Single Dream State product entry — do not also list dsai as a separate portfolio product.',
  },
  {
    id: 'vibe-guard',
    title: 'Vibe Guard Security Ops',
    shortDescription:
      'Security operations platform prototype for UK security firms, with officer management, a shift calendar, and SIA compliance tracking.',
    problem:
      'Security operators managed guards across spreadsheets with no real-time compliance visibility or shift coordination.',
    solution:
      'A Next.js prototype with an embedded operations dashboard, product tour tabs, and UK-specific compliance cards.',
    techStack: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'shadcn/ui',
      'Supabase',
      'TanStack Query',
      'Playwright',
    ],
    features: [
      'Operations dashboard view for officers, SIA expiry, and site coverage',
      'Interactive product tour (Branch Control, Shift Calendar, Pipeline)',
      'SIA compliance and GDPR information cards',
      'Book-a-demo flow',
    ],
    platforms: ['Web Application', 'MVP / Prototype'],
    filterTags: ['Web Apps'],
    links: {
      live: 'https://securityorganiztionsprototype.vercel.app/',
      repo: `${GITHUB}/securityorganiztionsprototype`,
    },
    preview: capturedDemo('vibe-guard', 'Vibe Guard Security Ops', [
      'Hero',
      'Dashboard',
      'Features',
    ]),
    status: 'Prototype',
    category: 'Full-Stack',
    featured: false,
    featuredOrder: 24,
  },
];

export const projects: Project[] = projectCatalog
  .map(withLinkAliases)
  .sort((a, b) => a.featuredOrder - b.featuredOrder);

/** Featured projects shown before the "Show all projects" control is used. */
export const INITIAL_PROJECT_COUNT = 6;

export const projectFilterOptions: { value: ProjectFilterTag | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'AI & Agents', label: 'AI & Agents' },
  { value: 'Web Apps', label: 'Web Apps' },
  { value: 'Mobile', label: 'Mobile' },
  { value: 'Desktop', label: 'Desktop' },
  { value: 'Automation', label: 'Automation' },
];
