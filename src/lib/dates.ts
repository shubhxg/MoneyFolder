import type { DayKey, MonthKey } from '@/types';

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export const WEEKDAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
export const WEEKDAY_LONG = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

const pad2 = (n: number): string => String(n).padStart(2, '0');
const shortMonthOf = (date: Date): string => (MONTH_NAMES[date.getMonth()] ?? '').slice(0, 3);

/** Formats a local date as `YYYY-MM-DD`. */
export function toDayKey(date: Date): DayKey {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

/** Parses `YYYY-MM-DD` as a local date (never UTC, so the day never shifts). */
export function parseDayKey(day: DayKey): Date {
  const [y = 0, m = 1, d = 1] = day.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export const todayKey = (now: Date = new Date()): DayKey => toDayKey(now);
export const monthOf = (day: DayKey): MonthKey => day.slice(0, 7);
export const currentMonthKey = (now: Date = new Date()): MonthKey => monthOf(todayKey(now));

export function addMonths(month: MonthKey, delta: number): MonthKey {
  const [y = 0, m = 1] = month.split('-').map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}`;
}

export function daysInMonth(month: MonthKey): number {
  const [y = 0, m = 1] = month.split('-').map(Number);
  return new Date(y, m, 0).getDate();
}

/** Weekday of the 1st of the month with Monday = 0 … Sunday = 6. */
export function mondayOffset(month: MonthKey): number {
  const [y = 0, m = 1] = month.split('-').map(Number);
  return (new Date(y, m - 1, 1).getDay() + 6) % 7;
}

/** "November", or "November 2025" when the month is not in the current year. */
export function monthName(month: MonthKey, opts: { withYear?: boolean; now?: Date } = {}): string {
  const [y = 0, m = 1] = month.split('-').map(Number);
  const now = opts.now ?? new Date();
  const name = MONTH_NAMES[m - 1] ?? '';
  return opts.withYear || y !== now.getFullYear() ? `${name} ${y}` : name;
}

export const shortMonthName = (month: MonthKey): string =>
  (MONTH_NAMES[Number(month.slice(5, 7)) - 1] ?? '').slice(0, 3);

/** "Today", "Yesterday" or e.g. "Sat, 7 Nov". */
export function relativeDayLabel(day: DayKey, now: Date = new Date()): string {
  const today = toDayKey(now);
  const y = new Date(now);
  y.setDate(y.getDate() - 1);
  if (day === today) return 'Today';
  if (day === toDayKey(y)) return 'Yesterday';
  const d = parseDayKey(day);
  return `${WEEKDAY_SHORT[d.getDay()]}, ${d.getDate()} ${shortMonthOf(d)}`;
}

/** e.g. "Sat, 7 Nov 2026". Built by hand so it reads the same on every platform. */
export function longDateLabel(day: DayKey): string {
  const d = parseDayKey(day);
  return `${WEEKDAY_SHORT[d.getDay()]}, ${d.getDate()} ${shortMonthOf(d)} ${d.getFullYear()}`;
}

/** e.g. "Thursday, 10 Dec". */
export function greetingDateLabel(now: Date = new Date()): string {
  return `${WEEKDAY_LONG[now.getDay()]}, ${now.getDate()} ${shortMonthOf(now)}`;
}

export const isDayKey = (value: string): boolean => /^\d{4}-\d{2}-\d{2}$/.test(value);
export const isMonthKey = (value: string): boolean => /^\d{4}-\d{2}$/.test(value);

/** The day a new entry for `month` should default to: today in the current month, else the 1st. */
export const defaultDayFor = (month: MonthKey, now: Date = new Date()): DayKey =>
  month === currentMonthKey(now) ? todayKey(now) : `${month}-01`;
