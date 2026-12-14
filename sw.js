// Chess Game Review moved to OpenShark (https://pd302423.github.io/openshark/).
// Browsers that installed the old app keep its offline helper and copy. When they next open it, they
// fetch this file instead: it removes the old copy, sends open pages to the new address, and removes itself.
// Your saved games are not touched: they belong to the site, and OpenShark finds them.
const NEW = 'https://pd302423.github.io/openshark/';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('cgr-')) await caches.delete(k);
  await self.clients.claim();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(NEW + new URL(c.url).hash).catch(() => {});
  await self.registration.unregister();
})()));
