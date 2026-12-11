'use client';

import { useCallback, useRef, useState } from 'react';
import { Keypad } from '@/components/ui/Keypad';
import { Sheet } from '@/components/ui/Sheet';
import { PinDots } from '@/features/lock/PinDots';
import { usePinEntry, type PinResult } from '@/features/lock/usePinEntry';
import styles from './Settings.module.css';

interface SetPinSheetProps {
  open: boolean;
  /** Receives the confirmed PIN. */
  onSet(pin: string): void;
  onClose(): void;
}

/** Enter a new PIN twice. A mismatch shakes and starts over. */
export function SetPinSheet({ open, onSet, onClose }: SetPinSheetProps) {
  return (
    <Sheet open={open} onClose={onClose} title="Set a 4-digit PIN">
      {open && <SetPinForm onSet={onSet} />}
    </Sheet>
  );
}

function SetPinForm({ onSet }: Pick<SetPinSheetProps, 'onSet'>) {
  const [message, setMessage] = useState('Enter a new PIN');
  const first = useRef<string | null>(null);

  const complete = useCallback(
    (pin: string): PinResult => {
      if (first.current === null) {
        first.current = pin;
        setMessage('Enter it again to confirm');
        return 'continue';
      }
      if (first.current === pin) {
        onSet(pin);
        return 'accept';
      }
      first.current = null;
      setMessage('PINs didn’t match. Try again');
      return 'reject';
    },
    [onSet],
  );
  const { filled, shaking, press } = usePinEntry(complete);

  return (
    <>
      <p className={styles.pinMessage} aria-live="polite">
        {message}
      </p>
      <PinDots filled={filled} shaking={shaking} />
      <Keypad onKey={press} decimal={false} />
    </>
  );
}
