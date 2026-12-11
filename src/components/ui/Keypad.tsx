import { Icon } from '@/components/icons/Icon';
import styles from './Keypad.module.css';

export type KeypadKey = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '.' | 'delete';

interface KeypadProps {
  onKey: (key: KeypadKey) => void;
  /** Show the decimal point key (amounts) or leave it blank (PIN entry). */
  decimal?: boolean;
  className?: string;
}

const DIGITS: KeypadKey[] = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

export function Keypad({ onKey, decimal = true, className }: KeypadProps) {
  return (
    <div className={[styles.keypad, className].filter(Boolean).join(' ')}>
      {DIGITS.map((k) => (
        <button key={k} type="button" className={styles.key} onClick={() => onKey(k)}>
          {k}
        </button>
      ))}
      {decimal ? (
        <button type="button" className={styles.key} aria-label="Decimal point" onClick={() => onKey('.')}>
          .
        </button>
      ) : (
        <span />
      )}
      <button type="button" className={styles.key} onClick={() => onKey('0')}>
        0
      </button>
      <button type="button" className={styles.key} aria-label="Delete" onClick={() => onKey('delete')}>
        <Icon name="del" size={26} />
      </button>
    </div>
  );
}
