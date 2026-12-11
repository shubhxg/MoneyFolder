import type { Category, DayKey, Entry, MonthKey, MonthStats } from '@/types';
import { currentMonthKey, monthOf } from './dates';

/** Newest first: by day, then by creation time. */
export const byNewest = (a: Entry, b: Entry): number =>
  (b.date + b.createdAt).localeCompare(a.date + a.createdAt);

export function monthStats(entries: readonly Entry[], month: MonthKey): MonthStats {
  let inSum = 0;
  let outSum = 0;
  let count = 0;
  for (const e of entries) {
    if (monthOf(e.date) !== month) continue;
    count++;
    if (e.type === 'in') inSum += e.amount;
    else outSum += e.amount;
  }
  return { in: inSum, out: outSum, count, net: inSum - outSum };
}

/** Every month that has entries, plus the current month, newest first. */
export function monthKeys(entries: readonly Entry[], now: Date = new Date()): MonthKey[] {
  const set = new Set(entries.map((e) => monthOf(e.date)));
  set.add(currentMonthKey(now));
  return [...set].sort().reverse();
}

export function entriesInMonth(entries: readonly Entry[], month: MonthKey): Entry[] {
  return entries.filter((e) => monthOf(e.date) === month);
}

/** Groups entries by day, newest day first. */
export function groupByDay(entries: readonly Entry[]): Array<{ day: DayKey; entries: Entry[]; net: number }> {
  const groups = new Map<DayKey, Entry[]>();
  for (const e of [...entries].sort(byNewest)) {
    const list = groups.get(e.date);
    if (list) list.push(e);
    else groups.set(e.date, [e]);
  }
  return [...groups.entries()].map(([day, list]) => ({
    day,
    entries: list,
    net: list.reduce((sum, e) => sum + (e.type === 'in' ? e.amount : -e.amount), 0),
  }));
}

/** Total money out per category id. */
export function spendByCategory(entries: readonly Entry[]): Map<string, number> {
  const totals = new Map<string, number>();
  for (const e of entries) {
    if (e.type !== 'out') continue;
    totals.set(e.catId, (totals.get(e.catId) ?? 0) + e.amount);
  }
  return totals;
}

/** What to show as an entry's title: its note, or the category name. */
export const entryTitle = (entry: Entry, category: Pick<Category, 'name'>): string =>
  entry.note || category.name;

export function searchEntries(
  entries: readonly Entry[],
  query: string,
  categoryName: (id: string) => string,
): Entry[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return entries
    .filter(
      (e) =>
        e.note.toLowerCase().includes(q) ||
        categoryName(e.catId).toLowerCase().includes(q) ||
        String(e.amount / 100).includes(q),
    )
    .sort(byNewest);
}
