/** App identity, shared by metadata, the web manifest and the settings footer. */
export const APP = {
  name: 'Money Folders',
  shortName: 'Money',
  description: 'A simple monthly expense tracker. Every month in its own folder.',
  version: '2.0',
} as const;

/** Home-screen icons. Rendered from assets/icon by `npm run icons`. */
export const APP_ICONS = {
  appleTouch: { light: '/icons/apple-touch-icon.png', dark: '/icons/apple-touch-icon-dark.png' },
} as const;
