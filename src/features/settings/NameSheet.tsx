'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Sheet } from '@/components/ui/Sheet';
import { TextField } from '@/components/ui/TextField';

interface NameSheetProps {
  open: boolean;
  name: string;
  onSave(name: string): void;
  onClose(): void;
}

export function NameSheet({ open, name, onSave, onClose }: NameSheetProps) {
  return (
    <Sheet open={open} onClose={onClose} title="Your name">
      {open && <NameForm name={name} onSave={onSave} />}
    </Sheet>
  );
}

function NameForm({ name, onSave }: Pick<NameSheetProps, 'name' | 'onSave'>) {
  const [value, setValue] = useState(name);
  return (
    <>
      <TextField
        aria-label="Your name"
        autoComplete="given-name"
        autoFocus
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <Button onClick={() => onSave(value.trim())}>Save</Button>
    </>
  );
}
