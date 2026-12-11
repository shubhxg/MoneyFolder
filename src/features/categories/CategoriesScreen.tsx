'use client';

import { useMemo, useState } from 'react';
import { Icon } from '@/components/icons/Icon';
import { Card } from '@/components/ui/Card';
import { IconButton } from '@/components/ui/IconButton';
import { IconTile } from '@/components/ui/IconTile';
import { ListRow } from '@/components/ui/ListRow';
import { PageHeader } from '@/components/ui/PageHeader';
import { Screen } from '@/components/ui/Screen';
import { Segmented } from '@/components/ui/Segmented';
import { ROUTES } from '@/config/routes';
import { categoriesOfType } from '@/lib/categories';
import { plural } from '@/lib/plural';
import { useData } from '@/state/data/DataProvider';
import type { EntryType } from '@/types';
import { EditCategorySheet, type EditCategoryTarget } from './EditCategorySheet';

/** Lists categories by type; tap one to rename, change its icon or delete it. */
export function CategoriesScreen() {
  const { entries, categories } = useData();
  const [type, setType] = useState<EntryType>('out');
  const [editing, setEditing] = useState<EditCategoryTarget | null>(null);

  const usage = useMemo(() => {
    const counts = new Map<string, number>();
    for (const e of entries) counts.set(e.catId, (counts.get(e.catId) ?? 0) + 1);
    return counts;
  }, [entries]);

  const out = categoriesOfType(categories, 'out');
  const inc = categoriesOfType(categories, 'in');
  const shown = type === 'out' ? out : inc;

  return (
    <Screen>
      <PageHeader
        title="Categories"
        backHref={ROUTES.settings}
        action={
          <IconButton icon="add" label="New category" onClick={() => setEditing({ category: null, type })} />
        }
      />
      <Segmented
        label="Category type"
        value={type}
        onChange={setType}
        options={[
          { value: 'out', label: `Money out · ${out.length}` },
          { value: 'in', label: `Money in · ${inc.length}` },
        ]}
      />
      <Card padding="rows">
        {shown.map((c) => {
          const count = usage.get(c.id) ?? 0;
          return (
            <ListRow
              key={c.id}
              tall
              leading={<IconTile icon={c.icon} />}
              label={c.name}
              description={count ? plural(count, 'entry', 'entries') : 'No entries yet'}
              trailing={<Icon name="edit" size={18} color="var(--faint)" />}
              onClick={() => setEditing({ category: c, type })}
            />
          );
        })}
      </Card>
      <EditCategorySheet target={editing} onClose={() => setEditing(null)} />
    </Screen>
  );
}
