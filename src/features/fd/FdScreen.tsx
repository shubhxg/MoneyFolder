'use client';

import { useState } from 'react';
import { Folder } from '@/components/folder/Folder';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { IconButton } from '@/components/ui/IconButton';
import { PageHeader } from '@/components/ui/PageHeader';
import { Screen } from '@/components/ui/Screen';
import { StatGrid, StatTile } from '@/components/ui/StatTile';
import { ROUTES } from '@/config/routes';
import { useMoney } from '@/hooks/useMoney';
import { relativeDayLabel } from '@/lib/dates';
import { byNewestDeposit, depositTotal, depositTotalInYear } from '@/lib/deposits';
import { useData } from '@/state/data/DataProvider';
import { AddDepositSheet } from './AddDepositSheet';
import { DepositList } from './DepositList';
import styles from './Fd.module.css';

/**
 * Money put into fixed deposits. Kept apart from entries on purpose:
 * it doesn't count as money out, so it never changes a month's totals or the garden.
 */
export function FdScreen() {
  const { deposits } = useData();
  const money = useMoney();
  const [adding, setAdding] = useState(false);

  const year = String(new Date().getFullYear());
  const latest = [...deposits].sort(byNewestDeposit)[0];

  return (
    <Screen>
      <PageHeader
        title="Fixed deposit"
        backHref={ROUTES.home}
        action={<IconButton icon="add" label="Add money to FD" onClick={() => setAdding(true)} />}
      />
      <Folder color="sage" height={150} tabWidth="34%" radius={20}>
        <span className={styles.heroLabel}>In your FD</span>
        <span className={styles.heroValue}>{money.format(depositTotal(deposits))}</span>
      </Folder>
      <p className={styles.explain}>Kept apart from your months, so it doesn’t count as money out.</p>
      {latest ? (
        <>
          <StatGrid>
            <StatTile value={money.compact(depositTotalInYear(deposits, year))} label={`Added in ${year}`} />
            <StatTile value={deposits.length} label={deposits.length === 1 ? 'Deposit' : 'Deposits'} />
            <StatTile value={relativeDayLabel(latest.date).replace(/^\w{3}, /, '')} label="Last added" />
          </StatGrid>
          <Button onClick={() => setAdding(true)}>Add money to FD</Button>
          <DepositList deposits={deposits} />
        </>
      ) : (
        <EmptyState
          icon="bank"
          title="No FD money yet"
          body="Add what you put into a fixed deposit and watch the total grow here."
          action={
            <Button block={false} onClick={() => setAdding(true)}>
              Add money to FD
            </Button>
          }
        />
      )}
      <AddDepositSheet open={adding} onClose={() => setAdding(false)} />
    </Screen>
  );
}
