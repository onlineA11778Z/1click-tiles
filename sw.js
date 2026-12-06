// 1Click Tiles — service worker
// Only makes the app installable and loads the shell instantly. It never
// caches calls to your Google Apps Script backend (script.google.com), so
// quotes, products and staff data always come straight from the live Sheet.
// The app shell (this file's list) is served network-first: whenever a
// phone is online it always fetches the newest index.html first and only
// falls back to the cached copy if the network request fails — so a new
// deploy reaches every phone on its next load, not after some cache delay.

const CACHE_VERSION = 'v7';
const CACHE_NAME = `1click-tiles-${CACHE_VERSION}`;

const SHELL_FILES = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_FILES)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return; // never touch POSTs (writes to the Sheet)

  const url = new URL(req.url);

  // Never intercept the Apps Script API — always go straight to the network.
  if (url.hostname === 'script.google.com' || url.hostname === 'script.googleusercontent.com') {
    return;
  }

  // Only handle same-origin shell files; leave everything else alone.
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match('./index.html')))
  );
});
