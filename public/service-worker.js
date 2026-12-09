/* eslint-disable no-restricted-globals */
// Kill switch for the Workbox service worker that older Create React App
// builds registered at this URL. Browsers re-fetch this script when they check
// for updates, so the old worker is replaced by this one, which clears its
// caches, unregisters itself and reloads open tabs from the network.
// Keep this file deployed (served with Cache-Control: no-cache) until existing
// users have had time to visit the site again.

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
      await self.registration.unregister();
      const clients = await self.clients.matchAll({ type: 'window' });
      clients.forEach((client) => client.navigate(client.url));
    })()
  );
});
