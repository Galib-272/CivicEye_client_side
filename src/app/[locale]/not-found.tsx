import { useTranslations } from 'next-intl';
import { Icon } from '@/components/ui/icons';
import { Link } from '@/i18n/navigation';

export default function NotFound() {
  const t = useTranslations('NotFound');

  return (
    <div className="container-page flex flex-1 items-center justify-center py-16">
      <div className="animate-fade-up max-w-lg text-center">
        <p aria-hidden="true" className="text-7xl font-extrabold tracking-tight sm:text-8xl">
          <span className="text-brand">4</span>
          <span className="text-coral-ink">0</span>
          <span className="text-sea-ink">4</span>
        </p>
        <h1 className="mt-4 text-2xl font-extrabold sm:text-3xl">{t('heading')}</h1>
        <p className="text-muted mt-3">{t('body')}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn btn-brand">
            <Icon name="home" />
            {t('home')}
          </Link>
          <Link href="/reports/new" className="btn btn-secondary">
            <Icon name="camera" />
            {t('report')}
          </Link>
        </div>
      </div>
    </div>
  );
}
