'use client';

import { useState } from 'react';
import { Icon } from '@/components/icons/Icon';
import { Button } from '@/components/ui/Button';
import { Card, cardClassName } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { IconButton } from '@/components/ui/IconButton';
import { IconTile } from '@/components/ui/IconTile';
import { PageHeader } from '@/components/ui/PageHeader';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Screen } from '@/components/ui/Screen';
import { Sheet } from '@/components/ui/Sheet';
import { Row, Stack } from '@/components/ui/Stack';
import { ROUTES } from '@/config/routes';
import { CategoryGrid, CategoryTile } from '@/features/categories/CategoryTile';
import { useMoney } from '@/hooks/useMoney';
import { categoriesOfType } from '@/lib/categories';
import { currentMonthKey, monthName } from '@/lib/dates';
import { entriesInMonth, monthStats, spendByCategory } from '@/lib/entries';
import { useData, useDataActions } from '@/state/data/DataProvider';
import type { Category } from '@/types';
import { AmountSheet, type AmountSheetTarget } from './AmountSheet';
import { budgetProgress, categoriesWithBudget } from './budgets';
import styles from './Budgets.module.css';

function BudgetRow({ category, spent, onEdit }: { category: Category; spent: number; onEdit(): void }) {
  const money = useMoney();
  const p = budgetProgress(spent, category.budget);
  return (
    <button type="button" className={styles.row} onClick={onEdit}>
      <Row>
        <IconTile icon={category.icon} size="sm" />
        <Stack grow>
          <span className={styles.name}>{category.name}</span>
          <span className={styles.meta}>
            {money.format(p.spent)} of {money.format(p.limit)}
          </span>
        </Stack>
        <span className={`${styles.left} ${p.over ? styles.red : styles.green}`}>
          {money.format(p.remaining, { sign: '' })} {p.over ? 'over' : 'left'}
        </span>
      </Row>
      <ProgressBar value={p.ratio} tone={p.over ? 'red' : 'green'} />
    </button>
  );
}

/** Total monthly budget and per-category limits for the current month. */
export function BudgetsScreen() {
  const { entries, categories, settings } = useData();
  const { updateSettings, saveCategory } = useDataActions();
  const money = useMoney();
  const [amountTarget, setAmountTarget] = useState<AmountSheetTarget | null>(null);
  const [picking, setPicking] = useState(false);

  const month = currentMonthKey();
  const spentOut = monthStats(entries, month).out;
  const spentBy = spendByCategory(entriesInMonth(entries, month));
  const withBudget = categoriesWithBudget(categoriesOfType(categories, 'out'));
  const overCount = withBudget.filter((c) => (spentBy.get(c.id) ?? 0) > c.budget).length;
  const total = settings.budget ? budgetProgress(spentOut, settings.budget) : null;

  const editTotal = () =>
    setAmountTarget({
      title: 'Monthly budget',
      current: settings.budget,
      onSave: (budget) => updateSettings({ budget }),
    });
  const editCategory = (category: Category) => {
    setPicking(false);
    setAmountTarget({
      title: `${category.name} budget`,
      current: category.budget,
      onSave: (budget) => saveCategory({ ...category, budget }),
    });
  };

  return (
    <Screen>
      <PageHeader
        title="Budgets"
        backHref={ROUTES.insights}
        action={<IconButton icon="add" label="Add budget" onClick={() => setPicking(true)} />}
      />
      <button type="button" className={`${cardClassName} ${styles.total}`} onClick={editTotal}>
        <Row between>
          <span className={styles.label}>{monthName(month)} budget</span>
          <span className={styles.label}>{settings.budget ? money.format(settings.budget) : 'Not set'}</span>
        </Row>
        <span className={styles.spent}>
          {money.format(spentOut)} <span className={styles.spentSuffix}>spent</span>
        </span>
        {total ? (
          <>
            <ProgressBar value={total.ratio} tone={total.over ? 'red' : 'green'} thick />
            <span className={`${styles.status} ${total.over ? styles.red : styles.green}`}>
              <Icon name={total.over ? 'warn' : 'tick'} size={16} />
              {money.format(total.remaining, { sign: '' })} {total.over ? 'over budget' : 'left this month'}
              {withBudget.length > 0 && ` · ${overCount} of ${withBudget.length} categories over`}
            </span>
          </>
        ) : (
          <span className={styles.meta}>Tap to set a monthly budget.</span>
        )}
      </button>
      {withBudget.length ? (
        <Card padding="rows">
          {withBudget.map((c) => (
            <BudgetRow
              key={c.id}
              category={c}
              spent={spentBy.get(c.id) ?? 0}
              onEdit={() => editCategory(c)}
            />
          ))}
        </Card>
      ) : (
        <EmptyState
          icon="wallet"
          title="No category budgets yet"
          body="Set a limit for the things you want to watch, like Quick commerce or Café."
          action={
            <Button block={false} onClick={() => setPicking(true)}>
              Add a budget
            </Button>
          }
        />
      )}
      <Sheet open={picking} onClose={() => setPicking(false)} title="Budget for which category?">
        <CategoryGrid>
          {categoriesOfType(categories, 'out').map((c) => (
            <CategoryTile key={c.id} icon={c.icon} name={c.name} onClick={() => editCategory(c)} />
          ))}
        </CategoryGrid>
      </Sheet>
      <AmountSheet target={amountTarget} onClose={() => setAmountTarget(null)} />
    </Screen>
  );
}
