import { PixelArt } from '@/components/pixel/PixelArt';
import { STICKER_ART } from '@/config/pixel-art';
import type { StickerKind } from '@/types';
import styles from './Stickers.module.css';

interface StickerArtProps {
  kind: StickerKind;
  size: number;
  /** Adds the white die-cut outline. */
  outlined?: boolean;
}

export function StickerArt({ kind, size, outlined = false }: StickerArtProps) {
  const art = <PixelArt art={STICKER_ART[kind]} width={size} />;
  return outlined ? <span className={styles.outlined}>{art}</span> : art;
}
