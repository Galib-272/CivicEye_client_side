'use client';

import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { FormAlert } from '@/components/ui/form-alert';
import { apiClient, callApi } from '@/lib/api/client';
import { parsePublicEnv } from '@/lib/env';
import { safeNextPath, DEFAULT_NEXT_PATH } from './navigation';

/** Reasons the API sends back in ?google= when a Google sign-in did not finish. */
const FAILURES = [
  'cancelled',
  'expired',
  'failed',
  'inactive',
  'rate_limited',
  'other_google_account',
] as const;
type GoogleFailure = (typeof FAILURES)[number];

function useSignInOptions() {
  return useQuery({
    queryKey: ['auth', 'options'],
    queryFn: () => callApi(() => apiClient().GET('/api/v1/auth/options')),
    staleTime: 5 * 60_000,
  });
}

/**
 * The API address that starts the Google sign-in. It is opened as a normal page (not fetched),
 * because Google must show its own account chooser.
 */
function googleStartUrl(locale: string, next: string): string {
  const params = new URLSearchParams({ locale });
  if (next !== DEFAULT_NEXT_PATH) params.set('next', next);
  return `${parsePublicEnv().NEXT_PUBLIC_API_URL}/api/v1/auth/google/start?${params.toString()}`;
}

/** Google's four-colour "G", as its brand guidelines ask for on sign-in buttons. */
function GoogleLogo() {
  return (
    <svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true" focusable="false">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

/**
 * "Continue with Google" with an "or" divider below it. Renders nothing until the API says
 * Google is switched on, so the button never leads to an error page. It reads ?next= from the
 * address, so it has its own Suspense boundary and the rest of the page can render on the server.
 */
export function GoogleSignIn() {
  return (
    <Suspense fallback={null}>
      <GoogleSignInButton />
    </Suspense>
  );
}

function GoogleSignInButton() {
  const t = useTranslations('Google');
  const locale = useLocale();
  const next = safeNextPath(useSearchParams().get('next'));
  const options = useSignInOptions();
  if (!options.data?.google) return null;

  return (
    <div className="space-y-4">
      <a
        href={googleStartUrl(locale, next)}
        className="btn btn-secondary focus-ring w-full gap-3 bg-white text-[#1f1f1f] hover:bg-[#f8f8f8] dark:border-[#8e918f] dark:bg-[#131314] dark:text-[#e3e3e3] dark:hover:bg-[#1f1f20]"
      >
        <GoogleLogo />
        {t('continue')}
      </a>
      <div className="text-muted flex items-center gap-3 text-sm" role="separator">
        <span className="bg-border h-px flex-1" aria-hidden="true" />
        {t('or')}
        <span className="bg-border h-px flex-1" aria-hidden="true" />
      </div>
    </div>
  );
}

/** Explains why the last Google sign-in did not finish (from ?google=…). */
export function GoogleSignInError() {
  return (
    <Suspense fallback={null}>
      <GoogleSignInErrorMessage />
    </Suspense>
  );
}

function GoogleSignInErrorMessage() {
  const t = useTranslations('Google');
  const reason = useSearchParams().get('google');
  if (!reason || !FAILURES.includes(reason as GoogleFailure)) return null;
  return <FormAlert tone="error">{t(`error_${reason as GoogleFailure}`)}</FormAlert>;
}
