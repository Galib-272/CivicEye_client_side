import type { IconName } from '@/components/ui/icons';

const CATEGORY_ICONS: Array<[RegExp, IconName]> = [
  [/drain/i, 'drop'],
  [/water/i, 'waves'],
  [/garbage|waste/i, 'trash'],
  [/light/i, 'bulb'],
  [/infra/i, 'building'],
  [/road|pothole|crack|surface|subsidence|sidewalk|alligator/i, 'road'],
];

/** Picks an icon from a category's English name. */
export function categoryIcon(englishName: string): IconName {
  return CATEGORY_ICONS.find(([pattern]) => pattern.test(englishName))?.[1] ?? 'dots';
}

const TILE_COLORS = [
  'bg-brand-bg text-white',
  'bg-coral text-white',
  'bg-mustard text-[#3a2a00]',
  'bg-sea text-white',
];

/** Colour for an icon tile, cycling through the four brand colours. */
export function tileColor(index: number) {
  return TILE_COLORS[index % TILE_COLORS.length];
}
