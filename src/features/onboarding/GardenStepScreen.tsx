'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { IconTile } from '@/components/ui/IconTile';
import { Screen } from '@/components/ui/Screen';
import { Stack } from '@/components/ui/Stack';
import { ROUTES } from '@/config/routes';
import { FlowerIcon } from '@/features/flower/FlowerButton';
import { BloomLadder } from '@/features/garden/BloomLadder';
import { BudgetField } from '@/features/garden/BudgetField';
import { GardenPlot } from '@/features/garden/GardenPlot';
import gardenStyles from '@/features/garden/Garden.module.css';
import { useMoney } from '@/hooks/useMoney';
import { currentMonthKey, daysInMonth, monthName } from '@/lib/dates';
import { dailyLimit } from '@/lib/garden';
import { parseAmountToPaise } from '@/lib/money';
import { useData, useDataActions } from '@/state/data/DataProvider';
import { useLock } from '@/state/lock/LockProvider';
import type { PlantKind } from '@/types';
import { StepHeader } from './StepHeader';
import styles from './Onboarding.module.css';

/** An example week: a streak, one wilted day, and today growing. */
const EXAMPLE_WEEK: ReadonlyArray<[PlantKind, string]> = [
  ['daisy', 'Mon'],
  ['tulip', 'Tue'],
  ['sunflower', 'Wed'],
  ['wilted', 'Thu'],
  ['daisy', 'Fri'],
  ['tulip', 'Sat'],
  ['sprout', 'Today'],
];

/** Step 3: explains the garden and finishes setup. */
export function GardenStepScreen() {
  const { settings } = useData();
  const { updateSettings } = useDataActions();
  const { unlock } = useLock();
  const money = useMoney();
  const router = useRouter();
  const [budgetText, setBudgetText] = useState('');
  const month = currentMonthKey();

  const start = async () => {
    const typed = parseAmountToPaise(budgetText);
    await updateSettings({ setupDone: true, ...(!settings.budget && typed ? { budget: typed } : {}) });
    // Whoever just set the app up shouldn't be asked for a PIN straight away.
    unlock();
    router.replace(ROUTES.home);
  };

  return (
    <Screen full className={styles.gap18}>
      <StepHeader
        step={3}
        title="Grow a money garden"
        lead="Every day you spend less than your daily limit, a pixel flower blooms. Go over and it wilts."
        backHref={ROUTES.setupStickers}
      />
      <Card padding="none" className={`${gardenStyles.sky} ${styles.weekCard}`}>
        <Stack gap={8}>
          <div className={`${gardenStyles.grid} ${gardenStyles.popIn}`} aria-label="Example week" role="img">
            {EXAMPLE_WEEK.map(([plant, day], i) => (
              <GardenPlot key={day} plant={plant} label={day} today={day === 'Today'} index={i} />
            ))}
          </div>
          <p className={styles.caption}>Thursday went over the limit, so it wilted</p>
        </Stack>
      </Card>
      <Card padding="compact">
        <Stack gap={10}>
          <b className={styles.ladderTitle}>Keep a streak going for rarer flowers</b>
          <BloomLadder size={28} />
        </Stack>
      </Card>
      {settings.budget ? (
        <Card padding="compact">
          <div className={styles.tip}>
            <IconTile icon="wallet" size="sm" tone="green" />
            <Stack grow>
              <b className={styles.limitTitle}>
                Your daily limit: {money.format(dailyLimit(settings.budget, month))}
              </b>
              <span className={styles.limitMeta}>
                {money.format(settings.budget)} budget ÷ {daysInMonth(month)} days in {monthName(month)}
              </span>
            </Stack>
          </div>
        </Card>
      ) : (
        <BudgetField
          label="Monthly budget (sets your daily limit)"
          value={budgetText}
          onChange={setBudgetText}
          emptyHint="Optional. You can set it later in the garden."
        />
      )}
      <div className={styles.flowerHint}>
        <span>
          <FlowerIcon />
        </span>
        Tap the flower on Home to visit your garden anytime
      </div>
      <div className={styles.bottom}>
        <Button onClick={start}>Start tracking</Button>
      </div>
    </Screen>
  );
}
