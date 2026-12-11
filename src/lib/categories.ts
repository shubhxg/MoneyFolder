import type { Category, EntryType } from '@/types';

/** Categories of one type in their display order. */
export const categoriesOfType = (categories: readonly Category[], type: EntryType): Category[] =>
  categories.filter((c) => c.type === type).sort((a, b) => a.order - b.order);
