export type ProjectStatus = 'Production' | 'Prototype' | 'Research' | 'Client Work';
export type ProjectCategory =
  | 'Automation'
  | 'Backend'
  | 'AI/ML'
  | 'Full-Stack'
  | 'Data Science';

export interface ProjectPreviewClip {
  label: string;
  src: string;
  alt: string;
}

export interface ProjectPreview {
  video?: string;
  poster: string;
  clips?: ProjectPreviewClip[];
}

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  problem: string;
  solution: string;
  techStack: string[];
  features: string[];
  impact: string;
  githubUrl?: string;
  liveUrl: string;
  preview: ProjectPreview;
  status: ProjectStatus;
  category: ProjectCategory;
  featured?: boolean;
}

const demo = (slug: string) => ({
  video: `/project-demos/${slug}/demo.webm`,
  poster: `/project-demos/${slug}/poster.png`,
  clips: [
    {
      label: 'Hero',
      src: `/project-demos/${slug}/clip-1.png`,
      alt: `${slug} hero view`,
    },
    {
      label: 'Features',
      src: `/project-demos/${slug}/clip-2.png`,
      alt: `${slug} features view`,
    },
    {
      label: 'Detail',
      src: `/project-demos/${slug}/clip-3.png`,
      alt: `${slug} detail view`,
    },
  ],
});

