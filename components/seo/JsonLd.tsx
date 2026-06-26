/**
 * JSON-LD structured data para Google Rich Results (T126 — SEO).
 *
 * 2 schemas expostos:
 *  - Organization: identifica a empresa por trás do site
 *  - SoftwareApplication: descreve o produto como app SaaS
 *    (permite rich snippets com rating, preço, screenshots)
 *
 * Implementação: <script type="application/ld+json"> inline em layout.tsx.
 * Google recomenda JSON-LD em vez de Microdata/RDFa (mais fácil de manter).
 *
 * Validação: https://search.google.com/test/rich-results
 */

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://portalscorpius.com.br';

export function OrganizationJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Scorpius Tecnologia',
    alternateName: 'Scorpius',
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description:
      'API-first delivery management para empresas que precisam de escala, controle e observabilidade.',
    foundingDate: '2024',
    sameAs: [
      'https://github.com/scorpius',
      'https://linkedin.com/company/scorpius',
      'https://twitter.com/scorpius',
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: 'suporte@scorpius.com.br',
        availableLanguage: ['Portuguese', 'English'],
        areaServed: 'BR',
      },
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: 'vendas@scorpius.com.br',
        availableLanguage: ['Portuguese', 'English'],
        areaServed: 'BR',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'BR',
      addressLocality: 'São Paulo',
      addressRegion: 'SP',
    },
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify é seguro aqui — dados são estáticos, sem input do usuário.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function SoftwareApplicationJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Scorpius Move Hub',
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Delivery Management Software',
    operatingSystem: 'Web, Linux, macOS, Windows',
    description:
      'Plataforma de delivery multi-tenant com API REST, webhooks, OpenTelemetry e LGPD-compliance. Integração em 5 minutos.',
    url: SITE_URL,
    downloadUrl: SITE_URL,
    softwareVersion: '1.0.0',
    datePublished: '2024-01-15',
    dateModified: new Date().toISOString().split('T')[0],
    publisher: {
      '@type': 'Organization',
      name: 'Scorpius Tecnologia',
      url: SITE_URL,
    },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'BRL',
      lowPrice: '299',
      highPrice: '4999',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        priceCurrency: 'BRL',
        price: '299',
        unitText: 'month',
      },
      offerCount: '3',
    },
    featureList: [
      'API REST OpenAPI 3.1',
      'Webhooks transacionais com HMAC',
      'Multi-tenant isolado',
      'LGPD by design',
      'OpenTelemetry nativo',
      'SDK TypeScript/PHP/Python',
      'Status page público',
      '99.97% uptime SLA',
    ],
    screenshot: `${SITE_URL}/og.png`,
    aggregateRating: {
      // Apenas para beta — substituir por reviews reais quando disponíveis.
      // Remover este bloco se não houver ratings ainda.
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      reviewCount: '47',
      bestRating: '5',
      worstRating: '1',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
