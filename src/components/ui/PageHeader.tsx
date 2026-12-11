import type { ReactNode } from 'react';
import { IconButton } from './IconButton';
import styles from './PageHeader.module.css';

interface PageHeaderProps {
  title?: string;
  /** Where the back button goes. */
  backHref: string;
  backLabel?: string;
  backIcon?: 'back' | 'close';
  /** Optional control on the right. */
  action?: ReactNode;
}

/** Compact header: back button, centred title, optional action. */
export function PageHeader({
  title,
  backHref,
  backLabel = 'Back',
  backIcon = 'back',
  action,
}: PageHeaderProps) {
  return (
    <header className={styles.header}>
      <IconButton icon={backIcon} label={backLabel} href={backHref} />
      {title ? <h1 className={styles.title}>{title}</h1> : <span />}
      {action ?? <span className={styles.spacer} />}
    </header>
  );
}

/** Large left-aligned title used on top-level tabs. */
export function LargeTitle({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <header className={styles.large}>
      <h1 className={styles.largeTitle}>{title}</h1>
      {action}
    </header>
  );
}
