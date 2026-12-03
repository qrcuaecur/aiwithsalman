import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Playfair_Display } from 'next/font/google';
import './globals.css';
import { SmoothScroll } from '@/components/SmoothScroll';
import { Preloader, introScript } from '@/components/Preloader';
import { profile } from '@/data/profile';
import { expertiseCategories } from '@/data/skills';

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

const SITE_URL = profile.siteUrl;
const SITE_TITLE =
  'Salman Joyia | Full-Stack AI Engineer — Web, Mobile & Desktop | Python, FastAPI, Next.js, Electron';
const SITE_DESCRIPTION =
  'Portfolio of Muhammad Salman Iqbal (Salman Joyia), a Full-Stack AI Engineer building AI-enabled web, mobile, and desktop applications — FastAPI services, Next.js products, Electron apps, RAG assistants, AI agents, and workflow automation.';
const OG_IMAGE = '/images/og-image.png';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    'Salman Joyia',
    'Muhammad Salman Iqbal',
    'Full-Stack AI Engineer',
    'Python',
    'FastAPI',
    'Next.js',
    'Electron',
    'AI Agents',
    'RAG',
    'Automation',
    'Web Mobile Desktop Applications',
  ],
  authors: [{ name: profile.name.full, url: SITE_URL }],
  creator: profile.name.full,
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
  openGraph: {
    siteName: 'Salman Joyia',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: 'website',
    url: SITE_URL,
    locale: 'en_US',
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Salman Joyia, Full-Stack AI Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: '/favicon.ico',
  },
};

export const viewport: Viewport = {
  themeColor: '#0B0B0F',
  colorScheme: 'dark',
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
      name: 'Salman Joyia',
      description: SITE_DESCRIPTION,
      inLanguage: 'en-US',
      publisher: { '@id': `${SITE_URL}/#person` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: profile.name.legal,
      alternateName: profile.name.full,
      url: SITE_URL,
      image: `${SITE_URL}${OG_IMAGE}`,
      email: `mailto:${profile.email}`,
      jobTitle: profile.role,
      description: profile.subtitle,
      sameAs: [profile.github, profile.linkedin],
      knowsAbout: expertiseCategories.flatMap((category) => category.skills),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The intro script sets data-intro on <html> before hydration.
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-cinematic-bg text-cinematic-text antialiased">
        <Preloader />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
