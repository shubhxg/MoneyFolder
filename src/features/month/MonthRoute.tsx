'use client';

import { useSearchParams } from 'next/navigation';
import { MissingPage } from '@/components/layout/MissingPage';
import { isMonthKey } from '@/lib/dates';
import { MonthScreen } from './MonthScreen';

/** Reads `?key=YYYY-MM` and shows that month. */
export function MonthRoute() {
  const key = useSearchParams().get('key') ?? '';
  if (!isMonthKey(key))
    return <MissingPage title="Month not found" body="This link doesn’t point to a month folder." />;
  return <MonthScreen key={key} month={key} />;
}
