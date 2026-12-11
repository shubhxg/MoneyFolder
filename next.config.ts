import type { NextConfig } from 'next';

/**
 * Money Folders is a fully client-side PWA: all data lives in the browser's
 * IndexedDB, so the app is exported as static files and needs no server.
 */
const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
  images: { unoptimized: true },
};

export default nextConfig;
