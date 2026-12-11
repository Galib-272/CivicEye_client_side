import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Icon, type IconName } from '@/components/ui/icons';
import { ContentBlock, ContentHeader } from '@/features/static/content-page';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/about'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'About' });
  return { title: t('title') };
}

export default async function AboutPage({ params }: PageProps<'/[locale]/about'>) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations('About');
  const people: Array<{ icon: IconName; title: string; body: string }> = [
    { icon: 'user', title: t('citizensTitle'), body: t('citizensBody') },
    { icon: 'building', title: t('orgsTitle'), body: t('orgsBody') },
    { icon: 'tool', title: t('workersTitle'), body: t('workersBody') },
  ];
  const principles: Array<{ icon: IconName; text: string }> = [
    { icon: 'eyeOff', text: t('principlePrivacy') },
    { icon: 'shield', text: t('principleVerified') },
    { icon: 'chart', text: t('principleHonest') },
    { icon: 'github', text: t('principleOpen') },
  ];

  return (
    <div className="space-y-12">
      <ContentHeader title={t('title')} intro={t('intro')} />
      <div className="mx-auto max-w-3xl">
        <ContentBlock icon="flag" index={1} title={t('whyHeading')}>
          <p>{t('whyBody')}</p>
        </ContentBlock>
      </div>
      <section aria-labelledby="who-heading">
        <h2 id="who-heading" className="mb-6 text-center text-2xl font-extrabold">
          {t('whoHeading')}
        </h2>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {people.map((person, index) => (
            <li key={person.title} className="card lift p-6 text-center">
              <span
                className={`mx-auto mb-3 inline-flex h-14 w-14 items-center justify-center rounded-2xl ${
                  ['bg-brand-bg text-white', 'bg-sea text-white', 'bg-coral text-white'][index]
                }`}
              >
                <Icon name={person.icon} className="h-7 w-7" />
              </span>
              <h3 className="text-lg font-bold">{person.title}</h3>
              <p className="text-muted mt-1">{person.body}</p>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="principles-heading" className="mx-auto max-w-3xl">
        <h2 id="principles-heading" className="mb-6 text-center text-2xl font-extrabold">
          {t('principlesHeading')}
        </h2>
        <ul className="grid grid-cols-1 gap-3">
          {principles.map((item) => (
            <li key={item.text} className="card flex items-start gap-3 p-4">
              <Icon name={item.icon} className="text-sea-ink mt-0.5 h-5 w-5 shrink-0" />
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      </section>
      <div className="mx-auto max-w-3xl">
        <ContentBlock icon="info" index={2} title={t('projectHeading')}>
          <p>{t('projectBody')}</p>
        </ContentBlock>
      </div>
      <div className="flex flex-col justify-center gap-3 sm:flex-row">
        <Link href="/reports/new" className="btn btn-primary">
          <Icon name="camera" />
          {t('ctaReport')}
        </Link>
        <Link href="/how-it-works" className="btn btn-secondary">
          {t('ctaHow')}
        </Link>
      </div>
    </div>
  );
}
