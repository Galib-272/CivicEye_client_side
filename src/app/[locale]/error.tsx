'use client';

import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { Icon } from '@/components/ui/icons';
import { Link } from '@/i18n/navigation';

/** Shown when a page fails unexpectedly. The header and footer stay in place. */
export default function PageError({ error, retry }: { error: unknown; retry: () => void }) {
  const t = useTranslations('PageError');
  const digest =
    typeof error === 'object' && error !== null && 'digest' in error
      ? String((error as { digest: unknown }).digest)
      : null;

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-page flex flex-1 items-center justify-center py-16">
      <div role="alert" className="max-w-lg text-center">
        <p aria-hidden="true" className="text-coral-ink flex justify-center">
          <Icon name="alert" className="size-14" />
        </p>
        <h1 className="mt-4 text-2xl font-extrabold sm:text-3xl">{t('heading')}</h1>
        <p className="text-muted mt-3">{t('body')}</p>
        {digest ? (
          <p className="text-muted mt-2 text-sm">{t('reference', { id: digest })}</p>
        ) : null}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={() => retry()} className="btn btn-brand">
            {t('retry')}
          </button>
          <Link href="/" className="btn btn-secondary">
            <Icon name="home" />
            {t('home')}
          </Link>
        </div>
      </div>
    </div>
  );
}
