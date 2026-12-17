const CACHE_NAME = "mmdl-shell-v4";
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
  "./manifest.webmanifest",
  "./assets/mmdl-icon.svg"
];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES)));
  self.skipWaiting();
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET" || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    const copy = response.clone();
    caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
    return response;
  }).catch(() => caches.match("./index.html"))));
});