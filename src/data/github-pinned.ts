export type DemoMedia =
  | {
      type: 'gif' | 'webp';
      src: string;
      alt: string;
      poster?: string;
    }
  | {
      type: 'image';
      src: string;
      alt: string;
      caption?: string;
    }
  | {
      type: 'gallery';
      label: string;
      items: { src: string; alt: string; caption: string }[];
      animatedSrc?: string;
      animatedAlt?: string;
    }
  | {
      type: 'carousel';
      items: { src: string; alt: string; caption?: string }[];
    };

export type PinnedRepoCategory = 'AI/ML' | 'Full-Stack' | 'RAG' | 'Evals' | 'Automation';

export interface PinnedRepo {
  id: string;
  name: string;
  githubUrl: string;
  liveUrl?: string;
  description: string;
  techStack: string[];
  category: PinnedRepoCategory;
  demo: DemoMedia;
  highlights: string[];
  /** Bento grid: full width on large screens */
  featured?: boolean;
}

const base = (slug: string, file: string) => `/github-demos/${slug}/${file}`;

export const pinnedRepos: PinnedRepo[] = [
  {
    id: 'support-atlas',
    name: 'Support Atlas',
    githubUrl: 'https://github.com/salmanjoyiaa/Support-Atlas',
    description:
      'FastAPI RAG workspace for support teams — grounded answers from uploaded documents with visible source chunks and a feedback loop.',
    techStack: ['FastAPI', 'ChromaDB', 'Groq', 'Playwright', 'Docker'],
    category: 'RAG',
    featured: true,
    highlights: [
      'Grounded answers with cited source chunks',
      'Upload → index → chat → feedback analytics pipeline',
      'Playwright-generated screenshot gallery and animated demo',
    ],
    demo: {
      type: 'gallery',
      label: 'Workflow states',
      animatedSrc: base('support-atlas', 'support-atlas-demo.gif'),
      animatedAlt: 'Support Atlas animated product demo',
      items: [
        {
          src: base('support-atlas', 'support-atlas-01-dashboard.png'),
          alt: 'Support Atlas dashboard overview',
          caption: 'Dashboard',
        },
        {
          src: base('support-atlas', 'support-atlas-02-upload.png'),
          alt: 'Support Atlas document upload',
          caption: 'Upload',
        },
        {
          src: base('support-atlas', 'support-atlas-03-answer.png'),
          alt: 'Support Atlas grounded answer with sources',
          caption: 'Answer',
        },
        {
          src: base('support-atlas', 'support-atlas-04-feedback.png'),
          alt: 'Support Atlas feedback and analytics',
          caption: 'Feedback',
        },
      ],
    },
  },
  {
    id: 'ai-operational-support',
    name: 'AI Support Ops Platform',
    githubUrl: 'https://github.com/salmanjoyiaa/AI-Operational-Support-with-Dashboard',
    description:
      'Production-style AI operations dashboard for human-in-the-loop support automation, analytics, and real-time operational visibility.',
    techStack: ['FastAPI', 'React', 'ChromaDB', 'Groq', 'TypeScript'],
    category: 'AI/ML',
    featured: true,
    highlights: [
      'Human-in-the-loop triage — AI drafts never auto-sent',
      'Semantic KB retrieval with confidence thresholds and escalation rules',
      'Groq integration with strict structured JSON validation',
    ],
    demo: {
      type: 'gif',
      src: base('ai-operational-support', 'demo.gif'),
      alt: 'AI Support Ops Platform demo',
    },
  },
  {
    id: 'agent-evals-benchmarklab',
    name: 'Agent Evals Benchmark Lab',
    githubUrl: 'https://github.com/salmanjoyiaa/AgentEvals-Benchmarklab',
    description:
      'Modular AI agent evaluation platform — benchmark tasks, mock agent runs, deterministic graders, and a React results dashboard.',
    techStack: ['FastAPI', 'React', 'SQLite', 'Pydantic', 'Docker'],
    category: 'Evals',
    highlights: [
      'Deterministic verifiers: schema, exact match, constraints, unit-test checks',
      'Mock agent runner works without API keys',
      'Recruiter-friendly eval dashboard with transparent pass/fail reasoning',
    ],
    demo: {
      type: 'carousel',
      items: [
        {
          src: base('agent-evals-benchmarklab', 'demo-top.png'),
          alt: 'Agent Evals dashboard top section',
          caption: 'Task registry & run controls',
        },
        {
          src: base('agent-evals-benchmarklab', 'demo-bottom.png'),
          alt: 'Agent Evals results dashboard bottom section',
          caption: 'Results & grading breakdown',
        },
      ],
    },
  },
  {
    id: 'constructiq-agentops',
    name: 'ConstructIQ AgentOps',
    githubUrl: 'https://github.com/salmanjoyiaa/ConstructIQ-AgentOps',
    description:
      'AI-powered construction operations platform that converts unstructured field data into structured reports, procurement, and QA/QC workflows.',
    techStack: ['Next.js', 'TypeScript', 'AI Agents', 'Tailwind'],
    category: 'Automation',
    highlights: [
      'Unstructured field notes → structured ops reports',
      'Procurement requests, QA/QC issues, and rental recommendations',
      'Production-ready demo with animated WebP walkthrough',
    ],
    demo: {
      type: 'webp',
      src: base('constructiq-agentops', 'constructiq_demo.webp'),
      alt: 'ConstructIQ AgentOps product demonstration',
      poster: base('constructiq-agentops', 'constructiq_header.png'),
    },
  },
  {
    id: 'urban-realestate-saudi',
    name: 'UrbanSaudi Real Estate',
    githubUrl: 'https://github.com/salmanjoyiaa/TheUrbanRealEstateSaudi',
    liveUrl: 'https://www.theurbanrealestate.com/',
    description:
      'Saudi real estate marketplace with property listings, agent dashboards, WhatsApp leads, visit scheduling, and Supabase-powered admin workflows.',
    techStack: ['Next.js', 'Supabase', 'Twilio', 'Redis', 'TypeScript'],
    category: 'Full-Stack',
    highlights: [
      'Next.js 14 App Router with role-based admin and agent dashboards',
      'WhatsApp lead capture and visit scheduling with realtime slots',
      'Row-level security, Redis caching, and Playwright E2E coverage',
    ],
    demo: {
      type: 'image',
      src: base('urban-realestate-saudi', 'urbansaudi_header.png'),
      alt: 'UrbanSaudi Real Estate platform header',
      caption: 'Marketplace homepage & multi-surface navigation',
    },
  },
];
