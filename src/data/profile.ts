export const profile = {
  name: {
    first: 'Salman',
    last: 'Joyia',
    full: 'Salman Joyia',
    legal: 'Muhammad Salman Iqbal',
    brand: 'Salman',
  },
  role: 'Full-Stack AI Engineer',
  positioning: 'Full-Stack AI Engineer · Python Developer · Generative AI & Intelligent Automation',
  availability: 'Available for projects',
  subtitle:
    'I build intelligent automation systems, scalable FastAPI backends, AI/ML workflows, and high-performance web experiences.',
  email: 'salmanjoyiaa@gmail.com',
  github: 'https://github.com/salmanjoyiaa',
  githubHandle: 'salmanjoyiaa',
  linkedin: 'https://linkedin.com/in/salmanjoyiaa',
  siteUrl: 'https://aiwithsalman.vercel.app',
  portrait: {
    src: '/images/salman-portrait.webp',
    width: 848,
    height: 1024,
    alt: 'Portrait of Salman Joyia wearing a black blazer and white shirt',
  },
  stats: [
    { label: 'Projects delivered', value: '15+' },
    { label: 'Microsoft Azure AI Fundamentals', value: 'AI-900' },
  ],
  certification: {
    title: 'Microsoft AI-900',
    name: 'Azure AI Fundamentals',
    description:
      'Microsoft certification covering core AI and machine learning concepts, Azure AI services, and responsible AI practices.',
  },
  about: {
    headline: 'Engineering across the model, the API, and the interface.',
    paragraphs: [
      'I am a full-stack AI engineer working across Python backends, generative AI, and modern web front ends. Most of my work sits where those meet: retrieval-augmented assistants, agent workflows, FastAPI services, and the Next.js interfaces people use to operate them.',
      'On the automation side I design workflows with n8n and Make.com and connect them to APIs, databases, and language models, so repetitive operational work runs without manual hand-offs.',
      'I am comfortable working day to day with Claude, Cursor, Codex, Vercel, and similar AI-assisted development tools — using them to move faster on implementation while keeping architecture, reviews, and production decisions intentional.',
      'I prefer systems that can be checked: typed and validated APIs, automated tests, deterministic graders for agent output, and a human review step wherever an AI draft could reach a customer.',
    ],
    highlights: [
      {
        title: 'Generative AI',
        description:
          'RAG pipelines over uploaded documents, LLM applications with structured output validation, and agent workflows with explicit review gates.',
      },
      {
        title: 'Backend and web',
        description:
          'FastAPI services with Pydantic models, Postgres and Supabase data layers, and React and Next.js dashboards built in TypeScript.',
      },
      {
        title: 'AI-assisted development',
        description:
          'Comfortable with Claude, Cursor, Codex, Vercel, and related tools as part of a modern engineering workflow — not as a substitute for clear design and testing.',
      },
    ],
  },
  contact: {
    headline: 'Have a system that needs building?',
    subtext:
      'Available for generative AI applications, FastAPI backends, workflow automation, and full-stack web projects.',
  },
} as const;

export type Profile = typeof profile;
