import { useTranslations } from 'next-intl';
import { Icon, Logo } from '@/components/ui/icons';
import { Link } from '@/i18n/navigation';

const REPOSITORY_URL = 'https://github.com/Galib-272/CivicEye_client_side';

export function SiteFooter() {
  const t = useTranslations('Footer');
  const tNav = useTranslations('Nav');

  const columns = [
    {
      title: t('product'),
      links: [
        { href: '/reports/new', label: tNav('report') },
        { href: '/map', label: tNav('map') },
        { href: '/reports', label: tNav('publicReports') },
        { href: '/how-it-works', label: tNav('howItWorks') },
      ],
    },
    {
      title: t('about'),
      links: [
        { href: '/about', label: tNav('about') },
        { href: '/contact', label: t('contact') },
      ],
    },
    {
      title: t('legal'),
      links: [
        { href: '/privacy', label: t('privacy') },
        { href: '/terms', label: t('terms') },
      ],
    },
  ];

  return (
    <footer className="bg-surface mt-16">
      <div className="brand-stripe" />
      <div className="container-page grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div className="space-y-3">
          <Logo />
          <p className="text-muted max-w-xs text-sm leading-relaxed">{t('mission')}</p>
          <a
            href={REPOSITORY_URL}
            className="text-muted hover:text-accent inline-flex items-center gap-2 text-sm font-medium"
            rel="noopener noreferrer"
            target="_blank"
          >
            <Icon name="github" className="h-4 w-4" />
            {t('sourceCode')}
          </a>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="text-muted mb-3 text-xs font-extrabold tracking-[0.12em] uppercase">
              {column.title}
            </h2>
            <ul className="space-y-2">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-accent text-[0.95rem] font-medium transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-border border-t">
        <div className="container-page text-muted flex flex-col gap-3 py-5 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>{t('copyright', { year: 2026 })}</p>
          <p className="text-mustard-ink flex items-start gap-2 font-medium">
            <Icon name="alert" className="mt-0.5 h-4 w-4" />
            {t('emergency')}
          </p>
        </div>
      </div>
    </footer>
  );
}
