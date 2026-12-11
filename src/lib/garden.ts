import type { DayKey, Entry, MonthKey, Paise, PlantKind } from '@/types';
import { daysInMonth, monthOf, parseDayKey, toDayKey, todayKey } from './dates';

export type { PlantKind };

export type DayState =
  /** Logged and under the daily limit. */
  | 'bloom'
  /** Over the daily limit. */
  | 'wilt'
  /** Nothing logged that day. */
  | 'seed'
  /** Today, still under the limit. */
  | 'today';

export interface GardenDay {
  state: DayState;
  /** Consecutive good days ending on this day (for today: the streak going into today). */
  streak: number;
  spent: Paise;
  limit: Paise;
}

export const BLOOMS = ['daisy', 'tulip', 'sunflower', 'lavender', 'golden'] as const;

export const PLANT_NAMES: Record<PlantKind, string> = {
  daisy: 'Daisy',
  tulip: 'Tulip',
  sunflower: 'Sunflower',
  lavender: 'Lavender',
  golden: 'Golden bloom',
  sprout: 'Sprout',
  bud: 'Bud',
  wilted: 'Wilted',
  seed: 'Seed',
  none: '',
};

/** Longer streaks grow rarer flowers. */
export function bloomForStreak(streak: number): PlantKind {
  if (streak <= 1) return 'daisy';
  if (streak === 2) return 'tulip';
  if (streak === 3) return 'sunflower';
  if (streak === 4) return 'lavender';
  return 'golden';
}

/** Monthly budget spread evenly over the month's days. */
export const dailyLimit = (monthlyBudget: Paise, month: MonthKey): Paise =>
  monthlyBudget ? Math.round(monthlyBudget / daysInMonth(month)) : 0;

/**
 * Works out every day from the first entry up to today.
 * The streak carries across month boundaries.
 */
export function computeGarden(
  entries: readonly Entry[],
  monthlyBudget: Paise,
  now: Date = new Date(),
): Map<DayKey, GardenDay> {
  const spentByDay = new Map<DayKey, number>();
  const logged = new Set<DayKey>();
  for (const e of entries) {
    logged.add(e.date);
    if (e.type === 'out') spentByDay.set(e.date, (spentByDay.get(e.date) ?? 0) + e.amount);
  }

  const today = todayKey(now);
  const first = entries.reduce((min, e) => (e.date < min ? e.date : min), today);
  const result = new Map<DayKey, GardenDay>();
  let streak = 0;

  for (const cursor = parseDayKey(first); ; cursor.setDate(cursor.getDate() + 1)) {
    const day = toDayKey(cursor);
    if (day > today) break;
    const limit = dailyLimit(monthlyBudget, monthOf(day));
    const spent = spentByDay.get(day) ?? 0;

    if (day === today) {
      result.set(day, {
        state: spent > limit ? 'wilt' : 'today',
        streak: spent > limit ? 0 : streak,
        spent,
        limit,
      });
    } else if (!logged.has(day)) {
      streak = 0;
      result.set(day, { state: 'seed', streak: 0, spent, limit });
    } else if (spent <= limit) {
      streak++;
      result.set(day, { state: 'bloom', streak, spent, limit });
    } else {
      streak = 0;
      result.set(day, { state: 'wilt', streak: 0, spent, limit });
    }
  }
  return result;
}

export function plantForDay(day: GardenDay | undefined): PlantKind {
  if (!day) return 'none';
  switch (day.state) {
    case 'bloom':
      return bloomForStreak(day.streak);
    case 'wilt':
      return 'wilted';
    case 'seed':
      return 'seed';
    case 'today':
      return 'sprout';
  }
}

export interface MonthGardenStats {
  blooms: number;
  wilted: number;
  seeds: number;
  bestStreak: number;
}

export function monthGardenStats(garden: Map<DayKey, GardenDay>, month: MonthKey): MonthGardenStats {
  const stats: MonthGardenStats = { blooms: 0, wilted: 0, seeds: 0, bestStreak: 0 };
  for (let d = 1; d <= daysInMonth(month); d++) {
    const g = garden.get(`${month}-${String(d).padStart(2, '0')}`);
    if (!g) continue;
    if (g.state === 'bloom') {
      stats.blooms++;
      stats.bestStreak = Math.max(stats.bestStreak, g.streak);
    } else if (g.state === 'wilt') stats.wilted++;
    else if (g.state === 'seed') stats.seeds++;
  }
  return stats;
}
