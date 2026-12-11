import { Suspense } from 'react';
import { WorkspaceSidebar } from '@/components/layout/workspace-sidebar';

/** Signed-in work areas: role-based sidebar on large screens, page content beside it. */
export default function WorkspaceLayout({ children }: LayoutProps<'/[locale]'>) {
  return (
    <div className="container-page flex flex-1 gap-8 py-6 sm:py-8">
      {/* The sidebar highlights the current page, which is only known per request. */}
      <Suspense fallback={<div className="hidden w-64 shrink-0 lg:block" aria-hidden="true" />}>
        <WorkspaceSidebar />
      </Suspense>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
