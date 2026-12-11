'use client';

import { useTranslations } from 'next-intl';
import { usePathname } from '@/i18n/navigation';
import { activeHref, useAccountNav } from './nav-model';
import { Avatar, GroupTitle, NavGroupList } from './nav-panels';

export function WorkspaceSidebar() {
  const t = useTranslations('Nav');
  const pathname = usePathname();
  const { auth, groups } = useAccountNav();
  const current = activeHref(
    pathname,
    groups.flatMap((group) => group.links),
  );

  if (groups.length === 0) {
    return <div className="hidden w-64 shrink-0 lg:block" aria-hidden="true" />;
  }
  return (
    <aside className="hidden w-64 shrink-0 lg:block">
      <nav
        aria-label={t('workspaceLabel')}
        className="card sticky top-24 max-h-[calc(100vh-7.5rem)] space-y-5 overflow-y-auto p-3"
      >
        {groups.map((group, index) => (
          <div key={group.id}>
            <GroupTitle index={index}>{group.title}</GroupTitle>
            <NavGroupList group={group} current={current} />
          </div>
        ))}
        {auth && (
          <div className="border-border flex items-center gap-3 border-t px-2 pt-3">
            <Avatar name={auth.user.name} />
            <p className="min-w-0 truncate text-sm font-bold">{auth.user.name}</p>
          </div>
        )}
      </nav>
    </aside>
  );
}
