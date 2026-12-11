import { PixelArt } from '@/components/pixel/PixelArt';
import { PLANT_ART } from '@/config/pixel-art';
import type { PlantKind } from '@/types';
import styles from './Plant.module.css';

/** A pixel plant. Height follows the art's aspect ratio. */
export function PlantArt({ kind, size }: { kind: PlantKind; size: number }) {
  return <PixelArt art={PLANT_ART[kind]} width={size} />;
}

/** The little strip of earth under a plant. */
export function Soil({ width, height }: { width?: number; height?: number }) {
  return (
    <i className={styles.soil} style={width || height ? { width, height } : undefined} aria-hidden="true" />
  );
}

/** Plant standing on soil, used in legends and setup art. */
export function PottedPlant({ kind, size, soilWidth }: { kind: PlantKind; size: number; soilWidth: number }) {
  return (
    <span className={styles.potted}>
      <PlantArt kind={kind} size={size} />
      <Soil width={soilWidth} height={7} />
    </span>
  );
}

/** Plant in a rounded sky-coloured pot, as on the today card and day sheet. */
export function PlantPot({ kind, large = false }: { kind: PlantKind; large?: boolean }) {
  return (
    <span className={[styles.pot, large && styles.potLarge].filter(Boolean).join(' ')} aria-hidden="true">
      <PlantArt kind={kind} size={large ? 48 : 32} />
      <Soil width={large ? 54 : 36} height={large ? 7 : undefined} />
    </span>
  );
}
