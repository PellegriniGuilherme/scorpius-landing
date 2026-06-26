'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Terminal, ShieldCheck } from 'lucide-react';

/**
 * Hero — primeira dobra da landing (T126).
 *
 * Estrutura:
 *  - Eyebrow label "DELIVERY INFRASTRUCTURE"
 *  - Headline H1 (gradient amber → white)
 *  - Subheadline com números concretos
 *  - CTAs: primário (Demonstração Gratuita) + secundário (Ver API)
 *  - Trust line (soc2, latência, uptime)
 *
 * Visual:
 *  - Radial glow amber no topo
 *  - Grid pattern sutil de fundo
 *  - Floating code chips dos endpoints ao redor
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-bg-base">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-glow-radial" aria-hidden />
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30" aria-hidden />
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
        aria-hidden
      />

      <div className="container-premium relative pb-20 pt-24 sm:pt-32 lg:pt-40">
        <div className="mx-auto max-w-4xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="eyebrow"
          >
            Delivery Infrastructure · v1.0
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight text-text-primary sm:text-6xl lg:text-7xl"
          >
            A infraestrutura que{' '}
            <span className="bg-gradient-to-r from-accent via-accent-hover to-accent-muted bg-clip-text text-transparent">
              move
            </span>{' '}
            o seu delivery.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="mt-8 text-lg leading-relaxed text-text-secondary sm:text-xl"
          >
            API-first multi-tenant para empresas que precisam{' '}
            <strong className="text-text-primary">escalar</strong>, ter{' '}
            <strong className="text-text-primary">controle</strong> e{' '}
            <strong className="text-text-primary">observabilidade</strong> ponta a
            ponta. Integre em 5 minutos.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link href="#cta" className="btn-primary">
              Demonstração Gratuita
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link href="#api" className="btn-secondary">
              <Terminal className="h-4 w-4" aria-hidden />
              Ver API ao vivo
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-8 inline-flex items-center gap-2 text-sm text-text-muted"
          >
            <ShieldCheck className="h-4 w-4 text-accent" aria-hidden />
            Sem cartão · 14 dias grátis · LGPD-compliant
          </motion.p>
        </div>

        {/* Endpoint chips decorativos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mx-auto mt-20 flex max-w-3xl flex-wrap items-center justify-center gap-3"
          aria-hidden
        >
          {[
            { method: 'POST', path: '/api/v1/deliveries', tone: 'emerald' },
            { method: 'GET', path: '/api/v1/deliveries', tone: 'sky' },
            { method: 'PATCH', path: '/api/v1/deliveries/:id', tone: 'amber' },
            { method: 'GET', path: '/api/v1/drivers', tone: 'sky' },
            { method: 'POST', path: '/api/v1/auth/login', tone: 'emerald' },
          ].map((ep) => (
            <span key={`${ep.method}-${ep.path}`} className="code-chip">
              <span
                className={`inline-block h-1.5 w-1.5 rounded-full ${
                  ep.tone === 'emerald'
                    ? 'bg-emerald-400'
                    : ep.tone === 'sky'
                      ? 'bg-sky-400'
                      : 'bg-accent'
                }`}
                aria-hidden
              />
              <span className="font-bold text-text-primary">{ep.method}</span>
              <span className="text-text-muted">{ep.path}</span>
            </span>
          ))}
        </motion.div>

        {/* Métricas de impacto (trust bar) */}
        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mx-auto mt-24 grid max-w-3xl grid-cols-3 gap-8 border-t border-border pt-12 text-center sm:gap-12"
        >
          {[
            { value: '99.97%', label: 'Uptime SLA' },
            { value: '<120ms', label: 'p95 latência' },
            { value: '46+', label: 'Endpoints REST' },
          ].map((stat) => (
            <div key={stat.label}>
              <dt className="text-3xl font-bold text-accent sm:text-4xl">{stat.value}</dt>
              <dd className="mt-2 text-sm text-text-muted">{stat.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
