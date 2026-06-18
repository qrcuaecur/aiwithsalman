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

export const metadata: Metadata = {
  metadataBase: new URL('https://aiwithsalman.vercel.app'),
  title: 'Salman Iqbal Joyia | AI Automation Engineer & FastAPI Developer',
  description:
    'Portfolio of Salman Joyia, an AI Automation Engineer and FastAPI Developer building intelligent automation systems, scalable backends, AI/ML workflows, and modern web applications.',
  keywords: [
    'AI automation',
    'FastAPI',
    'Python',
    'AI/ML',
    'Next.js',
    'React',
    'automation engineer',
    'data science',
  ],
  authors: [{ name: 'Salman Iqbal Joyia' }],
  openGraph: {
    siteName: 'Salman Iqbal Joyia',
    title: 'Salman Iqbal Joyia | AI Automation Engineer & FastAPI Developer',
    description:
      'Building intelligent automation systems, scalable FastAPI backends, AI/ML workflows, and high-performance web experiences.',
    type: 'website',
    url: 'https://aiwithsalman.vercel.app',
    images: [
      {
        url: '/images/salman-portrait.png',
        width: 1200,
        height: 1200,
        alt: 'Salman Iqbal Joyia — AI Automation Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Salman Iqbal Joyia | AI Automation Engineer',
    description:
      'Intelligent automation systems, scalable backends, and AI/ML workflows.',
    images: ['/images/salman-portrait.png'],
  },
};

export const viewport: Viewport = {
  themeColor: '#050609',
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
      <body className="bg-cinematic-bg text-cinematic-text antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
