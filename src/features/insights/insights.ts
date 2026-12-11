import { addMonths, currentMonthKey, daysInMonth, monthOf } from '@/lib/dates';
import { monthStats } from '@/lib/entries';
import type { Entry, MonthKey, Paise } from '@/types';

/** Insights unlock once entries exist on this many different days. */
export const DAYS_NEEDED = 7;
const CHART_MONTHS = 6;
const TOP_CATEGORIES = 5;

export const distinctDays = (entries: readonly Entry[]): number => new Set(entries.map((e) => e.date)).size;

/** The last six months, oldest first, ending with the current month. */
export const chartMonths = (now: Date = new Date()): MonthKey[] =>
  Array.from({ length: CHART_MONTHS }, (_, i) => addMonths(currentMonthKey(now), i - (CHART_MONTHS - 1)));

/** Default selection: this month once it has spending, otherwise last month. */
export function defaultInsightsMonth(entries: readonly Entry[], now: Date = new Date()): MonthKey {
  const current = currentMonthKey(now);
  return monthStats(entries, current).out ? current : addMonths(current, -1);
}

export interface MonthBar {
  month: MonthKey;
  in: Paise;
  out: Paise;
}

export interface CategorySpend {
  catId: string;
  amount: Paise;
}

export interface MonthInsights {
  bars: MonthBar[];
  /** Largest single bar value, for scaling. Never 0. */
  maxBar: Paise;
  payments: number;
  perDay: Paise;
  /** Category with the most payments, if any. */
  habit: { catId: string; count: number } | null;
  top: CategorySpend[];
  /** Total money out. 0 when there was none. */
  totalOut: Paise;
}

export function monthInsights(
  entries: readonly Entry[],
  month: MonthKey,
  now: Date = new Date(),
): MonthInsights {
  const bars = chartMonths(now).map((m) => {
    const s = monthStats(entries, m);
    return { month: m, in: s.in, out: s.out };
  });
  const maxBar = Math.max(1, ...bars.map((b) => Math.max(b.in, b.out)));

  const spending = entries.filter((e) => e.type === 'out' && monthOf(e.date) === month);
  const totals = new Map<string, number>();
  const counts = new Map<string, number>();
  for (const e of spending) {
    totals.set(e.catId, (totals.get(e.catId) ?? 0) + e.amount);
    counts.set(e.catId, (counts.get(e.catId) ?? 0) + 1);
  }
  const totalOut = spending.reduce((sum, e) => sum + e.amount, 0);
  const daysSoFar = month === currentMonthKey(now) ? now.getDate() : daysInMonth(month);
  const [habitId, habitCount] = [...counts.entries()].sort((a, b) => b[1] - a[1])[0] ?? [];

  return {
    bars,
    maxBar,
    payments: spending.length,
    perDay: Math.round(totalOut / daysSoFar),
    habit: habitId !== undefined && habitCount !== undefined ? { catId: habitId, count: habitCount } : null,
    top: [...totals.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, TOP_CATEGORIES)
      .map(([catId, amount]) => ({ catId, amount })),
    totalOut,
  };
}
