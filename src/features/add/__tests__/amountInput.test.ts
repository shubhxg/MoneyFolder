import { describe, expect, it } from 'vitest';
import type { KeypadKey } from '@/components/ui/Keypad';
import { applyAmountKey, paiseToTyped, typedAmountToPaise } from '../amountInput';

const type = (keys: KeypadKey[], start = '0') => keys.reduce(applyAmountKey, start);

describe('amount keypad', () => {
  it('replaces the leading zero', () => {
    expect(type(['4', '2', '0'])).toBe('420');
  });

  it('allows one decimal point and two decimals', () => {
    expect(type(['1', '.', '.', '5', '0', '9'])).toBe('1.50');
  });

  it('caps the number of digits', () => {
    expect(type(['9', '9', '9', '9', '9', '9', '9', '9', '9', '9'])).toBe('999999999');
  });

  it('deletes back to zero, never to empty', () => {
    expect(type(['5', 'delete', 'delete'])).toBe('0');
  });

  it('converts between paise and typed text', () => {
    expect(typedAmountToPaise('1178.82')).toBe(117882);
    expect(typedAmountToPaise('0.')).toBe(0);
    expect(paiseToTyped(117882)).toBe('1178.82');
    expect(paiseToTyped(50000)).toBe('500');
  });
});
