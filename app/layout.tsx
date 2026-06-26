import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { Header } from '@/components/site/Header';
import { Footer } from '@/components/site/Footer';
import { OrganizationJsonLd, SoftwareApplicationJsonLd } from '@/components/seo/JsonLd';
import './globals.css';

/**
 * Root layout da landing Scorpius (T126 — MVP scaffold + seções + SEO).
 *
 * Stack de fontes via next/font:
 *  - Inter (sans) → headings + body, weights 400/500/600/700
 *  - JetBrains Mono (mono) → code snippets API Preview, weights 400/500
 *
 * Estrutura:
 *  - <Header /> sticky no topo com nav + CTA
 *  - <main>{children}</main> — cada página compõe suas seções
 *  - <Footer /> institucional
 *
 * SEO:
 *  - Metadata OpenGraph + Twitter cards
 *  - JSON-LD Organization + SoftwareApplication (Google rich results)
 *  - robots.txt e sitemap.xml via file convention
 *
 * NOTE: OG image dinâmico será adicionado no próximo commit
 * (requer @vercel/og ou sharp — fora do MVP para evitar build issues).
 * Placeholder atual: og:images aponta para /og.png que será um PNG estático.
 */

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://portalscorpius.com.br';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Scorpius — Plataforma de delivery multi-tenant',
    template: '%s · Scorpius',
  },
  description:
    'API-first delivery management para empresas que precisam de escala, controle e observabilidade. Integre em 5 minutos.',
  keywords: [
    'delivery',
    'logística',
    'multi-tenant',
    'API REST',
    'OpenTelemetry',
    'LGPD',
    'Brasil',
    'SaaS B2B',
  ],
  authors: [{ name: 'Scorpius Tecnologia', url: SITE_URL }],
  creator: 'Scorpius Tecnologia',
  publisher: 'Scorpius Tecnologia',
  alternates: {
    canonical: SITE_URL,
    languages: {
      'pt-BR': SITE_URL,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: SITE_URL,
    siteName: 'Scorpius',
    title: 'Scorpius — Plataforma de delivery multi-tenant',
    description:
      'API-first delivery management para empresas que precisam de escala, controle e observabilidade. Integre em 5 minutos.',
    // TODO próximo commit: substituir por opengraph-image.tsx dinâmico (1200x630)
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Scorpius — Plataforma de delivery multi-tenant',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Scorpius — Plataforma de delivery multi-tenant',
    description:
      'API-first delivery management. Integre em 5 minutos via REST + webhooks.',
    images: ['/og.png'],
    creator: '@scorpius',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  category: 'technology',
  classification: 'Business Software',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0b' },
    { media: '(prefers-color-scheme: light)', color: '#0a0a0b' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="flex min-h-dvh flex-col bg-bg-base antialiased">
        <OrganizationJsonLd />
        <SoftwareApplicationJsonLd />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
