'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { IconTile } from '@/components/ui/IconTile';
import { Sheet } from '@/components/ui/Sheet';
import { useMoney } from '@/hooks/useMoney';
import { longDateLabel, relativeDayLabel } from '@/lib/dates';
import { byNewestDeposit } from '@/lib/deposits';
import { useDataActions } from '@/state/data/DataProvider';
import { useToast } from '@/state/toast/ToastProvider';
import type { Deposit } from '@/types';
import styles from './Fd.module.css';

const titleOf = (deposit: Deposit) => deposit.note || 'Fixed deposit';

/** All deposits, newest first. Tapping one shows it, with a way to remove a mistake. */
export function DepositList({ deposits }: { deposits: readonly Deposit[] }) {
  const money = useMoney();
  const [openId, setOpenId] = useState<string | null>(null);
  const open = deposits.find((d) => d.id === openId) ?? null;
  return (
    <>
      <Card padding="list">
        {[...deposits].sort(byNewestDeposit).map((deposit) => (
          <button key={deposit.id} type="button" className={styles.row} onClick={() => setOpenId(deposit.id)}>
            <IconTile icon="bank" tone="green" />
            <span className={styles.rowText}>
              <span className={styles.rowTitle}>{titleOf(deposit)}</span>
              <span className={styles.meta}>{relativeDayLabel(deposit.date)}</span>
            </span>
            <span className={styles.amount}>{money.format(deposit.amount)}</span>
          </button>
        ))}
      </Card>
      <Sheet open={open !== null} onClose={() => setOpenId(null)} title={open ? titleOf(open) : undefined}>
        {open && <DepositDetails deposit={open} onDone={() => setOpenId(null)} />}
      </Sheet>
    </>
  );
}

function DepositDetails({ deposit, onDone }: { deposit: Deposit; onDone(): void }) {
  const { deleteDeposit } = useDataActions();
  const money = useMoney();
  const toast = useToast();
  const remove = async () => {
    onDone();
    const restore = await deleteDeposit(deposit.id);
    toast({
      title: 'Deposit removed',
      subtitle: `${money.format(deposit.amount)} · ${titleOf(deposit)}`,
      undo: restore,
    });
  };
  return (
    <>
      <span className={styles.detailAmount}>{money.format(deposit.amount)}</span>
      <span className={styles.detailMeta}>Added to FD on {longDateLabel(deposit.date)}</span>
      <Button variant="dangerText" onClick={remove}>
        Remove this deposit
      </Button>
      <p className={styles.hint}>Only if it was added by mistake. You can undo right after.</p>
    </>
  );
}
