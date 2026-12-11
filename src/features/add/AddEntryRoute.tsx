'use client';

import { useSearchParams } from 'next/navigation';
import { MissingPage } from '@/components/layout/MissingPage';
import { isDayKey } from '@/lib/dates';
import { useData } from '@/state/data/DataProvider';
import { AddEntryScreen } from './AddEntryScreen';

/** `/add/` for a new entry, `?date=YYYY-MM-DD` to preset its day, `?id=` to edit. */
export function AddEntryRoute() {
  const params = useSearchParams();
  const { entries } = useData();
  const id = params.get('id');
  const date = params.get('date');

  if (id) {
    const entry = entries.find((e) => e.id === id);
    if (!entry) return <MissingPage title="Entry not found" body="It may have been deleted." />;
    return <AddEntryScreen key={id} editing={entry} />;
  }
  const initialDate = date && isDayKey(date) ? date : undefined;
  return <AddEntryScreen key={initialDate ?? 'new'} initialDate={initialDate} />;
}
