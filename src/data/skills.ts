export type ExpertiseIcon = 'brain' | 'server' | 'layout' | 'monitor' | 'workflow';

export interface ExpertiseCategory {
  id: string;
  title: string;
  description: string;
  skills: string[];
  icon: ExpertiseIcon;
}

export const expertiseCategories: ExpertiseCategory[] = [
  {
    id: 'ai-engineering',
    title: 'AI Engineering',
    description:
      'LLM integration, agent workflows, RAG, structured outputs, evaluation, and chatbots built in Python.',
    skills: [
      'Python',
      'RAG',
      'LLM Applications',
      'AI Agents',
      'LangChain',
      'LangGraph',
      'LlamaIndex',
      'FAISS',
      'ChromaDB',
      'OpenAI / Groq / Gemini APIs',
      'Structured outputs',
      'Evaluation',
    ],
    icon: 'brain',
  },
  {
    id: 'backend-data',
    title: 'Backend & Data',
    description:
      'Typed async APIs, validation, relational and document stores, and service integrations.',
    skills: [
      'Python',
      'FastAPI',
      'Async APIs',
      'Pydantic',
      'REST endpoints',
      'PostgreSQL',
      'Supabase Auth / RLS / Storage',
      'MongoDB',
      'API integrations',
      'Webhooks',
    ],
    icon: 'server',
  },
  {
    id: 'web-mobile',
    title: 'Web & Mobile',
    description:
      'Modern web products, mobile-first interfaces, and Expo companions where a native client is verified.',
    skills: [
      'Next.js',
      'React',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'Mobile-first design',
      'Role-based dashboards',
      'Expo',
      'React Native',
    ],
    icon: 'layout',
  },
  {
    id: 'desktop-delivery',
    title: 'Desktop & Delivery',
    description:
      'Electron packaging for desktop operations software, plus containers, CI, tests, and secure deployment.',
    skills: [
      'Electron',
      'Git / GitHub',
      'Docker',
      'Playwright',
      'Pytest',
      'CI/CD',
      'Vercel',
      'Secure deployment',
    ],
    icon: 'monitor',
  },
  {
    id: 'automation-ai-tools',
    title: 'Automation & AI-assisted engineering',
    description:
      'Workflow and business-process automations, plus coding assistants used under human review.',
    skills: [
      'n8n',
      'Make.com',
      'Business process automation',
      'Notifications',
      'Task orchestration',
      'GitHub Copilot',
      'Cursor',
      'Claude',
      'OpenAI Codex',
      'Google Antigravity',
      'Muse Code',
      'OpenCraw',
    ],
    icon: 'workflow',
  },
];

/** Tech stack mirrors the expertise groups for the stack strip. */
export const techStackGroups: { title: string; items: string[] }[] = expertiseCategories.map(
  (category) => ({
    title: category.title,
    items: category.skills,
  }),
);

export interface AutomationLabItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
}

export const automationLabItems: AutomationLabItem[] = [
  {
    id: 'rag-assistants',
    title: 'RAG support assistants',
    description:
      'Documents are uploaded, chunked, and indexed in ChromaDB. Answers are generated from the retrieved chunks and shown with their sources.',
    tags: ['RAG', 'ChromaDB', 'FastAPI'],
  },
  {
    id: 'agent-evals',
    title: 'Agent evaluation harnesses',
    description:
      'Benchmark tasks with an expected output schema, agent runs, and deterministic graders that score each run and list the checks that failed.',
    tags: ['AI Agents', 'Pydantic', 'Pytest'],
  },
  {
    id: 'ai-ops-dashboards',
    title: 'AI operations dashboards',
    description:
      'Ticket triage with classification, knowledge retrieval, drafted replies, and escalation rules. Drafts wait for human review before anything is sent.',
    tags: ['LLM Applications', 'React', 'TypeScript'],
  },
  {
    id: 'fastapi-backends',
    title: 'FastAPI backends',
    description:
      'REST APIs with Pydantic request and response models, SQLAlchemy persistence, Docker images, and Pytest coverage for the critical paths.',
    tags: ['FastAPI', 'REST APIs', 'Docker'],
  },
  {
    id: 'workflow-automation',
    title: 'n8n and Make.com workflows',
    description:
      'Multi-step workflows triggered by webhooks or schedules that move data between business tools and call language models where a step needs one.',
    tags: ['n8n', 'Make.com', 'Webhooks'],
  },
  {
    id: 'api-integrations',
    title: 'API integrations',
    description:
      'Connections between web applications and outside services such as Supabase, messaging, and email providers, with input validated at the boundary.',
    tags: ['Service integrations', 'Supabase', 'REST APIs'],
  },
];

