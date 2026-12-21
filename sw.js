const CACHE_VERSION = "kanba-v52";
const IMAGE_CACHE = "kanba-images-v52";
const STATIC_CACHE = "kanba-static-v52";

// صفحات الموقع الأساسية وملفات التطبيقات المشتركة.
const STATIC_ASSETS = [
  "/",
  "/index.html",
  "/ccr.html",
  "/ff.html",
  "/fflex.html",
  "/jm.html",
  "/md.html",
  "/qr.html",
  "/r.html",
  "/v.html",
  "/videos.html",

  "/aug/",
  "/aug/index.html",
  "/aug/app.js",
  "/aug/style.css",

  "/ffmt5/",
  "/ffmt5/index.html",
  "/ffmt5/ffmt5.html",
  "/ffmt5/app.js",
  "/ffmt5/style.css",
  "/ffmt5/theme.css",
  "/ffmt5/favicon.svg",
  "/ffmt5/assets/icons.svg",

  "/funded/",
  "/funded/index.html",
  "/funded/script.js",
  "/funded/style.css",

  "/pvt/",
  "/pvt/index.html",
  "/pvt/script.js",
  "/pvt/styles.css",

  "/css/ccr.css",
  "/css/kanba.css",
  "/css/qr.css",
  "/css/site-ui.css",

  "/js/ccr.js",
  "/js/common.js",
  "/js/kanba.js",
  "/js/nav.js",
  "/js/qr-app.js",
  "/js/scan.js",
  "/js/write.js",
  "/js/footer.json",

  "/sw.js",
];

// أنواع الملفات الثابتة التي تُخزّن تلقائيًا عند أول طلب.
const STATIC_EXTENSIONS = [
  ".html",
  ".css",
  ".js",
  ".json",
  ".csv",
  ".md",
  ".svg",
  ".txt",
  ".xml",
  ".webmanifest",
  ".woff",
  ".woff2",
  ".ttf",
  ".ico",
];

// INSTALL: تجهيز الصفحات الأساسية دون فشل التثبيت بسبب ملف غير متاح.
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then(async (cache) => {
      await Promise.allSettled(
        STATIC_ASSETS.map((url) => cache.add(new Request(url, { cache: "reload" })))
      );
    })
  );

  self.skipWaiting();
});

// ACTIVATE: حذف كل إصدارات الكاش السابقة.
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const activeCaches = [CACHE_VERSION, IMAGE_CACHE, STATIC_CACHE];
      const keys = await caches.keys();

      await Promise.all(
        keys
          .filter((key) => !activeCaches.includes(key))
          .map((key) => caches.delete(key))
      );

      await self.clients.claim();
    })()
  );
});

// FETCH
self.addEventListener("fetch", (event) => {
  const req = event.request;

  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // الصور: كاش أولًا، ثم تحميل وتخزين عند عدم وجودها.
  const isImage =
    req.destination === "image" ||
    url.pathname.startsWith("/images/");

  if (isImage) {
    event.respondWith(
      caches.open(IMAGE_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;

        const response = await fetch(req);
        if (response.ok || response.type === "opaque") {
          await cache.put(req, response.clone());
        }
        return response;
      })
    );
    return;
  }

  // صفحات وملفات الموقع الثابتة، بما فيها JSON وCSV وملفات البيانات.
  const extension = url.pathname.match(/\.[^./]+$/)?.[0]?.toLowerCase();
  const isStatic =
    STATIC_ASSETS.includes(url.pathname) ||
    STATIC_EXTENSIONS.includes(extension);

  if (isStatic) {
    event.respondWith(
      caches.open(STATIC_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;

        const response = await fetch(req);
        if (response.ok || response.type === "opaque") {
          await cache.put(req, response.clone());
        }
        return response;
      })
    );
    return;
  }

  // بقية الطلبات: اتصال مباشر مع الرجوع للكاش عند انقطاع الشبكة.
  event.respondWith(
    fetch(req).catch(() => caches.match(req))
  );
});
