const CACHE_NAME = "takarir-archive-v2";
const INDEX_URL = new URL("./index.html", self.location.href).href;

const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./src/styles/main.css",
  "./src/styles/reverse-1999.css",
  "./src/main.js",
  "./src/pwa.js",
  "./src/core/fraction.js",
  "./src/core/operators.js",
  "./src/core/parser.js",
  "./src/core/intervals.js",
  "./src/core/linear-inequality.js",
  "./src/core/absolute-inequality.js",
  "./src/core/solver.js",
  "./src/format/inequality.js",
  "./src/format/solution-set.js",
  "./src/utils/escape-markup.js",
  "./src/ui/examples.js",
  "./src/ui/form.js",
  "./src/views/plot-utils.js",
  "./src/views/graph.js",
  "./src/views/number-line.js",
  "./src/views/steps.js",
  "./src/views/summary.js",
  "./src/views/results.js",
  "./src/assets/grain.svg",
  "./src/assets/icon.svg",
  "./src/assets/icon-192.png",
  "./src/assets/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith("takarir-") && key !== CACHE_NAME)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(INDEX_URL, copy));
          }
          return response;
        })
        .catch(() => caches.match(INDEX_URL)),
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;

      return fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    }),
  );
});
