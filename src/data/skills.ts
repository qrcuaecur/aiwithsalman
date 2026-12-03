export type ExpertiseIcon = 'brain' | 'server' | 'layout' | 'database' | 'wrench';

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
      'Retrieval-augmented assistants, LLM applications, and agent workflows built in Python.',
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
    ],
    icon: 'brain',
  },
  {
    id: 'backend',
    title: 'Backend',
    description:
      'Typed, validated APIs and the services behind them, from request models to third-party integrations.',
    skills: [
      'FastAPI',
      'REST APIs',
      'Pydantic',
      'Asynchronous processing',
      'Service integrations',
    ],
    icon: 'server',
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description:
      'Interfaces and dashboards that stay fast and usable on every screen size.',
    skills: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'Responsive dashboards',
    ],
    icon: 'layout',
  },
  {
    id: 'data-ml',
    title: 'Data and ML',
    description:
      'Relational and document stores for application data, plus the Python stack for model work.',
    skills: ['PostgreSQL', 'MongoDB', 'Supabase', 'PyTorch', 'CNN', 'NumPy', 'pandas'],
    icon: 'database',
  },
  {
    id: 'engineering-tools',
    title: 'Engineering Tools',
    description:
      'Containers, CI, and automated tests that keep a project reproducible and safe to change.',
    skills: ['Docker', 'Git', 'GitHub Actions', 'Pytest', 'Playwright', 'Vercel'],
    icon: 'wrench',
  },
];

/** Tech stack mirrors the expertise groups and adds automation + AI tooling. */
export const techStackGroups: { title: string; items: string[] }[] = [
  ...expertiseCategories.map((category) => ({
    title: category.title,
    items: category.skills,
  })),
  { title: 'Automation', items: ['n8n', 'Make.com'] },
  {
    title: 'AI-assisted development',
    items: ['Claude', 'Cursor', 'Codex', 'Vercel'],
  },
];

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
      'Implement with FastAPI, Next.js, n8n, or Make.com as the job requires, and connect the APIs and services involved.',
  },
  {
    number: '04',
    title: 'Test and ship',
    description:
      'Verify behaviour with automated tests and real scenarios, deploy, and hand over with documentation.',
  },
];

export const serviceAreas = [
  'Generative AI and RAG applications',
  'AI agents and workflow automation',
  'FastAPI backend development',
  'Full-stack web applications',
  'API and service integrations',
  'Dashboards and internal tools',
];
