'use client';

import { useRouter } from 'next/navigation';
import { useState, type ReactNode } from 'react';
import { Icon } from '@/components/icons/Icon';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ConfirmSheet } from '@/components/ui/ConfirmSheet';
import { IconButton } from '@/components/ui/IconButton';
import { PageHeader } from '@/components/ui/PageHeader';
import { Screen } from '@/components/ui/Screen';
import { ROUTES } from '@/config/routes';
import { useMoney } from '@/hooks/useMoney';
import { longDateLabel, monthName, monthOf, relativeDayLabel } from '@/lib/dates';
import { entryTitle } from '@/lib/entries';
import { useCategoryLookup, useDataActions } from '@/state/data/DataProvider';
import { useToast } from '@/state/toast/ToastProvider';
import type { Entry } from '@/types';
import styles from './EntryDetail.module.css';

function Detail({ icon, label, children }: { icon: string; label: string; children: ReactNode }) {
  return (
    <div className={styles.detail}>
      <Icon name={icon} size={20} />
      <span className={styles.detailLabel}>{label}</span>
      <span className={styles.detailValue}>{children}</span>
    </div>
  );
}

export function EntryDetailScreen({ entry }: { entry: Entry }) {
  const category = useCategoryLookup()(entry.catId);
  const { deleteEntry } = useDataActions();
  const money = useMoney();
  const toast = useToast();
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);

  const incoming = entry.type === 'in';
  const month = monthOf(entry.date);
  const title = entryTitle(entry, category);
  const amount = money.entry(entry);

  const remove = async () => {
    setConfirming(false);
    router.push(ROUTES.month(month));
    const restore = await deleteEntry(entry.id);
    toast({ title: 'Entry deleted', subtitle: `${amount} · ${title}`, undo: restore });
  };

  return (
    <Screen full className={styles.screen}>
      <PageHeader
        title="Entry"
        backHref={ROUTES.month(month)}
        action={<IconButton icon="edit" label="Edit entry" href={ROUTES.add({ id: entry.id })} />}
      />
      <div className={styles.top}>
        <span className={styles.icon}>
          <Icon name={category.icon} size={28} />
        </span>
        <span className={styles.title}>{title}</span>
        <span className={`${styles.amount} ${incoming ? styles.in : styles.out}`}>{amount}</span>
        <span className={`${styles.badge} ${incoming ? styles.badgeIn : styles.badgeOut}`}>
          <Icon name={incoming ? 'down' : 'up'} size={13} strokeWidth={2} />
          {incoming ? 'Money in' : 'Money out'}
        </span>
      </div>
      <Card padding="none" className={styles.details}>
        <Detail icon="tag" label="Category">
          {category.name}
        </Detail>
        <Detail icon="calendar" label="Date">
          {longDateLabel(entry.date)}
        </Detail>
        <Detail icon="folder" label="Folder">
          {monthName(month, { withYear: true })}
        </Detail>
        {!entry.note && (
          <Detail icon="note" label="Note">
            <span className={styles.muted}>No note</span>
          </Detail>
        )}
      </Card>
      <div className={styles.actions}>
        <Button variant="secondary" href={ROUTES.add({ id: entry.id })}>
          Edit entry
        </Button>
        <Button variant="dangerText" onClick={() => setConfirming(true)}>
          <Icon name="trash" size={20} />
          Delete entry
        </Button>
      </div>
      <ConfirmSheet
        open={confirming}
        icon="trash"
        title="Delete this entry?"
        message={
          <>
            {amount} · {title} · {relativeDayLabel(entry.date)}.
            <br />
            {monthName(month)}’s totals will update.
          </>
        }
        confirmLabel="Delete"
        onConfirm={remove}
        onClose={() => setConfirming(false)}
      />
    </Screen>
  );
}
