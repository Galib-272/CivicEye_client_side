'use client';

import { useFormatter, useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icons';
import { FormAlert } from '@/components/ui/form-alert';
import { Badge, Section } from '@/components/ui/section';
import { SelectField, TextAreaField } from '@/components/ui/select-field';
import { RequireAuth } from '@/features/auth/require-auth';
import { RequireSuperAdmin } from '@/features/auth/require-super-admin';
import { errorMessage } from '@/features/auth/server-errors';
import { useCategories } from '@/features/organizations/api';
import { categoryName } from '@/features/organizations/categories-panel';
import { Link } from '@/i18n/navigation';
import {
  useMyReports,
  useMySummary,
  usePublicReports,
  useRouteReport,
  useTriage,
  useVerifiedOrganizations,
  type PublicReport,
  type ReportStatus,
  type TriageItem,
} from './api';
import { categoryIcon, tileColor } from './category-icon';
import { StatusBadge } from './report-detail';

const STATUSES: ReportStatus[] = [
  'SUBMITTED',
  'UNDER_REVIEW',
  'NEEDS_INFORMATION',
  'ACCEPTED',
  'REJECTED',
  'ASSIGNED',
  'IN_PROGRESS',
  'WORK_COMPLETED',
  'PENDING_VERIFICATION',
  'RESOLVED',
  'REOPENED',
  'CLOSED',
  'WITHDRAWN',
  'DUPLICATE',
];

function ReportCard({
  report,
  index = 0,
  showPhotos = false,
}: {
  report: PublicReport;
  index?: number;
  showPhotos?: boolean;
}) {
  const t = useTranslations('PublicReports');
  const tReport = useTranslations('Report');
  const tExtra = useTranslations('MyReportsExtra');
  const locale = useLocale();
  const format = useFormatter();
  return (
    <li className="card lift flex gap-4 p-4 sm:p-5">
      <span
        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tileColor(index)}`}
      >
        <Icon name={categoryIcon(report.category.nameEn)} />
      </span>
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <Link
            href={`/reports/${report.publicId}`}
            className="hover:text-accent font-bold break-words"
          >
            {report.title}
          </Link>
          <span className="flex flex-wrap gap-2">
            {!showPhotos && report.status === 'NEEDS_INFORMATION' && (
              <Badge tone="warn" icon="info">
                {tExtra('needsAnswer')}
              </Badge>
            )}
            <StatusBadge status={report.status} />
          </span>
        </div>
        <p className="text-muted text-sm">
          {locale === 'bn' ? report.category.nameBn : report.category.nameEn} ·{' '}
          {tReport('submitted', {
            date: format.dateTime(new Date(report.submittedAt), { dateStyle: 'medium' }),
          })}
          {showPhotos && ` · ${t('photoCount', { count: report.photoCount })}`}
        </p>
        {report.locationDescription && (
          <p className="text-muted flex items-center gap-1.5 text-sm">
            <Icon name="map" className="h-4 w-4 shrink-0" />
            {report.locationDescription}
          </p>
        )}
      </div>
    </li>
  );
}

function MyReports() {
  const t = useTranslations('MyReports');
  const tStatus = useTranslations('ReportStatus');
  const tCommon = useTranslations('Common');
  const tExtra = useTranslations('MyReportsExtra');
  const [status, setStatus] = useState<ReportStatus | ''>('');
  const summary = useMySummary();
  const reports = useMyReports(status || undefined);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="page-title">{t('title')}</h1>
        <Link href="/reports/new" className="btn btn-primary">
          {t('newReport')}
        </Link>
      </div>
      {(summary.data?.byStatus['NEEDS_INFORMATION'] ?? 0) > 0 && (
        <FormAlert tone="info">
          {tExtra('needsAnswerCount', { count: summary.data?.byStatus['NEEDS_INFORMATION'] ?? 0 })}
        </FormAlert>
      )}
      {summary.data && (
        <Section title={t('summary', { total: summary.data.total })}>
          <ul className="flex flex-wrap gap-3">
            {Object.entries(summary.data.byStatus).map(([key, count]) => (
              <li
                key={key}
                className="border-border bg-surface rounded-xl border px-3 py-2 text-sm"
              >
                {tStatus(key as ReportStatus)}: <strong>{count}</strong>
              </li>
            ))}
          </ul>
        </Section>
      )}
      <SelectField
        label={t('filter')}
        value={status}
        options={[
          { value: '', label: t('all') },
          ...STATUSES.map((value) => ({ value, label: tStatus(value) })),
        ]}
        onChange={(event) => setStatus(event.target.value as ReportStatus | '')}
        className="max-w-xs"
      />
      {!reports.data ? (
        <p aria-live="polite">{tCommon('loading')}</p>
      ) : reports.data.length === 0 ? (
        <p className="text-muted">{t('empty')}</p>
      ) : (
        <ul className="space-y-3">
          {reports.data.map((report, index) => (
            <ReportCard key={report.publicId} report={report} index={index} />
          ))}
        </ul>
      )}
    </div>
  );
}

export function MyReportsPage() {
  return <RequireAuth>{() => <MyReports />}</RequireAuth>;
}

export function PublicReportsPage() {
  const t = useTranslations('PublicReports');
  const tStatus = useTranslations('ReportStatus');
  const tCommon = useTranslations('Common');
  const tErrors = useTranslations('Errors');
  const locale = useLocale();
  const categories = useCategories();
  const [filters, setFilters] = useState<{
    page: number;
    categoryId?: string;
    status?: ReportStatus;
  }>({ page: 1 });
  const reports = usePublicReports(filters);
  const pages = Math.max(1, reports.data?.totalPages ?? 1);

  return (
    <div className="space-y-6">
      <h1 className="page-title">{t('title')}</h1>
      <p className="text-muted">{t('intro')}</p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <SelectField
          label={t('allCategories')}
          hideLabel
          value={filters.categoryId ?? ''}
          options={[
            { value: '', label: t('allCategories') },
            ...(categories.data ?? []).map((category) => ({
              value: category.id,
              label: category.parentId
                ? `— ${categoryName(category, locale)}`
                : categoryName(category, locale),
            })),
          ]}
          onChange={(event) =>
            setFilters({
              page: 1,
              status: filters.status,
              categoryId: event.target.value || undefined,
            })
          }
        />
        <SelectField
          label={t('allStatuses')}
          hideLabel
          value={filters.status ?? ''}
          options={[
            { value: '', label: t('allStatuses') },
            ...STATUSES.filter((status) => status !== 'WITHDRAWN').map((value) => ({
              value,
              label: tStatus(value),
            })),
          ]}
          onChange={(event) =>
            setFilters({
              page: 1,
              categoryId: filters.categoryId,
              status: (event.target.value || undefined) as ReportStatus | undefined,
            })
          }
        />
      </div>
      {reports.isError ? (
        <FormAlert tone="error">{errorMessage(reports.error, tErrors)}</FormAlert>
      ) : !reports.data ? (
        <p aria-live="polite">{tCommon('loading')}</p>
      ) : reports.data.items.length === 0 ? (
        <p className="text-muted">{t('empty')}</p>
      ) : (
        <ul className="space-y-3">
          {reports.data.items.map((report, index) => (
            <ReportCard key={report.publicId} report={report} index={index} showPhotos />
          ))}
        </ul>
      )}
      {pages > 1 && (
        <nav
          aria-label={t('page', { page: filters.page, pages })}
          className="flex items-center gap-3"
        >
          <Button
            type="button"
            variant="secondary"
            disabled={filters.page <= 1}
            onClick={() => setFilters({ ...filters, page: filters.page - 1 })}
          >
            {t('previous')}
          </Button>
          <span>{t('page', { page: filters.page, pages })}</span>
          <Button
            type="button"
            variant="secondary"
            disabled={filters.page >= pages}
            onClick={() => setFilters({ ...filters, page: filters.page + 1 })}
          >
            {t('next')}
          </Button>
        </nav>
      )}
    </div>
  );
}

function TriageRow({
  item,
  organizations,
}: {
  item: TriageItem;
  organizations: Array<{ id: string; name: string }>;
}) {
  const t = useTranslations('Triage');
  const tTriageExtra = useTranslations('TriageExtra');
  const tErrors = useTranslations('Errors');
  const locale = useLocale();
  const route = useRouteReport();
  const [organizationId, setOrganizationId] = useState(item.candidates[0]?.id ?? '');
  const [reason, setReason] = useState('');

  return (
    <li className="border-border bg-surface space-y-3 rounded-xl border p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href={`/admin/reports/${item.publicId}`}
          className="text-accent font-medium underline underline-offset-4"
        >
          {item.publicId} · {item.title}
        </Link>
        <span className="text-muted text-sm">
          {locale === 'bn' ? item.category.nameBn : item.category.nameEn}
        </span>
      </div>
      <p className="text-sm">
        {item.candidates.length
          ? t('candidates', {
              names: item.candidates.map((candidate) => candidate.name).join(', '),
            })
          : t('noCandidates')}
      </p>
      {item.note && <p className="text-sm">{tTriageExtra('note', { note: item.note })}</p>}
      {item.locationDescription && <p className="text-muted text-sm">{item.locationDescription}</p>}
      {route.isError && <FormAlert tone="error">{errorMessage(route.error, tErrors)}</FormAlert>}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <SelectField
          label={t('organization')}
          value={organizationId}
          options={[
            { value: '', label: t('chooseOrganization') },
            ...organizations.map((o) => ({ value: o.id, label: o.name })),
          ]}
          onChange={(event) => setOrganizationId(event.target.value)}
        />
        <TextAreaField
          label={t('reason')}
          rows={2}
          value={reason}
          onChange={(event) => setReason(event.target.value)}
        />
      </div>
      <Button
        type="button"
        busy={route.isPending}
        disabled={!organizationId || reason.trim().length < 5}
        onClick={() =>
          route.mutate({ publicId: item.publicId, organizationId, reason: reason.trim() })
        }
      >
        {t('assign')}
      </Button>
    </li>
  );
}

function Triage() {
  const t = useTranslations('Triage');
  const tCommon = useTranslations('Common');
  const triage = useTriage();
  const organizations = useVerifiedOrganizations();

  return (
    <div className="space-y-6">
      <h1 className="page-title">{t('title')}</h1>
      <p className="text-muted">{t('intro')}</p>
      {!triage.data || !organizations.data ? (
        <p aria-live="polite">{tCommon('loading')}</p>
      ) : triage.data.length === 0 ? (
        <p>{t('empty')}</p>
      ) : (
        <ul className="space-y-4">
          {triage.data.map((item) => (
            <TriageRow key={item.publicId} item={item} organizations={organizations.data} />
          ))}
        </ul>
      )}
    </div>
  );
}

export function TriagePage() {
  return <RequireSuperAdmin>{() => <Triage />}</RequireSuperAdmin>;
}
