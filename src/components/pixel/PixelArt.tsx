import { memo } from 'react';
import type { PixelArtData } from '@/config/pixel-art';

interface PixelArtProps {
  art: PixelArtData;
  /** Rendered width in px; height follows the art's aspect ratio. */
  width: number;
  className?: string;
}

/** Renders pixel art as crisp SVG rectangles. */
export const PixelArt = memo(function PixelArt({ art, width, className }: PixelArtProps) {
  const cols = art.rows[0]?.length ?? 1;
  const rows = art.rows.length;
  const cells: Array<{ x: number; y: number; fill: string }> = [];
  art.rows.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      const fill = art.palette[ch];
      if (fill) cells.push({ x, y, fill });
    });
  });
  return (
    <svg
      width={width}
      height={Math.round((width * rows) / cols)}
      viewBox={`0 0 ${cols} ${rows}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      className={['pixelated', className].filter(Boolean).join(' ')}
    >
      {cells.map(({ x, y, fill }) => (
        // 1.02 overlaps neighbours slightly so no hairline gaps appear when scaled.
        <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={fill} />
      ))}
    </svg>
  );
});
