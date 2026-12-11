'use client';

import { useCallback } from 'react';
import { entriesToCsv } from '@/lib/csv';
import { useCategoryLookup } from '@/state/data/DataProvider';
import { useToast } from '@/state/toast/ToastProvider';
import type { Entry } from '@/types';
import { shareCsv } from './shareCsv';

/** Returns a function that exports entries as a CSV file. */
export function useExportCsv() {
  const category = useCategoryLookup();
  const toast = useToast();
  return useCallback(
    async (entries: readonly Entry[], filename: string) => {
      const result = await shareCsv(
        entriesToCsv(entries, (id) => category(id).name),
        filename,
      );
      if (result === 'downloaded') toast({ title: 'CSV ready', subtitle: filename });
    },
    [category, toast],
  );
}
