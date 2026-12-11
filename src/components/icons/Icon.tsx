import type { CSSProperties } from 'react';
import { ICON_PATHS, isIconName } from './paths';

interface IconProps {
  /** Icon name from ICON_PATHS. Unknown names fall back to "tag". */
  name: string;
  size?: number;
  /** Any CSS colour, including variables (e.g. `var(--muted)`). Defaults to currentColor. */
  color?: string;
  strokeWidth?: number;
  className?: string;
}

/** Decorative line icon. Give the surrounding control an accessible label. */
export function Icon({ name, size = 20, color, strokeWidth = 1.5, className }: IconProps) {
  const paths = ICON_PATHS[isIconName(name) ? name : 'tag'];
  const style: CSSProperties | undefined = color ? { color } : undefined;
  const filled = name === 'more';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? undefined : 'currentColor'}
      strokeWidth={filled ? undefined : strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      style={style}
    >
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
