import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import path from 'node:path';

/**
 * One user's journey through the whole app, in order. Each step builds on the data
 * left by the previous one, so the steps run serially on a single page.
 */
test.describe.configure({ mode: 'serial' });

const CSV = path.join(__dirname, 'fixtures', 'sample.csv');
const TODAY = new Date('2026-12-12T10:00:00');

let page: Page;

const toast = () => page.getByRole('status').filter({ hasNotText: /entries shown/ });
const pressKeys = async (keys: string, scope = page.locator('body')) => {
  for (const key of keys) await scope.getByRole('button', { name: key, exact: true }).click();
};

test.beforeAll(async ({ browser }) => {
  page = await browser.newPage();
  // Dates drive months, the garden and insights, so pin "today".
  await page.clock.setFixedTime(TODAY);
});

test.afterAll(async () => {
  await page.close();
});

test('onboarding', async () => {
  await page.goto('/');
  await page.waitForURL('**/welcome/');
  await page.getByRole('link', { name: 'Get started' }).click();
  await page.getByLabel('Your name').fill('Shubh');
  await page.getByLabel('Monthly spending budget').fill('25000');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { name: 'Make each folder yours' })).toBeVisible();
  await page.getByRole('link', { name: 'Next' }).click();
  await expect(page.getByText('Your daily limit: ₹806')).toBeVisible();
  await page.getByRole('button', { name: 'Start tracking' }).click();
  await expect(page.getByRole('heading', { name: 'Hi, Shubh' })).toBeVisible();
  await expect(page.getByText('No months yet')).toBeVisible();
});

test('CSV import, and re-importing adds nothing', async () => {
  await page.getByRole('link', { name: 'Settings' }).click();
  await page.locator('input[type=file]').setInputFiles(CSV);
  await expect(toast()).toContainText('Imported 11 entries');
  await page.locator('input[type=file]').setInputFiles(CSV);
  await expect(toast()).toContainText('Nothing imported');
});

test('home folders and stickers', async () => {
  await page.getByRole('link', { name: 'Months' }).click();
  await expect(page.getByRole('link', { name: /^November, 9 entries/ })).toBeVisible();

  await page.getByRole('button', { name: 'Add a sticker to November' }).click();
  await page.getByRole('button', { name: 'Cat', exact: true }).click();
  const cat = page.getByRole('button', { name: 'Cat sticker' });
  await expect(cat).toBeVisible();

  const box = (await cat.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x - 40, box.y - 30, { steps: 8 });
  await page.mouse.up();
  await expect(page).toHaveURL(/\/$/);

  await cat.click();
  await page.getByRole('button', { name: 'Remove Cat sticker' }).click();
  await expect(cat).toHaveCount(0);
  await page.getByRole('button', { name: 'Undo' }).click();
  await expect(cat).toBeVisible();

  await page.getByRole('button', { name: 'List view' }).click();
  await expect(page.locator('a[href="/month/?key=2026-10"]')).toBeVisible();
  await page.getByRole('button', { name: 'Grid view' }).click();
});

