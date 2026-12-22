// 쀼계부 앱 껍데기 캐시(오프라인에서도 열리게). 기록은 서버에서 받으므로 캐시하지 않음.
const V = "bb-0.19.1"; const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-192-v2.png", "icon-512-v2.png", "apple-touch-icon.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url); if (e.request.method !== "GET" || u.origin !== location.origin) return;
  // 화면 파일은 인터넷 먼저(새 버전 바로 반영), 안 되면 캐시
  e.respondWith(fetch(e.request).then((r) => { const c = r.clone(); caches.open(V).then((x) => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request).then((r) => r || caches.match("index.html"))));
});
