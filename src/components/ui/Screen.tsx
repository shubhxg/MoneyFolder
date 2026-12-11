import type { ReactNode } from 'react';
import styles from './Screen.module.css';

interface ScreenProps {
  children: ReactNode;
  /** Fill the viewport and leave no room for the tab bar. */
  full?: boolean;
  /** Extra layout for this screen, e.g. centring or a different gap. */
  className?: string;
}

/** Page container: safe-area padding, max width and vertical rhythm. */
export function Screen({ children, full = false, className }: ScreenProps) {
  return (
    <main className={[styles.screen, full && styles.full, className].filter(Boolean).join(' ')}>
      {children}
    </main>
  );
}
