import Link from 'next/link';

/**
 * Footer — rodapé institucional (T126).
 *
 * 4 colunas em desktop (stack em mobile):
 *  - Produto (features, API, changelog, status)
 *  - Empresa (sobre, blog, careers, contato)
 *  - Devs (docs, OpenAPI, Postman, status)
 *  - Legal (termos, privacidade, LGPD, cookies)
 *
 * Bottom bar com copyright + redes sociais.
 */
export function Footer() {
  const columns = [
    {
      title: 'Produto',
      links: [
        { href: '#features', label: 'Funcionalidades' },
        { href: '#api', label: 'API REST' },
        { href: '#precos', label: 'Preços' },
        { href: '#', label: 'Changelog' },
        { href: '#', label: 'Status' },
      ],
    },
    {
      title: 'Empresa',
      links: [
        { href: '#', label: 'Sobre' },
        { href: '#', label: 'Blog' },
        { href: '#', label: 'Cases' },
        { href: '#', label: 'Contato' },
      ],
    },
    {
      title: 'Desenvolvedores',
      links: [
        { href: '#api', label: 'Documentação' },
        { href: '#', label: 'OpenAPI' },
        { href: '#', label: 'Postman Collection' },
        { href: '#', label: 'SDKs' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { href: '#', label: 'Termos de Uso' },
        { href: '#', label: 'Privacidade' },
        { href: '#', label: 'LGPD' },
        { href: '#', label: 'Cookies' },
      ],
    },
  ];

  return (
    <footer className="border-t border-border bg-bg-base">
      <div className="container-premium py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 text-lg font-bold text-text-primary">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-accent text-bg-base shadow-lg shadow-accent/30">
                <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden className="h-5 w-5">
                  <path d="M2 2h5v5H2V2zm0 7h5v5H2V9zm7-7h5v5H9V2zm0 7h5v5H9V9z" />
                </svg>
              </span>
              Scorpius
            </Link>
            <p className="mt-4 text-sm text-text-muted">
              API-first delivery management para empresas que precisam de escala,
              controle e observabilidade.
            </p>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-secondary transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-text-muted">
            © {new Date().getFullYear()} Scorpius Tecnologia. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            <Link href="#" aria-label="GitHub" className="text-text-muted hover:text-accent">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden>
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.78 1.19 1.78 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.06 11.06 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.62 1.58.23 2.75.11 3.04.73.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.13v3.16c0 .31.21.68.8.56C20.21 21.38 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z" />
              </svg>
            </Link>
            <Link href="#" aria-label="LinkedIn" className="text-text-muted hover:text-accent">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden>
                <path d="M19 0H5a5 5 0 0 0-5 5v14a5 5 0 0 0 5 5h14a5 5 0 0 0 5-5V5a5 5 0 0 0-5-5zM8 19H5V8h3v11zM6.5 6.7a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5zM20 19h-3v-5.6c0-1.34-.03-3.07-1.87-3.07-1.87 0-2.16 1.46-2.16 2.97V19h-3V8h2.88v1.5h.04a3.16 3.16 0 0 1 2.84-1.56c3.04 0 3.6 2 3.6 4.6V19z" />
              </svg>
            </Link>
            <Link href="#" aria-label="X (Twitter)" className="text-text-muted hover:text-accent">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden>
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
