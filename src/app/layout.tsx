import '@fontsource-variable/nunito';
import '@/styles/globals.css';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { AppGate } from '@/features/shell/AppGate';
import { ServiceWorkerRegistrar } from '@/components/layout/ServiceWorkerRegistrar';
import { APP, APP_ICONS } from '@/config/app';
import { AppProviders } from '@/state/AppProviders';
import { THEME_BOOT_SCRIPT, THEME_COLORS } from '@/state/theme/theme';

export const metadata: Metadata = {
  title: APP.name,
  description: APP.description,
  applicationName: APP.name,
  appleWebApp: { capable: true, title: APP.shortName, statusBarStyle: 'default' },
  icons: {
    icon: [{ url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }],
    apple: APP_ICONS.appleTouch.light,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover',
  // A single tag; the theme scripts keep it in step with the in-app theme choice.
  themeColor: THEME_COLORS.light,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Runs before paint so a saved dark theme never flashes light. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
      </head>
      <body>
        <AppProviders>
          <AppGate>{children}</AppGate>
        </AppProviders>
        <ServiceWorkerRegistrar />
      </body>
    </html>
  );
}
