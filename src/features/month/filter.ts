import { byNewest } from '@/lib/entries';
import type { Entry, TypeFilter } from '@/types';

export type { TypeFilter };
export type SortOrder = 'new' | 'big';

export interface MonthFilter {
  type: TypeFilter;
  categories: readonly string[];
  sort: SortOrder;
}

export const DEFAULT_FILTER: MonthFilter = { type: 'all', categories: [], sort: 'new' };

/** Reads the filter from URL query parameters, ignoring anything unexpected. */
export function parseMonthFilter(params: { get(name: string): string | null }): MonthFilter {
  const type = params.get('type');
  const sort = params.get('sort');
  const cats = params.get('cats');
  return {
    type: type === 'in' || type === 'out' ? type : 'all',
    sort: sort === 'big' ? 'big' : 'new',
    categories: cats ? cats.split(',').filter(Boolean) : [],
  };
}

/** Writes the non-default parts of a filter into query parameters. */
export function writeMonthFilter(params: URLSearchParams, filter: MonthFilter): URLSearchParams {
  const next = new URLSearchParams(params);
  const set = (name: string, value: string | null) => (value ? next.set(name, value) : next.delete(name));
  set('type', filter.type === 'all' ? null : filter.type);
  set('sort', filter.sort === 'new' ? null : filter.sort);
  set('cats', filter.categories.length ? filter.categories.join(',') : null);
  return next;
}

export const isFiltered = (filter: MonthFilter): boolean =>
  filter.type !== 'all' || filter.categories.length > 0;

/** True when the filter button should look active. */
export const hasSheetOptions = (filter: MonthFilter): boolean =>
  filter.categories.length > 0 || filter.sort === 'big';

export function applyMonthFilter(entries: readonly Entry[], filter: MonthFilter): Entry[] {
  const cats = new Set(filter.categories);
  const list = entries.filter(
    (e) => (filter.type === 'all' || e.type === filter.type) && (!cats.size || cats.has(e.catId)),
  );
  return filter.sort === 'big' ? list.sort((a, b) => b.amount - a.amount) : list.sort(byNewest);
}
