import { Row, Stack } from '@/components/ui/Stack';
import { FlowerButton } from '@/features/flower/FlowerButton';
import { greetingDateLabel } from '@/lib/dates';
import styles from './Home.module.css';

export function HomeHeader({ name }: { name: string }) {
  return (
    <Row between align="flex-end">
      <Stack gap={2}>
        <span className={styles.date}>{greetingDateLabel()}</span>
        <h1 className={styles.title}>Hi, {name || 'there'}</h1>
      </Stack>
      <FlowerButton />
    </Row>
  );
}
