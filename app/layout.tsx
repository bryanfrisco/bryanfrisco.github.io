import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import { LangProvider } from '@/lib/i18n';
import { content } from '@/lib/content';
import { SITE } from '@/lib/site';
import './globals.css';

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});

const en = content.en;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: en.meta.title,
  description: en.meta.description,
  authors: [{ name: 'Bryan Frisco Peraira', url: SITE.url }],
  alternates: { canonical: '/' },
  icons: { icon: '/media/favicon.ico' },
  openGraph: {
    type: 'profile',
    siteName: 'Bryan Frisco Peraira',
    title: en.meta.title,
    description: 'I build business software people use every day: Odoo modules, web and mobile apps.',
    url: '/',
    images: [{ url: '/media/og-image.jpg', width: 1200, height: 630, alt: 'Bryan Frisco Peraira, full-stack developer for ERP, backend and mobile' }],
    firstName: 'Bryan Frisco',
    lastName: 'Peraira',
  },
  twitter: { card: 'summary_large_image' },
  verification: { google: 'u84EPDmr2MZtLzWWcf6DeMsm8LBHMyBnoBpk5A78dII' },
};

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
  colorScheme: 'dark',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE.url}/#person`,
      name: 'Bryan Frisco Peraira',
      alternateName: ['Bryan Frisco', 'bryanfrisco'],
      url: `${SITE.url}/`,
      image: `${SITE.url}/media/bryan-frisco-peraira.jpg`,
      jobTitle: 'Full-stack Developer, ERP, Backend & Mobile',
      description: 'Full-stack developer in Jakarta who builds Odoo ERP modules, backend services, and web and mobile apps.',
      address: { '@type': 'PostalAddress', addressLocality: 'Jakarta', addressCountry: 'ID' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universitas Esa Unggul' },
      knowsAbout: ['Odoo', 'ERP', 'Python', 'PostgreSQL', 'FastAPI', 'Next.js', 'Flutter', 'Dart', 'React Native', 'Supabase', 'Full-stack development', 'Backend development', 'Mobile development'],
      knowsLanguage: ['id', 'en'],
      sameAs: [SITE.github],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: `${SITE.url}/`,
      name: 'Bryan Frisco Peraira',
      inLanguage: ['en', 'id'],
      publisher: { '@id': `${SITE.url}/#person` },
    },
    {
      '@type': 'ProfilePage',
      url: `${SITE.url}/`,
      name: en.meta.title,
      dateModified: '2026-12-20',
      mainEntity: { '@id': `${SITE.url}/#person` },
    },
  ],
};

// Runs before paint: marks the page so the hero can wait for its entrance
// animation, unless the visitor prefers reduced motion.
const motionFlag = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js-motion')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <link rel="preconnect" href="https://challenges.cloudflare.com" />
      </head>
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
