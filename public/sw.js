const CACHE_NAME = "offline-cache-v3";

const ASSETS = [
    "/",
    "/favicon.ico",
    "/offline.html"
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
                console.log("Caches are:", cacheNames);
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

    const request = event.request;

    console.group("New Request");

    console.log("URL:", request.url);
    console.log("Method:", request.method);
    console.log("Destination:", request.destination);
    console.log("Mode:", request.mode);
    console.log("Credentials:", request.credentials);

    console.groupEnd();

    if (event.request.mode === "navigate") {
        console.log("Navigation Request:", event.request.url);
        event.respondWith(

            fetch(event.request)

                .catch(() => {

                    return caches.match("/offline.html");

                })

        );
    }

});