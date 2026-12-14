import { addMonths, currentMonthKey, monthName, monthOf, shortMonthName } from '@/lib/dates';
import type { DayKey } from '@/types';

export type ExportRangeId = 'this' | 'last' | 'six' | 'all';

export interface ExportRange {
  id: ExportRangeId;
  label: string;
  description: string;
  /** True if a row with this date (an entry or an FD deposit) is in the range. */
  includes(item: { date: DayKey }): boolean;
}

/** The export choices, relative to the current month. */
export function exportRanges(now: Date = new Date()): ExportRange[] {
  const month = currentMonthKey(now);
  const last = addMonths(month, -1);
  const sixStart = addMonths(month, -5);
  return [
    {
      id: 'this',
      label: 'This month',
      description: monthName(month),
      includes: (e) => monthOf(e.date) === month,
    },
    {
      id: 'last',
      label: 'Last month',
      description: monthName(last),
      includes: (e) => monthOf(e.date) === last,
    },
    {
      id: 'six',
      label: 'Last 6 months',
      description: `${shortMonthName(sixStart)}–${shortMonthName(month)}`,
      includes: (e) => monthOf(e.date) >= sixStart,
    },
    { id: 'all', label: 'Everything', description: 'All time', includes: () => true },
  ];
}
