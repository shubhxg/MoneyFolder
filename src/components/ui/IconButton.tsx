import Link from 'next/link';
import { Icon } from '@/components/icons/Icon';
import styles from './IconButton.module.css';

interface IconButtonProps {
  icon: string;
  /** Accessible name; icon-only controls must have one. */
  label: string;
  href?: string;
  onClick?: () => void;
  size?: 'regular' | 'small';
  active?: boolean;
  iconSize?: number;
  strokeWidth?: number;
}

/** Round icon-only control. */
export function IconButton({
  icon,
  label,
  href,
  onClick,
  size = 'regular',
  active,
  iconSize,
  strokeWidth,
}: IconButtonProps) {
  const className = [styles.iconButton, size === 'small' && styles.small, active && styles.active]
    .filter(Boolean)
    .join(' ');
  const glyph = (
    <Icon name={icon} size={iconSize ?? (size === 'small' ? 16 : 20)} strokeWidth={strokeWidth} />
  );
  if (href) {
    return (
      <Link href={href} aria-label={label} className={className}>
        {glyph}
      </Link>
    );
  }
  return (
    <button type="button" aria-label={label} onClick={onClick} className={className}>
      {glyph}
    </button>
  );
}
