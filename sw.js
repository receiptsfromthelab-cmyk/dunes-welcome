// Saves a copy of the page so it still opens with no signal. Online always gets the newest.
const C = 'dunes-v1';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.add('./'))); });
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const key = r.mode === 'navigate' ? './' : r;
  e.respondWith(fetch(r).then(x => { if (x.ok || x.type === 'opaque') { const y = x.clone(); caches.open(C).then(c => c.put(key, y)); } return x; }).catch(() => caches.match(key)));
});
