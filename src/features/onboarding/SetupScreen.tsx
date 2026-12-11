'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { Icon } from '@/components/icons/Icon';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/ui/Screen';
import { Field, TextField } from '@/components/ui/TextField';
import { CURRENCIES } from '@/config/settings';
import { ROUTES } from '@/config/routes';
import { parseAmountToPaise } from '@/lib/money';
import { useData, useDataActions } from '@/state/data/DataProvider';
import { StepHeader } from './StepHeader';
import styles from './Onboarding.module.css';

/** Step 1: name, currency and an optional budget. */
export function SetupScreen() {
  const { settings } = useData();
  const { updateSettings } = useDataActions();
  const router = useRouter();
  const [name, setName] = useState(settings.name);
  const [currency, setCurrency] = useState(settings.currency);
  const [budget, setBudget] = useState(settings.budget ? String(settings.budget / 100) : '');

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    await updateSettings({ name: name.trim(), currency, budget: parseAmountToPaise(budget) });
    router.push(ROUTES.setupStickers);
  };

  return (
    <form onSubmit={submit}>
      <Screen full className={styles.gap22}>
        <StepHeader step={1} title="Set up your tracker" backHref={ROUTES.welcome} />
        <TextField
          label="Your name"
          required
          autoComplete="given-name"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Field label="Currency" icon="globe" trailing={<Icon name="chev" size={18} color="var(--muted)" />}>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
            {CURRENCIES.map((c) => (
              <option key={c} value={c}>
                {c.trim()}
              </option>
            ))}
          </select>
        </Field>
        <TextField
          label="Monthly spending budget"
          icon="wallet"
          inputMode="numeric"
          placeholder="Optional, e.g. 25000"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        />
        <p className={styles.note}>You can change all of this later in Settings.</p>
        <div className={styles.bottom}>
          <Button type="submit">Continue</Button>
        </div>
      </Screen>
    </form>
  );
}
