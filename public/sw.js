const CACHE_NAME = "offline-cache-v1";

const ASSETS = [
    "/",
    "/favicon.ico",
];

self.addEventListener("install", (event) => {

    event.waitUntil(

        caches.open(CACHE_NAME).then((cache) => {

            return cache.addAll(ASSETS);

        })

    );

});


self.addEventListener("activate", (event) => {
    console.log("Service Worker Activated");
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request, {
      ignoreSearch: true,
    }).then((cachedResponse) => {
      if (cachedResponse) {
        console.log("Serving from cache:", event.request.url);
        return cachedResponse;
      }

      return fetch(event.request).catch(() => {
        console.log("Offline:", event.request.url);

        return new Response("Offline", {
          status: 503,
          statusText: "Offline",
        });
      });
    })
  );
});