// İnternetsiz çalışma. Dosyalar değişince sürüm numarasını artır.
const C = "kogus-kart-9", D = ["./", "index.html", "kartlar.js", "cizim.js", "ses.js", "mqtt.min.js", "manifest.webmanifest", "fonts/latin.woff2", "fonts/latin-ext.woff2", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(C).then(c => c.addAll(D.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("kogus-kart-") && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => { if (e.request.method === "GET" && new URL(e.request.url).origin === location.origin) e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
