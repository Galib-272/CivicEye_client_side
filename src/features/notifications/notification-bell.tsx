'use client';

import { useTranslations } from 'next-intl';
import { Icon } from '@/components/ui/icons';
import { Link } from '@/i18n/navigation';
import { useUnreadCount } from './api';
import { LiveUpdates } from './live-updates';

/** Bell with the unread count; also keeps the live connection open while signed in. */
export function NotificationBell({ className = '' }: { className?: string }) {
  const t = useTranslations('Notifications');
  const unread = useUnreadCount(true);
  const count = unread.data?.count ?? 0;
  return (
    <>
      <LiveUpdates />
      <Link
        href="/notifications"
        className={`border-border bg-surface hover:border-accent hover:text-accent relative inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${className}`}
        aria-label={t('bell', { count })}
      >
        <Icon name="bell" />
        {count > 0 && (
          <span className="bg-coral-ink absolute -end-1 -top-1 min-w-5 rounded-full px-1 text-center text-[0.7rem] leading-5 font-extrabold text-white">
            {count > 99 ? '99+' : count}
          </span>
        )}
      </Link>
    </>
  );
}
