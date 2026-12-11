'use client';

import { useTranslations } from 'next-intl';
import type { IconName } from '@/components/ui/icons';
import { useAuthState } from '@/features/auth/api';
import { useMyOrganizations } from '@/features/organizations/api';
import { useWorkMemberships } from '@/features/work/api';

export interface NavLink {
  href: string;
  label: string;
  icon: IconName;
  /** Accessible name when the visible label needs more context. */
  ariaLabel?: string;
}

export interface NavGroup {
  id: string;
  title: string;
  links: NavLink[];
}

/** Public pages, shown in the header for everyone. */
export function usePublicLinks(): NavLink[] {
  const t = useTranslations('Nav');
  return [
    { href: '/', label: t('home'), icon: 'home' },
    { href: '/map', label: t('map'), icon: 'map' },
    { href: '/reports', label: t('publicReports'), icon: 'list' },
    { href: '/how-it-works', label: t('howItWorks'), icon: 'layers' },
    { href: '/about', label: t('about'), icon: 'info' },
  ];
}

/**
 * Signed-in navigation, grouped by role: the citizen's own pages, worker tasks, one group per
 * organization the user belongs to, and the Super Admin tools.
 */
export function useAccountNav() {
  const t = useTranslations('Nav');
  const { data: auth, isPending } = useAuthState();
  const ready = !!auth && (auth.mfa === 'none' || auth.mfa === 'verified');
  const work = useWorkMemberships(ready);
  const organizations = useMyOrganizations(ready);

  const groups: NavGroup[] = [];
  if (auth && ready) {
    groups.push({
      id: 'me',
      title: t('groupMe'),
      links: [
        { href: '/dashboard', label: t('dashboard'), icon: 'home' },
        { href: '/reports/mine', label: t('myReports'), icon: 'file' },
        { href: '/notifications', label: t('notifications'), icon: 'bell' },
        { href: '/account', label: t('account'), icon: 'user' },
      ],
    });
    if ((work.data?.length ?? 0) > 0) {
      groups.push({
        id: 'work',
        title: t('groupWork'),
        links: [{ href: '/work', label: t('myTasks'), icon: 'tool' }],
      });
    }
    for (const organization of organizations.data ?? []) {
      if (!organization.isActive || organization.role === 'WORKER') continue;
      const base = `/organizations/${organization.id}`;
      const links: NavLink[] = [
        { href: base, label: t('orgOverview'), icon: 'building' },
        { href: `${base}/reports`, label: t('reviewReports'), icon: 'inbox' },
        { href: `${base}/analytics`, label: t('orgAnalytics'), icon: 'chart' },
      ];
      if (organization.role === 'ORG_ADMIN') {
        links.push({ href: `${base}/audit`, label: t('orgAudit'), icon: 'list' });
      }
      groups.push({
        id: `org-${organization.id}`,
        title: organization.name,
        links: links.map((link) => ({
          ...link,
          ariaLabel: `${link.label}: ${organization.name}`,
        })),
      });
    }
    if (auth.user.platformRole === 'SUPER_ADMIN' && auth.mfa === 'verified') {
      groups.push({
        id: 'admin',
        title: t('groupAdmin'),
        links: [
          { href: '/admin/reports/triage', label: t('triage'), icon: 'inbox' },
          { href: '/admin/analytics', label: t('insights'), icon: 'chart' },
          { href: '/admin/organizations', label: t('admin'), icon: 'building' },
          { href: '/admin/moderation', label: t('moderation'), icon: 'flag' },
          { href: '/admin/users', label: t('users'), icon: 'users' },
          { href: '/admin/categories', label: t('categories'), icon: 'layers' },
          { href: '/admin/audit', label: t('audit'), icon: 'list' },
          { href: '/admin/delivery-health', label: t('deliveryHealth'), icon: 'activity' },
        ],
      });
    }
  }
  return { auth: auth ?? null, isPending, ready, groups };
}

function matches(pathname: string, href: string) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** The link for the current page: the longest href that is the path or a parent of it. */
export function activeHref(pathname: string, links: NavLink[]): string | null {
  let best: string | null = null;
  for (const link of links) {
    if (matches(pathname, link.href) && (!best || link.href.length > best.length)) {
      best = link.href;
    }
  }
  return best;
}
