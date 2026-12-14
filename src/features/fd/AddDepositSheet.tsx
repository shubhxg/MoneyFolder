'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Sheet } from '@/components/ui/Sheet';
import { Field, TextField } from '@/components/ui/TextField';
import { useMoney } from '@/hooks/useMoney';
import { relativeDayLabel, todayKey } from '@/lib/dates';
import { createId } from '@/lib/id';
import { parseAmountToPaise } from '@/lib/money';
import { useDataActions } from '@/state/data/DataProvider';
import { useToast } from '@/state/toast/ToastProvider';
import type { DayKey } from '@/types';

const NOTE_MAX = 40;

/** Records money put into a fixed deposit. */
export function AddDepositSheet({ open, onClose }: { open: boolean; onClose(): void }) {
  return (
    <Sheet open={open} onClose={onClose} title="Add money to FD">
      {open && <AddDepositForm onDone={onClose} />}
    </Sheet>
  );
}

function AddDepositForm({ onDone }: { onDone(): void }) {
  const { saveDeposit, deleteDeposit } = useDataActions();
  const money = useMoney();
  const toast = useToast();
  const today = todayKey();
  const [amountText, setAmountText] = useState('');
  const [date, setDate] = useState<DayKey>(today);
  const [note, setNote] = useState('');
  const amount = parseAmountToPaise(amountText);

  const save = async () => {
    if (!amount) return;
    const deposit = { id: createId(), amount, date, note: note.trim(), createdAt: new Date().toISOString() };
    await saveDeposit(deposit);
    onDone();
    toast({
      title: `${money.format(amount)} added to FD`,
      subtitle: [deposit.note, relativeDayLabel(date)].filter(Boolean).join(' · '),
      undo: async () => {
        await deleteDeposit(deposit.id);
      },
    });
  };

  return (
    <>
      <Field label="Amount">
        <span>{money.currency}</span>
        <input
          aria-label="Amount"
          inputMode="decimal"
          placeholder="e.g. 85000"
          autoFocus
          value={amountText}
          onChange={(e) => setAmountText(e.target.value)}
        />
      </Field>
      <TextField
        label="Date"
        type="date"
        max={today}
        value={date}
        onChange={(e) => {
          const value = e.target.value;
          if (value) setDate(value > today ? today : value);
        }}
      />
      <TextField
        label="Bank or FD name"
        placeholder="Optional, e.g. SBI 1 year"
        maxLength={NOTE_MAX}
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
      <Button disabled={!amount} onClick={save}>
        {amount ? `Add ${money.format(amount)}` : 'Add'}
      </Button>
    </>
  );
}
