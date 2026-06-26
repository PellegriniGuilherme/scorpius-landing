'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

/**
 * Header — top nav fixo da landing (T126).
 *
 * Sticky com backdrop-blur quando scrolla. Logo + 4 nav links
 * + CTA primário "Demonstração Gratuita".
 *
 * Mobile: nav links escondem <md, só CTA aparece + menu hamburger (próximo).
 */
export function Header() {
  const navLinks = [
    { href: '#features', label: 'Funcionalidades' },
    { href: '#api', label: 'API' },
    { href: '#como-funciona', label: 'Como funciona' },
    { href: '#precos', label: 'Preços' },
  ];

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="sticky top-0 z-50 border-b border-border/60 bg-bg-base/80 backdrop-blur-md"
    >
      <div className="container-premium flex h-16 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-bold text-text-primary"
          aria-label="Scorpius — página inicial"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-accent text-bg-base shadow-lg shadow-accent/30">
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden className="h-5 w-5">
              <path d="M2 2h5v5H2V2zm0 7h5v5H2V9zm7-7h5v5H9V2zm0 7h5v5H9V9z" />
            </svg>
          </span>
          Scorpius
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-text-secondary transition-colors hover:text-text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="#cta"
            className="hidden text-sm text-text-secondary transition-colors hover:text-text-primary sm:block"
          >
            Login
          </Link>
          <Link href="#cta" className="btn-primary !px-4 !py-2 text-sm">
            Demonstração Gratuita
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
