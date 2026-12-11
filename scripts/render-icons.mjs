/**
 * Renders the PNG app icons in public/icons from the SVG sources in assets/icon.
 * Run after editing an icon: `npm run icons`.
 */
import { readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const ICONS = [
  { source: 'icon-light.svg', output: 'apple-touch-icon.png', size: 180 },
  { source: 'icon-dark.svg', output: 'apple-touch-icon-dark.png', size: 180 },
  { source: 'icon-light.svg', output: 'icon-192.png', size: 192 },
  { source: 'icon-light.svg', output: 'icon-512.png', size: 512 },
  { source: 'icon-maskable.svg', output: 'icon-512-maskable.png', size: 512 },
];

const browser = await chromium.launch();
const page = await browser.newPage();
for (const { source, output, size } of ICONS) {
  const svg = await readFile(new URL(`../assets/icon/${source}`, import.meta.url));
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(
    `<body style="margin:0"><img src="data:image/svg+xml;base64,${svg.toString('base64')}" width="${size}" height="${size}" style="display:block"></body>`,
  );
  await page.locator('img').evaluate((img) => img.decode());
  await page.screenshot({ path: new URL(`../public/icons/${output}`, import.meta.url).pathname });
  console.log(`public/icons/${output} (${size}px)`);
}
await browser.close();
