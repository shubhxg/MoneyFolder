'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { IconTile } from '@/components/ui/IconTile';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Row, Stack } from '@/components/ui/Stack';
import { ROUTES } from '@/config/routes';
import { useMoney } from '@/hooks/useMoney';
import { monthName } from '@/lib/dates';
import { useCategoryLookup } from '@/state/data/DataProvider';
import type { MonthKey } from '@/types';
import type { CategorySpend } from './insights';
import styles from './Insights.module.css';

/** The biggest spending categories of a month, with bars relative to the largest. */
export function TopCategories({
  month,
  top,
  total,
}: {
  month: MonthKey;
  top: readonly CategorySpend[];
  total: number;
}) {
  const categoryOf = useCategoryLookup();
  const money = useMoney();
  const largest = top[0]?.amount ?? 1;
  return (
    <Card padding="roomy">
      <Stack gap={14}>
        <Row between>
          <h2 className={styles.h2}>Where it went · {monthName(month)}</h2>
          <Link href={ROUTES.budgets} className={styles.link}>
            Budgets
          </Link>
        </Row>
        {top.length ? (
          top.map(({ catId, amount }) => {
            const category = categoryOf(catId);
            return (
              <Row key={catId}>
                <IconTile icon={category.icon} size="sm" />
                <Stack gap={6} grow>
                  <div className={styles.categoryHead}>
                    <span className={styles.categoryName}>{category.name}</span>
                    <span className={styles.amount}>
                      {money.format(amount)}{' '}
                      <span className={styles.share}>· {Math.round((amount / total) * 100)}%</span>
                    </span>
                  </div>
                  <ProgressBar value={amount / largest} />
                </Stack>
              </Row>
            );
          })
        ) : (
          <p className={styles.small}>No money out this month.</p>
        )}
      </Stack>
    </Card>
  );
}
