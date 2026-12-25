// 오늘술상(구 술사전) 서비스워커 — 앱 셸 오프라인 캐시 (API 호출은 캐시하지 않음)
const CACHE = "sulsajeon-v379";
const META = "sulsajeon-meta";   // v310: 아이콘 배지용 (업데이트해도 지우지 않음)
const SHELL = ["./", "index.html", "age-gate.js", "privacy.html", "styles.css", "app.js", "cellar.js", "i18n.js", "icons.js", "data.js", "data-extra.js", "data-bulk-1.js", "data-bulk-2.js", "data-bulk-3.js", "data-bulk-4.js", "data-bulk-5.js", "data-bulk-6.js", "data-bulk-7.js", "data-bulk-8.js", "data-bulk-9.js", "data-bulk-10.js", "data-bulk-11.js", "data-bulk-12.js", "data-bulk-13.js", "data-bulk-14.js", "data-bulk-15.js", "data-bulk-16.js","data-bulk-17.js","data-bulk-18.js","data-bulk-19.js","data-bulk-20.js","data-bulk-21.js","data-bulk-22.js","data-bulk-23.js","data-bulk-24.js","data-bulk-25.js","data-bulk-26.js","data-bulk-27.js","data-bulk-28.js","data-bulk-29.js","data-bulk-30.js", "data-bulk-31.js", "data-bulk-32.js", "data-bulk-33.js", "data-bulk-34.js", "data-bulk-35.js", "data-bulk-36.js", "data-bulk-37.js", "data-bulk-38.js", "data-desc-39.js", "data-bulk-40.js", "data-bulk-41.js", "data-bulk-42.js", "data-bulk-43.js", "data-bulk-44.js", "data-bulk-45.js", "data-bulk-46.js", "data-bulk-47.js", "data-bulk-48.js", "data-bulk-49.js", "data-bulk-50.js", "data-bulk-51.js", "data-bulk-52.js", "data-bulk-53.js", "data-notes-1.js", "data-notes-2.js", "data-notes-3.js", "data-price.js", "pairing-engine.js", "pairing-data.js", "occasions.js", "i18n-dict.js", "i18n-notes3.js", "i18n-auto.js", "taste.js", "share-card.js", "pairing.js", "guide.js", "daily.js", "pairing.css", "label-ocr.js", "move.js", "manifest.webmanifest", "manifest-ja.webmanifest", "manifest-en.webmanifest", "manifest-fr.webmanifest", "manifest-it.webmanifest", "manifest-zh.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "sc-pair.png", "sc-search.png", "sc-photo.png", "sc-cellar.png", "badge-96.png", "bg/pair.webp", "bg/splash.webp", "bg/search.webp", "bg/cellar.webp", "bg/ranking.webp", "bg/guide.webp", "bg/thumb-pair.webp", "bg/thumb-search.webp", "bg/thumb-cellar.webp", "bg/thumb-ranking.webp", "bg/thumb-guide.webp"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  // v379: 같은 주소(github.io)를 쓰는 다른 앱(오늘밥상)의 캐시는 건드리지 않고, 이 앱의 옛 캐시만 지운다
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("sulsajeon-") && k !== CACHE && k !== META).map((k) => caches.delete(k)))));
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

/* v310: 아이콘 배지 — 서둘러 마실 술 확인 (앱이 닫힐 때 + 하루 한 번 백그라운드)
   앱(cellar.js statusOf)과 같은 기준: 정점 지남(올해 > 끝 연도) 또는 끝 연도까지 기간의 20%(최소 1년) 이내 */
const J = (o) => new Response(JSON.stringify(o), { headers: { "content-type": "application/json" } });
async function dueCheck() {
  const c = await caches.open(META), r = await c.match("badge.json"); if (!r) return;
  const m = await r.json(), y = new Date().getFullYear();
  const hit = m.on ? (m.w || []).filter((w) => w.t && !(w.f && y < w.f) && (y > w.t || w.t - y <= Math.max(1, Math.round(((w.t - (w.f || w.t)) || 1) * 0.2)))) : [];
  const n = hit.reduce((s, w) => s + (w.q || 1), 0);
  const lr = await c.match("last.json"), last = lr ? await lr.json() : { n: 0, at: 0 };
  const shown = await self.registration.getNotifications({ tag: "due" });
  // 숫자 배지는 앱 쪽(updateBadge)에서만 — 워커에서 setAppBadge를 부르면 일부 크롬(리눅스 헤드리스)이 멈춰서 뺐다
  if (!n) { shown.forEach((x) => x.close()); if (last.n) await c.put("last.json", J({ n: 0, at: 0 })); return; }
  if (typeof Notification === "undefined" || Notification.permission !== "granted") return;
  if (n === last.n && Date.now() - last.at < 7 * 864e5) return;   // 같은 개수면 일주일에 한 번만
  const names = hit.map((w) => w.n).slice(0, 3).join(", ") + (hit.length > 3 ? " …" : "");
  await self.registration.showNotification(m.title || "오늘술상", { body: `${m.label || "서둘러 마실 술"} ${n}${m.unit || "병"} — ${names}`, tag: "due", silent: true, icon: "icon-192.png", badge: "badge-96.png", data: { hash: "#/cellar/soon" } });
  await c.put("last.json", J({ n, at: Date.now() }));
}
self.addEventListener("periodicsync", (e) => { if (e.tag === "due-check") e.waitUntil(dueCheck()); });
self.addEventListener("message", (e) => { if (e.data?.type === "due-check") e.waitUntil(dueCheck().catch(() => {})); });
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const hash = e.notification.data?.hash || "#/cellar";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((L) => {
    const w = L[0]; if (w) { w.postMessage({ type: "go", hash }); return w.focus(); }
    return self.clients.openWindow(new URL("index.html" + hash, self.registration.scope).href);
  }));
});
