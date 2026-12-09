import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

// Baseline security headers. A nonce-based Content-Security-Policy is added with the
// authenticated pages in Phase 2, where it is enforced through src/proxy.ts.
const securityHeaders = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  // Geolocation is allowed for this origin only (map location picker, Phase 4).
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(self)' },
];

/**
 * Hosted deployments (website on Vercel, API on Render): the browser calls this site's own
 * /api/*, and Vercel forwards it to the API. The session cookie then belongs to this site,
 * so browsers that block third-party cookies still keep people signed in.
 * Set API_PROXY_TARGET to the API's address (e.g. https://civiceye-api.onrender.com) and
 * NEXT_PUBLIC_API_URL to this site's own address. Unset locally: the API is called directly.
 */
const apiProxyTarget = process.env.API_PROXY_TARGET?.replace(/\/+$/, '');

const nextConfig: NextConfig = {
  poweredByHeader: false,
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  async rewrites() {
    return apiProxyTarget
      ? [{ source: '/api/:path*', destination: `${apiProxyTarget}/api/:path*` }]
      : [];
  },
};

export default withNextIntl(nextConfig);
