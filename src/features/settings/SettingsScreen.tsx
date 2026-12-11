'use client';

import { useRef, useState } from 'react';
import { Icon } from '@/components/icons/Icon';
import { cardClassName } from '@/components/ui/Card';
import { ConfirmSheet } from '@/components/ui/ConfirmSheet';
import { ListGroup, ListRow } from '@/components/ui/ListRow';
import { LargeTitle } from '@/components/ui/PageHeader';
import { Screen } from '@/components/ui/Screen';
import { Stack } from '@/components/ui/Stack';
import { Switch } from '@/components/ui/Switch';
import { APP } from '@/config/app';
import { ROUTES } from '@/config/routes';
import { THEME_OPTIONS } from '@/config/settings';
import { useMoney } from '@/hooks/useMoney';
import { monthKeys } from '@/lib/entries';
import { hashPin } from '@/lib/pin';
import { plural } from '@/lib/plural';
import { useData, useDataActions } from '@/state/data/DataProvider';
import { useLock } from '@/state/lock/LockProvider';
import { useToast } from '@/state/toast/ToastProvider';
import { CurrencySheet } from './CurrencySheet';
import { NameSheet } from './NameSheet';
import { SetPinSheet } from './SetPinSheet';
import { ThemeSheet } from './ThemeSheet';
import { useCsvImport } from './useCsvImport';
import styles from './Settings.module.css';

type OpenSheet = 'name' | 'theme' | 'currency' | 'pin' | 'wipe' | null;

export function SettingsScreen() {
  const { entries, settings } = useData();
  const { updateSettings, wipeAll } = useDataActions();
  const { unlock } = useLock();
  const toast = useToast();
  const money = useMoney();
  const importCsv = useCsvImport();
  const fileInput = useRef<HTMLInputElement>(null);
  const [sheet, setSheet] = useState<OpenSheet>(null);
  const close = () => setSheet(null);

  const save = async (patch: Parameters<typeof updateSettings>[0]) => {
    await updateSettings(patch);
    close();
  };

  const togglePin = async () => {
    if (!settings.lockHash) {
      setSheet('pin');
      return;
    }
    await updateSettings({ lockHash: null });
    toast({ title: 'PIN lock turned off' });
  };

  const setPin = async (pin: string) => {
    await updateSettings({ lockHash: await hashPin(pin) });
    unlock();
    close();
    toast({ title: 'PIN lock is on', subtitle: 'You’ll enter it each time you open the app' });
  };

  const themeLabel = THEME_OPTIONS.find((t) => t.value === settings.theme)?.label;

  return (
    <Screen>
      <LargeTitle title="Settings" />
      <button type="button" className={`${cardClassName} ${styles.profile}`} onClick={() => setSheet('name')}>
        <span className={styles.avatar} aria-hidden="true">
          {(settings.name || '?')[0]?.toUpperCase()}
        </span>
        <Stack grow>
          <b className={styles.name}>{settings.name || 'Your name'}</b>
          <span className={styles.meta}>
            {plural(monthKeys(entries).length, 'folder', 'folders')} ·{' '}
            {plural(entries.length, 'entry', 'entries')}
          </span>
        </Stack>
        <Icon name="edit" size={18} color="var(--faint)" />
      </button>

      <ListGroup title="Appearance">
        <ListRow icon="moon" label="Theme" value={themeLabel} onClick={() => setSheet('theme')} />
      </ListGroup>

      <ListGroup title="Money">
        <ListRow
          icon="globe"
          label="Currency"
          value={settings.currency.trim()}
          onClick={() => setSheet('currency')}
        />
        <ListRow icon="tag" label="Categories" href={ROUTES.categories} />
        <ListRow
          icon="wallet"
          label="Budgets"
          value={settings.budget ? money.format(settings.budget) : ''}
          href={ROUTES.budgets}
        />
      </ListGroup>

      <ListGroup title="Privacy">
        <ListRow
          icon="lock"
          label="PIN lock"
          role="switch"
          checked={Boolean(settings.lockHash)}
          trailing={<Switch checked={Boolean(settings.lockHash)} />}
          onClick={togglePin}
        />
      </ListGroup>

      <ListGroup title="Data">
        <ListRow icon="export" label="Export entries" value="CSV" href={ROUTES.export} />
        <ListRow icon="refund" label="Import from CSV" onClick={() => fileInput.current?.click()} />
        <ListRow icon="trash" label="Delete all data" tone="danger" onClick={() => setSheet('wipe')} />
      </ListGroup>

      <p className={styles.footer}>
        {APP.name} {APP.version} · Everything is stored on this device
      </p>
      <input
        ref={fileInput}
        type="file"
        accept=".csv,text/csv"
        hidden
        onChange={async (e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (file) await importCsv(file);
        }}
      />

      <NameSheet
        open={sheet === 'name'}
        name={settings.name}
        onSave={(name) => save({ name })}
        onClose={close}
      />
      <ThemeSheet
        open={sheet === 'theme'}
        value={settings.theme}
        onChange={(theme) => save({ theme })}
        onClose={close}
      />
      <CurrencySheet
        open={sheet === 'currency'}
        value={settings.currency}
        onChange={(currency) => save({ currency })}
        onClose={close}
      />
      <SetPinSheet open={sheet === 'pin'} onSet={setPin} onClose={close} />
      <ConfirmSheet
        open={sheet === 'wipe'}
        icon="warn"
        title="Delete all data?"
        message={`All ${plural(entries.length, 'entry', 'entries')}, your categories and settings will be removed from this phone. Export a CSV first if you want a backup.`}
        confirmLabel="Delete everything"
        onConfirm={async () => {
          close();
          await wipeAll();
        }}
        onClose={close}
      />
    </Screen>
  );
}
