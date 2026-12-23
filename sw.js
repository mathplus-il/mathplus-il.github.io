/* מתמטיקIA – שומר את קבצי האפליקציה כדי שתיפתח מהר.
   הנתונים עצמם (חומרים, וובינרים) תמיד נטענים מחדש מהגיליונות. */
const CACHE = "mathai-v42";
const FILES = ["./", "index.html", "manifest.json", "banner.jpg", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "logo.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;   /* נתונים מגוגל – לא נוגעים */
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
});
