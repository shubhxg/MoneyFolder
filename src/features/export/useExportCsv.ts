'use client';

import { useCallback } from 'react';
import { toCsv } from '@/lib/csv';
import { useCategoryLookup } from '@/state/data/DataProvider';
import { useToast } from '@/state/toast/ToastProvider';
import type { Deposit, Entry } from '@/types';
import { shareCsv } from './shareCsv';

/** Returns a function that exports entries, and optionally FD deposits, as a CSV file. */
export function useExportCsv() {
  const category = useCategoryLookup();
  const toast = useToast();
  return useCallback(
    async (entries: readonly Entry[], filename: string, deposits: readonly Deposit[] = []) => {
      const result = await shareCsv(
        toCsv(entries, (id) => category(id).name, deposits),
        filename,
      );
      if (result === 'downloaded') toast({ title: 'CSV ready', subtitle: filename });
    },
    [category, toast],
  );
}
