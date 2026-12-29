// 옛 주소의 서비스워커 — 앱은 /oneul-sulsang/ 으로 옮겼고, 여기서는 이사 안내만 보여 준다.
// 새 앱과 origin이 같으므로 옛 앱 캐시(sulsajeon-v…)만 지운다. 셀러 기록(localStorage)은 건드리지 않는다.
const CACHE = "sulsajeon-moved";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "apple-touch-icon.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: "reload" }))))); self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("sulsajeon-v")).map((k) => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).catch(async () => {
    const c = await caches.open(CACHE);
    return (await c.match(e.request)) || (e.request.mode === "navigate" ? c.match("index.html") : Response.error());
  }));
});
