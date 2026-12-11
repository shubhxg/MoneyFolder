'use client';

import { TextField } from '@/components/ui/TextField';
import { useMoney } from '@/hooks/useMoney';
import { currentMonthKey, monthName } from '@/lib/dates';
import { dailyLimit } from '@/lib/garden';
import { parseAmountToPaise } from '@/lib/money';

interface BudgetFieldProps {
  label: string;
  value: string;
  onChange(value: string): void;
  /** Shown while the field is empty. */
  emptyHint?: string;
  autoFocus?: boolean;
}

/** Monthly budget input that previews the daily limit it gives this month. */
export function BudgetField({ label, value, onChange, emptyHint, autoFocus }: BudgetFieldProps) {
  const money = useMoney();
  const month = currentMonthKey();
  const budget = parseAmountToPaise(value);
  const hint = budget
    ? `That’s ${money.format(dailyLimit(budget, month))} a day in ${monthName(month)}`
    : emptyHint;
  return (
    <TextField
      label={label}
      icon="wallet"
      inputMode="numeric"
      placeholder="e.g. 25000"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      hint={hint}
      hintPositive={budget > 0}
      autoFocus={autoFocus}
    />
  );
}
