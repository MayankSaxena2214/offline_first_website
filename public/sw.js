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
                // console.log("Caches are:", cacheNames);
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
   if (request.mode === "navigate") {
        return handleNavigation(event);
    }

    if (request.destination === "image") {
        return handleImage(event);
    }

    if (request.destination === "script") {
        return handleScript(event);
    }

    if (request.destination === "style") {
        return handleStyle(event);
    }

});

function handleNavigation(event) {

    event.respondWith(

        fetch(event.request)

            .catch(() => {

                return caches.match("/offline.html");

            })

    );

}

function handleImage(event) {

    event.respondWith(

        caches.match(event.request)

            .then((response) => {

                return response || fetch(event.request);

            })

    );

}

function handleScript(event) {

    console.log("JavaScript File");

}

function handleStyle(event) {

    console.log("CSS File");

}