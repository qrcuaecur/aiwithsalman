export const profile = {
  name: {
    first: 'SALMAN',
    middle: 'IQBAL',
    last: 'JOYIA',
    full: 'Salman Iqbal Joyia',
  },
  roles: [
    'AI Automation Engineer',
    'FastAPI Developer',
    'AI/ML Developer & Researcher',
    'Data Science Consultant',
    'Full-Stack Web Developer',
  ],
  tagline: 'AI AUTOMATION ENGINEER · FASTAPI DEVELOPER · AI/ML RESEARCHER',
  subtitle:
    'I build intelligent automation systems, scalable FastAPI backends, AI/ML workflows, and high-performance web experiences that turn complex ideas into production-ready digital products.',
  email: 'salmanjoyiaa@gmail.com',
  github: 'https://github.com/salmanjoyiaa',
  linkedin: 'https://linkedin.com/in/salmanjoyiaa',
  siteUrl: 'https://aiwithsalman.vercel.app',
  portrait: '/images/salman-portrait.png',
  credibilityChips: [
    'AI/ML',
    'FastAPI',
    'Automation',
    'React / Next.js',
    'Data Science',
    'Backend Systems',
  ],
  stats: [
    { label: 'Years Experience', value: '3+' },
    { label: 'Projects Delivered', value: '15+' },
    { label: 'Certifications', value: '1' },
  ],
  certification: {
    title: 'Microsoft AI-900',
    description:
      'Azure AI Fundamentals certification demonstrating proficiency in AI concepts, machine learning, and responsible AI practices.',
    status: 'Verified certification',
  },
  about: {
    headline: 'Building at the intersection of intelligence, automation, and engineering.',
    paragraphs: [
      'I work at the intersection of artificial intelligence, backend engineering, automation, and modern web development. I build intelligent systems, scalable APIs, dashboards, predictive models, and automation tools that solve real-world problems.',
      "I'm an AI Automation Engineer specializing in building intelligent automation systems using n8n, Make.com, FastAPI, AI agents, and cloud APIs. I design end-to-end automation solutions that reduce manual work, improve operational efficiency, and integrate AI into real business workflows.",
      'With hands-on experience in AI systems, reinforcement learning, computer vision, backend engineering, and automation pipelines, I focus on practical, deployable solutions that create measurable business value.',
    ],
    highlights: [
      {
        title: 'Reinforcement Learning',
        description:
          'Q-Learning, DQN, PPO, SAC, A3C — building intelligent agents that learn from environment interactions.',
      },
      {
        title: 'AI Systems',
        description:
          'LLM integration, AI chatbots, computer vision, model inference — deploying AI into production workflows.',
      },
    ],
  },
  contact: {
    headline: "Let's build intelligent systems that feel effortless.",
    subtext:
      'Available for AI automation, FastAPI backend systems, data science consulting, full-stack development, and intelligent workflow products.',
  },
} as const;

export type Profile = typeof profile;
