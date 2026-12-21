// Keeps every picture and the wristband video in memory, so moving between screens never
// reloads or redraws them.
//
// 1. Pictures the first screens need are fetched and decoded immediately.
// 2. Everything else waits until the welcome screen is on screen, then loads in the background.
// 3. The video is downloaded once into memory and played from there.
// 4. sw.js caches all of it, so the next visit opens instantly and works offline.

(() => {
  const FIRST = [
    "assets/favicon.svg",
    "assets/img/tawaf.svg",
    "assets/img/saee.svg",
    "assets/img/ornament-8.svg",
    "assets/img/ornament-6.svg",
    ...["SA", "GB", "PK", "FR", "ID", "MY", "TR", "BD"].map((f) => `assets/flags/${f}.svg`),
  ];
  const LATER = [
    "assets/pay/mada.webp",
    "assets/pay/visa.svg",
    "assets/pay/apple-pay.svg",
    "assets/video/wristband-poster.jpg",
  ];
  const VIDEO = "assets/video/wristband.mp4";

  // Holding the decoded Image objects keeps them in memory for the whole session.
  const held = [];
  const load = (src) => {
    const img = new Image();
    img.decoding = "async";
    img.src = src;
    if (img.decode) img.decode().catch(() => {});
    held.push(img);
  };

  window.ASSETS = { video: VIDEO };

  FIRST.forEach(load);

  const later = () => {
    LATER.forEach(load);
    fetch(VIDEO)
      .then((r) => (r.ok ? r.blob() : Promise.reject(r.status)))
      .then((blob) => { window.ASSETS.video = URL.createObjectURL(blob); })
      .catch(() => {}); // the file URL still works if this fails
  };
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 600));
  window.addEventListener("load", () => idle(later, { timeout: 2000 }));

  // Only on the published site (https); add ?sw=1 to try it on localhost.
  if ("serviceWorker" in navigator && (location.protocol === "https:" || new URLSearchParams(location.search).has("sw"))) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();
