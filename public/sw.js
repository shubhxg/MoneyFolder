/**
 * Offline support for Money Folders.
 *
 * - Pages: network first, so a new deploy shows up on the next launch; cached copy when offline.
 * - /_next/static: cache first. Next.js gives these files content-hashed names, so they never change.
 * - Anything else from this origin: network first with a cache fallback.
 *
 * Bump CACHE when this file's behaviour changes. Old caches (including v1's) are removed on activate.
 */
const CACHE = 'money-folders-v9';

const PAGES = [
  '/',
  '/welcome/',
  '/setup/',
  '/setup/stickers/',
  '/setup/garden/',
  '/month/',
  '/add/',
  '/entry/',
  '/search/',
  '/insights/',
  '/budgets/',
  '/settings/',
  '/categories/',
  '/export/',
  '/fd/',
  '/garden/',
];
const ASSETS = [
  '/manifest.webmanifest',
  '/icons/apple-touch-icon.png',
  '/icons/apple-touch-icon-dark.png',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll([...PAGES, ...ASSETS]))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

const putInCache = (request, response) => {
  if (response.ok) {
    const copy = response.clone();
    caches.open(CACHE).then((cache) => cache.put(request, copy));
  }
  return response;
};

const networkFirst = (request, fallback) =>
  fetch(request)
    .then((response) => putInCache(request, response))
    .catch(() => caches.match(request, { ignoreSearch: true }).then((cached) => cached || fallback()));

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request, () => caches.match('/')));
    return;
  }

  if (url.pathname.startsWith('/_next/static/')) {
    event.respondWith(
      caches
        .match(request)
        .then((cached) => cached || fetch(request).then((response) => putInCache(request, response))),
    );
    return;
  }

  event.respondWith(networkFirst(request, () => Response.error()));
});
