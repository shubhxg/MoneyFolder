import { Icon } from '@/components/icons/Icon';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Stack } from '@/components/ui/Stack';
import { ROUTES } from '@/config/routes';
import { DAYS_NEEDED } from './insights';
import styles from './Insights.module.css';

/** Shown until entries exist on enough different days. */
export function InsightsLocked({ days }: { days: number }) {
  return (
    <Card padding="none" className={styles.locked}>
      <EmptyState
        art={
          <span className={styles.lockedIcon}>
            <Icon name="chart" size={26} color="var(--muted)" />
          </span>
        }
        title="Insights need a week"
        body="Add entries on 7 different days and you’ll see where your money goes, your habits and your budgets here."
        action={
          <>
            <Stack gap={8} align="center">
              <div
                className={styles.progress}
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={DAYS_NEEDED}
                aria-valuenow={days}
              >
                {Array.from({ length: DAYS_NEEDED }, (_, i) => (
                  <span
                    key={i}
                    className={[styles.progressStep, i < days && styles.progressDone]
                      .filter(Boolean)
                      .join(' ')}
                  />
                ))}
              </div>
              <span className={styles.small}>
                {days} of {DAYS_NEEDED} days
              </span>
            </Stack>
            <Button href={ROUTES.add()} block={false}>
              Add today’s entry
            </Button>
          </>
        }
      />
    </Card>
  );
}
