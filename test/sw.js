// Service worker: altijd eerst het netwerk, zodat leden de nieuwste stand zien. Plus pushmeldingen (seintje + stipje op het icoon).
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // de pagina zelf altijd vers ophalen (niet uit de browsercache van GitHub, die tot 10 minuten oud kan zijn)
  const vers = e.request.mode === 'navigate' ? fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(e.request);
  e.respondWith(vers.catch(() => caches.match(e.request)));
});
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { titel: e.data && e.data.text() }; }
  e.waitUntil((async () => {
    await self.registration.showNotification(d.titel || "'t Mazzeltje", {
      body: d.tekst || '', tag: d.tag || undefined, data: { url: d.url || './' },
      icon: new URL('../icon-192.png', self.location).href, badge: new URL('../icon-192.png', self.location).href
    });
    // stipje/cijfer op het icoon waar het toestel dat kan (Windows, Mac, iPhone); Android doet dit zelf bij een melding
    try { const n = (await self.registration.getNotifications()).length; if (self.navigator.setAppBadge) await self.navigator.setAppBadge(n); } catch (x) {}
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL(e.notification.data && e.notification.data.url || './', self.registration.scope).href;
  e.waitUntil((async () => {
    const ws = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const w of ws) if (w.url.startsWith(self.registration.scope)) { await w.focus(); return w.navigate(url); }
    return self.clients.openWindow(url);
  })());
});
