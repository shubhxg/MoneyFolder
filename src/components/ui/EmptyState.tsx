import type { ReactNode } from 'react';
import { Icon } from '@/components/icons/Icon';
import styles from './EmptyState.module.css';

interface EmptyStateProps {
  icon?: string;
  /** Custom illustration instead of an icon. */
  art?: ReactNode;
  title: string;
  body?: ReactNode;
  action?: ReactNode;
  /** Expand to fill the remaining height and centre vertically. */
  grow?: boolean;
}

export function EmptyState({ icon, art, title, body, action, grow }: EmptyStateProps) {
  return (
    <div className={[styles.empty, grow && styles.grow].filter(Boolean).join(' ')}>
      {art ??
        (icon && (
          <span className={styles.icon}>
            <Icon name={icon} size={28} color="var(--muted)" />
          </span>
        ))}
      <h2 className={styles.title}>{title}</h2>
      {body && <p className={styles.body}>{body}</p>}
      {action}
    </div>
  );
}
