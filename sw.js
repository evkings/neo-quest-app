const cacheName = 'neo-quest-db069679d1cf8462';
const files = ["./assets/index-7gBGbKbt.css","./assets/index-D-ijOcme.js","./assets/park-scene-BmItmj6L.js","./assets/skate-game-Bpuj9uLF.css","./assets/skate-game-CDPxk8W0.js","./gear/aero-rise.webp","./gear/afterhours.webp","./gear/alley-jacket.webp","./gear/alley-t.webp","./gear/amber-roll.webp","./gear/apricot-mark.webp","./gear/bank-run.webp","./gear/bank-tee.webp","./gear/bankside-pads.webp","./gear/berry-roll.webp","./gear/black-grit.webp","./gear/blank-tee.webp","./gear/bluebolt-roll.webp","./gear/bowl-armour.webp","./gear/carbon-lock.webp","./gear/chalk-110.webp","./gear/chalk-wake.webp","./gear/cold-spark.webp","./gear/crossbrace.webp","./gear/crosscut.webp","./gear/curb-cap.webp","./gear/curb-cut.webp","./gear/curb-guards.webp","./gear/curb-slick.webp","./gear/cutback-shorts.webp","./gear/deckside-audio.webp","./gear/double-bolt.webp","./gear/embankment.webp","./gear/first-hi.webp","./gear/glowline.webp","./gear/golden-hour.webp","./gear/ice-mark.webp","./gear/ion-gauntlets.webp","./gear/knurl-pegs.webp","./gear/lagoon-roll.webp","./gear/ledge-cargos.webp","./gear/legend-hoodie.webp","./gear/lime-pop.webp","./gear/line-joggers.webp","./gear/link-chain.webp","./gear/mint-core.webp","./gear/mint-mark.webp","./gear/neon-stencil.webp","./gear/night-shift.webp","./gear/night-visor.webp","./gear/nova-pegs.webp","./gear/park-pads.webp","./gear/park-shell.webp","./gear/pavement-chinos.webp","./gear/peach-roll.webp","./gear/pink-slip.webp","./gear/pit-gloves.webp","./gear/pivot-mid.webp","./gear/plum-grit.webp","./gear/prism-core.webp","./gear/prism-lock.webp","./gear/push-low.webp","./gear/rail-decal.webp","./gear/rail-shell.webp","./gear/sidewall-hi.webp","./gear/slate-line.webp","./gear/split-grips.webp","./gear/star-mark.webp","./gear/street-alloy.webp","./gear/street-pegs.webp","./gear/street-t.webp","./gear/sunken-gold.webp","./gear/switch-gloves.webp","./gear/switch-hoodie.webp","./gear/tideline-deck.webp","./gear/tideline-hoodie.webp","./gear/triple-lock.webp","./gear/tuck-beanie.webp","./gear/violet-static.webp","./icon-180.png","./icon-192.png","./icon-512.png","./index.html","./layers/head/bare.webp","./layers/head/curb-cap.webp","./layers/head/night-visor.webp","./layers/head/park-shell.webp","./layers/head/rail-shell.webp","./layers/head/tuck-beanie.webp","./layers/shoes/bare.webp","./layers/shoes/first-hi.webp","./layers/shoes/night-shift.webp","./layers/shoes/pivot-mid.webp","./layers/shoes/push-low.webp","./layers/shoes/sidewall-hi.webp","./layers/top/afterhours.webp","./layers/top/alley-jacket.webp","./layers/top/bank-tee.webp","./layers/top/bare.webp","./layers/top/blank-tee.webp","./layers/top/legend-hoodie.webp","./layers/top/switch-hoodie.webp","./layers/top/tideline-hoodie.webp","./manifest.webmanifest","./rider/beanie-hoodie-idx.png","./rider/beanie-hoodie.webp","./rider/beanie-tee-idx.png","./rider/beanie-tee.webp","./rider/cap-hoodie-idx.png","./rider/cap-hoodie.webp","./rider/cap-tee-idx.png","./rider/cap-tee.webp","./rider/helmet-hoodie-idx.png","./rider/helmet-hoodie.webp","./rider/helmet-tee-idx.png","./rider/helmet-tee.webp"];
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