export const serviceSteps = [
  {
    number: '01',
    title: 'Understand the problem',
    description:
      'Review the goal, the current workflow, and the constraints to find where software or automation actually helps.',
  },
  {
    number: '02',
    title: 'Design the system',
    description:
      'Map the data flow, the integrations, and the AI components, and agree what will be built before any code is written.',
  },
  {
    number: '03',
    title: 'Build and integrate',
    description:
      'Implement with FastAPI, Next.js, Electron, Expo, n8n, or Make.com as the job requires, and connect the APIs and services involved.',
  },
  {
    number: '04',
    title: 'Test and ship',
    description:
      'Verify behaviour with automated tests and real scenarios, deploy, and hand over with documentation.',
  },
];

export interface ServiceCard {
  id: string;
  title: string;
  forWho: string;
  delivers: string;
  integrations: string;
}

export const serviceCards: ServiceCard[] = [
  {
    id: 'fullstack-web',
    title: 'Full-Stack Web Applications',
    forWho: 'Teams that need a production web product with auth, data, and admin tooling.',
    delivers: 'Next.js interfaces, FastAPI or Supabase backends, and role-based dashboards.',
    integrations: 'Postgres, Supabase, Twilio, Resend, Redis, and third-party REST APIs.',
  },
  {
    id: 'mobile',
    title: 'Mobile Applications & Responsive Product Experiences',
    forWho: 'Products that must work on phones — either mobile-first web or a dedicated Expo client.',
    delivers: 'Responsive Next.js experiences and Expo companions when a native build is required.',
    integrations: 'Supabase Auth, push/notification workflows, and shared API contracts.',
  },
  {
    id: 'electron',
    title: 'Electron Desktop Applications',
    forWho: 'Operations teams that need desktop packaging beyond the browser.',
    delivers: 'Electron shells, Windows installers, and desktop UX for offline or branch workflows.',
    integrations: 'Local data stores, secured IPC, and sync with cloud APIs where needed.',
  },
  {
    id: 'ai-agents',
    title: 'AI Agents, RAG Chatbots & LLM Integration',
    forWho: 'Support, ops, and product teams that need grounded answers and reviewable agent output.',
    delivers: 'RAG pipelines, structured LLM outputs, agent workflows, and evaluation harnesses.',
    integrations: 'OpenAI, Groq, Gemini, ChromaDB, FAISS, LangChain, and LangGraph.',
  },
  {
    id: 'automation',
    title: 'Workflow Automation & API Integrations',
    forWho: 'Businesses replacing manual hand-offs between tools and AI services.',
    delivers:
      'Workflow and business-process automations across APIs, databases, notifications, and AI services.',
    integrations: 'n8n, Make.com, webhooks, email/SMS, and custom Python jobs.',
  },
  {
    id: 'backend-admin',
    title: 'Backend APIs, Databases & Admin Dashboards',
    forWho: 'Teams that need a solid service layer and an internal console to operate it.',
    delivers: 'Typed FastAPI services, validated models, and admin dashboards with clear audit trails.',
    integrations: 'PostgreSQL, MongoDB, Supabase RLS, Docker, and CI pipelines.',
  },
];

/** @deprecated Prefer serviceCards for the services UI. */
export const serviceAreas = serviceCards.map((card) => card.title);
