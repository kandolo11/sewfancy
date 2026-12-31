/* SewFancy: offline support.
   Saves the pages on the first visit, and photos as they are viewed, so the site
   opens later without data. Updates itself whenever the visitor is online.
   This file must stay at the top level, next to index.html. */
"use strict";
var CACHE = "sewfancy-v1", FONTS = "sewfancy-fonts-v1";
var CORE = [
  "./", "privacy.html", "terms.html", "manifest.webmanifest",
  "assets/css/style.css", "assets/js/main.js", "assets/js/stats.js", "assets/js/offline.js",
  "assets/images/logo/wordmark-burgundy.svg", "assets/images/logo/wordmark-cream.svg",
  "assets/images/logo/icon.svg", "assets/images/logo/icon-192.png",
  "assets/images/hero.webp", "assets/images/namasiku.webp"
];
var NO_PHOTO = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1125"><rect width="900" height="1125" fill="#F6EAF0"/>' +
  '<g fill="#771B35" font-family="sans-serif" font-size="44" text-anchor="middle"><text x="450" y="540">Photo not saved yet</text>' +
  '<text x="450" y="605">Connect to view it</text></g></svg>';

/* One saved copy per file, whatever ?v= number is on the link. */
function keyFor(url) {
  var u = new URL(url, self.registration.scope);
  u.search = ""; u.hash = "";
  if (/\/index\.html$/.test(u.pathname)) u.pathname = u.pathname.replace(/index\.html$/, "");
  return u.href;
}
function save(url, res) {
  if (!res || !res.ok || res.type !== "basic" || res.redirected) return Promise.resolve();
  var copy = res.clone();
  return caches.open(CACHE).then(function (c) { return c.put(keyFor(url), copy); }).catch(function () {});
}
function saved(url) { return caches.open(CACHE).then(function (c) { return c.match(keyFor(url)); }); }

self.addEventListener("install", function (e) {
  e.waitUntil(Promise.all(CORE.map(function (p) {
    var url = new URL(p, self.registration.scope).href;
    return fetch(url).then(function (r) { if (!r.ok) throw new Error(p); return save(url, r); });
  })).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (names) {
    return Promise.all(names.map(function (n) {
      if (n.indexOf("sewfancy-") === 0 && n !== CACHE && n !== FONTS) return caches.delete(n);
    }));
  }).then(function () { return self.clients.claim(); }));
});

/* The page sends the list of files it had already loaded before this script started. */
self.addEventListener("message", function (e) {
  if (!e.data || e.data.type !== "save") return;
  e.waitUntil(Promise.all(e.data.urls.map(function (url) {
    if (isFont(url)) return font(url).catch(function () {});
    if (new URL(url).origin !== self.location.origin) return null;
    return saved(url).then(function (hit) {
      return hit || fetch(url).then(function (r) { return save(url, r); }).catch(function () {});
    });
  })));
});

function isFont(url) { return /^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(url); }
function font(url) {
  return caches.open(FONTS).then(function (c) {
    return c.match(url).then(function (hit) {
      return hit || fetch(url, { mode: "cors", credentials: "omit" }).then(function (r) {
        if (r.ok) c.put(url, r.clone());
        return r;
      });
    });
  });
}

/* Pages, styles and scripts: newest first, saved copy if there is no connection or it is very slow. */
function newestFirst(e) {
  var req = e.request;
  var net = fetch(req).then(function (r) { e.waitUntil(save(req.url, r)); return r; });
  e.waitUntil(net.catch(function () {}));
  return saved(req.url).then(function (hit) {
    if (!hit) return net;
    var slow = new Promise(function (ok) { setTimeout(function () { ok(hit); }, 5000); });
    return Promise.race([net.catch(function () { return hit; }), slow]);
  });
}

/* Photos: saved copy straight away, then a quiet check for a newer one. */
function photo(e) {
  var req = e.request;
  var net = fetch(req).then(function (r) { return save(req.url, r).then(function () { return r; }); });
  e.waitUntil(net.catch(function () {}));
  return saved(req.url).then(function (hit) {
    return hit || net.catch(function () {
      return new Response(NO_PHOTO, { headers: { "Content-Type": "image/svg+xml", "Cache-Control": "no-store" } });
    });
  });
}

self.addEventListener("fetch", function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== "GET") return;
  if (isFont(req.url)) { e.respondWith(font(req.url).catch(function () { return Response.error(); })); return; }
  if (url.origin !== self.location.origin || url.searchParams.has("online-check")) return;
  if (req.destination === "image") e.respondWith(photo(e));
  else e.respondWith(newestFirst(e));
});
