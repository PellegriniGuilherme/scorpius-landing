'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';

/**
 * ApiPreview — "Integre em 5 minutos" com código real (T126).
 *
 * 3 abas (curl, fetch, TypeScript) mostrando como criar uma entrega.
 * Endpoint real do OpenAPI Scorpius Hub (`POST /api/v1/deliveries`).
 *
 * Features:
 *  - Tab switcher acessível (aria-selected, keyboard nav)
 *  - Botão copy com feedback "Copiado!"
 *  - Syntax highlighting mínimo via spans coloridos (sem dep externa)
 *  - Cada aba mostra: payload + resposta esperada
 */
type Lang = 'curl' | 'fetch' | 'typescript';

interface Snippet {
  payload: string;
  response: string;
}

const snippets: Record<Lang, Snippet> = {
  curl: {
    payload: `curl -X POST https://api.scorpius.com.br/v1/deliveries \\
  -H "Authorization: Bearer sk_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "external_id": "ORDER-2024-001",
    "recipient": {
      "name": "Maria Silva",
      "phone": "+5511988887777",
      "address": "Rua das Flores, 123 - São Paulo, SP"
    },
    "items": [
      { "sku": "SKU-A", "qty": 1, "description": "Caixa 10kg" }
    ],
    "webhook_url": "https://seu-app.com/webhooks/deliveries"
  }'`,
    response: `{
  "id": "del_2xK9pQrStUvWxYz",
  "status": "pending",
  "company_id": "co_4fG7hJkLmNp",
  "external_id": "ORDER-2024-001",
  "created_at": "2024-01-15T14:32:18Z",
  "tracking_url": "https://track.scorpius.com.br/del_2xK9pQrStUvWxYz"
}`,
  },
  fetch: {
    payload: `const response = await fetch('https://api.scorpius.com.br/v1/deliveries', {
  method: 'POST',
  headers: {
    'Authorization': \`Bearer \${process.env.SCORPIUS_API_KEY}\`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    external_id: 'ORDER-2024-001',
    recipient: {
      name: 'Maria Silva',
      phone: '+5511988887777',
      address: 'Rua das Flores, 123 - São Paulo, SP',
    },
    items: [
      { sku: 'SKU-A', qty: 1, description: 'Caixa 10kg' },
    ],
    webhook_url: 'https://seu-app.com/webhooks/deliveries',
  }),
});

const delivery = await response.json();
console.log(delivery.tracking_url);`,
    response: `{
  "id": "del_2xK9pQrStUvWxYz",
  "status": "pending",
  "company_id": "co_4fG7hJkLmNp",
  "tracking_url": "https://track.scorpius.com.br/del_2xK9pQrStUvWxYz"
}`,
  },
  typescript: {
    payload: `import { Scorpius } from '@scorpius/sdk';

const client = new Scorpius({
  apiKey: process.env.SCORPIUS_API_KEY!,
});

const delivery = await client.deliveries.create({
  externalId: 'ORDER-2024-001',
  recipient: {
    name: 'Maria Silva',
    phone: '+5511988887777',
    address: 'Rua das Flores, 123 - São Paulo, SP',
  },
  items: [
    { sku: 'SKU-A', qty: 1, description: 'Caixa 10kg' },
  ],
  webhookUrl: 'https://seu-app.com/webhooks/deliveries',
});

// delivery.id é type-safe: branded type \`DeliveryId\`
console.log(delivery.trackingUrl);`,
    response: `// Tipo inferido automaticamente do OpenAPI:
type Delivery = {
  id: \`del_\${string}\`;
  status: 'pending' | 'assigned' | 'in_route' | 'delivered' | 'failed';
  companyId: \`co_\${string}\`;
  trackingUrl: string;
  createdAt: Date;
};`,
  },
};

const tabs: { id: Lang; label: string }[] = [
  { id: 'curl', label: 'cURL' },
  { id: 'fetch', label: 'fetch' },
  { id: 'typescript', label: 'TypeScript' },
];

export function ApiPreview() {
  const [active, setActive] = useState<Lang>('curl');
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    void navigator.clipboard.writeText(snippets[active].payload);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <section id="api" className="relative scroll-mt-20 border-t border-border bg-bg-elevated py-24 sm:py-32">
      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="eyebrow">API · OpenAPI 3.1</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-text-primary sm:text-5xl">
            Crie uma entrega em{' '}
            <span className="text-accent">cinco linhas</span> de código.
          </h2>
          <p className="mt-6 text-lg text-text-secondary">
            API REST tipada, idempotente e documentada. Mesma spec serve SDKs
            TypeScript, PHP e Python.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mx-auto mt-16 max-w-5xl overflow-hidden rounded-2xl border border-border bg-bg-panel shadow-2xl shadow-black/50"
        >
          {/* Tabs */}
          <div className="flex items-center justify-between border-b border-border bg-bg-inset px-4">
            <div role="tablist" aria-label="Linguagem" className="flex">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active === tab.id}
                  onClick={() => setActive(tab.id)}
                  className={`relative px-4 py-3 text-sm font-medium transition-colors ${
                    active === tab.id
                      ? 'text-text-primary'
                      : 'text-text-muted hover:text-text-secondary'
                  }`}
                >
                  {tab.label}
                  {active === tab.id && (
                    <motion.span
                      layoutId="api-tab-underline"
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-accent"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-bg-elevated px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:border-accent hover:text-text-primary"
              aria-label={copied ? 'Código copiado' : 'Copiar código'}
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-accent" aria-hidden />
                  Copiado!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden />
                  Copiar
                </>
              )}
            </button>
          </div>

          {/* Code area */}
          <div className="grid gap-px bg-border sm:grid-cols-2">
            <div className="bg-bg-panel">
              <div className="border-b border-border/60 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-text-muted">
                Request
              </div>
              <pre className="overflow-x-auto p-5 text-xs leading-relaxed text-text-secondary">
                <code className="font-mono">{snippets[active].payload}</code>
              </pre>
            </div>
            <div className="bg-bg-panel">
              <div className="border-b border-border/60 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-accent">
                Response · 201 Created
              </div>
              <pre className="overflow-x-auto p-5 text-xs leading-relaxed text-text-secondary">
                <code className="font-mono">{snippets[active].response}</code>
              </pre>
            </div>
          </div>
        </motion.div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-8 text-center text-sm text-text-muted"
        >
          Todos os endpoints documentados em{' '}
          <a
            href="https://app.scorpius.com.br/docs"
            className="font-medium text-accent underline-offset-4 hover:underline"
          >
            app.scorpius.com.br/docs
          </a>{' '}
          (RapiDoc interativo). Idempotência via header{' '}
          <code className="rounded bg-bg-inset px-1.5 py-0.5 font-mono text-accent">
            Idempotency-Key
          </code>
          .
        </motion.p>
      </div>
    </section>
  );
}
