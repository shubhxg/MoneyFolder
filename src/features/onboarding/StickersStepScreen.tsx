import type { ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { IconTile } from '@/components/ui/IconTile';
import { Screen } from '@/components/ui/Screen';
import { Stack } from '@/components/ui/Stack';
import { ROUTES } from '@/config/routes';
import { StepHeader } from './StepHeader';
import { StickerDemo } from './StickerDemo';
import styles from './Onboarding.module.css';

function Tip({ icon, small, children }: { icon: string; small?: boolean; children: ReactNode }) {
  return (
    <div className={styles.tip}>
      <IconTile
        icon={icon}
        size="sm"
        tone="raised"
        iconSize={small ? 18 : 20}
        strokeWidth={small ? 2 : undefined}
      />
      <span>{children}</span>
    </div>
  );
}

/** Step 2: decorating folders with stickers. */
export function StickersStepScreen() {
  return (
    <Screen full className={styles.gap20}>
      <StepHeader
        step={2}
        title="Make each folder yours"
        lead="Decorate your month folders with pixel stickers. Try it: drag the cat."
        backHref={ROUTES.setup}
      />
      <StickerDemo />
      <Stack gap={14}>
        <Tip icon="sticker">Tap the sticker button on any folder to add one</Tip>
        <Tip icon="drag">Drag a sticker to move it around</Tip>
        <Tip icon="close" small>
          Tap a sticker, then ✕ to remove it
        </Tip>
      </Stack>
      <div className={styles.bottom}>
        <Button href={ROUTES.setupGarden}>Next</Button>
      </div>
    </Screen>
  );
}
