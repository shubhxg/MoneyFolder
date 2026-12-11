import { PageHeader } from '@/components/ui/PageHeader';
import { Stack } from '@/components/ui/Stack';
import styles from './Onboarding.module.css';

export const ONBOARDING_STEPS = 3;

interface StepHeaderProps {
  step: number;
  title: string;
  lead?: string;
  backHref: string;
}

/** Back button plus "Step n of 3" and the step's title. */
export function StepHeader({ step, title, lead, backHref }: StepHeaderProps) {
  return (
    <>
      <PageHeader backHref={backHref} />
      <Stack gap={4}>
        <span className={styles.step}>
          Step {step} of {ONBOARDING_STEPS}
        </span>
        <h1 className={styles.title}>{title}</h1>
        {lead && <p className={styles.lead}>{lead}</p>}
      </Stack>
    </>
  );
}
