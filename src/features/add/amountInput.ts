import type { KeypadKey } from '@/components/ui/Keypad';

/** Longest amount the keypad accepts, in digits (excluding the decimal point). */
const MAX_DIGITS = 9;
const MAX_DECIMALS = 2;

/**
 * Applies a keypad press to the typed amount string. The string is always a valid
 * partial number: "0", "12", "12.", "12.5".
 */
export function applyAmountKey(raw: string, key: KeypadKey): string {
  if (key === 'delete') return raw.length > 1 ? raw.slice(0, -1) : '0';
  if (key === '.') return raw.includes('.') ? raw : `${raw}.`;
  const [, decimals] = raw.split('.');
  if (decimals !== undefined && decimals.length >= MAX_DECIMALS) return raw;
  if (raw.replace('.', '').length >= MAX_DIGITS) return raw;
  return raw === '0' ? key : raw + key;
}

/** The typed string as paise; 0 while nothing positive has been typed. */
export const typedAmountToPaise = (raw: string): number => {
  const value = parseFloat(raw);
  return value > 0 ? Math.round(value * 100) : 0;
};

/** Turns a stored amount back into keypad text: 117882 → "1178.82", 50000 → "500". */
export const paiseToTyped = (paise: number): string => String(paise / 100);
