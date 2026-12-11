'use client';

import './globals.css';

/**
 * Last resort when the page frame itself fails, so the language is unknown: both are shown.
 * Kept free of other app code so that it still renders when that code is what broke.
 */
export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="en">
      <title>Something went wrong · CivicEye</title>
      <body className="flex min-h-screen items-center justify-center p-6 font-sans">
        <main role="alert" className="max-w-lg text-center">
          <h1 className="text-2xl font-extrabold">Something went wrong</h1>
          <p className="text-muted mt-2" lang="bn">
            কিছু একটা ভুল হয়েছে
          </p>
          <p className="text-muted mt-4">
            Please try again. If it keeps happening, come back in a few minutes.
          </p>
          <p className="text-muted mt-1" lang="bn">
            আবার চেষ্টা করুন। সমস্যা থাকলে কয়েক মিনিট পরে আবার আসুন।
          </p>
          <button type="button" onClick={() => retry()} className="btn btn-brand mt-6">
            Try again · আবার চেষ্টা করুন
          </button>
        </main>
      </body>
    </html>
  );
}
