'use client';

import { useFormatter, useTranslations } from 'next-intl';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { FormAlert } from '@/components/ui/form-alert';
import { Badge } from '@/components/ui/section';
import { SelectField, TextAreaField } from '@/components/ui/select-field';
import { TextField } from '@/components/ui/text-field';
import { useAuthState } from '@/features/auth/api';
import { RequireSuperAdmin } from '@/features/auth/require-super-admin';
import { errorMessage } from '@/features/auth/server-errors';
import { Link } from '@/i18n/navigation';
import { useAdminUsers, useSetUserStatus, type AdminUser, type UserStatus } from './api';

const STATUSES: UserStatus[] = [
  'ACTIVE',
  'PENDING_VERIFICATION',
  'SUSPENDED',
  'DEACTIVATED',
  'DELETED',
];

/** What a Super Admin can change an account to, by its current status. */
function nextStatuses(status: UserStatus): Array<'ACTIVE' | 'SUSPENDED' | 'DEACTIVATED'> {
  if (status === 'ACTIVE') return ['SUSPENDED', 'DEACTIVATED'];
  if (status === 'SUSPENDED' || status === 'DEACTIVATED') return ['ACTIVE'];
  return [];
}

function StatusForm({ user }: { user: AdminUser }) {
  const t = useTranslations('AdminUsers');
  const tErrors = useTranslations('Errors');
  const setStatus = useSetUserStatus(user.id);
  const choices = nextStatuses(user.status);
  const [status, setNext] = useState<(typeof choices)[number] | ''>('');
  const [reason, setReason] = useState('');
  if (choices.length === 0) return null;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!status) return;
    setStatus.mutate(
      { status, reason: reason.trim() },
      {
        onSuccess: () => {
          setNext('');
          setReason('');
        },
      },
    );
  };

  return (
    <details className="text-sm">
      <summary className="text-accent cursor-pointer underline underline-offset-4">
        {t('change')}
      </summary>
      <form onSubmit={submit} className="mt-2 max-w-md space-y-2">
        {setStatus.isError && (
          <FormAlert tone="error">{errorMessage(setStatus.error, tErrors)}</FormAlert>
        )}
        <SelectField
          label={t('newStatus')}
          value={status}
          required
          onChange={(event) => setNext(event.target.value as typeof status)}
          options={[
            { value: '', label: t('choose'), disabled: true },
            ...choices.map((value) => ({ value, label: t(`actions.${value}`) })),
          ]}
        />
        {status && status !== 'ACTIVE' && <FormAlert tone="info">{t('signOutWarning')}</FormAlert>}
        <TextAreaField
          label={t('reason')}
          rows={2}
          required
          minLength={5}
          maxLength={1000}
          value={reason}
          onChange={(event) => setReason(event.target.value)}
        />
        <Button type="submit" variant="secondary" busy={setStatus.isPending} disabled={!status}>
          {t('confirm')}
        </Button>
      </form>
    </details>
  );
}

function Users() {
  const t = useTranslations('AdminUsers');
  const tCommon = useTranslations('Common');
  const tErrors = useTranslations('Errors');
  const format = useFormatter();
  const { data: auth } = useAuthState();
  const [search, setSearch] = useState('');
  const [q, setQ] = useState('');
  const [status, setStatus] = useState<UserStatus | ''>('');
  const [page, setPage] = useState(1);
  const users = useAdminUsers({ q, status, page });

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Link href="/admin/analytics" className="text-accent text-sm underline underline-offset-4">
          {t('backToDashboard')}
        </Link>
        <h1 className="page-title">{t('title')}</h1>
        <p className="text-muted">{t('intro')}</p>
      </div>
      <form
        className="flex flex-wrap items-end gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          setQ(search.trim());
          setPage(1);
        }}
      >
        <div className="w-full max-w-xs">
          <TextField
            label={t('search')}
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <div className="w-full max-w-xs">
          <SelectField
            label={t('status')}
            value={status}
            onChange={(event) => {
              setStatus(event.target.value as UserStatus | '');
              setPage(1);
            }}
            options={[
              { value: '', label: t('anyStatus') },
              ...STATUSES.map((value) => ({ value, label: t(`statuses.${value}`) })),
            ]}
          />
        </div>
        <Button type="submit" variant="secondary">
          {t('searchButton')}
        </Button>
      </form>
      {users.isError && <FormAlert tone="error">{errorMessage(users.error, tErrors)}</FormAlert>}
      {!users.data ? (
        <p aria-live="polite">{tCommon('loading')}</p>
      ) : users.data.items.length === 0 ? (
        <p className="text-muted">{t('none')}</p>
      ) : (
        <>
          <p className="text-muted text-sm">{t('count', { count: users.data.total })}</p>
          <ul className="space-y-3">
            {users.data.items.map((user) => (
              <li
                key={user.id}
                className="border-border bg-surface space-y-2 rounded-xl border p-3"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium">{user.name}</span>
                  <Badge>{t(`statuses.${user.status}`)}</Badge>
                  {user.platformRole === 'SUPER_ADMIN' && <Badge>{t('superAdmin')}</Badge>}
                </div>
                <p className="text-muted text-sm break-all">
                  {user.email} ·{' '}
                  {t('joined', {
                    date: format.dateTime(new Date(user.createdAt), { dateStyle: 'medium' }),
                  })}
                  {user.mfaEnabled ? ` · ${t('twoFactor')}` : ''}
                </p>
                {user.id !== auth?.user.id && <StatusForm user={user} />}
              </li>
            ))}
          </ul>
        </>
      )}
      {users.data && users.data.totalPages > 1 && (
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="secondary"
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
          >
            {tCommon('previous')}
          </Button>
          <span className="text-sm">{t('page', { page, total: users.data.totalPages })}</span>
          <Button
            type="button"
            variant="secondary"
            disabled={page >= users.data.totalPages}
            onClick={() => setPage(page + 1)}
          >
            {tCommon('next')}
          </Button>
        </div>
      )}
    </div>
  );
}

/** Super Admin list of accounts, where suspended accounts can be reactivated. */
export function AdminUsersPage() {
  return <RequireSuperAdmin>{() => <Users />}</RequireSuperAdmin>;
}
