'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Sheet } from '@/components/ui/Sheet';
import { Row } from '@/components/ui/Stack';
import { Field } from '@/components/ui/TextField';
import { useMoney } from '@/hooks/useMoney';
import { parseAmountToPaise } from '@/lib/money';
import type { Paise } from '@/types';

export interface AmountSheetTarget {
  title: string;
  current: Paise;
  /** Saves the new amount; 0 removes it. */
  onSave(amount: Paise): void | Promise<void>;
}

/** Asks for a monthly amount, with Remove when one is already set. */
export function AmountSheet({ target, onClose }: { target: AmountSheetTarget | null; onClose(): void }) {
  return (
    <Sheet open={target !== null} onClose={onClose} title={target?.title}>
      {target && <AmountForm target={target} onDone={onClose} />}
    </Sheet>
  );
}

function AmountForm({ target, onDone }: { target: AmountSheetTarget; onDone(): void }) {
  const { currency } = useMoney();
  const [text, setText] = useState(target.current ? String(target.current / 100) : '');
  const save = async (amount: Paise) => {
    await target.onSave(amount);
    onDone();
  };
  return (
    <>
      <Field>
        <span>{currency}</span>
        <input
          aria-label={target.title}
          inputMode="decimal"
          placeholder="Amount per month"
          autoFocus
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </Field>
      <Row gap={10}>
        {target.current > 0 && (
          <Button variant="soft" block={false} onClick={() => save(0)}>
            Remove
          </Button>
        )}
        <Button onClick={() => save(parseAmountToPaise(text))}>Save</Button>
      </Row>
    </>
  );
}
