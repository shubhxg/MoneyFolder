'use client';

import { useCallback } from 'react';
import { parseCsvRows } from '@/lib/csv';
import { plural } from '@/lib/plural';
import { useDataActions } from '@/state/data/DataProvider';
import { useToast } from '@/state/toast/ToastProvider';

/** Imports a CSV file chosen by the user (entries and FD deposits) and reports the result in a toast. */
export function useCsvImport() {
  const { importCsv } = useDataActions();
  const toast = useToast();
  return useCallback(
    async (file: File) => {
      const added = await importCsv(parseCsvRows(await file.text()));
      const parts = [
        added.entries && plural(added.entries, 'entry', 'entries'),
        added.deposits && plural(added.deposits, 'FD deposit', 'FD deposits'),
      ].filter(Boolean);
      toast(
        parts.length
          ? { title: `Imported ${parts.join(' and ')}`, subtitle: 'Everything is back in its place' }
          : { title: 'Nothing imported', subtitle: 'Check the file has date, type, amount, category, note' },
      );
    },
    [importCsv, toast],
  );
}
