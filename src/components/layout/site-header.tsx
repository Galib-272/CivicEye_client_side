'use client';

import { useTranslations } from 'next-intl';
import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Icon, Logo } from '@/components/ui/icons';
import { NotificationBell } from '@/features/notifications/notification-bell';
import { Link, usePathname } from '@/i18n/navigation';
import { LanguageSwitcher } from './language-switcher';
import { activeHref, useAccountNav, usePublicLinks, type NavGroup } from './nav-model';
import { GroupTitle, NavGroupList, NavItem, SignOutButton, UserMenu } from './nav-panels';
import { ThemeToggle } from './theme';

export function SiteHeader() {
  const t = useTranslations('Nav');
  const pathname = usePathname();
  const publicLinks = usePublicLinks();
  const { auth, isPending, ready, groups } = useAccountNav();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const current = activeHref(pathname, publicLinks);

  return (
    <header className="bg-surface/90 sticky top-0 z-40 backdrop-blur-md">
      <div className="container-page flex h-16 items-center gap-2 sm:gap-3">
        <Link href="/" className="shrink-0 rounded-lg" aria-label={t('homeLabel')}>
          <Logo />
        </Link>

        <nav aria-label={t('primaryLabel')} className="ms-3 hidden xl:block">
          <ul className="flex items-center gap-1">
            {/* The logo already links home, so the bar leaves Home out to save space. */}
            {publicLinks.slice(1).map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={link.href === current ? 'page' : undefined}
                  className={`inline-flex min-h-10 items-center rounded-full px-3 text-[0.95rem] font-medium whitespace-nowrap transition-colors ${
                    link.href === current
                      ? 'bg-brand-tint text-brand'
                      : 'text-muted hover:bg-surface-strong hover:text-foreground'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ms-auto flex items-center gap-1.5 sm:gap-2">
          {/* Reads the current path, which on some pages is only known per request. */}
          <Suspense fallback={<div className="h-10 w-24" aria-hidden="true" />}>
            <LanguageSwitcher compact />
          </Suspense>
          <ThemeToggle />
          {isPending ? (
            <div className="h-10 w-10" aria-hidden="true" />
          ) : auth ? (
            <>
              {ready && <NotificationBell />}
              <div className="hidden lg:block">
                <UserMenu name={auth.user.name} groups={groups} />
              </div>
            </>
          ) : (
            <div className="hidden items-center gap-2 lg:flex">
              <Link href="/sign-in" className="btn btn-secondary btn-sm">
                {t('signIn')}
              </Link>
              <Link href="/register" className="btn btn-brand btn-sm hidden 2xl:inline-flex">
                {t('register')}
              </Link>
            </div>
          )}
          <Link href="/reports/new" className="btn btn-primary btn-sm hidden md:inline-flex">
            <Icon name="plus" className="h-4 w-4" />
            {t('report')}
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="border-border bg-surface hover:border-accent inline-flex h-10 w-10 items-center justify-center rounded-full border xl:hidden"
          >
            <Icon name="menu" />
            <span className="sr-only">{t('openMenu')}</span>
          </button>
        </div>
      </div>
      <div className="brand-stripe" />
      {menuOpen && (
        <MobileMenu onClose={closeMenu} signedIn={!!auth} name={auth?.user.name} groups={groups} />
      )}
    </header>
  );
}

/** Slide-in panel with every link, for phones and tablets. */
function MobileMenu({
  onClose,
  signedIn,
  name,
  groups,
}: {
  onClose: () => void;
  signedIn: boolean;
  name?: string;
  groups: NavGroup[];
}) {
  const t = useTranslations('Nav');
  const pathname = usePathname();
  const publicLinks = usePublicLinks();
  const closeRef = useRef<HTMLButtonElement>(null);
  const firstPath = useRef(pathname);
  const allLinks = [...publicLinks, ...groups.flatMap((group) => group.links)];
  const current = activeHref(pathname, allLinks);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  // Close after navigating to another page.
  useEffect(() => {
    if (pathname !== firstPath.current) onClose();
  }, [pathname, onClose]);

  // Drawn at the end of <body>: the header's blur would otherwise trap a fixed panel inside it.
  return createPortal(
    <div className="fixed inset-0 z-50 xl:hidden">
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
      />
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={t('menu')}
        className="bg-surface animate-slide-in absolute inset-y-0 start-0 flex w-[min(20rem,88vw)] flex-col shadow-2xl"
      >
        <div className="flex h-16 items-center justify-between px-4">
          <Logo />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="hover:bg-surface-strong inline-flex h-10 w-10 items-center justify-center rounded-full"
          >
            <Icon name="close" />
            <span className="sr-only">{t('closeMenu')}</span>
          </button>
        </div>
        <div className="brand-stripe" />
        <div className="flex-1 space-y-5 overflow-y-auto p-4">
          <Link href="/reports/new" className="btn btn-primary w-full" onClick={onClose}>
            <Icon name="plus" className="h-4 w-4" />
            {t('report')}
          </Link>
          <nav aria-label={t('primaryLabel')}>
            <GroupTitle index={0}>{t('groupExplore')}</GroupTitle>
            <ul className="space-y-0.5">
              {publicLinks.map((link) => (
                <li key={link.href}>
                  <NavItem link={link} active={link.href === current} onNavigate={onClose} />
                </li>
              ))}
            </ul>
          </nav>
          {signedIn ? (
            <nav aria-label={t('mainLabel')} className="space-y-4">
              {groups.map((group, index) => (
                <div key={group.id}>
                  <GroupTitle index={index + 1}>{group.title}</GroupTitle>
                  <NavGroupList group={group} current={current} onNavigate={onClose} />
                </div>
              ))}
              <div className="border-border border-t pt-3">
                {name && <p className="text-muted px-3 pb-1 text-sm">{name}</p>}
                <SignOutButton />
              </div>
            </nav>
          ) : (
            <div className="grid grid-cols-1 gap-2">
              <Link href="/sign-in" className="btn btn-secondary" onClick={onClose}>
                {t('signIn')}
              </Link>
              <Link href="/register" className="btn btn-brand" onClick={onClose}>
                {t('register')}
              </Link>
            </div>
          )}
          <div className="border-border flex items-center justify-between border-t pt-4">
            <span className="text-muted text-sm font-medium">{t('appearance')}</span>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
