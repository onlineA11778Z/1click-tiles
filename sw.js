// 1Click Tiles — service worker
// Only makes the app installable and loads the shell instantly. It never
// caches calls to your Google Apps Script backend (script.google.com), so
// quotes, products and staff data always come straight from the live Sheet.
// The app shell (this file's list) is served network-first: whenever a
// phone is online it always fetches the newest index.html first and only
// falls back to the cached copy if the network request fails — so a new
// deploy reaches every phone on its next load, not after some cache delay.

const CACHE_VERSION = 'v23';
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

function dropOldCaches() {
  lastSweep = Date.now();
  return caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
  );
}

// The worker being replaced goes on serving the sub-resources of the page that
// was already loading, and every one of those writes its own cache back — so a
// single sweep at activation cannot be the last word. Sweeping again now and
// then, while the app is being used, costs one key listing a minute and leaves
// nothing behind.
let lastSweep = 0;
const SWEEP_EVERY_MS = 30000;
function sweepIfDue() {
  if (Date.now() - lastSweep < SWEEP_EVERY_MS) return;
  dropOldCaches().catch(() => {});
}

self.addEventListener('activate', (event) => {
  event.waitUntil(
    dropOldCaches()
      .then(() => self.clients.claim())
      // The worker being replaced may still be finishing writes into its own
      // cache as this one clears up, which puts the old one back. Sweep once
      // more when everything has settled.
      .then(() => new Promise((r) => setTimeout(r, 3000)))
      .then(dropOldCaches)
      .catch(() => {})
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
        sweepIfDue();
        return res;
      })
      // Offline: answer only from THIS version's cache. A bare caches.match()
      // searches every cache the origin holds, and a cache left behind by the
      // previous worker (its dying fetch handler can write one back moments
      // after the new worker cleared it) would serve the old app shell.
      .catch(() => caches.open(CACHE_NAME).then((cache) =>
        cache.match(req).then((cached) => cached || cache.match('./index.html'))))
  );
});
