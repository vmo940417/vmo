/* v267: 주소 이사 안내 — 앱 주소가 바뀔 때 기존 주소의 사용자 데이터를 새 주소로 옮긴다.
 *
 * 쓰는 법: 새 주소가 정해지면 MOVE_TO 에 새 앱 주소를 넣고 배포한다. (비어 있으면 아무것도 하지 않음)
 *  - 기존 주소(MOVE_FROM)에서 열면: 이사 안내 창을 띄운다.
 *      [데이터 옮기고 새 주소 열기] 새 주소를 새 창으로 열고, 그 창이 준비되면 데이터를 직접 넘긴다.
 *                                   (넘기기에 실패하면 백업 파일을 자동 저장하고 불러오는 법을 안내)
 *      [백업 파일만 저장]          셀러 백업과 같은 형식의 파일 저장 — 새 주소의 셀러 › 백업에서 불러오기
 *  - 새 주소에서 #/move 로 열리면: 기존 주소가 보내는 데이터를 받아 확인 후 합친다.
 * 데이터는 브라우저 창끼리만 오가고 서버로는 아무것도 보내지 않는다. */
(() => {
  const MOVE_TO = "";                                   // 예: "https://sulsang.pages.dev/"
  const MOVE_FROM = ["https://vmo940417.github.io"];    // 기존 주소(origin)
  const P = "sulsajeon.";
  const SKIP = new Set(["fx", "gcse", "move.later"]);   // 환율 캐시 등 옮길 필요 없는 값

  if (!MOVE_TO) return;
  let toURL; try { toURL = new URL(MOVE_TO); } catch { return; }
  const here = location.origin;
  const isOld = MOVE_FROM.includes(here) && here !== toURL.origin;
  const isNew = here === toURL.origin;

  const get = (k) => { try { const v = localStorage.getItem(P + k); return v ? JSON.parse(v) : null; } catch { return null; } };
  const set = (k, v) => { try { localStorage.setItem(P + k, JSON.stringify(v)); return true; } catch { return false; } };
  const dump = () => {
    const o = {};
    try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k?.startsWith(P) && !SKIP.has(k.slice(P.length))) o[k.slice(P.length)] = localStorage.getItem(k); } } catch {}
    return o;
  };
  const toast = (m) => { const t = document.getElementById("toast"); if (!t) return alert(m); t.textContent = m; t.classList.remove("hidden"); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.add("hidden"), 6000); };
  const today = () => new Date().toISOString().slice(0, 10);
  const saveBackupFile = () => {
    const data = { app: "오늘술상", kind: "backup", v: 1, at: new Date().toISOString(), cellar: get("cellar") || { bottles: [], log: [] }, edits: get("edits") || {}, useritems: get("useritems") || {}, firstRun: get("firstRun") };
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: "application/json" }));
    a.download = `suli-backup-${today()}.json`; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  };

  const css = `
  .mv-wrap{position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center;padding:16px}
  .mv{background:var(--paper,#fff);color:var(--ink,#222);border-radius:20px;max-width:440px;width:100%;padding:22px 20px 18px;box-shadow:0 18px 40px -12px rgba(0,0,0,.5);max-height:86vh;overflow:auto}
  .mv h3{font-family:var(--serif,serif);font-size:calc(20px * var(--fs,1));margin:0 0 8px}
  .mv p{margin:0 0 10px;line-height:1.55;color:var(--ink-2,#444);font-size:calc(14.5px * var(--fs,1))}
  .mv .mv-url{display:block;font-weight:700;color:var(--accent,#6e1630);word-break:break-all;margin:2px 0 12px}
  .mv ol{margin:0 0 14px 0;padding-left:20px;color:var(--ink-2,#444);line-height:1.6;font-size:calc(14px * var(--fs,1))}
  .mv .btn{width:100%;margin-top:8px;display:block}
  .mv .btn.mv-sub{background:transparent!important;color:var(--accent,#6e1630)!important;border:1px solid var(--line,#ddd)!important;box-shadow:none!important}
  .mv .btn.mv-later{background:transparent!important;color:var(--muted,#888)!important;border:0!important;box-shadow:none!important}
  .mv-bar{position:fixed;left:12px;right:12px;top:calc(8px + env(safe-area-inset-top));z-index:30;background:var(--accent,#6e1630);color:#fff;border-radius:12px;padding:10px 14px;font-weight:700;font-size:calc(14px * var(--fs,1));text-align:center;box-shadow:0 8px 20px -10px rgba(0,0,0,.5);cursor:pointer}`;
  const addCSS = () => { const s = document.createElement("style"); s.textContent = css; document.head.appendChild(s); };
  const modal = (html) => {
    const w = document.createElement("div"); w.className = "mv-wrap"; w.innerHTML = `<div class="mv" role="dialog" aria-modal="true">${html}</div>`;
    document.body.appendChild(w); return w;
  };

  /* ---------- 기존 주소: 이사 안내 ---------- */
  if (isOld) {
    const target = new URL("#/move", toURL).href;
    let sent = false, ready = false;
    // 새 창이 "준비됐어요"라고 알리면 데이터를 넘긴다 — 새 주소에서 온 메시지만 받는다
    window.addEventListener("message", (e) => {
      if (e.origin !== toURL.origin || !e.data || typeof e.data !== "object") return;
      if (e.data.t === "move-ready" && e.source) { ready = true; e.source.postMessage({ t: "move-data", data: dump() }, toURL.origin); }
      if (e.data.t === "move-done") { sent = true; toast("새 주소로 데이터를 옮겼어요. 이제 새 주소의 앱을 써 주세요"); }
    });
    const open = () => {
      addCSS();
      const w = modal(`
        <h3>오늘술상이 새 주소로 이사해요</h3>
        <p>앞으로는 아래 주소에서 만나요.</p>
        <a class="mv-url" href="${toURL.href}" target="_blank" rel="noopener">${toURL.host}</a>
        <p>셀러 기록과 설정은 주소마다 따로 저장돼요. 아래 버튼으로 지금 데이터를 새 주소로 옮겨 주세요.</p>
        <ol><li>[데이터 옮기고 새 주소 열기]를 눌러요</li><li>새 창에서 [옮기기]를 눌러요</li><li>새 주소를 홈 화면에 추가해요</li></ol>
        <button class="btn" data-mv="go">데이터 옮기고 새 주소 열기</button>
        <button class="btn mv-sub" data-mv="file">백업 파일만 저장</button>
        <button class="btn mv-later" data-mv="later">나중에</button>`);
      w.querySelector('[data-mv="go"]').onclick = () => {
        const win = window.open(target, "_blank");
        setTimeout(() => {
          if (sent || ready) return;
          saveBackupFile();
          toast("자동으로 옮기지 못했어요. 저장된 백업 파일을 새 주소의 셀러 › 백업에서 불러와 주세요");
        }, win ? 15000 : 300);
        w.remove(); bar();
      };
      w.querySelector('[data-mv="file"]').onclick = () => { saveBackupFile(); toast("백업 파일을 저장했어요. 새 주소의 셀러 › 백업에서 불러와 주세요"); };
      w.querySelector('[data-mv="later"]').onclick = () => { set("move.later", today()); w.remove(); bar(); };
    };
    // 닫은 뒤에도 화면 위에 작은 띠로 계속 알린다
    const bar = () => {
      if (document.querySelector(".mv-bar")) return;
      const b = document.createElement("div"); b.className = "mv-bar"; b.textContent = "오늘술상이 새 주소로 이사해요 — 눌러서 데이터 옮기기";
      b.onclick = () => { b.remove(); open(); }; document.body.appendChild(b);
    };
    const start = () => { if (get("move.later") === today()) { addCSS(); bar(); } else open(); };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  }

  /* ---------- 새 주소: 데이터 받기 ---------- */
  if (isNew && /^#\/move\b/.test(location.hash) && window.opener) {
    const opener = window.opener;
    history.replaceState(null, "", location.pathname + location.search + "#/");
    const merge = (d) => {
      const J = (s) => { try { return JSON.parse(s); } catch { return null; } };
      // 셀러: 같은 id는 보내온 쪽으로, 나머지는 합친다
      const inC = J(d.cellar), cur = get("cellar") || { bottles: [], log: [] };
      if (inC) {
        const byId = (a, b) => { const m = new Map((a || []).map((x) => [x.id, x])); for (const x of b || []) m.set(x.id, x); return [...m.values()]; };
        if (!set("cellar", { ...cur, ...inC, bottles: byId(cur.bottles, inC.bottles), log: byId(cur.log, inC.log) })) return false;
      }
      for (const k of ["edits", "useritems"]) { const v = J(d[k]); if (v && typeof v === "object") set(k, { ...(get(k) || {}), ...v }); }
      // 첫 실행 날짜는 더 이른 쪽
      const fr = J(d.firstRun), my = get("firstRun");
      if (fr?.at && !isNaN(Date.parse(fr.at)) && (!my?.at || Date.parse(fr.at) < Date.parse(my.at))) set("firstRun", fr);
      // 나머지 설정(언어·테마·글자 크기·최근 검색 등)은 기존 주소 값을 따른다
      for (const [k, v] of Object.entries(d)) {
        if (["cellar", "edits", "useritems", "firstRun"].includes(k) || SKIP.has(k) || typeof v !== "string") continue;
        try { localStorage.setItem(P + k, v); } catch {}
      }
      return true;
    };
    let got = false;
    window.addEventListener("message", (e) => {
      if (!MOVE_FROM.includes(e.origin) || e.source !== opener || got) return;
      if (!e.data || e.data.t !== "move-data" || typeof e.data.data !== "object") return;
      got = true;
      const d = e.data.data;
      const c = (() => { try { return JSON.parse(d.cellar || "null"); } catch { return null; } })();
      const nB = c?.bottles?.length || 0, nL = c?.log?.length || 0;
      const show = () => {
        addCSS();
        const w = modal(`
          <h3>이전 주소의 데이터를 옮길까요?</h3>
          <p>셀러 ${nB}종 · 시음 기록 ${nL}회와 설정을 이 주소로 가져와요. 이 주소에 이미 있는 기록은 그대로 두고 합쳐요.</p>
          <button class="btn" data-mv="ok">옮기기</button>
          <button class="btn mv-later" data-mv="no">그만두기</button>`);
        w.querySelector('[data-mv="ok"]').onclick = () => {
          const ok = merge(d);
          try { opener.postMessage({ t: ok ? "move-done" : "move-fail" }, e.origin); } catch {}
          w.remove();
          if (ok) { toast("데이터를 옮겼어요. 이 주소를 홈 화면에 추가해 주세요"); setTimeout(() => location.reload(), 1200); }
          else toast("저장 공간이 부족해 옮기지 못했어요. 이전 주소에서 백업 파일을 저장해 셀러 › 백업에서 불러와 주세요");
        };
        w.querySelector('[data-mv="no"]').onclick = () => w.remove();
      };
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", show); else show();
    });
    // 기존 주소 창에 "준비됐어요" 알림 (받는 쪽이 늦게 열릴 수 있어 몇 번 반복)
    let n = 0; const ping = () => { if (got || n++ > 20) return; for (const o of MOVE_FROM) { try { opener.postMessage({ t: "move-ready" }, o); } catch {} } setTimeout(ping, 500); };
    ping();
  }
})();
