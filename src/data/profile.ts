export const profile = {
  name: {
    first: 'Salman',
    last: 'Joyia',
    full: 'Salman Joyia',
    legal: 'Muhammad Salman Iqbal',
    brand: 'Salman',
  },
  role: 'Full-Stack AI Engineer',
  positioning:
    'Full-Stack AI Engineer | Web, Mobile & Desktop Applications | Python, FastAPI, Next.js, Electron | AI Agents, RAG & Workflow Automation',
  availability: 'Available for projects',
  subtitle:
    'I build intelligent software across web, mobile, and desktop — from Python/FastAPI services and modern Next.js interfaces to RAG assistants, AI agents, Electron applications, and workflow automation.',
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
      'I am a full-stack AI engineer working across Python backends, generative AI, and modern product surfaces. Most of my work sits where those meet: retrieval-augmented assistants, agent workflows, FastAPI services, and the web, mobile, and desktop interfaces people use to operate them.',
      'On the automation side I design workflow and business-process automations across APIs, databases, notifications, and AI services — connecting n8n, Make.com, and custom integrations so repetitive operational work runs without manual hand-offs.',
      'I prefer systems that can be checked: typed and validated APIs, automated tests, deterministic graders for agent output, and a human review step wherever an AI draft could reach a customer.',
    ],
    highlights: [
      {
        title: 'Generative AI',
        description:
          'RAG pipelines over uploaded documents, LLM applications with structured output validation, and agent workflows with explicit review gates.',
      },
      {
        title: 'Web, mobile, and desktop',
        description:
          'Next.js products and dashboards, Expo companions where a native client is needed, and Electron desktop packaging for offline or branch operations.',
      },
      {
        title: 'Open source & engineering practices',
        description:
          'Architecture, tests, and deployment remain human-owned. AI coding tools speed exploration and implementation; reviews and production decisions stay intentional.',
      },
    ],
    aiAssistedWorkflow: {
      title: 'AI-assisted engineering workflow',
      description:
        'I use GitHub Copilot, Cursor, Claude, OpenAI Codex, Google Antigravity, Muse Code, and OpenCraw as assistants for exploration, implementation, debugging, and review — under developer-led verification and testing, not as a substitute for architecture or responsibility.',
      tools: [
        'GitHub Copilot',
        'Cursor',
        'Claude',
        'OpenAI Codex',
        'Google Antigravity',
        'Muse Code',
        'OpenCraw',
      ],
    },
  },
  whatIBuild: [
    {
      id: 'web',
      title: 'Web applications',
      description:
        'Full-stack Next.js products, role-based dashboards, and FastAPI-backed interfaces with typed APIs and secure data layers.',
    },
    {
      id: 'mobile',
      title: 'Mobile applications',
      description:
        'Mobile-first web experiences and Expo / React Native companions where a dedicated mobile client is required — claimed only when a real mobile build exists.',
    },
    {
      id: 'desktop',
      title: 'Desktop / Electron',
      description:
        'Electron applications with packaging and desktop UX for operational software that needs to run outside the browser.',
    },
    {
      id: 'ai-automation',
      title: 'AI agents & automation',
      description:
        'RAG assistants, agent workflows, evaluation harnesses, and workflow automations across APIs, databases, notifications, and AI services.',
    },
  ],
  contact: {
    headline: "Let's work together",
    subtext:
      'Available for generative AI applications, FastAPI backends, workflow automation, Electron desktop builds, and full-stack web or mobile product work.',
  },
} as const;

export type Profile = typeof profile;
