import type { MonthKey } from '@/types';

export type FolderColor = 'blue' | 'sand' | 'sage' | 'rose' | 'lilac' | 'stone';

const ORDER: FolderColor[] = ['blue', 'sand', 'sage', 'rose', 'lilac', 'stone'];

/** Each calendar month always gets the same pastel. */
export const folderColorFor = (month: MonthKey): FolderColor =>
  ORDER[(Number(month.slice(5, 7)) - 1) % ORDER.length]!;

export const MAX_STICKERS_PER_FOLDER = 8;
