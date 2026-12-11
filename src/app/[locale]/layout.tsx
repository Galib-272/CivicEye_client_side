import type { Metadata } from 'next';
import { Noto_Sans, Noto_Sans_Bengali } from 'next/font/google';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { THEME_INIT_SCRIPT } from '@/components/layout/theme';
import { Logo } from '@/components/ui/icons';
import { QueryProvider } from '@/components/providers/query-provider';
import { routing } from '@/i18n/routing';
import { SITE_URL } from '@/lib/site-url';
import '../globals.css';

const latin = Noto_Sans({ variable: '--font-latin', subsets: ['latin'], display: 'swap' });
const bengali = Noto_Sans_Bengali({
  variable: '--font-bengali',
  subsets: ['bengali'],
  display: 'swap',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t('homeTitle'), template: `%s · ${t('title')}` },
    applicationName: t('title'),
    description: t('description'),
    // The picture and text shown when someone shares a link on Facebook, WhatsApp, X…
    openGraph: {
      type: 'website',
      siteName: t('title'),
      title: t('homeTitle'),
      description: t('description'),
      locale: locale === 'bn' ? 'bn_BD' : 'en_US',
      images: [{ url: '/og.png', width: 1200, height: 630, alt: t('imageAlt') }],
    },
    twitter: { card: 'summary_large_image' },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'Layout' });

  return (
    <html
      lang={locale}
      data-theme="light"
      suppressHydrationWarning
      className={`${latin.variable} ${bengali.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#main-content"
          className="bg-brand-bg sr-only z-[60] rounded-lg px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {t('skipToContent')}
        </a>
        <NextIntlClientProvider>
          <QueryProvider>
            {/* The header highlights the current page, which is only known per request. */}
            <Suspense fallback={<HeaderFallback />}>
              <SiteHeader />
            </Suspense>
            <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col outline-none">
              {children}
            </main>
            <SiteFooter />
          </QueryProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

/** Same size as the header, so the page does not jump while it loads. */
function HeaderFallback() {
  return (
    <div className="bg-surface/90 sticky top-0 z-40" aria-hidden="true">
      <div className="container-page flex h-16 items-center">
        <Logo />
      </div>
      <div className="brand-stripe" />
    </div>
  );
}
