'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '@/components/ui/icons';
import { useLogout } from '@/features/auth/api';
import { Link, usePathname, useRouter } from '@/i18n/navigation';
import { activeHref, type NavGroup, type NavLink } from './nav-model';

/** Links of one group, with the current page highlighted. */
export function NavGroupList({
  group,
  current,
  onNavigate,
}: {
  group: NavGroup;
  current: string | null;
  onNavigate?: () => void;
}) {
  return (
    <ul className="space-y-0.5">
      {group.links.map((link) => (
        <li key={link.href}>
          <NavItem link={link} active={link.href === current} onNavigate={onNavigate} />
        </li>
      ))}
    </ul>
  );
}

export function NavItem({
  link,
  active,
  onNavigate,
}: {
  link: NavLink;
  active: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={link.href}
      onClick={onNavigate}
      aria-current={active ? 'page' : undefined}
      aria-label={link.ariaLabel}
      className={`flex min-h-10 items-center gap-3 rounded-xl px-3 py-2 text-[0.95rem] font-medium transition-colors ${
        active
          ? 'bg-brand-tint text-brand shadow-[inset_3px_0_0_var(--coral)]'
          : 'text-muted hover:bg-surface-strong hover:text-foreground'
      }`}
    >
      <Icon name={link.icon} className="h-[1.15rem] w-[1.15rem]" />
      <span className="min-w-0 truncate">{link.label}</span>
    </Link>
  );
}

const GROUP_COLORS = ['text-brand', 'text-coral-ink', 'text-sea-ink', 'text-mustard-ink'];

/** Group headings take turns through the brand colours. */
export function GroupTitle({ index, children }: { index: number; children: string }) {
  return (
    <p
      className={`mb-1 px-3 text-[0.7rem] font-extrabold tracking-[0.12em] uppercase ${
        GROUP_COLORS[index % GROUP_COLORS.length]
      }`}
    >
      {children}
    </p>
  );
}

export function SignOutButton({ className = '' }: { className?: string }) {
  const t = useTranslations('Nav');
  const logout = useLogout();
  const router = useRouter();
  return (
    <button
      type="button"
      disabled={logout.isPending}
      onClick={() => logout.mutate(undefined, { onSettled: () => router.push('/') })}
      className={`text-muted hover:bg-surface-strong hover:text-foreground flex min-h-10 w-full items-center gap-3 rounded-xl px-3 py-2 text-[0.95rem] font-medium transition-colors ${className}`}
    >
      <Icon name="logOut" className="h-[1.15rem] w-[1.15rem]" />
      {t('signOut')}
    </button>
  );
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const letters = (parts[0]?.[0] ?? '') + (parts.length > 1 ? (parts.at(-1)?.[0] ?? '') : '');
  return letters.toUpperCase() || '?';
}

export function Avatar({ name, className = 'h-9 w-9' }: { name: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`bg-brand-bg inline-flex shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white ${className}`}
    >
      {initials(name)}
    </span>
  );
}

/** Desktop account menu: avatar button that opens the signed-in navigation. */
export function UserMenu({ name, groups }: { name: string; groups: NavGroup[] }) {
  const t = useTranslations('Nav');
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const current = activeHref(
    pathname,
    groups.flatMap((group) => group.links),
  );

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <nav aria-label={t('mainLabel')} className="relative" ref={rootRef}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        className="border-border bg-surface hover:border-accent flex h-10 items-center gap-2 rounded-full border ps-1 pe-2.5 transition-colors"
      >
        <Avatar name={name} className="h-8 w-8" />
        <span className="sr-only">{t('accountMenu')}</span>
        <Icon
          name="chevronDown"
          className={`text-muted h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div
          id={menuId}
          className="card animate-pop-in absolute end-0 top-12 z-50 max-h-[75vh] w-72 overflow-y-auto p-3"
        >
          <div className="border-border mb-2 flex items-center gap-3 border-b px-2 pb-3">
            <Avatar name={name} />
            <p className="min-w-0 truncate font-bold">{name}</p>
          </div>
          <div className="space-y-3">
            {groups.map((group, index) => (
              <div key={group.id}>
                <GroupTitle index={index}>{group.title}</GroupTitle>
                <NavGroupList group={group} current={current} onNavigate={() => setOpen(false)} />
              </div>
            ))}
            <div className="border-border border-t pt-2">
              <SignOutButton />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
