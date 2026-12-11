import type { HTMLAttributes, ReactNode } from 'react';
import styles from './Card.module.css';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * `padded` (16/18) for content, `roomy` (18) for charts and summaries, `compact` (14/16) for small
   * cards, `list` for entry rows, `rows` for settings rows, `none` to style it yourself.
   */
  padding?: 'padded' | 'roomy' | 'compact' | 'list' | 'rows' | 'none';
  children: ReactNode;
}

export function Card({ padding = 'padded', className, children, ...rest }: CardProps) {
  return (
    <div
      className={[styles.card, padding !== 'none' && styles[padding], className].filter(Boolean).join(' ')}
      {...rest}
    >
      {children}
    </div>
  );
}

/** Class name for elements (links, buttons) that should look like a card. */
export const cardClassName = styles.card;
