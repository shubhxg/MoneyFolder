import type { MonthStats } from '@/types';

export type SummaryTone = 'neutral' | 'saved' | 'over';

export interface MonthSummary {
  /** "This month", "Empty", "Saved" or "Overspent". */
  label: string;
  /** Net amount in paise, always positive; the tone says which way. */
  amount: number;
  tone: SummaryTone;
}

/** What a month's folder says on its front. */
export function summarizeMonth(stats: MonthStats, isCurrentMonth: boolean): MonthSummary {
  if (!stats.count) return { label: isCurrentMonth ? 'This month' : 'Empty', amount: 0, tone: 'neutral' };
  if (stats.net >= 0) return { label: 'Saved', amount: stats.net, tone: 'saved' };
  return { label: 'Overspent', amount: -stats.net, tone: 'over' };
}

/** Colour token for a summary tone. */
export const TONE_COLOR: Record<SummaryTone, string> = {
  neutral: 'var(--folder-label)',
  saved: 'var(--green-deep)',
  over: 'var(--red-deep)',
};

export const TONE_SIGN = { neutral: '', saved: '+', over: '−' } as const;
