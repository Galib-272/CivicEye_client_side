import type { ReactNode } from 'react';
import { Icon, type IconName } from '@/components/ui/icons';

/** Header block for informational pages (About, Privacy, ...). */
export function ContentHeader({
  title,
  intro,
  note,
}: {
  title: string;
  intro: string;
  note?: string;
}) {
  return (
    <header className="animate-fade-up mx-auto mb-10 max-w-3xl text-center">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
      <p className="text-muted mt-4 text-lg leading-relaxed">{intro}</p>
      {note && <p className="text-muted mt-2 text-sm">{note}</p>}
      <div className="brand-stripe mx-auto mt-6 w-24 rounded-full" />
    </header>
  );
}

const TILES = [
  'bg-brand-bg text-white',
  'bg-coral text-white',
  'bg-mustard text-[#3a2a00]',
  'bg-sea text-white',
];

export function tileClass(index: number) {
  return TILES[index % TILES.length];
}

/** One titled block of text with a coloured icon tile. */
export function ContentBlock({
  icon,
  index,
  title,
  children,
}: {
  icon: IconName;
  index: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="card animate-fade-up flex gap-4 p-5 sm:p-6">
      <span
        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${tileClass(index)}`}
      >
        <Icon name={icon} />
      </span>
      <div className="min-w-0">
        <h2 className="text-lg font-bold">{title}</h2>
        <div className="text-muted mt-1.5 leading-relaxed">{children}</div>
      </div>
    </section>
  );
}
