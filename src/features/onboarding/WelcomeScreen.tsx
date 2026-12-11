import { Icon } from '@/components/icons/Icon';
import { Folder, FolderLabel } from '@/components/folder/Folder';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/ui/Screen';
import { Stack } from '@/components/ui/Stack';
import { ROUTES } from '@/config/routes';
import { currentMonthKey, monthName } from '@/lib/dates';
import styles from './Onboarding.module.css';

const FOLDER = { height: 150, tabWidth: '44%', radius: 18 } as const;

export function WelcomeScreen() {
  return (
    <Screen full className={styles.welcome}>
      <div className={styles.stack} aria-hidden="true">
        <div className={styles.stackBack}>
          <Folder color="sand" {...FOLDER} />
        </div>
        <div className={styles.stackMiddle}>
          <Folder color="sage" {...FOLDER} />
        </div>
        <div className={styles.stackFront}>
          <Folder color="blue" {...FOLDER}>
            <FolderLabel size={12}>{monthName(currentMonthKey())}</FolderLabel>
          </Folder>
        </div>
      </div>
      <Stack gap={10} align="center">
        <h1 className={styles.welcomeTitle}>
          Every month,
          <br />
          in its own folder
        </h1>
        <p className={styles.welcomeLead}>
          Note what comes in and what goes out. See where your money really goes.
        </p>
      </Stack>
      <div className={styles.welcomeActions}>
        <Button href={ROUTES.setup}>Get started</Button>
        <span className={styles.privacy}>
          <Icon name="lock" size={15} />
          Your data stays on this phone
        </span>
      </div>
    </Screen>
  );
}
