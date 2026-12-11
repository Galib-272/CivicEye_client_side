import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ReportFormPage } from '@/features/reports/report-form';
import type { Locale } from '@/i18n/routing';
import { privatePageMetadata } from '@/lib/page-metadata';

export function generateMetadata({ params }: PageProps<'/[locale]/reports/new'>) {
  return privatePageMetadata(params, 'ReportForm');
}

export default async function Page({ params }: PageProps<'/[locale]/reports/new'>) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations({ locale, namespace: 'ReportForm' });
  return (
    <div className="animate-fade-up mx-auto w-full max-w-2xl space-y-6">
      <h1 className="page-title">{t('title')}</h1>
      <ReportFormPage />
    </div>
  );
}
