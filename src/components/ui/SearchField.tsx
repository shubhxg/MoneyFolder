import Link from 'next/link';
import type { InputHTMLAttributes } from 'react';
import { Icon } from '@/components/icons/Icon';
import styles from './SearchField.module.css';

type SearchFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'className'> & {
  compact?: boolean;
  /** Take the remaining width in a row (e.g. next to a Cancel link). */
  grow?: boolean;
};

/** Grey search input. */
export function SearchField({ compact, grow, ...input }: SearchFieldProps) {
  return (
    <label
      className={[styles.search, compact && styles.compact, grow && styles.grow].filter(Boolean).join(' ')}
    >
      <Icon name="search" size={18} />
      <input type="search" autoComplete="off" {...input} />
    </label>
  );
}

/** Looks like a search field; opens the search page. */
export function SearchLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className={styles.search}>
      <Icon name="search" size={18} />
      <span className={styles.placeholder}>{label}</span>
    </Link>
  );
}
