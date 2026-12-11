/**
 * The site's public address, for link previews and the sitemap. Vercel sets
 * VERCEL_PROJECT_PRODUCTION_URL on every build; NEXT_PUBLIC_SITE_URL overrides it (for
 * a custom domain), and local builds use localhost.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000')
).replace(/\/$/, '');

/** Public pages that search engines may list, without the language prefix. */
export const PUBLIC_PATHS = [
  '',
  '/map',
  '/reports',
  '/how-it-works',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
] as const;
