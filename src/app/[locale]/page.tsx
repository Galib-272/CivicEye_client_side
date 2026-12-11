import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import { Icon, type IconName } from '@/components/ui/icons';
import { MapIllustration, StreetIllustration } from '@/features/home/illustrations';
import { HomeStats, LatestReports } from '@/features/home/live-sections';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';

const STEP_COLORS = [
  'bg-brand-bg text-white',
  'bg-coral text-white',
  'bg-mustard text-[#3a2a00]',
  'bg-sea text-white',
];

export default function HomePage({ params }: PageProps<'/[locale]'>) {
  const { locale } = use(params);
  setRequestLocale(locale as Locale);
  const t = useTranslations('Home');

  const steps: Array<{ icon: IconName; title: string; body: string }> = [
    { icon: 'camera', title: t('step1Title'), body: t('step1Body') },
    { icon: 'search', title: t('step2Title'), body: t('step2Body') },
    { icon: 'tool', title: t('step3Title'), body: t('step3Body') },
    { icon: 'check', title: t('step4Title'), body: t('step4Body') },
  ];
  const categories: Array<{ icon: IconName; title: string; sub: string }> = [
    { icon: 'road', title: t('catRoad'), sub: t('catRoadSub') },
    { icon: 'drop', title: t('catDrainage'), sub: t('catDrainageSub') },
    { icon: 'waves', title: t('catWater'), sub: t('catWaterSub') },
    { icon: 'trash', title: t('catGarbage'), sub: t('catGarbageSub') },
    { icon: 'bulb', title: t('catLight'), sub: t('catLightSub') },
    { icon: 'building', title: t('catInfra'), sub: t('catInfraSub') },
    { icon: 'dots', title: t('catOther'), sub: t('catOtherSub') },
  ];
  const orgPoints: Array<{ icon: IconName; text: string; color: string }> = [
    { icon: 'inbox', text: t('orgPoint1'), color: 'var(--sea)' },
    { icon: 'users', text: t('orgPoint2'), color: 'var(--coral)' },
    { icon: 'camera', text: t('orgPoint3'), color: 'var(--mustard)' },
    { icon: 'chart', text: t('orgPoint4'), color: '#8ec5d6' },
  ];
  const faqs = [1, 2, 3, 4] as const;

  return (
    <div className="overflow-x-clip">
      {/* Hero */}
      <section className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_320px_at_88%_0%,color-mix(in_srgb,var(--mustard)_22%,transparent),transparent_70%),radial-gradient(520px_300px_at_0%_100%,color-mix(in_srgb,var(--sea)_16%,transparent),transparent_70%)]"
        />
        <div className="container-page relative grid grid-cols-1 items-center gap-10 pt-10 pb-24 sm:pt-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12 lg:pb-28">
          <div>
            <span className="eyebrow animate-fade-up">
              <span className="bg-sea animate-pulse-ring h-2 w-2 rounded-full" />
              {t('eyebrow')}
            </span>
            <h1 className="animate-fade-up mt-5 text-4xl leading-[1.08] font-extrabold tracking-tight delay-1 sm:text-5xl lg:text-[3.4rem]">
              {t('headingLead')}{' '}
              <span className="text-coral-ink relative isolate inline-block">
                <span className="bg-mustard/60 absolute inset-x-0 bottom-1 -z-10 h-3 rounded" />
                {t('headingHighlight')}
              </span>{' '}
              {t('headingTail')}
            </h1>
            <p className="text-muted animate-fade-up mt-5 max-w-xl text-lg leading-relaxed delay-2">
              {t('intro')}
            </p>
            <div className="animate-fade-up mt-8 flex flex-col gap-3 delay-3 sm:flex-row">
              <Link href="/reports/new" className="btn btn-primary">
                <Icon name="camera" />
                {t('ctaReport')}
              </Link>
              <Link href="/map" className="btn btn-secondary">
                <Icon name="map" />
                {t('ctaMap')}
              </Link>
            </div>
            <ul className="text-muted animate-fade-up mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm delay-3">
              {(
                [
                  ['gift', t('trustFree')],
                  ['eyeOff', t('trustPrivate')],
                  ['shield', t('trustVerified')],
                ] as Array<[IconName, string]>
              ).map(([icon, text]) => (
                <li key={text} className="inline-flex items-center gap-1.5">
                  <Icon name={icon} className="text-sea-ink h-4 w-4" />
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-fade-up relative mx-auto w-full max-w-lg delay-2 lg:max-w-none">
            <StreetIllustration label={t('illustrationLabel')} />
            <div
              aria-hidden="true"
              className="card animate-float absolute start-0 top-8 hidden items-center gap-3 px-4 py-3 sm:flex"
            >
              <span className="bg-coral inline-flex h-9 w-9 items-center justify-center rounded-xl text-white">
                <Icon name="road" className="h-[18px] w-[18px]" />
              </span>
              <span>
                <span className="block text-sm font-bold">{t('cardReported')}</span>
                <span className="text-muted block text-xs">{t('cardReportedSub')}</span>
              </span>
            </div>
            <div
              aria-hidden="true"
              className="card animate-float absolute end-0 bottom-12 hidden items-center gap-3 px-4 py-3 [animation-delay:-3s] sm:flex"
            >
              <span className="bg-sea inline-flex h-9 w-9 items-center justify-center rounded-xl text-white">
                <Icon name="check" className="h-[18px] w-[18px]" />
              </span>
              <span>
                <span className="block text-sm font-bold">{t('cardFixed')}</span>
                <span className="text-muted block text-xs">{t('cardFixedSub')}</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Live numbers */}
      <div className="container-page relative z-10 -mt-14">
        <HomeStats />
      </div>

      {/* How it works */}
      <section className="container-page pt-20 sm:pt-24" aria-labelledby="steps-heading">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="eyebrow">{t('stepsEyebrow')}</span>
          <h2
            id="steps-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            {t('stepsHeading')}
          </h2>
          <p className="text-muted mt-3 text-lg">{t('stepsIntro')}</p>
        </div>
        <div className="relative">
          <div
            aria-hidden="true"
            className="border-border absolute inset-x-[12%] top-9 hidden border-t-2 border-dashed lg:block"
          />
          <ol className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title} className="relative text-center">
                <div
                  className={`lift relative mx-auto mb-4 flex h-[72px] w-[72px] items-center justify-center rounded-3xl shadow-[var(--shadow)] ${STEP_COLORS[index]}`}
                >
                  <Icon name={step.icon} className="h-8 w-8" />
                  <span className="bg-surface text-foreground border-border absolute -end-2 -top-2 inline-flex h-7 w-7 items-center justify-center rounded-full border-2 text-xs font-extrabold">
                    {index + 1}
                  </span>
                </div>
                <h3 className="text-lg font-bold">{step.title}</h3>
                <p className="text-muted mx-auto mt-1 max-w-64">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Categories */}
      <section className="container-page pt-20 sm:pt-24" aria-labelledby="categories-heading">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="eyebrow">{t('categoriesEyebrow')}</span>
          <h2
            id="categories-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            {t('categoriesHeading')}
          </h2>
        </div>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <li
              key={category.title}
              className="card lift flex items-center gap-4 p-5 hover:border-[color:var(--sea)]"
            >
              <span
                className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                  STEP_COLORS[index % STEP_COLORS.length]
                }`}
              >
                <Icon name={category.icon} className="h-6 w-6" />
              </span>
              <span className="min-w-0">
                <span className="block font-bold">{category.title}</span>
                <span className="text-muted block text-sm">{category.sub}</span>
              </span>
            </li>
          ))}
          <li>
            <Link
              href="/reports/new"
              className="bg-brand-tint lift flex h-full items-center gap-4 rounded-[1.25rem] p-5"
            >
              <span className="bg-primary text-primary-fg inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl">
                <Icon name="plus" className="h-6 w-6" />
              </span>
              <span>
                <span className="text-brand block font-bold">{t('catReportNow')}</span>
                <span className="text-muted block text-sm">{t('catReportNowSub')}</span>
              </span>
            </Link>
          </li>
        </ul>
      </section>

      {/* Map and latest reports */}
      <section
        className="container-page grid grid-cols-1 gap-6 pt-20 sm:pt-24 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]"
        aria-labelledby="map-heading"
      >
        <div className="card flex flex-col overflow-hidden">
          <div className="border-border flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4">
            <h2 id="map-heading" className="text-lg font-bold">
              {t('mapHeading')}
            </h2>
            <Link
              href="/map"
              className="text-accent inline-flex items-center gap-1 text-sm font-semibold"
            >
              {t('mapLink')}
              <Icon name="arrowRight" className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
          <div className="relative min-h-72 flex-1">
            <MapIllustration label={t('mapIllustrationLabel')} />
            <div className="bg-surface/95 border-border absolute inset-x-4 bottom-4 rounded-2xl border p-4 shadow-[var(--shadow)] sm:inset-x-auto sm:start-4 sm:max-w-sm">
              <p className="text-sm leading-relaxed">{t('mapBody')}</p>
              <ul className="text-muted mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold">
                <li className="inline-flex items-center gap-1.5">
                  <span className="bg-coral h-2.5 w-2.5 rounded-full" />
                  {t('legendNew')}
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <span className="bg-brand-bg h-2.5 w-2.5 rounded-full" />
                  {t('legendReview')}
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <span className="bg-mustard h-2.5 w-2.5 rounded-full" />
                  {t('legendWork')}
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <span className="bg-sea h-2.5 w-2.5 rounded-full" />
                  {t('legendFixed')}
                </li>
              </ul>
            </div>
          </div>
        </div>
        <LatestReports />
      </section>

      {/* For organizations */}
      <section className="container-page pt-20 sm:pt-24" aria-labelledby="org-heading">
        <div className="bg-brand-bg relative grid grid-cols-1 gap-10 overflow-hidden rounded-[2rem] p-7 text-white sm:p-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center">
          <div
            aria-hidden="true"
            className="bg-mustard/15 absolute -end-24 -top-32 h-96 w-96 rounded-full"
          />
          <div className="relative">
            <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
              {t('orgEyebrow')}
            </span>
            <h2 id="org-heading" className="mt-4 text-3xl font-extrabold tracking-tight">
              {t('orgHeading')}
            </h2>
            <p className="mt-3 max-w-xl text-white/85">{t('orgBody')}</p>
            <Link href="/how-it-works" className="btn btn-primary mt-6">
              <Icon name="building" />
              {t('orgCta')}
            </Link>
          </div>
          <ul className="relative grid grid-cols-1 gap-3">
            {orgPoints.map((point) => (
              <li
                key={point.text}
                className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3"
                style={{ boxShadow: `inset 4px 0 0 ${point.color}` }}
              >
                <Icon name={point.icon} className="h-5 w-5" style={{ color: point.color }} />
                {point.text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-page pt-20 sm:pt-24" aria-labelledby="faq-heading">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="eyebrow">{t('faqEyebrow')}</span>
          <h2 id="faq-heading" className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            {t('faqHeading')}
          </h2>
        </div>
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-3">
          {faqs.map((n) => (
            <details key={n} className="card group px-5" open={n === 1}>
              <summary className="flex min-h-14 items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">
                {t(`faq${n}Q`)}
                <Icon
                  name="chevronDown"
                  className="text-muted h-5 w-5 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="text-muted pb-5">{t(`faq${n}A`)}</p>
            </details>
          ))}
        </div>
        <p className="text-muted mt-10 text-center text-sm">{t('emergencyNotice')}</p>
      </section>
    </div>
  );
}
