import { Icon } from '@/components/icons/Icon';
import styles from './IconTile.module.css';

export type IconTileTone = 'soft' | 'green' | 'red' | 'card' | 'raised';

interface IconTileProps {
  icon: string;
  size?: 'md' | 'sm' | 'xs';
  tone?: IconTileTone;
  iconSize?: number;
  strokeWidth?: number;
}

const ICON_SIZES = { md: 20, sm: 18, xs: 18 } as const;

/** Rounded square holding an icon, used at the start of list rows. */
export function IconTile({ icon, size = 'md', tone = 'soft', iconSize, strokeWidth }: IconTileProps) {
  return (
    <span
      className={[styles.tile, styles[size], tone !== 'soft' && styles[tone]].filter(Boolean).join(' ')}
      aria-hidden="true"
    >
      <Icon name={icon} size={iconSize ?? ICON_SIZES[size]} strokeWidth={strokeWidth} />
    </span>
  );
}
