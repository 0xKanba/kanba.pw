/*
 * Kanba Service Worker
 * Network-first for every same-origin GET request:
 * always prefer the latest deployed file, use cache only when offline.
 */
const CACHE_VERSION = "kanba-cad0f4b75ef8";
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
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Do not intercept third-party APIs, CDNs, embeds, or external resources.
  if (url.origin !== self.location.origin) return;

  // Never cache navigation responses as the primary source. This makes every
  // page (including newly added/renamed routes) receive the latest server copy.
  event.respondWith((async () => {
    const cache = await caches.open(OFFLINE_CACHE);

    try {
      const response = await fetch(request, { cache: "no-store" });
      if (response && response.ok && response.type === "basic") {
        // Cache successful same-origin GET responses as an offline fallback.
        await cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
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
