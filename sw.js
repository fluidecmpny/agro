// Service worker for the offline-durability probe.
// Cache-first on the app shell: once installed, the page must open with no network at all.

const CACHE = 'epreuve-v1';

// Relative URLs only — the probe is served from a GitHub Pages subpath, never a domain root.
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then((hit) => {
      if (hit) return hit;
      // Network is only a fallback. A failure here must not blank the page:
      // serve the cached shell so the probe still reports its own state offline.
      return fetch(e.request).catch(() => caches.match('./index.html'));
    })
  );
});
