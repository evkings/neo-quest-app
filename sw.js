const cacheName = 'neo-quest-02dc2e9fa12f0ff7';
const files = ["./assets/index-DDNXa3NJ.js","./assets/index-DxmVkyRx.css","./assets/skate-game-Dn_1VwyP.js","./icon-180.png","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest"];
const shell = new URL('./index.html', self.registration.scope).href;
self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(files)));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('neo-quest-') && key !== cacheName)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    if (request.mode === 'navigate') return (await cache.match(shell)) ?? fetch(request);
    return (await cache.match(request)) ?? fetch(request);
  })());
});
