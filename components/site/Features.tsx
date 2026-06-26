'use client';

import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import {
  Route,
  Building2,
  Webhook,
  Bell,
  FileCheck2,
  Activity,
  ShieldCheck,
  Code2,
  Gauge,
} from 'lucide-react';

/**
 * Features — grid de funcionalidades expostas ao cliente (T126).
 *
 * 9 cards organizados em grid responsivo 1/2/3 colunas.
 * Cada card: ícone amber + título + descrição curta (≤120 chars).
 *
 * Categorias cobertas:
 *  1. Roteirização inteligente
 *  2. Multi-tenant isolado
 *  3. Webhooks transacionais
 *  4. Notificações omnichannel
 *  5. Documentos com OCR
 *  6. Observabilidade nativa
 *  7. LGPD by design
 *  8. OpenAPI + SDKs
 *  9. SLA + métricas
 */

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: Route,
    title: 'Roteirização inteligente',
    description:
      'Algoritmo de otimização de rotas que reduz até 23% do tempo de entrega e 18% do custo com combustível.',
  },
  {
    icon: Building2,
    title: 'Multi-tenant isolado',
    description:
      'Cada empresa opera em namespace dedicado. Dados, webhooks e quotas são segregados por padrão.',
  },
  {
    icon: Webhook,
    title: 'Webhooks transacionais',
    description:
      'Receba eventos de entrega em tempo real. Retry exponencial, assinatura HMAC e dead-letter queue.',
  },
  {
    icon: Bell,
    title: 'Notificações omnichannel',
    description:
      'WhatsApp + SMS + push nativo para motoristas. Templates aprovados pela Meta Business API.',
  },
  {
    icon: FileCheck2,
    title: 'Documentos com OCR',
    description:
      'Capture comprovantes, notas fiscais e CT-e. OCR extrai metadados e valida contra a SEFAZ.',
  },
  {
    icon: Activity,
    title: 'Observabilidade nativa',
    description:
      'Métricas OpenTelemetry, traces distribuídos e logs estruturados. Integre com Datadog/Grafana.',
  },
  {
    icon: ShieldCheck,
    title: 'LGPD by design',
    description:
      'Consentimento granular, retenção configurável, anonimização automática e DPO dashboard nativo.',
  },
  {
    icon: Code2,
    title: 'OpenAPI + SDKs',
    description:
      'Spec OpenAPI 3.1.0 público. SDKs TypeScript, PHP e Python com type-safe clients gerados.',
  },
  {
    icon: Gauge,
    title: 'SLA + métricas',
    description:
      '99.97% de uptime garantido contratualmente. Status page público e SLA credit por downtime.',
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="relative scroll-mt-20 border-t border-border bg-bg-base py-24 sm:py-32"
    >
      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="eyebrow">Funcionalidades</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-text-primary sm:text-5xl">
            Tudo que sua operação precisa.{' '}
            <span className="text-text-muted">Nada que você não vai usar.</span>
          </h2>
          <p className="mt-6 text-lg text-text-secondary">
            Construído para times de engenharia que valorizam clareza e operadores
            que precisam de velocidade.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="card-feature group"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent/20">
                  <Icon className="h-6 w-6" aria-hidden />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-text-primary">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
