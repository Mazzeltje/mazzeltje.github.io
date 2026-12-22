// Service worker van de sponsorshow: eerst internet, anders de laatst geladen versie, zodat de show ook zonder wifi start.
const C='sponsorshow-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','logo.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.search&&e.request.mode!=='navigate')return;
  e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
