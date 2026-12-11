import { Folder, FolderLabel } from '@/components/folder/Folder';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Row } from '@/components/ui/Stack';
import { ROUTES } from '@/config/routes';
import { currentMonthKey, monthName } from '@/lib/dates';
import styles from './Home.module.css';

/** First-run Home: no entries yet. */
export function HomeEmpty() {
  const month = monthName(currentMonthKey());
  return (
    <EmptyState
      grow
      art={
        <div className={styles.emptyFolder} aria-hidden="true">
          <Folder color="stone" height={130} tabWidth="44%" radius={18}>
            <FolderLabel size={12}>{month}</FolderLabel>
          </Folder>
        </div>
      }
      title="No months yet"
      body={`Add your first entry and ${month} gets its own folder. Every new month starts one automatically.`}
      action={
        <Row gap={10}>
          <Button href={ROUTES.add()} block={false}>
            Add first entry
          </Button>
          <Button href={ROUTES.settings} variant="secondary" block={false}>
            Import CSV
          </Button>
        </Row>
      }
    />
  );
}
