/*
 * Kanba Service Worker
 * Network-first for same-origin GET requests, with offline fallback.
 * A newly activated worker reloads open tabs so deployed changes appear
 * without requiring users to close and reopen the site.
 */
const CACHE_VERSION = "kanba-auto-refresh-20261222";
const OFFLINE_CACHE = `${CACHE_VERSION}-offline`;

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(OFFLINE_CACHE);
    try {
      const response = await fetch("/", { cache: "reload" });
      if (response.ok) await cache.put("/", response);
    } catch {}
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((key) => key.startsWith("kanba-") && key !== OFFLINE_CACHE)
      .map((key) => caches.delete(key)));

    await self.clients.claim();

    // Reload every open same-origin tab after a new worker takes control.
    const clients = await self.clients.matchAll({
      type: "window",
      includeUncontrolled: true
    });

    await Promise.all(clients.map((client) => {
      if (client.url.startsWith(self.location.origin)) {
        return client.navigate(client.url).catch(() => undefined);
      }
      return undefined;
    }));
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(OFFLINE_CACHE);

    try {
      const response = await fetch(request, { cache: "no-store" });
      if (response && response.ok && response.type === "basic") {
        await cache.put(request, response.clone());
      }
      return response;
    } catch {
      const cached = await cache.match(request);
      if (cached) return cached;

      if (request.mode === "navigate") {
        const home = await cache.match("/");
        if (home) return home;
      }

      return new Response("غير متصل بالإنترنت. تحقق من الاتصال ثم أعد المحاولة.", {
        status: 503,
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    }
  })());
});
