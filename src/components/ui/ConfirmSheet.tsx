'use client';

import type { ReactNode } from 'react';
import { Icon } from '@/components/icons/Icon';
import { Button } from './Button';
import { Sheet } from './Sheet';
import styles from './ConfirmSheet.module.css';

interface ConfirmSheetProps {
  open: boolean;
  icon: string;
  title: string;
  message: ReactNode;
  confirmLabel: string;
  onConfirm(): void;
  onClose(): void;
}

/** Destructive confirmation: red icon, explanation, a red confirm and a Cancel. */
export function ConfirmSheet({
  open,
  icon,
  title,
  message,
  confirmLabel,
  onConfirm,
  onClose,
}: ConfirmSheetProps) {
  return (
    <Sheet open={open} onClose={onClose} label={title}>
      <div className={styles.body}>
        <span className={styles.icon}>
          <Icon name={icon} size={26} />
        </span>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.message}>{message}</p>
      </div>
      <div className={styles.actions}>
        <Button variant="danger" onClick={onConfirm}>
          {confirmLabel}
        </Button>
        <Button variant="soft" onClick={onClose}>
          Cancel
        </Button>
      </div>
    </Sheet>
  );
}
