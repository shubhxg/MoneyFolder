import type { CSSProperties, ReactNode } from 'react';
import type { FolderColor } from '@/config/folders';
import styles from './Folder.module.css';

interface FolderProps {
  color: FolderColor;
  height: number;
  /** Width of the tab as a CSS length. */
  tabWidth?: string;
  radius?: number;
  children?: ReactNode;
}

/** The pastel folder illustration used for months. Content sits on the front panel. */
export function Folder({ color, height, tabWidth = '42%', radius = 14, children }: FolderProps) {
  const back = `var(--folder-${color}-back)`;
  const front = `var(--folder-${color}-front)`;
  const corners = `0 ${radius}px ${radius}px ${radius}px`;
  const panel = (extra: CSSProperties): CSSProperties => ({ borderRadius: corners, ...extra });
  return (
    <div className={styles.folder} style={{ height }}>
      <div className={styles.tab} style={{ width: tabWidth, background: back }} />
      <div className={styles.back} style={panel({ background: back })} />
      <div className={styles.paper} />
      <div className={styles.front} style={panel({ top: Math.round(height * 0.3), background: front })}>
        {children}
      </div>
    </div>
  );
}

/** Small caption on a folder's front, e.g. "Saved". */
export function FolderLabel({ children, size }: { children: ReactNode; size?: number }) {
  return (
    <span className={styles.label} style={size ? { fontSize: size } : undefined}>
      {children}
    </span>
  );
}

/** Amount on a folder's front. */
export function FolderValue({ children, color }: { children: ReactNode; color?: string }) {
  return (
    <span className={styles.value} style={color ? { color } : undefined}>
      {children}
    </span>
  );
}
