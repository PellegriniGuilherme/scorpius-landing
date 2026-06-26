# Scorpius Landing (`@scorpius/landing`) — T126

Landing page pública do Scorpius Move Hub, em `portalscorpius.com.br` (planejado).

## Stack

- **Next.js 15** App Router (SSG/SSR p/ SEO)
- **React 19** + TypeScript 5.7
- **TailwindCSS 3.4** (design system próprio, NÃO tema admin do Hub)
- **Framer Motion 11** (scroll animations — próximo commit)
- **Lucide React** (ícones SVG consistentes)

## Diferenciação visual (Atlas — obrigatória)

| Aspecto          | Hub Admin              | Landing                       |
| ---------------- | ---------------------- | ----------------------------- |
| Backdrop         | `slate-900 (#0f172a)`  | `charcoal (#0a0a0b)` zinc-950 |
| Accent           | `orange-500 (#f97316)` | `amber-500 (#f59e0b)`         |
| Tipografia       | System sans            | Inter + JetBrains Mono        |
| Density          | Compacta (admin)       | Generosa (marketing)          |
| Audience         | Operadores B2B         | Prospects B2B + devs          |

## Scripts

```bash
pnpm dev        # dev server em :3001 (Hub usa :3000)
pnpm build      # build de produção (SSG por padrão)
pnpm start      # serve build em :3001
pnpm lint       # next lint
pnpm typecheck  # tsc --noEmit
pnpm format     # prettier write
```

## Estrutura

```
apps/scorpius-landing/
├── app/
│   ├── globals.css       # Tailwind + tokens (NÃO importar do Hub)
│   ├── layout.tsx        # Root layout, fonts (Inter + JetBrains Mono), metadata
│   └── page.tsx          # Home — stub no MVP; Hero/Features/API Preview nos próximos commits
├── public/               # Assets estáticos (favicon, OG image — próximo commit)
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts    # Paleta charcoal+amber (não admin)
└── postcss.config.mjs
```

## Roadmap (T126 MVP → próximo)

- [x] Scaffold Next.js + Tailwind + tipografia
- [ ] Hero + Features + API Preview com Framer Motion
- [ ] SEO: meta tags, OG, JSON-LD schema.org (Organization + SoftwareApplication)
- [ ] Mapa Brasil animado com 多点配送
- [ ] Diagrama interativo multi-tenant
- [ ] Seções restantes (Pain points, Como funciona, Preços, Social proof, CTA final)
- [ ] Lighthouse 95+ (Performance, A11y, Best Practices, SEO)

## Convenção

- **NÃO** importar de `apps/scorpius-hub/*` ou `packages/*` — landing é standalone.
- **NÃO** usar tokens slate/laranja do Hub. Charcoal + amber próprios.
- **Commits atômicos**: scaffold → Hero/Features/API → SEO → polish.
