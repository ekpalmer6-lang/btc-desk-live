// Pass-through service worker: never caches, so data is always live. Present so browsers treat the app as installable.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
