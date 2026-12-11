import type { ReactNode } from 'react';
import { Icon, type IconName } from './icons';

/** Error or success message announced to screen readers when it appears. */
export function FormAlert({
  tone,
  children,
}: {
  tone: 'error' | 'success' | 'info';
  children: ReactNode;
}) {
  const styles = {
    error:
      'border-red-700 bg-red-50 text-red-900 dark:border-red-400 dark:bg-red-950 dark:text-red-100',
    success:
      'border-green-700 bg-green-50 text-green-900 dark:border-green-400 dark:bg-green-950 dark:text-green-100',
    info: 'border-mustard/60 bg-notice-bg text-notice-fg',
  }[tone];
  const icon: IconName = { error: 'alert', success: 'check', info: 'info' }[tone] as IconName;
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`animate-pop-in flex items-start gap-3 rounded-xl border px-4 py-3 ${styles}`}
    >
      <Icon name={icon} className="mt-0.5 h-5 w-5" />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
