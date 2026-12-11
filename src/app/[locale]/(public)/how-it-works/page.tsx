import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Icon, type IconName } from '@/components/ui/icons';
import { ContentHeader, tileClass } from '@/features/static/content-page';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/how-it-works'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'HowItWorks' });
  return { title: t('title') };
}

function Timeline({ steps }: { steps: Array<{ icon: IconName; title: string; body: string }> }) {
  return (
    <ol className="space-y-4">
      {steps.map((step, index) => (
        <li key={step.title} className="card animate-fade-up flex gap-4 p-5">
          <span
            className={`relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${tileClass(index)}`}
          >
            <Icon name={step.icon} />
            <span className="bg-surface text-foreground border-border absolute -end-2 -top-2 inline-flex h-6 w-6 items-center justify-center rounded-full border-2 text-[0.7rem] font-extrabold">
              {index + 1}
            </span>
          </span>
          <div className="min-w-0">
            <h3 className="font-bold">{step.title}</h3>
            <p className="text-muted mt-1">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default async function HowItWorksPage({ params }: PageProps<'/[locale]/how-it-works'>) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations('HowItWorks');
  const citizen: Array<{ icon: IconName; title: string; body: string }> = [
    { icon: 'user', title: t('c1Title'), body: t('c1Body') },
    { icon: 'camera', title: t('c2Title'), body: t('c2Body') },
    { icon: 'map', title: t('c3Title'), body: t('c3Body') },
    { icon: 'bell', title: t('c4Title'), body: t('c4Body') },
    { icon: 'check', title: t('c5Title'), body: t('c5Body') },
  ];
  const org: Array<{ icon: IconName; title: string; body: string }> = [
    { icon: 'shield', title: t('o1Title'), body: t('o1Body') },
    { icon: 'layers', title: t('o2Title'), body: t('o2Body') },
    { icon: 'users', title: t('o3Title'), body: t('o3Body') },
    { icon: 'search', title: t('o4Title'), body: t('o4Body') },
  ];
  const statuses = [t('sSubmitted'), t('sReview'), t('sAccepted'), t('sWork'), t('sResolved')];

  return (
    <div className="space-y-12">
      <ContentHeader title={t('title')} intro={t('intro')} />
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <section aria-labelledby="citizen-heading">
          <h2 id="citizen-heading" className="mb-5 text-2xl font-extrabold">
            {t('citizenHeading')}
          </h2>
          <Timeline steps={citizen} />
        </section>
        <section aria-labelledby="org-heading">
          <h2 id="org-heading" className="mb-5 text-2xl font-extrabold">
            {t('orgHeading')}
          </h2>
          <Timeline steps={org} />
        </section>
      </div>
      <section aria-labelledby="status-heading" className="card mx-auto max-w-3xl p-6">
        <h2 id="status-heading" className="text-xl font-extrabold">
          {t('statusHeading')}
        </h2>
        <ul className="mt-4 space-y-2.5">
          {statuses.map((text, index) => (
            <li key={text} className="flex items-start gap-3">
              <span
                className={`mt-1.5 h-3 w-3 shrink-0 rounded-full ${
                  ['bg-coral', 'bg-brand-bg', 'bg-mustard', 'bg-mustard', 'bg-sea'][index]
                }`}
              />
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </section>
      <div className="text-center">
        <Link href="/reports/new" className="btn btn-primary">
          <Icon name="camera" />
          {t('cta')}
        </Link>
      </div>
    </div>
  );
}
