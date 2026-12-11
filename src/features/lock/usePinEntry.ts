'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeypadKey } from '@/components/ui/Keypad';
import { PIN_LENGTH } from '@/lib/pin';

/**
 * What to do once all digits are in:
 * - `accept`: keep the dots filled (the caller moves on).
 * - `continue`: start a new round straight away (e.g. "confirm your PIN"); the dots stay
 *   filled for a moment so the last digit is seen, but typing can carry on immediately.
 * - `reject`: shake, then clear. Keys are ignored while it shakes.
 */
export type PinResult = 'accept' | 'continue' | 'reject';

const SHAKE_MS = 350;
const HOLD_MS = 150;

/** Collects digits from a keypad and hands complete PINs to `onComplete`. */
export function usePinEntry(onComplete: (pin: string) => PinResult | Promise<PinResult>) {
  const [pin, setPinState] = useState('');
  // Mirrors `pin` synchronously so quick successive taps never read a stale value.
  const pinRef = useRef('');
  const setPin = useCallback((value: string) => {
    pinRef.current = value;
    setPinState(value);
  }, []);
  const [shaking, setShaking] = useState(false);
  const [holding, setHolding] = useState(false);
  const busy = useRef(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const press = useCallback(
    async (key: KeypadKey) => {
      if (busy.current || key === '.') return;
      window.clearTimeout(timer.current);
      setHolding(false);
      if (key === 'delete') {
        setPin(pinRef.current.slice(0, -1));
        return;
      }
      const next = (pinRef.current + key).slice(0, PIN_LENGTH);
      setPin(next);
      if (next.length < PIN_LENGTH) return;

      busy.current = true;
      const result = await onComplete(next);
      if (result === 'accept') {
        busy.current = false;
      } else if (result === 'continue') {
        busy.current = false;
        setPin('');
        setHolding(true);
        timer.current = window.setTimeout(() => setHolding(false), HOLD_MS);
      } else {
        setShaking(true);
        timer.current = window.setTimeout(() => {
          setPin('');
          setShaking(false);
          busy.current = false;
        }, SHAKE_MS);
      }
    },
    [onComplete, setPin],
  );

  return { filled: holding ? PIN_LENGTH : pin.length, shaking, press };
}
