'use client';

import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { MissingPage } from '@/components/layout/MissingPage';
import { useData } from '@/state/data/DataProvider';
import type { Entry } from '@/types';
import { EntryDetailScreen } from './EntryDetailScreen';

/** Reads `?id=` and shows that entry. */
export function EntryRoute() {
  const id = useSearchParams().get('id');
  const entry = useData().entries.find((e) => e.id === id);

  // Keep showing the last version while the page navigates away after a delete,
  // instead of flashing "not found" for a frame.
  const [lastSeen, setLastSeen] = useState<Entry | undefined>(entry);
  if (entry && entry !== lastSeen) setLastSeen(entry);
  const shown = entry ?? (lastSeen?.id === id ? lastSeen : undefined);

  if (!shown) return <MissingPage title="Entry not found" body="It may have been deleted." />;
  return <EntryDetailScreen entry={shown} />;
}
