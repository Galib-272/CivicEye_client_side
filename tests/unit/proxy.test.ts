// @vitest-environment node
import { NextRequest } from 'next/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import proxy from '@/proxy';

// Locale redirects are next-intl's job and are covered by the browser tests.
vi.mock('next-intl/middleware', () => ({ default: () => () => new Response(null) }));

const forwarded = (response: Response, name: string) =>
  response.headers.get(`x-middleware-request-${name}`);

function apiRequest(headers: Record<string, string>) {
  return new NextRequest('https://civiceye.example/api/v1/auth/login', { headers });
}

describe('proxy for forwarded API requests', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('passes the visitor address with the shared secret', () => {
    vi.stubEnv('API_PROXY_SECRET', 'shared-secret-for-tests-0123456789');
    const response = proxy(apiRequest({ 'x-forwarded-for': '198.51.100.20, 10.0.0.1' }));
    expect(forwarded(response, 'x-civiceye-client-ip')).toBe('198.51.100.20');
    expect(forwarded(response, 'x-civiceye-proxy-auth')).toBe('shared-secret-for-tests-0123456789');
  });

  it('replaces copies a visitor sent', () => {
    vi.stubEnv('API_PROXY_SECRET', 'shared-secret-for-tests-0123456789');
    const response = proxy(
      apiRequest({
        'x-forwarded-for': '198.51.100.20',
        'x-civiceye-client-ip': '203.0.113.7',
        'x-civiceye-proxy-auth': 'guess',
      }),
    );
    expect(forwarded(response, 'x-civiceye-client-ip')).toBe('198.51.100.20');
    expect(forwarded(response, 'x-civiceye-proxy-auth')).toBe('shared-secret-for-tests-0123456789');
  });

  it('sends neither header when no secret is configured', () => {
    vi.stubEnv('API_PROXY_SECRET', '');
    const response = proxy(
      apiRequest({ 'x-civiceye-client-ip': '203.0.113.7', 'x-civiceye-proxy-auth': 'guess' }),
    );
    expect(forwarded(response, 'x-civiceye-client-ip')).toBeNull();
    expect(forwarded(response, 'x-civiceye-proxy-auth')).toBeNull();
  });
});
