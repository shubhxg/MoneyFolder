import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon } from '@/components/icons/Icon';
import { Card } from './Card';
import { IconTile, type IconTileTone } from './IconTile';
import styles from './ListRow.module.css';

interface ListRowProps {
  label: ReactNode;
  description?: ReactNode;
  /** Leading icon tile, or any custom leading element. */
  icon?: string;
  /** Background of the icon tile; use `card` on a soft background. */
  iconTone?: IconTileTone;
  leading?: ReactNode;
  /** Muted value before the trailing element. */
  value?: ReactNode;
  /** Defaults to a chevron. Pass `null` for nothing. */
  trailing?: ReactNode;
  href?: string;
  onClick?: () => void;
  tone?: 'default' | 'danger';
  tall?: boolean;
  /** For rows that act as a radio option or an on/off switch. */
  role?: 'radio' | 'switch';
  checked?: boolean;
}

/** Settings-style row. Renders a link with `href`, otherwise a button. */
export function ListRow({
  label,
  description,
  icon,
  iconTone = 'soft',
  leading,
  value,
  trailing,
  href,
  onClick,
  tone = 'default',
  tall = Boolean(description),
  role,
  checked,
}: ListRowProps) {
  const danger = tone === 'danger';
  const content = (
    <>
      {leading ?? (icon && <IconTile icon={icon} size="xs" tone={danger ? 'red' : iconTone} />)}
      <span className={styles.text}>
        <span className={[styles.label, danger && styles.danger].filter(Boolean).join(' ')}>{label}</span>
        {description && <span className={styles.description}>{description}</span>}
      </span>
      {value !== undefined && value !== '' && <span className={styles.value}>{value}</span>}
      {trailing === undefined ? !danger && <Icon name="right" size={16} color="var(--faint)" /> : trailing}
    </>
  );
  const className = [styles.row, tall && styles.tall].filter(Boolean).join(' ');
  if (href) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }
  return (
    <button
      type="button"
      className={className}
      onClick={onClick}
      role={role}
      aria-checked={role ? checked : undefined}
    >
      {content}
    </button>
  );
}

/** A titled card of rows. */
export function ListGroup({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className={styles.group}>
      {title && <h2 className={styles.groupTitle}>{title}</h2>}
      <Card padding="rows">{children}</Card>
    </section>
  );
}

/** Small uppercase-weight heading used above groups. */
export function GroupTitle({ children }: { children: ReactNode }) {
  return <h2 className={styles.groupTitle}>{children}</h2>;
}
