import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Icon } from '@/components/ui/icons';
import { ContentBlock, ContentHeader } from '@/features/static/content-page';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';

const ISSUES_URL = 'https://github.com/Galib-272/CivicEye_client_side/issues';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/contact'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Contact' });
  return { title: t('title') };
}

export default async function ContactPage({ params }: PageProps<'/[locale]/contact'>) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations('Contact');
  return (
    <div>
      <ContentHeader title={t('title')} intro={t('intro')} />
      <div className="mx-auto max-w-3xl space-y-4">
        <div className="border-mustard bg-notice-bg text-notice-fg flex items-start gap-3 rounded-2xl border p-5">
          <Icon name="alert" className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <h2 className="font-bold">{t('emergencyTitle')}</h2>
            <p className="mt-1">{t('emergencyBody')}</p>
          </div>
        </div>
        <ContentBlock icon="camera" index={1} title={t('reportTitle')}>
          <p>{t('reportBody')}</p>
          <Link href="/reports/new" className="btn btn-primary btn-sm mt-4">
            {t('reportCta')}
          </Link>
        </ContentBlock>
        <ContentBlock icon="github" index={0} title={t('websiteTitle')}>
          <p>{t('websiteBody')}</p>
          <a
            href={ISSUES_URL}
            className="btn btn-secondary btn-sm mt-4"
            rel="noopener noreferrer"
            target="_blank"
          >
            {t('websiteCta')}
          </a>
        </ContentBlock>
        <ContentBlock icon="building" index={3} title={t('orgTitle')}>
          <p>{t('orgBody')}</p>
        </ContentBlock>
      </div>
    </div>
  );
}
