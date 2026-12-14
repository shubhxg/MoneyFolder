'use client';

import Link from 'next/link';
import { Icon } from '@/components/icons/Icon';
import { cardClassName } from '@/components/ui/Card';
import { IconTile } from '@/components/ui/IconTile';
import { Stack } from '@/components/ui/Stack';
import { ROUTES } from '@/config/routes';
import { useMoney } from '@/hooks/useMoney';
import { relativeDayLabel } from '@/lib/dates';
import { byNewestDeposit, depositTotal } from '@/lib/deposits';
import { plural } from '@/lib/plural';
import { useData } from '@/state/data/DataProvider';
import styles from './Fd.module.css';

/** Home shortcut to the FD page, with the running total. */
export function FdHomeCard() {
  const { deposits } = useData();
  const money = useMoney();
  const latest = [...deposits].sort(byNewestDeposit)[0];
  return (
    <Link href={ROUTES.fd} className={`${cardClassName} ${styles.homeCard}`}>
      <IconTile icon="bank" tone="green" />
      <Stack grow gap={1}>
        <span className={styles.label}>Fixed deposit</span>
        {latest ? (
          <>
            <span className={styles.total}>{money.format(depositTotal(deposits))}</span>
            <span className={styles.meta}>
              {plural(deposits.length, 'deposit', 'deposits')} · last {relativeDayLabel(latest.date)}
            </span>
          </>
        ) : (
          <span className={styles.meta}>Keep track of money you put aside in an FD</span>
        )}
      </Stack>
      <Icon name="right" size={16} color="var(--faint)" />
    </Link>
  );
}
