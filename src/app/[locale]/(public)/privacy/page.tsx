import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { IconName } from '@/components/ui/icons';
import { ContentBlock, ContentHeader } from '@/features/static/content-page';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/privacy'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Privacy' });
  return { title: t('title') };
}

const SECTIONS: Array<{ key: string; icon: IconName }> = [
  { key: 'collect', icon: 'file' },
  { key: 'public', icon: 'eyeOff' },
  { key: 'photos', icon: 'camera' },
  { key: 'email', icon: 'mail' },
  { key: 'security', icon: 'lock' },
  { key: 'choices', icon: 'settings' },
];

export default async function PrivacyPage({ params }: PageProps<'/[locale]/privacy'>) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations('Privacy');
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
        <p className="text-muted pt-2 text-center">
          <Link href="/contact" className="text-accent font-semibold underline">
            {t('contactLink')}
          </Link>
        </p>
      </div>
    </div>
  );
}
