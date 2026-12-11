'use client';

import { useMemo } from 'react';
import { formatCompact, formatEntryAmount, formatMoney, type FormatOptions } from '@/lib/money';
import { useData } from '@/state/data/DataProvider';
import type { Entry, Paise } from '@/types';

/** Money formatters bound to the user's currency. */
export function useMoney() {
  const { currency } = useData().settings;
  return useMemo(
    () => ({
      currency,
      format: (amount: Paise, options?: FormatOptions) => formatMoney(amount, currency, options),
      /** Net amount with an explicit +/− sign. */
      net: (amount: Paise) => formatMoney(amount, currency, { sign: amount >= 0 ? '+' : '−' }),
      entry: (entry: Pick<Entry, 'amount' | 'type'>) => formatEntryAmount(entry, currency),
      compact: (amount: Paise) => formatCompact(amount, currency),
    }),
    [currency],
  );
}
