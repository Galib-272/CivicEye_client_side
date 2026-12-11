import { setRequestLocale } from 'next-intl/server';
import { AdminUsersPage } from '@/features/insights/users';
import type { Locale } from '@/i18n/routing';
import { privatePageMetadata } from '@/lib/page-metadata';

export function generateMetadata({ params }: PageProps<'/[locale]/admin/users'>) {
  return privatePageMetadata(params, 'AdminUsers', 'title');
}

export default async function Page({ params }: PageProps<'/[locale]/admin/users'>) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  return <AdminUsersPage />;
}
