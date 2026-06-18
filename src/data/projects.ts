export type ProjectStatus = 'Production' | 'Prototype' | 'Research' | 'Client Work';
export type ProjectCategory =
  | 'Automation'
  | 'Backend'
  | 'AI/ML'
  | 'Full-Stack'
  | 'Data Science';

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
  liveUrl?: string;
  status: ProjectStatus;
  category: ProjectCategory;
  image?: string;
  imageAlt?: string;
}

export const projects: Project[] = [
  {
    id: 'ai-automation-workflows',
    title: 'AI-Powered Automation Workflows',
    shortDescription:
      'End-to-end automation workflows using n8n and Make.com for enterprise clients, integrating multiple APIs and services.',
    problem:
      'Manual data entry and disconnected systems created hours of repetitive work and inconsistent data across teams.',
    solution:
      'Built end-to-end automation workflows using n8n and Make.com, integrating multiple APIs, webhooks, and services into unified pipelines.',
    techStack: ['n8n', 'Make.com', 'APIs', 'Webhooks'],
    features: [
      'Multi-service API orchestration',
      'Webhook-driven event processing',
      'Automated data transformation',
      'Error handling and retry logic',
    ],
    impact: 'Reduced manual data entry by 95% and saved 15+ hours per week',
    status: 'Client Work',
    category: 'Automation',
  },
  {
    id: 'fastapi-ai-backend',
    title: 'FastAPI-Based AI Backend',
    shortDescription:
      'High-performance FastAPI backend for AI inference, supporting real-time model predictions and webhook integrations.',
    problem:
      'Existing systems needed low-latency AI inference with reliable webhook integrations and production-grade uptime.',
    solution:
      'Developed a high-performance FastAPI backend for AI inference with async endpoints, PostgreSQL persistence, and Docker deployment.',
    techStack: ['FastAPI', 'Python', 'PostgreSQL', 'Docker'],
    features: [
      'Async request handling',
      'Real-time model inference',
      'Webhook integrations',
      'Containerized deployment',
    ],
    impact: '< 100ms response times for AI inference with 99.9% uptime',
    status: 'Production',
    category: 'Backend',
  },
  {
    id: 'ai-passport-photo-saas',
    title: 'AI Passport Photo SaaS',
    shortDescription:
      'SaaS platform using computer vision and AI to automatically generate professional passport photos from uploaded images.',
    problem:
      'Manual passport photo processing was slow, inconsistent, and required specialized knowledge of compliance requirements.',
    solution:
      'Built a SaaS platform that uses computer vision and AI to automatically generate compliant passport photos from uploaded images.',
    techStack: ['FastAPI', 'Computer Vision', 'LLM', 'React'],
    features: [
      'Automated image processing',
      'Compliance-aware cropping',
      'AI-powered quality checks',
      'Web-based upload interface',
    ],
    impact: 'Automated photo processing from 30 mins to 30 seconds per image',
    status: 'Production',
    category: 'AI/ML',
  },
  {
    id: 'ai-analytics-chatbot',
    title: 'AI Analytics Chatbot',
    shortDescription:
      'LLM-powered chatbot that answers business analytics questions in natural language, querying data warehouses in real-time.',
    problem:
      'Teams spent time running ad-hoc analytics queries and digging through dashboards instead of getting instant insights.',
    solution:
      'Created an LLM-powered chatbot that understands natural language questions and delivers insights by querying data warehouses in real-time.',
    techStack: ['OpenAI', 'LLM Fine-tuning', 'FastAPI', 'Python'],
    features: [
      'Natural language query interface',
      'Real-time data warehouse access',
      'Context-aware responses',
      'FastAPI backend integration',
    ],
    impact: 'Enabled non-technical stakeholders to access data independently',
    status: 'Production',
    category: 'Data Science',
  },
  {
    id: 'monitoring-alerting',
    title: 'Monitoring & Alerting System',
    shortDescription:
      'Real-time monitoring system that tracks system health, detects anomalies, and sends intelligent alerts via multiple channels.',
    problem:
      'Critical system issues were detected too late, leading to downtime and delayed incident response.',
    solution:
      'Built a real-time monitoring system with anomaly detection and intelligent multi-channel alerting via Slack and webhooks.',
    techStack: ['Python', 'WebSockets', 'n8n', 'Slack Integration'],
    features: [
      'Real-time health monitoring',
      'Anomaly detection',
      'Multi-channel alerting',
      'WebSocket live updates',
    ],
    impact: '24/7 automated monitoring with 10s response time for critical issues',
    status: 'Production',
    category: 'Automation',
  },
  {
    id: 'ai-voice-calling-agent',
    title: 'AI Voice Calling Agent',
    shortDescription:
      'AI-powered phone assistant using Twilio and n8n that answers calls, understands voice instructions, and performs tasks.',
    problem:
      'Manual phone-based task handling was time-consuming and unavailable outside business hours.',
    solution:
      'Developed an AI-powered phone assistant using Twilio and n8n that answers calls, understands voice instructions, and performs tasks like sending emails and managing calendar events.',
    techStack: ['Twilio', 'n8n', 'OpenAI', 'Voice AI', 'Webhooks'],
    features: [
      'Voice-to-action processing',
      'Natural language understanding',
      'Email and calendar integration',
      '24/7 availability',
    ],
    impact:
      'Hands-free task automation with 24/7 availability and natural language understanding',
    status: 'Prototype',
    category: 'Automation',
  },
];
