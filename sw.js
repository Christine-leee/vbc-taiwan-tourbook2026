/* VBC Taiwan Tour 2026 — offline support
   When you update index.html, change the version below so phones fetch the new copy. */
const CACHE = 'vbc-taiwan-v15';
const FILES = [
  './',
  './index.html',
  './menu.html',
  './images/miaobei.jpg',
  './images/nch.jpg','./images/liberty.jpg',
  './images/hsinchu.jpg',
  './images/hotel.jpg',
  './images/sign.jpg',
  './images/near/odie.jpg',
  './images/near/bigcity.jpg',
  './images/near/moat.jpg',
  './images/near/eastgate.jpg',
  './images/near/temple.jpg',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  // Pages: try the network first (to get updates), fall back to the saved copy offline.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res; })
        .catch(() => caches.match(req, { ignoreSearch: true })
          .then(hit => hit || caches.match('./index.html')))
    );
    return;
  }

  // Everything else: saved copy first, network as backup.
  event.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
