self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Always try the network for page navigations so visitors do not keep seeing
// an older HTML version cached by the browser. Fingerprinted assets keep their
// normal browser caching.
self.addEventListener("fetch", (event) => {
  if (event.request.mode !== "navigate") return;

  event.respondWith(
    fetch(event.request, { cache: "no-store" }).catch(() =>
      fetch(event.request).catch(() => Response.error())
    )
  );
});
