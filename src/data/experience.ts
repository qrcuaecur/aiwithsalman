export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  start: string;
  end: string;
  bullets: string[];
}

/**
 * Professional experience from the supplied CV.
 * Do not invent dates, employers, or metrics beyond this list.
 */
export const experienceItems: ExperienceItem[] = [
  {
    id: 'dreamstate',
    company: 'DreamState',
    role: 'Artificial Intelligence Engineer',
    start: 'Feb 2025',
    end: 'Present',
    bullets: [
      'Develop Python/FastAPI backends and integrations for AI agents, RAG-powered chatbots, and business automation, connecting LLM services, retrieval pipelines, and operational data.',
      'Build and iterate on Next.js dashboards and workflow applications using Supabase/PostgreSQL for data services and Vercel for deployments.',
      'Use Claude, OpenAI Codex, Cursor, and Google Antigravity as coding assistants for implementation, debugging, and faster delivery, with developer-led review and testing.',
    ],
  },
  {
    id: 'turing',
    company: 'Turing',
    role: 'AI Software Engineer / Model Evaluation',
    start: 'Mar 2026',
    end: 'Present',
    bullets: [
      'Design and validate software-engineering evaluation tasks, verifiers, and rubrics for assessing AI-generated code, debugging, and problem solving.',
      'Investigate failed model attempts and task environments; review outputs for correctness, edge cases, maintainability, and consistency across repeated runs.',
    ],
  },
  {
    id: 'upwork',
    company: 'Upwork',
    role: 'Freelance AI & Python Developer',
    start: 'Oct 2023',
    end: 'Dec 2024',
    bullets: [
      'Developed FastAPI services, MongoDB-backed workflows, asynchronous processing, and Python automation; integrated external APIs and LLM capabilities.',
      'Containerized applications with Docker and coordinated application interfaces, backend data models, and integration debugging.',
    ],
  },
  {
    id: 'nexskill',
    company: 'NeXskill — Be Productive',
    role: 'AI/ML Intern',
    start: 'Dec 2024',
    end: 'Feb 2025',
    bullets: [
      'Practiced Python data preprocessing, model training, and evaluation; gained hands-on exposure to Microsoft Azure AI/ML tooling through internship training.',
    ],
  },
];
