import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';
import { routing } from './i18n/routing';

const intl = createMiddleware(routing);

/** Names the visitor for the API's rate limits. Must match the API's FORWARDED_CLIENT_IP_HEADER. */
const CLIENT_IP_HEADER = 'x-civiceye-client-ip';
/** Proves the request came through this site. Must match the API's PROXY_AUTH_HEADER. */
const PROXY_AUTH_HEADER = 'x-civiceye-proxy-auth';

/**
 * The visitor's address. Vercel replaces X-Forwarded-For and X-Real-IP with the address it saw,
 * so a visitor cannot choose them here (unlike on the API, which visitors can reach directly).
 */
function visitorIp(request: NextRequest): string | null {
  const forwarded = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  return forwarded || request.headers.get('x-real-ip')?.trim() || null;
}

/**
 * API requests forwarded to the API (hosted only, see next.config.ts): pass the visitor's
 * address along with the shared secret, and drop any copies a visitor tried to send.
 */
function forwardApi(request: NextRequest): NextResponse {
  const headers = new Headers(request.headers);
  headers.delete(CLIENT_IP_HEADER);
  headers.delete(PROXY_AUTH_HEADER);
  const secret = process.env.API_PROXY_SECRET;
  const ip = visitorIp(request);
  if (secret && ip) {
    headers.set(CLIENT_IP_HEADER, ip);
    headers.set(PROXY_AUTH_HEADER, secret);
  }
  return NextResponse.next({ request: { headers } });
}

export default function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith('/api/')) return forwardApi(request);
  // Redirects unprefixed paths to a supported locale (e.g. / → /en or /bn).
  return intl(request);
}

export const config = {
  // Skip Next internals and static files. API paths are handled above.
  matcher: ['/api/:path*', '/((?!api|_next|_vercel|.*\\..*).*)'],
};
