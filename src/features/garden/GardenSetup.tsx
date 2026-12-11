'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { PageHeader } from '@/components/ui/PageHeader';
import { Screen } from '@/components/ui/Screen';
import { Stack } from '@/components/ui/Stack';
import { ROUTES } from '@/config/routes';
import { parseAmountToPaise } from '@/lib/money';
import { useDataActions } from '@/state/data/DataProvider';
import { useToast } from '@/state/toast/ToastProvider';
import type { PlantKind } from '@/types';
import { BudgetField } from './BudgetField';
import { PottedPlant } from './Plant';
import styles from './Garden.module.css';

const PREVIEW: readonly PlantKind[] = ['seed', 'sprout', 'daisy', 'tulip', 'sunflower'];

/** Shown instead of the garden until a monthly budget exists. */
export function GardenSetup() {
  const { updateSettings } = useDataActions();
  const toast = useToast();
  const [text, setText] = useState('');
  const budget = parseAmountToPaise(text);

  const plant = async () => {
    if (!budget) return;
    await updateSettings({ budget });
    toast({ title: 'Garden planted', subtitle: 'Stay under your daily limit to grow flowers' });
  };

  return (
    <Screen full className={styles.setupScreen}>
      <PageHeader backHref={ROUTES.home} />
      <Card padding="none" className={`${styles.sky} ${styles.setupArt}`} aria-hidden="true">
        {PREVIEW.map((kind) => (
          <PottedPlant key={kind} kind={kind} size={34} soilWidth={38} />
        ))}
      </Card>
      <Stack gap={8}>
        <h1 className={styles.setupTitle}>Grow a garden with your money habits</h1>
        <p className={styles.setupLead}>
          Every day you spend less than your daily limit, a flower blooms. Keep a streak going and rarer
          flowers appear. Go over and it wilts.
        </p>
      </Stack>
      <BudgetField label="Monthly spending budget" value={text} onChange={setText} autoFocus />
      <div className={styles.bottom}>
        <Button disabled={!budget} onClick={plant}>
          Plant my garden
        </Button>
      </div>
    </Screen>
  );
}