export const projects: Project[] = [
  {
    id: 'urban-saudi',
    title: 'UrbanSaudi Real Estate',
    shortDescription:
      'Production Saudi rental marketplace — verified listings, WhatsApp booking, agent dashboards, and bilingual EN/AR experience.',
    problem:
      'Renters and agents relied on fragmented channels with no unified booking flow, trust signals, or role-based tooling.',
    solution:
      'Built a full-stack marketplace on Next.js and Supabase with property catalog, maintenance requests, visit scheduling, and multi-role admin surfaces.',
    techStack: ['Next.js', 'Supabase', 'Tailwind', 'TypeScript', 'Redis'],
    features: [
      'Verified rental listings with SAR pricing and amenity tags',
      'WhatsApp lead capture and visit scheduling',
      'Agent, seller, and maintenance role dashboards',
      'Bilingual EN/AR with production custom domain',
    ],
    impact: 'Live production platform at theurbanrealestate.com with real Supabase-backed inventory',
    liveUrl: 'https://www.theurbanrealestate.com/',
    githubUrl: 'https://github.com/salmanjoyiaa/TheUrbanRealEstateSaudi',
    preview: demo('urban-saudi'),
    status: 'Production',
    category: 'Full-Stack',
    featured: true,
  },
  {
    id: 'dream-state-ai',
    title: 'Dream State AI',
    shortDescription:
      'AI solutions agency site — automation, agents, dashboards, and RAG chatbots with a polished dark/gold marketing experience.',
    problem:
      'Businesses needed a credible front door to explore AI automation services without opaque pricing or unclear capability scope.',
    solution:
      'Designed and shipped a high-conversion landing experience with service grid, animated hero, theme toggle, and signup funnel on Next.js.',
    techStack: ['Next.js', 'Tailwind', 'TypeScript', 'Lucide'],
    features: [
      'Animated AI hero with glassmorphism accents',
      '8-service capability grid (automation, agents, RAG, dashboards)',
      'Light/dark theme toggle with smooth transitions',
      'Lead capture and project showcase routes',
    ],
    impact: 'Professional AI agency presence driving inbound leads for automation engagements',
    liveUrl: 'https://dshelpline.vercel.app/',
    preview: demo('dream-state-ai'),
    status: 'Production',
    category: 'AI/ML',
    featured: true,
  },
  {
    id: 'phoenix-os',
    title: 'Phoenix OS',
    shortDescription:
      'Clinic operating system for veterinary practices — unified scheduling, patient flow, inventory, and revenue KPIs.',
    problem:
      'Vet clinics juggled disconnected tools for scheduling, records, and inventory with no single operational view.',
    solution:
      'Built a vertical SaaS landing and workspace demo showing role-based dashboards, 7-step patient workflow, and clinic-type positioning.',
    techStack: ['Next.js', 'Tailwind', 'TypeScript', 'Geist'],
    features: [
      'Long-scroll SaaS landing with dashboard previews',
      'Doctor vs reception role-based UI mockups',
      '7-step workflow strip (arrival → invoice)',
      'Early-access request funnel',
    ],
    impact: 'Clear vertical positioning for vet clinic OS with demo-ready product surfaces',
    liveUrl: 'https://vetflow-psi.vercel.app/',
    preview: demo('phoenix-os'),
    status: 'Prototype',
    category: 'Full-Stack',
  },
  {
    id: 'vibe-guard',
    title: 'Vibe Guard Security Ops',
    shortDescription:
      'UK security operations platform — SIA compliance, shift calendar, officer management, and live ops dashboard.',
    problem:
      'Security operators managed guards across spreadsheets with no real-time compliance visibility or shift coordination.',
    solution:
      'Shipped a shadcn/Radix SaaS prototype with embedded ops dashboard, product tour tabs, and UK-specific compliance cards.',
    techStack: ['Next.js', 'Tailwind', 'shadcn/ui', 'Radix', 'Framer Motion'],
    features: [
      'Live ops dashboard mockup (officers, SIA expiry, site coverage)',
      'Interactive product tour (Branch Control, Shift Calendar, Pipeline)',
      'SIA compliance and GDPR trust signals',
      'Book-demo conversion funnel',
    ],
    impact: 'Investor-ready security ops prototype replacing spreadsheet workflows',
    liveUrl: 'https://securityorganiztionsprototype.vercel.app/',
    preview: demo('vibe-guard'),
    status: 'Prototype',
    category: 'Automation',
  },
  {
    id: 'sheriff-security',
    title: 'Sheriff Security',
    shortDescription:
      'Enterprise security services site for Pakistan with AI consultant "Aisha" — voice and text chat for quotes and booking.',
    problem:
      'Security clients needed 24/7 quote access and instant service discovery outside business hours.',
    solution:
      'Built a bold red/gold brand site with persistent AI concierge — mic-driven voice chat and floating text assistant for lead capture.',
    techStack: ['Next.js', 'Tailwind', 'AI Voice', 'Lucide', 'TypeScript'],
    features: [
      'Animated hero with Elite Security shield badge',
      'AI consultant "Aisha" voice + text chat UI',
      'Enterprise client logo strip (KFC, Khaadi, etc.)',
      'Get-a-quote and call-now conversion paths',
    ],
    impact: 'Standout AI-powered security brand with 24/7 automated lead qualification',
    liveUrl: 'https://sheriffsecuritywithai.vercel.app/',
    preview: demo('sheriff-security'),
    status: 'Production',
    category: 'AI/ML',
  },
  {
    id: 'iskan-homes',
    title: 'ISKAN Homes',
    shortDescription:
      'Precision-built small living and RTM residences — editorial architecture site with inventory, quote flow, and concierge chat.',
    problem:
      'Manufactured-home buyers lacked a premium digital experience showing factory quality, timelines, and available inventory.',
    solution:
      'Crafted an ivory/charcoal editorial site with full-bleed hero photography, collection splits, featured inventory cards, and quote funnel.',
    techStack: ['Next.js', 'Tailwind', 'Manrope', 'Cormorant Garamond', 'Radix'],
    features: [
      'Editorial architectural hero with serif headline',
      'Small Living / RTM collection split with pricing context',
      'Featured inventory cards (Avalon, Avondale, Denver)',
      'Concierge chat FAB and book-a-visit flow',
    ],
    impact: 'Premium manufactured-housing brand positioning with commerce-ready lead capture',
    liveUrl: 'https://iskanhome.vercel.app/',
    preview: demo('iskan-homes'),
    status: 'Production',
    category: 'Full-Stack',
  },
];
