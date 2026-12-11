import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { SystemStatus } from '@/features/system-status/system-status';
import type { Locale } from '@/i18n/routing';
import { isSystemStatusEnabled } from '@/lib/env';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/system-status'>): Promise<Metadata> {
  const { locale } = await params;
  const robots = { index: false, follow: false };
  // When hidden, the page answers 404, so its tab title must not reveal what it is.
  if (!isSystemStatusEnabled()) {
    const tNotFound = await getTranslations({ locale, namespace: 'NotFound' });
    return { title: tNotFound('heading'), robots };
  }
  const t = await getTranslations({ locale, namespace: 'SystemStatus' });
  return { title: t('heading'), robots };
}

/** Diagnostics page. Shown in development; hidden in production unless explicitly enabled. */
export default async function SystemStatusPage({ params }: PageProps<'/[locale]/system-status'>) {
  if (!isSystemStatusEnabled()) {
    notFound();
  }
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations({ locale, namespace: 'SystemStatus' });

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="page-title">{t('heading')}</h1>
      <p className="text-muted">{t('description')}</p>
      <SystemStatus />
    </div>
  );
}
