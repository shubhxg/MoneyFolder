import type { Category, EntryType } from '@/types';

/**
 * Categories created on first launch. The ids (c0…c17) match the original app,
 * so entries saved by older versions keep pointing at the right category.
 */
const DEFAULTS: Array<[name: string, icon: string, type: EntryType]> = [
  ['Fuel', 'fuel', 'out'],
  ['Protein', 'protein', 'out'],
  ['Café', 'cafe', 'out'],
  ['Food delivery', 'truck', 'out'],
  ['Quick commerce', 'box', 'out'],
  ['Groceries', 'cart', 'out'],
  ['Internet & phone', 'wifi', 'out'],
  ['Shopping', 'bag', 'out'],
  ['Friends', 'people', 'out'],
  ['Health', 'heart', 'out'],
  ['Movies & outings', 'film', 'out'],
  ['Bills & subscriptions', 'note', 'out'],
  ['Other', 'tag', 'out'],
  ['Salary', 'wallet', 'in'],
  ['FD withdrawal', 'bank', 'in'],
  ['Friend paid back', 'people', 'in'],
  ['Refund', 'refund', 'in'],
  ['Other income', 'tag', 'in'],
];

export const createDefaultCategories = (): Category[] =>
  DEFAULTS.map(([name, icon, type], i) => ({ id: `c${i}`, name, icon, type, order: i, budget: 0 }));

/** Icons offered when creating or editing a category. */
export const CATEGORY_ICON_CHOICES = [
  'fuel',
  'protein',
  'cafe',
  'truck',
  'box',
  'cart',
  'wifi',
  'bag',
  'people',
  'heart',
  'film',
  'note',
  'tag',
  'wallet',
  'bank',
  'refund',
  'home',
  'repeat',
  'globe',
  'bell',
] as const;

/** Fallback for entries whose category was removed. */
export const UNKNOWN_CATEGORY: Category = {
  id: '',
  name: 'Other',
  icon: 'tag',
  type: 'out',
  order: 0,
  budget: 0,
};
