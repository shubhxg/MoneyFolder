import { PIN_LENGTH } from '@/lib/pin';
import styles from './PinPad.module.css';

/** Filled/empty dots for PIN entry. */
export function PinDots({ filled, shaking }: { filled: number; shaking: boolean }) {
  return (
    <div
      className={[styles.dots, shaking && styles.shake].filter(Boolean).join(' ')}
      aria-label={`${filled} of ${PIN_LENGTH} digits entered`}
      role="img"
    >
      {Array.from({ length: PIN_LENGTH }, (_, i) => (
        <span key={i} className={[styles.dot, i < filled && styles.filled].filter(Boolean).join(' ')} />
      ))}
    </div>
  );
}
