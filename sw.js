// Keeps a copy of the game on the device so it opens with no internet.
// Online: fetch the newest version and save it. Offline: use the saved copy.
const BOX = 'dunewake';
// "no-cache" = always ask the website if there is a newer file. Without it, the phone
// may reuse what it downloaded up to 10 minutes ago, because GitHub tells it to.
const newest = url => fetch(new Request(url, { cache: 'no-cache' }));

self.addEventListener('install', e => {
  e.waitUntil(newest('./').then(r => caches.open(BOX).then(c => c.put('./', r))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(
    newest(e.request.url)
      .then(r => { if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(BOX).then(c => c.put('./', copy))); } return r; })
      .catch(() => caches.match('./'))
  );
});
