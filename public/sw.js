// Service Worker for BringOnPlane — Offline Airport & Gate Access PWA
const CACHE_NAME = "bop-offline-v3";
const DATA_CACHE = "bop-data-v3";

const CORE_ASSETS = [
  "/",
  "/checklist/",
  "/flights/",
  "/es/flights/",
  "/ja/flights/",
  "/fr/flights/",
  "/de/flights/",
  "/pt/flights/",
  "/ko/flights/",
  "/it/flights/",
  "/airlines/",
  "/countries/",
  "/search-index.json",
  "/manifest.webmanifest",
  "/site.webmanifest",
  "/web-app-manifest-192x192.png",
  "/web-app-manifest-512x512.png",
  "/apple-touch-icon.png",
  "/favicon.svg"
];

function getFlightsFallbackPath(pathname) {
  var match = pathname.match(/^\/(es|ja|fr|de|pt|ko|it)\/flights(?:\/|$)/);
  if (match && match[1]) {
    return "/" + match[1] + "/flights/";
  }
  return "/flights/";
}

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return Promise.allSettled(
        CORE_ASSETS.map(function (url) {
          return cache.add(url);
        })
      );
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys
          .filter(function (key) {
            return key !== CACHE_NAME && key !== DATA_CACHE;
          })
          .map(function (key) {
            return caches.delete(key);
          })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("message", function (event) {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (!req || req.method !== "GET") return;

  var url;
  try {
    url = new URL(req.url);
  } catch (e) {
    return;
  }

  // Strictly leave all third-party ad, affiliate, analytics, and telemetry requests untouched
  if (url.origin !== self.location.origin) return;
  if (url.pathname.indexOf("/api/") === 0 || url.pathname.indexOf("/cdn-cgi/") === 0) return;

  // Search indexes: network-first with runtime cache fallback for airplane-mode lookup & checklist
  if (/^\/search-index(?:-[a-z]{2})?\.json$/.test(url.pathname)) {
    event.respondWith(
      fetch(req)
        .then(function (networkRes) {
          if (networkRes && networkRes.ok) {
            var copy = networkRes.clone();
            caches.open(DATA_CACHE).then(function (cache) {
              cache.put(req, copy);
            });
          }
          return networkRes;
        })
        .catch(function () {
          return caches.match(req).then(function (cached) {
            return cached || caches.match("/search-index.json");
          });
        })
    );
    return;
  }

  // HTML page navigations
  var acceptHeader = req.headers.get("accept") || "";
  var isHtmlReq = req.mode === "navigate" || acceptHeader.indexOf("text/html") !== -1;

  // Multilingual /flights/ routes: Stale-While-Revalidate for instant airport-mode load + locale offline shell fallback
  if (isHtmlReq && /^\/(?:(?:es|ja|fr|de|pt|ko|it)\/)?flights(?:\/|$)/.test(url.pathname)) {
    var fallbackFlightUrl = getFlightsFallbackPath(url.pathname);
    event.respondWith(
      caches.match(req).then(function (cached) {
        var networkFetch = fetch(req)
          .then(function (networkRes) {
            if (networkRes && networkRes.ok) {
              var copy = networkRes.clone();
              caches.open(CACHE_NAME).then(function (cache) {
                cache.put(req, copy);
              });
            }
            return networkRes;
          })
          .catch(function () {
            return null;
          });

        if (cached) {
          event.waitUntil(networkFetch);
          return cached;
        }

        return networkFetch.then(function (networkRes) {
          if (networkRes) return networkRes;
          return caches.match(fallbackFlightUrl).then(function (langHub) {
            return langHub || caches.match("/flights/") || caches.match("/") || new Response("Offline — please reconnect to view this page.", {
              status: 503,
              headers: { "Content-Type": "text/plain; charset=utf-8" }
            });
          });
        });
      })
    );
    return;
  }

  // Other HTML page navigations (item verdict pages, checklist, airlines, countries): network-first + offline cache
  if (isHtmlReq) {
    event.respondWith(
      fetch(req)
        .then(function (networkRes) {
          if (networkRes && networkRes.ok) {
            var copy = networkRes.clone();
            caches.open(CACHE_NAME).then(function (cache) {
              cache.put(req, copy);
            });
          }
          return networkRes;
        })
        .catch(function () {
          return caches.match(req).then(function (cached) {
            if (cached) return cached;
            if (url.pathname.indexOf("/checklist") !== -1) {
              return caches.match("/checklist/");
            }
            return caches.match("/") || new Response("Offline — please reconnect to view this page.", {
              status: 503,
              headers: { "Content-Type": "text/plain; charset=utf-8" }
            });
          });
        })
    );
    return;
  }

  // Same-origin static assets (CSS, JS bundles, icons, images, manifests): cache-first + network update
  event.respondWith(
    caches.match(req).then(function (cached) {
      var networkFetch = fetch(req)
        .then(function (networkRes) {
          if (networkRes && networkRes.ok) {
            var copy = networkRes.clone();
            caches.open(CACHE_NAME).then(function (cache) {
              cache.put(req, copy);
            });
          }
          return networkRes;
        })
        .catch(function () {
          return cached;
        });

      return cached || networkFetch;
    })
  );
});