test('month filters live in the URL', async () => {
  await page.goto('/month/?key=2026-11');
  await expect(page.getByRole('heading', { name: 'November 2026' })).toBeVisible();
  const amounts = page.locator('main a[href^="/entry/"] > span:last-child');
  await expect(amounts.filter({ hasText: /^\+/ })).not.toHaveCount(0);

  await page.getByRole('button', { name: 'Out', exact: true }).click();
  await expect(page).toHaveURL(/type=out/);
  await expect(amounts.filter({ hasText: /^\+/ })).toHaveCount(0);

  await page.getByRole('button', { name: 'Filter' }).click();
  await page.getByRole('button', { name: 'Biggest amount' }).click();
  await page.getByRole('button', { name: 'Show entries' }).click();
  await expect(amounts.first()).toHaveText('−₹2,000');

  await page.reload();
  await expect(page.getByRole('button', { name: 'Out', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page.getByRole('button', { name: 'Filter' }).click();
  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(page).not.toHaveURL(/type=|sort=/);
});

test('add, edit, delete and undo an entry', async () => {
  await page.goto('/add/');
  await expect(page.getByRole('button', { name: 'Save' })).toBeDisabled();
  await pressKeys('420');
  await page.getByRole('button', { name: 'Café' }).first().click();
  await page.getByLabel('Note').fill('Test coffee');
  await page.getByRole('button', { name: 'Save −₹420' }).click();
  await page.waitForURL('**/month/?key=2026-12');
  await expect(toast()).toContainText('Entry saved');

  await page.getByRole('link', { name: /Test coffee/ }).click();
  await page.waitForURL('**/entry/?id=*');
  await expect(page.getByText('−₹420', { exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Edit entry' }).first().click();
  await page.waitForURL('**/add/?id=*');
  await page.getByRole('button', { name: 'Delete' }).click();
  await page.getByRole('button', { name: 'Delete' }).click();
  await pressKeys('5');
  await page.getByRole('button', { name: 'Save changes' }).click();
  await page.waitForURL('**/entry/?id=*');
  await expect(page.getByText('−₹45', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Delete entry' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Delete' }).click();
  await page.waitForURL('**/month/?key=2026-12');
  await expect(toast()).toContainText('Entry deleted');
  await page.getByRole('button', { name: 'Undo' }).click();
  await expect(page.getByRole('link', { name: /Test coffee/ })).toBeVisible();
});

test('search', async () => {
  await page.goto('/search/');
  await page.getByLabel('Search entries').fill('corner');
  await expect(page.getByText('2 results')).toBeVisible();
  await page.getByLabel('Search entries').fill('zzzz');
  await expect(page.getByText('No results for “zzzz”')).toBeVisible();
});

test('insights and budgets', async () => {
  await page.goto('/insights/');
  await expect(page.getByText('In vs out · 6 months')).toBeVisible();
  await page.getByRole('button', { name: /^November:/ }).click();
  await expect(page.getByText('Where it went · November')).toBeVisible();
  await page.getByRole('link', { name: 'Budgets' }).click();
  await page.getByRole('button', { name: 'Add a budget' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Café' }).click();
  await page.getByRole('textbox', { name: 'Café budget' }).fill('2000');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('₹45 of ₹2,000')).toBeVisible();
});

test('categories', async () => {
  await page.goto('/categories/');
  await page.getByRole('button', { name: 'New category' }).click();
  await page.getByLabel('Category name').fill('Gym');
  await page.getByRole('button', { name: 'Save' }).click();
  const gym = page.getByRole('button', { name: /^Gym/ });
  await expect(gym).toBeVisible();
  await gym.click();
  await page.getByRole('button', { name: 'Delete' }).click();
  await expect(gym).toHaveCount(0);
  await page.getByRole('button', { name: /^Café/ }).click();
  await expect(page.getByRole('button', { name: 'In use' })).toBeDisabled();
});

test('export', async () => {
  await page.goto('/export/');
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: /^Export \d+ entries/ }).click();
  const file = await (await download).path();
  const text = readFileSync(file, 'utf8');
  expect(text.split('\n')[0]).toBe('date,type,amount,category,note');
});

test('fixed deposit is kept apart from the months', async () => {
  await page.goto('/');
  await page.getByRole('link', { name: /Fixed deposit/ }).click();
  await page.waitForURL('**/fd/');
  await expect(page.getByText('No FD money yet')).toBeVisible();

  await page.getByRole('button', { name: 'Add money to FD' }).first().click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('button', { name: 'Add', exact: true })).toBeDisabled();
  await dialog.getByLabel('Amount').fill('85000');
  await dialog.getByLabel('Date').fill('2026-11-10');
  await dialog.getByLabel('Bank or FD name').fill('SBI 1 year');
  await dialog.getByRole('button', { name: 'Add ₹85,000' }).click();
  await expect(toast()).toContainText('₹85,000 added to FD');
  await expect(page.getByText('In your FD')).toBeVisible();
  await expect(page.getByRole('button', { name: /SBI 1 year/ })).toBeVisible();

  // It doesn't change November's money out.
  await page.goto('/month/?key=2026-11');
  await expect(page.getByText('−₹3,271', { exact: true })).toBeVisible();

  // Home shows the running total; a mistaken deposit can be removed and restored.
  await page.goto('/');
  await expect(page.getByRole('link', { name: /Fixed deposit.*₹85,000/ })).toBeVisible();
  await page.goto('/fd/');
  await page.getByRole('button', { name: /SBI 1 year/ }).click();
  await page.getByRole('button', { name: 'Remove this deposit' }).click();
  await expect(page.getByText('No FD money yet')).toBeVisible();
  await page.getByRole('button', { name: 'Undo' }).click();
  await expect(page.getByRole('button', { name: /SBI 1 year/ })).toBeVisible();
});

test('export includes FD deposits and re-importing them adds nothing', async () => {
  await page.goto('/export/');
  await page.getByRole('radio', { name: /^Everything/ }).click();
  await expect(page.getByRole('switch', { name: /Include FD deposits/ })).toHaveAttribute(
    'aria-checked',
    'true',
  );
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: /^Export \d+ entries \+ 1 FD deposit$/ }).click();
  const file = await (await download).path();
  expect(readFileSync(file, 'utf8')).toContain('2026-11-10,fd,85000.00,Fixed deposit,SBI 1 year');

  await page.getByRole('switch', { name: /Include FD deposits/ }).click();
  await expect(page.getByRole('button', { name: /^Export \d+ entries$/ })).toBeVisible();

  await page.goto('/settings/');
  await page.locator('input[type=file]').setInputFiles(file);
  await expect(toast()).toContainText('Nothing imported');
});

test('garden', async () => {
  await page.goto('/garden/?month=2026-11');
  await expect(page.getByRole('button', { name: '3: Sunflower, 3-day streak' })).toBeVisible();
  await expect(page.getByRole('button', { name: '4: wilted, over the daily limit' })).toBeVisible();
  await expect(page.getByRole('button', { name: '8: Lavender, 4-day streak' })).toBeVisible();
  await expect(page.locator('main')).toContainText(/7\s*Flowers bloomed/);
  await expect(page.locator('main')).toContainText(/4 days\s*Best streak/);
  await page.getByRole('button', { name: '8: Lavender, 4-day streak' }).click();
  await expect(page.getByRole('heading', { name: 'Lavender bloomed' })).toBeVisible();
});

test('dark theme survives a reload without flashing', async () => {
  await page.goto('/settings/');
  await page.getByRole('button', { name: /^Theme/ }).click();
  await page.getByRole('radio', { name: /^Dark/ }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload({ waitUntil: 'commit' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('PIN lock', async () => {
  await page.goto('/settings/');
  await page.getByRole('switch', { name: 'PIN lock' }).click();
  const dialog = page.getByRole('dialog');
  await pressKeys('1357', dialog);
  await expect(dialog.getByText('Enter it again to confirm')).toBeVisible();
  await pressKeys('1357', dialog);
  await expect(toast()).toContainText('PIN lock is on');

  await page.reload();
  await expect(page.getByText('Enter your PIN')).toBeVisible();
  await pressKeys('1111');
  // A wrong PIN shakes, then clears; keys are ignored until it does.
  await expect(page.getByRole('img', { name: '0 of 4 digits entered' })).toBeVisible();
  await expect(page.getByText('Enter your PIN')).toBeVisible();
  await pressKeys('1357');
  await expect(page.getByRole('heading', { name: 'Settings' })).toBeVisible();
  await page.getByRole('switch', { name: 'PIN lock' }).click();
});

test('broken links show a friendly page', async () => {
  await page.goto('/entry/?id=missing');
  await expect(page.getByText('Entry not found')).toBeVisible();
  await page.goto('/month/?key=nope');
  await expect(page.getByText('Month not found')).toBeVisible();
});

test('delete all data returns to the welcome screen', async () => {
  await page.goto('/settings/');
  await page.getByRole('button', { name: 'Delete all data' }).click();
  await page.getByRole('button', { name: 'Delete everything' }).click();
  await page.waitForURL('**/welcome/');
});
