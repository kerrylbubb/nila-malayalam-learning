const CACHE_NAME = "nila-static-v51";
const CACHE_PREFIX = "nila-static-";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./audio-manifest.js",
  "./script-audio-manifest.js",
  "./app.js",
  "./manifest.json",
  "./icon.svg",
  "./stroke-guide-data.json",
  "./THIRD-PARTY-NOTICES.txt",
  "./CC-BY-SA-4.0.txt",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map((key) => caches.delete(key)),
    )),
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET" || new URL(event.request.url).origin !== self.location.origin) return;
  const url = new URL(event.request.url);
  const refreshOnVisit = event.request.mode === "navigate"
    || ["/index.html", "/styles.css", "/app.js", "/audio-manifest.js", "/script-audio-manifest.js"]
      .some((path) => url.pathname.endsWith(path));
  if (refreshOnVisit) {
    event.respondWith(
      fetch(event.request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      }).catch(() => caches.match(event.request)),
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => {
      if (!response || !response.ok) return response;
      const copy = response.clone();
      caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
      return response;
    })),
  );
});
