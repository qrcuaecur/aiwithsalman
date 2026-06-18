export interface ExpertiseCategory {
  id: string;
  title: string;
  description: string;
  focusAreas: string[];
  icon: string;
}

export const expertiseCategories: ExpertiseCategory[] = [
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    description:
      'Designing and deploying intelligent systems — from reinforcement learning agents to LLM integrations and computer vision pipelines.',
    focusAreas: [
      'Reinforcement Learning',
      'Deep Learning',
      'NLP',
      'LLM Integration',
      'Computer Vision',
      'Model Inference',
    ],
    icon: 'brain',
  },
  {
    id: 'backend',
    title: 'Backend Engineering',
    description:
      'Building scalable, production-grade APIs and backend systems with FastAPI, Python, and modern async patterns.',
    focusAreas: [
      'FastAPI',
      'REST APIs',
      'WebSockets',
      'Background Tasks',
      'Microservices',
      'Docker',
    ],
    icon: 'server',
  },
  {
    id: 'automation',
    title: 'Automation Systems',
    description:
      'End-to-end workflow automation using n8n, Make.com, and custom integrations that eliminate manual processes.',
    focusAreas: [
      'n8n Workflows',
      'Make.com',
      'AI Agents',
      'API Integrations',
      'Webhooks',
      'Business Process Automation',
    ],
    icon: 'workflow',
  },
  {
    id: 'data-science',
    title: 'Data Science',
    description:
      'Predictive modeling, data analysis, and dashboard automation that turn raw data into actionable business insights.',
    focusAreas: [
      'Predictive Modeling',
      'Data Analysis',
      'Pandas / NumPy',
      'Scikit-learn',
      'Dashboard Automation',
      'Analytics Pipelines',
    ],
    icon: 'chart',
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    description:
      'Modern, performant web interfaces with React, Next.js, and TypeScript — built for speed and user experience.',
    focusAreas: [
      'React',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Responsive Design',
      'Performance Optimization',
    ],
    icon: 'layout',
  },
  {
    id: 'cloud-db',
    title: 'Cloud / Databases',
    description:
      'Cloud infrastructure, database design, and deployment strategies for reliable, scalable production systems.',
    focusAreas: [
      'AWS / Azure',
      'PostgreSQL',
      'MongoDB',
      'Firebase',
      'SQL',
      'Git & GitHub',
    ],
    icon: 'cloud',
  },
];

export const techStackGroups = {
  Languages: ['Python', 'JavaScript', 'TypeScript', 'SQL'],
  'AI / ML': ['TensorFlow', 'PyTorch', 'Scikit-learn', 'Pandas', 'NumPy'],
  Backend: ['FastAPI', 'Flask', 'Node.js', 'Docker', 'APIs'],
  'Frontend & Tools': [
    'React',
    'Next.js',
    'n8n',
    'Make.com',
    'MongoDB',
    'Firebase',
    'GitHub',
  ],
} as const;

export const techStack = [
  'Python',
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'FastAPI',
  'Flask',
  'TensorFlow',
  'PyTorch',
  'Scikit-learn',
  'Pandas',
  'NumPy',
  'SQL',
  'MongoDB',
  'Firebase',
  'n8n',
  'Make.com',
  'Docker',
  'GitHub',
  'APIs',
] as const;

export const automationLabItems = [
  {
    id: 'workflow-automation',
    title: 'Intelligent Workflow Automation',
    description:
      'n8n and Make.com pipelines that connect CRM, accounting, email, and custom APIs into seamless automated workflows.',
    tags: ['n8n', 'Make.com', 'API Integration'],
  },
  {
    id: 'ai-backends',
    title: 'AI-Assisted Backend Systems',
    description:
      'FastAPI backends that power AI inference, real-time predictions, and intelligent webhook processing at scale.',
    tags: ['FastAPI', 'Python', 'Webhooks'],
  },
  {
    id: 'api-integrations',
    title: 'API Integrations',
    description:
      'Reliable API-to-API synchronization with data transformation, error handling, and zero manual intervention.',
    tags: ['REST APIs', 'Webhooks', 'Python'],
  },
  {
    id: 'data-pipelines',
    title: 'Data Pipelines',
    description:
      'Automated data extraction from emails, documents, and databases with transformation and scheduled reporting.',
    tags: ['Data Processing', 'Automation', 'ETL'],
  },
  {
    id: 'predictive-analytics',
    title: 'Predictive Analytics',
    description:
      'Machine learning models and dashboards that forecast trends and deliver actionable business insights.',
    tags: ['ML', 'Scikit-learn', 'Dashboards'],
  },
  {
    id: 'ml-prototypes',
    title: 'Machine Learning Prototypes',
    description:
      'Rapid ML prototypes — from NLP experiments to computer vision systems — designed for production deployment.',
    tags: ['PyTorch', 'TensorFlow', 'NLP'],
  },
];

export const serviceSteps = [
  {
    number: '01',
    title: 'Understand Problem',
    description:
      'Deep dive into business challenges, goals, and current workflows to identify automation opportunities.',
  },
  {
    number: '02',
    title: 'Design Workflow',
    description:
      'Architect a clear automation solution, mapping data flows, integrations, and AI components needed.',
  },
  {
    number: '03',
    title: 'Build & Integrate',
    description:
      'Using n8n, Make.com, FastAPI, or custom code, build the system and integrate all necessary APIs and services.',
  },
  {
    number: '04',
    title: 'Test & Optimize',
    description:
      'Thorough testing, performance optimization, and deployment to production with ongoing monitoring and support.',
  },
];

export const serviceAreas = [
  'AI Automation & Workflow Design',
  'FastAPI Backend Development',
  'Data Science & Predictive Modeling',
  'Full-Stack Web Applications',
  'API Integration & Data Pipelines',
  'ML Prototypes & AI Systems',
];
