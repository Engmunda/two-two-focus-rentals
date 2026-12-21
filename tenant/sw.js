// Keeps the app shell available so it opens quickly and can be installed. Rent records always load live from Google.
const CACHE = 'ttf-tenant-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png?v=1', './icons/icon-512.png?v=1', './icons/apple-touch-icon.png?v=1'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ttf-tenant-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin || !url.pathname.startsWith('/two-two-focus-rentals/tenant/')) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, {ignoreSearch: true}).then(m => m || caches.match('./index.html'))));
});
