import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/** Origins of an address and of its WebSocket twin, for connect-src (empty when unset). */
function originsOf(url: string | undefined): string[] {
  if (!url) return [];
  try {
    const origin = new URL(url).origin;
    return [origin, origin.replace(/^http/, 'ws')];
  } catch {
    return [];
  }
}

const isDev = process.env.NODE_ENV === 'development';
/** Local photo storage (SeaweedFS) is plain HTTP on this machine; only `next dev` allows it. */
const localHttp = isDev ? ' http://localhost:* http://127.0.0.1:*' : '';

/**
 * Content-Security-Policy. Scripts may only come from this site: no third-party script can be
 * loaded even if someone manages to inject markup. Inline scripts stay allowed because Next.js
 * and the theme switch use them (a per-request nonce would turn every page dynamic).
 * Photos are uploaded to and shown from signed storage links whose host is configured only on
 * the API, so images and connections allow any HTTPS address (plus local HTTP in development).
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: https:${localHttp}`,
  "font-src 'self' data:",
  [
    `connect-src 'self' https:${localHttp}`,
    ...originsOf(process.env.NEXT_PUBLIC_API_URL),
    ...originsOf(process.env.NEXT_PUBLIC_REALTIME_URL),
    ...(isDev ? ['ws:'] : []),
  ].join(' '),
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  // Geolocation is allowed for this origin only (map location picker).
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
