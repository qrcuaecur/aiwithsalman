import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Playfair_Display } from 'next/font/google';
import './globals.css';
import { SmoothScroll } from '@/components/SmoothScroll';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const SITE_URL = 'https://aiwithsalman.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Salman Iqbal Joyia | AI Automation Engineer & FastAPI Developer',
  description:
    'Portfolio of Salman Iqbal Joyia — AI Automation Engineer and FastAPI Developer building intelligent automation systems, n8n workflows, AI agents, scalable backends, and modern web applications.',
  keywords: [
    'AI automation',
    'AI agents',
    'n8n automation',
    'Make.com automation',
    'FastAPI',
    'FastAPI developer portfolio',
    'Python developer',
    'AI/ML',
    'machine learning',
    'reinforcement learning',
    'Next.js',
    'React',
    'automation engineer',
    'data science',
    'backend engineer',
    'workflow automation',
    'API integration',
    'computer vision',
    'LLM integration',
    'Salman Iqbal Joyia',
  ],
  authors: [{ name: 'Salman Iqbal Joyia' }],
  creator: 'Salman Iqbal Joyia',
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
  openGraph: {
    siteName: 'Salman Iqbal Joyia — AI Automation Engineer',
    title: 'Salman Iqbal Joyia | AI Automation Engineer & FastAPI Developer',
    description:
      'Building intelligent automation systems, n8n workflows, AI agents, scalable FastAPI backends, and high-performance web experiences.',
    type: 'website',
    url: SITE_URL,
    locale: 'en_US',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Salman Iqbal Joyia — AI Automation Engineer & FastAPI Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Salman Iqbal Joyia | AI Automation Engineer & FastAPI Developer',
    description:
      'Intelligent automation systems, n8n workflows, AI agents, scalable backends, and AI/ML workflows.',
    images: ['/images/og-image.png'],
  },
};

export const viewport: Viewport = {
  themeColor: '#050609',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Salman Iqbal Joyia — AI Automation Engineer',
      description:
        'Portfolio of Salman Iqbal Joyia — AI Automation Engineer, FastAPI Developer, and AI/ML Researcher.',
      inLanguage: 'en-US',
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Salman Iqbal Joyia',
      url: SITE_URL,
      jobTitle: 'AI Automation Engineer',
      description:
        'AI Automation Engineer specializing in n8n workflows, AI agents, FastAPI backends, and machine learning systems.',
      sameAs: [
        'https://github.com/salmanjoyiaa',
        'https://linkedin.com/in/salmanjoyiaa',
      ],
      knowsAbout: [
        'AI Automation',
        'n8n Workflows',
        'AI Agents',
        'FastAPI',
        'Python',
        'Machine Learning',
        'Reinforcement Learning',
        'Computer Vision',
        'Data Science',
        'React',
        'Next.js',
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-cinematic-bg text-cinematic-text antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
