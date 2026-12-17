const CACHE_NAME = "mmdl-shell-v7";
const APP_FILES = [
  "./",
  "./index.html",
  "./services.html",
  "./portfolio.html",
  "./pricing.html",
  "./about.html",
  "./contact.html",
  "./login.html",
  "./register.html",
  "./css/style.css",
  "./js/script.js",
  "./js/supabase-config.js",
  "./js/auth.js",
  "./js/account-nav.js",
  "./manifest.webmanifest",
  "./assets/mmdl-icon.svg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      const network = fetch(event.request).then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return response;
      }).catch(() => cached || caches.match("./index.html"));

      return cached || network;
    })
  );
});
