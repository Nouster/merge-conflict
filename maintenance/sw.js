// Remplace le service worker du jeu pendant la maintenance : les joueurs qui ont le jeu en cache voient aussi la page.
// La progression (localStorage) n'est pas touchée.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      await Promise.all((await caches.keys()).filter((k) => k.startsWith("mc-prod-")).map((k) => caches.delete(k)));
      await self.clients.claim();
      for (const c of await self.clients.matchAll({ type: "window" })) c.navigate(c.url).catch(() => {});
      await self.registration.unregister();
    })(),
  );
});
