/* Bead 3 — service worker (enables PWA install + offline support). */
const CACHE_NAME = 'bead3-cache-v2';
const CORE_ASSETS = [
  './',
  './index.html',
  './about.html',
  './privacy.html',
  './404.html',
  './manifest.json',
  './site.webmanifest',
  './favicon.png',
  './favicon-32.png',
  './favicon-192.png',
  './apple-touch-icon.png',
  './og-image.png',
  './images/bead3-board.png',
  './images/bead3-vs-ai.png',
  './images/bead3-vs-friend.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).catch(() => caches.match('./index.html')));
    return;
  }
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request)));
});
