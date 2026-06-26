import type { Metadata } from 'next';
import { Hero } from '@/components/site/Hero';
import { Features } from '@/components/site/Features';
import { ApiPreview } from '@/components/site/ApiPreview';

/**
 * Home page — composição das seções MVP (T126).
 *
 * MVP inclui:
 *  1. Hero — headline + CTAs + trust line + métricas
 *  2. Features — 9 cards de funcionalidades
 *  3. API Preview — código real cURL/fetch/TypeScript com tabs
 *
 * Metadata específica por página (sobrescreve defaults do layout):
 *  - description única (call-to-action mais agressivo)
 *  - OG image dedicada (TODO: substituir /og.png estático por dinâmico)
 *
 * Roadmap (próximos commits):
 *  4. Pain points — 3 problemas reais
 *  5. Como funciona — fluxo visual
 *  6. Arquitetura Multi-tenant — diagrama interativo
 *  7. Preços — transparente
 *  8. Social proof — métricas e cases
 *  9. CTA final — formulário demo/contato
 */
export const metadata: Metadata = {
  title: 'Plataforma de delivery multi-tenant · API-first',
  description:
    'Crie entregas via REST em 5 minutos. Webhooks transacionais, OpenTelemetry, LGPD by design. SLA 99.97%. Teste grátis por 14 dias.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Scorpius — Crie entregas em 5 linhas de código',
    description:
      'API REST tipada, idempotente e documentada. Mesma spec serve SDKs TypeScript, PHP e Python.',
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <ApiPreview />
    </>
  );
}
