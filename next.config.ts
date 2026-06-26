import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // SSG/SSR default no Next.js 15 App Router. Páginas estáticas são
  // geradas no build (`output: 'standalone'` opcional p/ Docker).
  reactStrictMode: true,
  poweredByHeader: false,
  // Metadata estática via `app/layout.tsx` metadata export.
  // Otimização de imagens: AVIF/WebP automático.
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  // Permitir import de dependências peer do monorepo sem warnings.
  transpilePackages: [],
  experimental: {
    // Otimiza CSS crítico p/ LCP.
    optimizeCss: false,
  },
};

export default nextConfig;
