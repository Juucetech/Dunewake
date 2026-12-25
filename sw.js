// Keeps a copy of the game on the device so it opens with no internet.
// Online: fetch the newest version and save it. Offline: use the saved copy.
const BOX = 'dunewake';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(BOX).then(c => c.add(new Request('./', { cache: 'reload' }))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(
    fetch(e.request)
      .then(r => { if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(BOX).then(c => c.put('./', copy))); } return r; })
      .catch(() => caches.match('./'))
  );
});
