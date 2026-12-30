// Offline cache for the kiosk. Everything the kiosk uses is stored on the first visit;
// after that it opens from the cache instantly and keeps working without internet.
// Files are refreshed in the background on every visit; change VERSION to drop the whole cache.

const VERSION = "hajj-kiosk-v10";
const FILES = [
  "./",
  "index.html",
  "assets/css/styles.css",
  "assets/js/assets.js",
  "assets/js/i18n.js",
  "assets/js/data.js",
  "assets/js/icons.js",
  "assets/js/art.js",
  "assets/js/app.js",
  "assets/favicon.svg",
  "assets/img/tawaf.svg",
  "assets/img/saee.svg",
  "assets/img/ornament-8.svg",
  "assets/img/ornament-6.svg",
  "assets/pay/mada.webp",
  "assets/pay/visa.svg",
  "assets/pay/apple-pay.svg",
  "assets/video/wristband.mp4",
  "assets/video/wristband-poster.jpg",
  ...["SA", "GB", "PK", "FR", "ID", "MY", "TR", "BD"].map((f) => `assets/flags/${f}.svg`),
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Serve the cached copy at once and refresh it in the background, so the kiosk is instant
// and still picks up a new version of the site on its next load.
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  const isFont = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (url.origin !== location.origin && !isFont) return;
  if (e.request.headers.has("range")) return; // let the browser stream video ranges itself

  e.respondWith(
    caches.open(VERSION).then(async (cache) => {
      const hit = await cache.match(e.request, { ignoreSearch: url.origin === location.origin });
      const refresh = fetch(e.request)
        .then((res) => { if (res.ok || res.type === "opaque") cache.put(e.request, res.clone()); return res; })
        .catch(() => hit);
      return hit || refresh;
    })
  );
});
