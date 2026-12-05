/* Sam Tech Builds — minimal service worker.
   Purpose: installability + a friendly offline page. Deliberately NOT a cache of the site:
   pages always come from the network (so deploys show up immediately), and nothing
   from forms, functions or third parties is ever cached. */
const CACHE = "stb-offline-v1";
const OFFLINE = ["/offline.html", "/style.css", "/ux.css", "/assets/logo-96.png", "/assets/fonts/inter-latin-400-normal.woff2", "/assets/fonts/sora-latin-700-normal.woff2"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(OFFLINE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  // Only page navigations (GET) get the offline fallback. Everything else: browser default.
  if (req.method !== "GET" || req.mode !== "navigate") return;
  e.respondWith(fetch(req).catch(() => caches.match("/offline.html")));
});
