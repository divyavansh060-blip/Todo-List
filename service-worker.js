// Network first, so updates show at once. Saved copy is used when offline.
const CACHE = "todo-v1";
const FILES = ["./", "index.html", "signup.html", "forgot.html", "todo.html", "task.html", "show_plan.html",
  "admin&user.html", "user.html", "manifest.json", "icon.png", "icon-192.png"];
// Only the app's own files and public libraries are cached, never login requests
const HOSTS = [self.location.hostname, "www.gstatic.com", "fonts.googleapis.com", "fonts.gstatic.com",
  "cdn.jsdelivr.net", "cdnjs.cloudflare.com"];

self.addEventListener("install", event => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || !HOSTS.includes(new URL(request.url).hostname)) return;
  event.respondWith(
    fetch(request).then(response => {
      if (response.ok || response.type === "opaque") {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(request, copy));
      }
      return response;
    }).catch(() => caches.match(request).then(saved => saved || Response.error()))
  );
});
