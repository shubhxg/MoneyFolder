'use client';

import { cardClassName } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Row, Stack } from '@/components/ui/Stack';
import { useMoney } from '@/hooks/useMoney';
import type { GardenDay } from '@/lib/garden';
import { nextBloomName } from './describe';
import { PlantPot } from './Plant';
import styles from './Garden.module.css';

/** Today's progress against the daily limit. */
export function TodayCard({ day, onOpen }: { day: GardenDay; onOpen(): void }) {
  const money = useMoney();
  const wilted = day.state === 'wilt';
  return (
    <button type="button" className={`${cardClassName} ${styles.todayCard}`} onClick={onOpen}>
      <PlantPot kind={wilted ? 'wilted' : 'sprout'} />
      <Stack gap={6} grow>
        <Row between>
          <b className={styles.todayTitle}>{wilted ? 'Today wilted' : 'Today’s sprout'}</b>
          <span className={styles.small}>
            {money.format(day.spent)} of {money.format(day.limit)}
          </span>
        </Row>
        <ProgressBar value={day.spent / Math.max(1, day.limit)} tone={wilted ? 'red' : 'green'} />
        <span className={styles.todayText}>
          {wilted
            ? `You’re ${money.format(day.spent - day.limit)} over today. Tomorrow is a fresh plot.`
            : `Stay under ${money.format(day.limit)} today and a ${nextBloomName(day)} blooms tonight.`}
        </span>
      </Stack>
    </button>
  );
}
