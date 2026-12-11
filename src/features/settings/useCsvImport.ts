'use client';

import { useCallback } from 'react';
import { parseEntryRows } from '@/lib/csv';
import { plural } from '@/lib/plural';
import { useDataActions } from '@/state/data/DataProvider';
import { useToast } from '@/state/toast/ToastProvider';

/** Imports a CSV file chosen by the user and reports the result in a toast. */
export function useCsvImport() {
  const { importRows } = useDataActions();
  const toast = useToast();
  return useCallback(
    async (file: File) => {
      const added = await importRows(parseEntryRows(await file.text()));
      toast(
        added
          ? {
              title: `Imported ${plural(added, 'entry', 'entries')}`,
              subtitle: 'They are now in their month folders',
            }
          : { title: 'Nothing imported', subtitle: 'Check the file has date, type, amount, category, note' },
      );
    },
    [importRows, toast],
  );
}
