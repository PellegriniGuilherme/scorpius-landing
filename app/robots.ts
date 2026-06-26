import type { MetadataRoute } from 'next';

/**
 * robots.txt gerado via Next.js file convention (T126 — SEO).
 *
 * Em produção, hospeda em https://portalscorpius.com.br/robots.txt
 * Crawlers: todos permitidos. Sitemap declarado.
 */
export default function robots(): MetadataRoute.Robots {
  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://portalscorpius.com.br';

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
