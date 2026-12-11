import styles from './ProgressBar.module.css';

interface ProgressBarProps {
  /** 0–1; values above 1 are capped. */
  value: number;
  tone?: 'ink' | 'green' | 'red';
  thick?: boolean;
}

const TONES = { ink: 'var(--ink)', green: 'var(--green)', red: 'var(--red)' } as const;

export function ProgressBar({ value, tone = 'ink', thick = false }: ProgressBarProps) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  return (
    <span className={[styles.track, thick && styles.thick].filter(Boolean).join(' ')} aria-hidden="true">
      <span className={styles.fill} style={{ width: `${pct}%`, background: TONES[tone] }} />
    </span>
  );
}
