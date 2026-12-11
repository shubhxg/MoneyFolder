'use client';

import { useCallback } from 'react';
import { Icon } from '@/components/icons/Icon';
import { Keypad } from '@/components/ui/Keypad';
import { Screen } from '@/components/ui/Screen';
import { hashPin } from '@/lib/pin';
import { useLock } from '@/state/lock/LockProvider';
import { PinDots } from './PinDots';
import { usePinEntry, type PinResult } from './usePinEntry';
import styles from './LockScreen.module.css';

/** Full-screen PIN prompt shown on launch when the lock is on. */
export function LockScreen({ lockHash }: { lockHash: string }) {
  const { unlock } = useLock();
  const check = useCallback(
    async (pin: string): Promise<PinResult> => {
      if ((await hashPin(pin)) !== lockHash) return 'reject';
      unlock();
      return 'accept';
    },
    [lockHash, unlock],
  );
  const { filled, shaking, press } = usePinEntry(check);

  return (
    <Screen full className={styles.screen}>
      <div className={styles.top}>
        <span className={styles.badge}>
          <Icon name="lock" size={36} />
        </span>
        <h1 className={styles.title}>Enter your PIN</h1>
        <PinDots filled={filled} shaking={shaking} />
      </div>
      <Keypad className={styles.keypad} onKey={press} decimal={false} />
    </Screen>
  );
}
