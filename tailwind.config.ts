import type { Config } from 'tailwindcss';

/**
 * Design system da landing Scorpius (T126).
 *
 * Diferencia OBRIGATÓRIA do tema admin do Hub (que usa slate + laranja #f97316):
 * - **Charcoal escuro** (zinc-950/900) como fundo — não slate-900 do Hub
 * - **Amber/gold** (#f59e0b, #fbbf24, #fde68a) como accent — não laranja do Hub
 * - Tipografia premium (Inter + Geist Mono via next/font)
 * - Espaçamento generoso, foco em respiro
 *
 * Inspiração: landing pages de fintech B2B premium (Stripe, Linear, Vercel),
 * mas com paleta warm dark (amber) em vez de purple/blue genéricos.
 */
const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Backdrop layers — charcoal escalonado
        bg: {
          base: '#0a0a0b',     // z[0] — body
          elevated: '#111113', // z[1] — cards
          panel: '#18181b',    // z[2] — surface panels
          inset: '#27272a',    // z[3] — inputs/code blocks
        },
        // Texto — warm white pra reduzir cansaço
        text: {
          primary: '#fafaf9',   // stone-50 — headings
          secondary: '#e7e5e4', // stone-200 — body
          muted: '#a8a29e',     // stone-400 — labels/captions
          subtle: '#78716c',    // stone-500 — disabled
        },
        // Accent — amber/gold (T126 diferenciação obrigatória)
        accent: {
          DEFAULT: '#f59e0b',  // amber-500 — primary CTA
          hover: '#fbbf24',    // amber-400 — hover state
          muted: '#fde68a',    // amber-200 — backgrounds/halos
          deep: '#d97706',     // amber-600 — pressed/active
        },
        // Borders e divisores
        border: {
          DEFAULT: '#27272a',  // zinc-800
          strong: '#3f3f46',   // zinc-700
          accent: 'rgba(245, 158, 11, 0.3)', // amber com transparência
        },
      },
      fontFamily: {
        // next/font define --font-inter e --font-geist-mono via CSS variables
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      backgroundImage: {
        // Radial glow amber (decoração de hero)
        'glow-radial':
          'radial-gradient(circle at 50% 0%, rgba(245, 158, 11, 0.15) 0%, transparent 60%)',
        // Subtle grid (textura)
        'grid-pattern':
          'linear-gradient(rgba(245, 158, 11, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(245, 158, 11, 0.04) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid': '48px 48px',
      },
    },
  },
  plugins: [],
};

export default config;
