import type { StickerKind } from '@/types';

export const STICKER_KINDS: ReadonlyArray<{ kind: StickerKind; name: string }> = [
  { kind: 'tomato', name: 'Tomato' },
  { kind: 'potato', name: 'Potato' },
  { kind: 'cat', name: 'Cat' },
  { kind: 'dog', name: 'Dog' },
  { kind: 'mango', name: 'Mango' },
  { kind: 'pineapple', name: 'Pineapple' },
];

export const stickerName = (kind: StickerKind): string =>
  STICKER_KINDS.find((s) => s.kind === kind)?.name ?? 'Sticker';
