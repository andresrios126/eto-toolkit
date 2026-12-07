// Service worker de ECO 10 · Guía ETO: guarda toda la app para usarla sin internet.
// Al cambiar cualquier archivo, sube CACHE_VERSION.
const CACHE_VERSION = 'eco10-guia-v1.1.0';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/app.css',
  './js/app.js',
  './js/data/ship.js',
  './js/data/sys-power.js',
  './js/data/sys-prop.js',
  './js/data/sys-other.js',
  './js/data/diagrams.js',
  './js/data/reference.js',
  './js/data/tests.js',
  './js/data/sensors.js',
  './js/data/symbols.js',
  './js/data/wiring.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(ASSETS.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('eco10-') && k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.open(CACHE_VERSION).then((cache) => cache.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res.ok && new URL(req.url).pathname.includes('/eco10/')) cache.put(req, res.clone());
        return res;
      }).catch(() => (req.mode === 'navigate' ? cache.match('./index.html') : Response.error()));
    }))
  );
});
