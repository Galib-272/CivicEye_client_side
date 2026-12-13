'use client';

import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { Icon, type IconName } from '@/components/ui/icons';
import { useCategories } from '@/features/organizations/api';
import { usePublicReports } from '@/features/reports/api';
import { categoryIcon, tileColor } from '@/features/reports/category-icon';
import { StatusBadge } from '@/features/reports/report-detail';
import { Link } from '@/i18n/navigation';

/** Counts up to `value` once; jumps straight there if the visitor prefers reduced motion. */
function useCountUp(value: number | undefined) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (value === undefined) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const elapsed = reduced ? 1 : Math.min(1, (now - start) / 900);
      setProgress(1 - Math.pow(1 - elapsed, 3));
      if (elapsed < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return value === undefined ? 0 : Math.round(value * progress);
}

function Stat({
  value,
  failed,
  label,
  icon,
  color,
}: {
  value: number | undefined;
  failed: boolean;
  label: string;
  icon: IconName;
  color: string;
}) {
  const t = useTranslations('Home');
  const format = useFormatter();
  const shown = useCountUp(value);
  return (
    <div className="flex flex-col-reverse p-5 sm:p-6">
      <dt className="text-muted mt-1 flex items-center gap-1.5 text-sm font-medium">
        <Icon name={icon} className="h-4 w-4" />
        {label}
      </dt>
      <dd className={`text-3xl font-extrabold tracking-tight tabular-nums sm:text-4xl ${color}`}>
        {failed ? (
          <>
            <span aria-hidden="true">—</span>
            <span className="sr-only">{t('statUnavailable')}</span>
          </>
        ) : value === undefined ? (
          <span className="skeleton inline-block h-9 w-16 align-middle" aria-hidden="true" />
        ) : (
          format.number(shown)
        )}
      </dd>
    </div>
  );
}

/** Real numbers from the public API; a dash when the API cannot be reached. */
export function HomeStats() {
  const t = useTranslations('Home');
  const all = usePublicReports({ page: 1 }, { live: true });
  // A closed report was fixed first, so it counts as resolved too.
  const resolved = usePublicReports({ page: 1, status: 'RESOLVED' }, { live: true });
  const closed = usePublicReports({ page: 1, status: 'CLOSED' }, { live: true });
  const fixed = resolved.data && closed.data ? resolved.data.total + closed.data.total : undefined;
  const categories = useCategories();

  return (
    <dl
      aria-label={t('statsLabel')}
      className="card divide-border grid grid-cols-1 divide-y sm:grid-cols-3 sm:divide-x sm:divide-y-0 rtl:divide-x-reverse"
    >
      <Stat
        value={all.data?.total}
        failed={all.isError}
        label={t('statReports')}
        icon="file"
        color="text-brand"
      />
      <Stat
        value={fixed}
        failed={resolved.isError || closed.isError}
        label={t('statResolved')}
        icon="check"
        color="text-sea-ink"
      />
      <Stat
        value={categories.data?.length}
        failed={categories.isError}
        label={t('statCategories')}
        icon="layers"
        color="text-coral-ink"
      />
    </dl>
  );
}

/** The five newest public reports. */
export function LatestReports() {
  const t = useTranslations('Home');
  const tReport = useTranslations('Report');
  const locale = useLocale();
  const format = useFormatter();
  const reports = usePublicReports({ page: 1 });
  const items = reports.data?.items.slice(0, 5);

  return (
    <div className="card flex flex-col">
      <div className="border-border flex items-center justify-between gap-3 border-b px-5 py-4">
        <h3 className="text-lg font-bold">{t('latestHeading')}</h3>
        <Link
          href="/reports"
          className="text-accent inline-flex items-center gap-1 text-sm font-semibold"
        >
          {t('allReports')}
          <Icon name="arrowRight" className="h-4 w-4 rtl:rotate-180" />
        </Link>
      </div>
      {reports.isError ? (
        <p className="text-muted p-5">{t('latestError')}</p>
      ) : !items ? (
        <ul className="space-y-3 p-5" aria-hidden="true">
          {[0, 1, 2].map((key) => (
            <li key={key} className="flex items-center gap-3">
              <span className="skeleton h-12 w-12" />
              <span className="flex-1 space-y-2">
                <span className="skeleton block h-4 w-3/4" />
                <span className="skeleton block h-3 w-1/2" />
              </span>
            </li>
          ))}
        </ul>
      ) : items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
          <span className="bg-brand-tint text-brand inline-flex h-12 w-12 items-center justify-center rounded-2xl">
            <Icon name="inbox" className="h-6 w-6" />
          </span>
          <p className="text-muted">{t('latestEmpty')}</p>
        </div>
      ) : (
        <ul className="divide-border divide-y">
          {items.map((report, index) => (
            <li key={report.publicId}>
              <Link
                href={`/reports/${report.publicId}`}
                className="hover:bg-surface-strong flex items-center gap-3 px-5 py-3.5 transition-colors"
              >
                <span
                  className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tileColor(
                    index,
                  )}`}
                >
                  <Icon name={categoryIcon(report.category.nameEn)} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold">{report.title}</span>
                  <span className="text-muted block truncate text-sm">
                    {locale === 'bn' ? report.category.nameBn : report.category.nameEn} ·{' '}
                    {tReport('submitted', {
                      date: format.dateTime(new Date(report.submittedAt), { dateStyle: 'medium' }),
                    })}
                  </span>
                </span>
                <StatusBadge status={report.status} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
