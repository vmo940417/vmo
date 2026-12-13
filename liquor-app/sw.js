// 오늘술상(구 술사전) 서비스워커 — 앱 셸 오프라인 캐시 (API 호출은 캐시하지 않음)
const CACHE = "sulsajeon-v304";
const SHELL = ["./", "index.html", "styles.css", "app.js", "cellar.js", "i18n.js", "icons.js", "data.js", "data-extra.js", "data-bulk-1.js", "data-bulk-2.js", "data-bulk-3.js", "data-bulk-4.js", "data-bulk-5.js", "data-bulk-6.js", "data-bulk-7.js", "data-bulk-8.js", "data-bulk-9.js", "data-bulk-10.js", "data-bulk-11.js", "data-bulk-12.js", "data-bulk-13.js", "data-bulk-14.js", "data-bulk-15.js", "data-bulk-16.js","data-bulk-17.js","data-bulk-18.js","data-bulk-19.js","data-bulk-20.js","data-bulk-21.js","data-bulk-22.js","data-bulk-23.js","data-bulk-24.js","data-bulk-25.js","data-bulk-26.js","data-bulk-27.js","data-bulk-28.js","data-bulk-29.js","data-bulk-30.js", "data-bulk-31.js", "data-bulk-32.js", "data-bulk-33.js", "data-bulk-34.js", "data-bulk-35.js", "data-bulk-36.js", "data-bulk-37.js", "data-bulk-38.js", "data-desc-39.js", "data-bulk-40.js", "data-bulk-41.js", "data-notes-1.js", "data-notes-2.js", "data-scores.js", "data-price.js", "pairing-engine.js", "pairing-data.js", "occasions.js", "i18n-dict.js", "pairing.js", "guide.js", "daily.js", "pairing.css", "label-ocr.js", "move.js", "manifest.webmanifest", "manifest-ja.webmanifest", "manifest-en.webmanifest", "manifest-fr.webmanifest", "manifest-it.webmanifest", "manifest-zh.webmanifest", "icon.svg", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "bg/pair.webp", "bg/splash.webp", "bg/search.webp", "bg/cellar.webp", "bg/ranking.webp", "bg/guide.webp", "bg/thumb-pair.webp", "bg/thumb-search.webp", "bg/thumb-cellar.webp", "bg/thumb-ranking.webp", "bg/thumb-guide.webp"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  // 네트워크 우선, 실패 시 캐시 (데이터 업데이트가 바로 반영되도록)
  // GitHub Pages의 10분 HTTP 캐시를 건너뛰고 항상 서버에 최신 여부를 확인
  const fresh = e.request.mode === "navigate" ? new Request(e.request.url, { cache: "no-cache" }) : new Request(e.request, { cache: "no-cache" });
  // v302: 정상 응답(200)만 저장. 사이트가 404·5xx를 내면 오류로 캐시를 덮어쓰지 않고 저장해 둔 앱을 보여 준다
  const cached = () => caches.match(e.request).then((m) => m || (e.request.mode === "navigate" ? caches.match("index.html").then((x) => x || caches.match("./")) : undefined));
  e.respondWith(fetch(fresh).then((r) => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; }
    return cached().then((m) => m || r);
  }).catch(() => cached().then((m) => m || Response.error())));
});
