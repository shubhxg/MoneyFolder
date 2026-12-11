import type { ReactNode } from 'react';
import { Card } from './Card';
import styles from './StatTile.module.css';

export function StatTile({ value, label, tone }: { value: ReactNode; label: string; tone?: 'red' }) {
  return (
    <Card padding="none" className={styles.tile}>
      <span className={[styles.value, tone && styles[tone]].filter(Boolean).join(' ')}>{value}</span>
      <span className={styles.label}>{label}</span>
    </Card>
  );
}

export function StatGrid({ children }: { children: ReactNode }) {
  return <div className={styles.grid}>{children}</div>;
}
