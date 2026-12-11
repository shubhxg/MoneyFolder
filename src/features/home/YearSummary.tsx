import { Icon } from '@/components/icons/Icon';
import { Card } from '@/components/ui/Card';
import { Row, Stack } from '@/components/ui/Stack';
import { useMoney } from '@/hooks/useMoney';
import type { Paise } from '@/types';
import styles from './Home.module.css';

interface YearSummaryProps {
  year: string;
  moneyIn: Paise;
  moneyOut: Paise;
}

/** Net saved/overspent this calendar year, with totals in and out. */
export function YearSummary({ year, moneyIn, moneyOut }: YearSummaryProps) {
  const money = useMoney();
  const net = moneyIn - moneyOut;
  return (
    <Card>
      <Stack gap={10}>
        <span className={styles.yearLabel}>
          {net >= 0 ? 'Saved' : 'Overspent'} in {year}
        </span>
        <span className={styles.yearValue}>{money.format(Math.abs(net), { sign: '' })}</span>
        <Row gap={18}>
          <span className={`${styles.flow} ${styles.in}`}>
            <span className={`${styles.dot} ${styles.inDot}`}>
              <Icon name="down" size={13} strokeWidth={2} />
            </span>
            {money.format(moneyIn, { sign: '+' })}
          </span>
          <span className={`${styles.flow} ${styles.out}`}>
            <span className={`${styles.dot} ${styles.outDot}`}>
              <Icon name="up" size={13} strokeWidth={2} />
            </span>
            {money.format(moneyOut, { sign: '−' })}
          </span>
        </Row>
      </Stack>
    </Card>
  );
}
