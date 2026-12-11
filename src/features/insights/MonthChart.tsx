'use client';

import { Card } from '@/components/ui/Card';
import { Row, Stack } from '@/components/ui/Stack';
import { useMoney } from '@/hooks/useMoney';
import { monthName, shortMonthName } from '@/lib/dates';
import type { MonthKey } from '@/types';
import type { MonthBar } from './insights';
import styles from './Insights.module.css';

const BAR_HEIGHT = 110;
const MIN_BAR = 2;

interface MonthChartProps {
  bars: readonly MonthBar[];
  max: number;
  selected: MonthKey;
  onSelect(month: MonthKey): void;
}

/** Six months of money in vs out. Tapping a month selects it. */
export function MonthChart({ bars, max, selected, onSelect }: MonthChartProps) {
  const money = useMoney();
  const height = (value: number) => Math.max(MIN_BAR, (value / max) * BAR_HEIGHT);
  return (
    <Card padding="roomy">
      <Stack gap={14}>
        <Row between>
          <h2 className={styles.h2}>In vs out · 6 months</h2>
          <div className={styles.legend} aria-hidden="true">
            <span className={styles.legendItem}>
              <i className={`${styles.swatch} ${styles.barIn}`} />
              In
            </span>
            <span className={styles.legendItem}>
              <i className={`${styles.swatch} ${styles.barOut}`} />
              Out
            </span>
          </div>
        </Row>
        <div className={styles.chart}>
          {bars.map((bar) => {
            const over = bar.out > bar.in;
            const isSelected = bar.month === selected;
            return (
              <button
                key={bar.month}
                type="button"
                className={styles.barButton}
                aria-pressed={isSelected}
                aria-label={`${monthName(bar.month)}: in ${money.format(bar.in)}, out ${money.format(bar.out)}`}
                onClick={() => onSelect(bar.month)}
              >
                <span className={[styles.barValue, over && styles.barValueOver].filter(Boolean).join(' ')}>
                  {bar.out ? money.compact(bar.out) : '–'}
                </span>
                <span className={styles.bars}>
                  <i className={`${styles.bar} ${styles.barIn}`} style={{ height: height(bar.in) }} />
                  <i
                    className={`${styles.bar} ${over ? styles.barOver : styles.barOut}`}
                    style={{ height: height(bar.out) }}
                  />
                </span>
                <span
                  className={[styles.monthLabel, isSelected && styles.monthSelected]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {shortMonthName(bar.month)}
                </span>
              </button>
            );
          })}
        </div>
        <p className={styles.small}>Labels show money out. Tap a month to see its details.</p>
      </Stack>
    </Card>
  );
}
