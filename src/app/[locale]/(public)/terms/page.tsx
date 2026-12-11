import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { IconName } from '@/components/ui/icons';
import { ContentBlock, ContentHeader } from '@/features/static/content-page';
import type { Locale } from '@/i18n/routing';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/terms'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Terms' });
  return { title: t('title') };
}

const SECTIONS: Array<{ key: string; icon: IconName }> = [
  { key: 'emergency', icon: 'alert' },
  { key: 'content', icon: 'flag' },
  { key: 'moderation', icon: 'shield' },
  { key: 'org', icon: 'building' },
  { key: 'account', icon: 'user' },
  { key: 'changes', icon: 'clock' },
];

export default async function TermsPage({ params }: PageProps<'/[locale]/terms'>) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations('Terms');
  return (
    <div>
      <ContentHeader title={t('title')} intro={t('intro')} note={t('updated')} />
      <div className="mx-auto max-w-3xl space-y-4">
        {SECTIONS.map((section, index) => (
          <ContentBlock
            key={section.key}
            icon={section.icon}
            index={index}
            title={t(`${section.key}Heading` as 'title')}
          >
            <p>{t(`${section.key}Body` as 'title')}</p>
          </ContentBlock>
        ))}
      </div>
    </div>
  );
}
