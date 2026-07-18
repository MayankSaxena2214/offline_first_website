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

    event.waitUntil(

        Promise.all([

            clients.claim(),

            caches.keys().then((cacheNames) => {

                return Promise.all(

                    cacheNames
                        .filter((cache) => cache !== CACHE_NAME)
                        .map((cache) => caches.delete(cache))

                );

            })

        ])

    );

});
//cache-first strategy
self.addEventListener("fetch", (event) => {
    event.respondWith(
        caches.match(event.request, {
            ignoreSearch: true,
        }).then((cachedResponse) => {

            // 1. Return cache if available
            if (cachedResponse) {
                console.log("Cache:", event.request.url);
                return cachedResponse;
            }

            // 2. Otherwise fetch from network
            return fetch(event.request)
                .then((networkResponse) => {

                    // Clone the response
                    const responseClone = networkResponse.clone();

                    // Save it
                    caches.open(CACHE_NAME).then((cache) => {
                        cache.put(event.request, responseClone);
                    });

                    console.log("Network:", event.request.url);

                    return networkResponse;
                })
                .catch(() => {
                    return new Response("Offline", {
                        status: 503,
                    });
                });

        })
    );
});