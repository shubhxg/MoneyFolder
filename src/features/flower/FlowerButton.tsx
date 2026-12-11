'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { PixelArt } from '@/components/pixel/PixelArt';
import { FLOWER } from '@/config/pixel-art';
import { ROUTES } from '@/config/routes';
import styles from './FlowerButton.module.css';

/** Delay so the hop is visible before the garden opens. */
const HOP_MS = 280;

/** The swaying pixel flower on Home. Hops, then opens the garden. */
export function FlowerButton() {
  const router = useRouter();
  const [hopping, setHopping] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const open = () => {
    setHopping(true);
    timer.current = window.setTimeout(() => router.push(ROUTES.garden()), HOP_MS);
  };

  return (
    <button
      type="button"
      className={[styles.flower, hopping && styles.hop].filter(Boolean).join(' ')}
      aria-label="Open your garden"
      onClick={open}
    >
      <PixelArt art={FLOWER} width={34} />
    </button>
  );
}

/** Small static flower for inline hints. */
export function FlowerIcon({ width = 16 }: { width?: number }) {
  return <PixelArt art={FLOWER} width={width} />;
}
