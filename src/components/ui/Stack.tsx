import type { CSSProperties, ReactNode } from 'react';
import styles from './Stack.module.css';

interface LayoutProps {
  children: ReactNode;
  gap?: number;
  align?: CSSProperties['alignItems'];
  /** Take the remaining space in a flex parent. */
  grow?: boolean;
  className?: string;
}

const cx = (...names: Array<string | false | undefined>) => names.filter(Boolean).join(' ');

/** Vertical flex layout. */
export function Stack({ children, gap = 0, align, grow, className }: LayoutProps) {
  return (
    <div className={cx(styles.stack, grow && styles.grow, className)} style={{ gap, alignItems: align }}>
      {children}
    </div>
  );
}

/** Horizontal flex layout, vertically centred. `between` pushes children to the edges. */
export function Row({
  children,
  gap = 12,
  align,
  grow,
  between,
  className,
}: LayoutProps & { between?: boolean }) {
  return (
    <div
      className={cx(styles.row, between && styles.between, grow && styles.grow, className)}
      style={{ gap, alignItems: align }}
    >
      {children}
    </div>
  );
}

/** Two equal columns. */
export function Grid2({ children }: { children: ReactNode }) {
  return <div className={styles.grid2}>{children}</div>;
}
