import { useId, type ReactNode } from 'react';
import { Icon, type IconName } from './icons';

/** Bordered page section with a level-2 heading that labels it for assistive technology. */
export function Section({
  title,
  children,
  actions,
}: {
  title: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  const headingId = useId();
  return (
    <section className="card animate-fade-up space-y-4 p-5 sm:p-6" aria-labelledby={headingId}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id={headingId} className="text-lg font-bold sm:text-xl">
          {title}
        </h2>
        {actions}
      </div>
      {children}
    </section>
  );
}

/** Small status label. Meaning is carried by its text (and icon), not its colour. */
export function Badge({
  children,
  tone = 'neutral',
  icon,
}: {
  children: ReactNode;
  tone?: 'neutral' | 'good' | 'warn' | 'info' | 'new' | 'work';
  icon?: IconName;
}) {
  const styles = {
    neutral: 'border-border bg-surface-strong text-foreground',
    good: 'border-green-700/30 bg-green-50 text-green-900 dark:border-green-400/30 dark:bg-green-950 dark:text-green-100',
    warn: 'border-mustard/70 bg-notice-bg text-notice-fg',
    info: 'border-sky-700/25 bg-sky-50 text-sky-900 dark:border-sky-300/30 dark:bg-sky-950 dark:text-sky-100',
    new: 'border-coral/40 bg-orange-50 text-coral-ink dark:bg-orange-950/60',
    work: 'border-mustard/70 bg-amber-50 text-mustard-ink dark:bg-amber-950/60',
  }[tone];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-bold whitespace-nowrap ${styles}`}
    >
      {icon && <Icon name={icon} className="h-3.5 w-3.5" />}
      {children}
    </span>
  );
}
