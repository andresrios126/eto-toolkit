// Service worker de Canto Pro: caché para usar la app sin internet.
// Al cambiar cualquier archivo, sube CACHE_VERSION.
const CACHE_VERSION = 'canto-pro-v1.0.0';

const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/styles.css',
  './js/app.js',
  './js/ui.js',
  './js/store.js',
  './js/audio.js',
  './js/data/course.js',
  './js/data/exercises.js',
  './js/data/voices.js',
  './js/modules/course.js',
  './js/modules/exercises.js',
  './js/modules/tuner.js',
  './js/modules/ear.js',
  './js/modules/range.js',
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
      // Solo borra cachés viejas de Canto Pro (no las de ETO Toolkit, que comparte el dominio).
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('canto-pro-') && k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.match(req, { ignoreSearch: true, cacheName: CACHE_VERSION }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => (req.mode === 'navigate' ? caches.match('./index.html', { cacheName: CACHE_VERSION }) : Response.error()));
    })
  );
});
