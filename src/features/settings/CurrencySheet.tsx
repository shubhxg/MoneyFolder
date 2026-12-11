'use client';

import { Chip, ChipGroup } from '@/components/ui/Chip';
import { Sheet } from '@/components/ui/Sheet';
import { CURRENCIES } from '@/config/settings';

interface CurrencySheetProps {
  open: boolean;
  value: string;
  onChange(currency: string): void;
  onClose(): void;
}

export function CurrencySheet({ open, value, onChange, onClose }: CurrencySheetProps) {
  return (
    <Sheet open={open} onClose={onClose} title="Currency">
      <ChipGroup label="Currency">
        {CURRENCIES.map((c) => (
          <Chip key={c} selected={c === value} onClick={() => onChange(c)}>
            {c.trim()}
          </Chip>
        ))}
      </ChipGroup>
    </Sheet>
  );
}
