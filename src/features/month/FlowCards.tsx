'use client';

import { Icon } from '@/components/icons/Icon';
import { Card } from '@/components/ui/Card';
import { Grid2, Stack } from '@/components/ui/Stack';
import { useMoney } from '@/hooks/useMoney';
import type { EntryType, Paise } from '@/types';
import styles from './Month.module.css';

function FlowCard({ type, amount }: { type: EntryType; amount: Paise }) {
  const money = useMoney();
  const incoming = type === 'in';
  return (
    <Card padding="compact">
      <Stack gap={6}>
        <span className={styles.flowLabel}>
          <span
            className={`${styles.dot} ${incoming ? styles.inDot : styles.outDot} ${incoming ? styles.in : styles.out}`}
          >
            <Icon name={incoming ? 'down' : 'up'} size={13} strokeWidth={2} />
          </span>
          {incoming ? 'Money in' : 'Money out'}
        </span>
        <span className={`${styles.flowValue} ${incoming ? styles.in : styles.out}`}>
          {money.format(amount, { sign: incoming ? '+' : '−' })}
        </span>
      </Stack>
    </Card>
  );
}

/** Money in and money out side by side. */
export function FlowCards({ moneyIn, moneyOut }: { moneyIn: Paise; moneyOut: Paise }) {
  return (
    <Grid2>
      <FlowCard type="in" amount={moneyIn} />
      <FlowCard type="out" amount={moneyOut} />
    </Grid2>
  );
}
