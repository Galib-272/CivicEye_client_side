'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Icon } from '@/components/ui/icons';
import { Link, usePathname } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';

// Language names are shown in their own language so every visitor can find theirs.
const LANGUAGE_NAMES: Record<Locale, string> = { en: 'English', bn: 'বাংলা' };

/**
 * Both languages as links. In the compact (header) form on small screens only the other
 * language is shown, to save space; the current one stays available to screen readers.
 */
export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const t = useTranslations('Layout');
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <nav aria-label={t('languageSwitcherLabel')}>
      <ul
        className={`flex items-center gap-1 ${compact ? 'border-border bg-surface rounded-full border p-1' : ''}`}
      >
        {compact && (
          <li aria-hidden="true" className="text-muted hidden ps-1.5 sm:block">
            <Icon name="globe" className="h-4 w-4" />
          </li>
        )}
        {routing.locales.map((option) => {
          const current = option === locale;
          return (
            <li key={option} className={compact && current ? 'sr-only sm:not-sr-only' : undefined}>
              <Link
                href={pathname}
                locale={option}
                lang={option}
                hrefLang={option}
                aria-current={current ? 'true' : undefined}
                className={`inline-flex min-h-8 items-center rounded-full px-3 text-sm font-semibold transition-colors ${
                  current
                    ? 'bg-brand-bg text-white'
                    : 'text-foreground hover:bg-surface-strong hover:text-accent'
                }`}
              >
                {LANGUAGE_NAMES[option]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
