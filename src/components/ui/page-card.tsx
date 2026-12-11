import type { ReactNode } from 'react';

/** Narrow centered column for single-task pages such as sign-in. */
export function PageCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="animate-fade-up mx-auto w-full max-w-md">
      <div className="card overflow-hidden">
        <div className="brand-stripe" />
        <div className="space-y-6 p-6 sm:p-8">
          <h1 className="page-title">{title}</h1>
          {children}
        </div>
      </div>
    </div>
  );
}
