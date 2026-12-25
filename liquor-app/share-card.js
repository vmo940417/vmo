/* 공유 카드 — '음식 × 이 술' 결과를 그림 한 장으로 만들어 카카오톡 등으로 보낸다.
 * 그림은 휴대폰 안에서 그리며 서버로 보내지 않는다. 링크(#/pair?f=음식&b=병)를 열면 같은 결과가 나온다. */
(() => {
  const A = () => window.SulApp;
  const W = 1080, H = 1350, SANS = `"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", "Noto Sans JP", "Noto Sans SC", sans-serif`;
  const TONE = { wine: ["#5a1430", "#2a0815"], sake: ["#2f4d6b", "#122235"], whisky: ["#80501c", "#3a210a"], cognac: ["#7a3a18", "#34160a"], baijiu: ["#8a2420", "#3b0c0b"], soju: ["#1f5a43", "#0c281d"], makgeolli: ["#6d6048", "#2e281c"], beer: ["#8f6212", "#402a05"], other: ["#4b3a6b", "#1f1730"] };

  // 글자를 폭에 맞춰 줄바꿈 (띄어쓰기 우선, 한 단어가 너무 길거나 한자·가나면 글자 단위)
  function wrap(c, text, max) {
    const out = []; let line = "";
    for (const w of String(text).split(/(\s+)/)) {
      if (c.measureText(line + w).width <= max) { line += w; continue; }
      if (line.trim()) { out.push(line.trim()); line = ""; }
      if (c.measureText(w).width <= max) { line = w.trimStart(); continue; }
      for (const ch of w) { if (c.measureText(line + ch).width > max) { out.push(line); line = ""; } line += ch; }
    }
    if (line.trim()) out.push(line.trim());
    return out;
  }
  // 정해진 줄 수에 들어갈 때까지 글자 크기를 줄인다. 그래도 넘치면 말줄임
  function fit(c, text, max, lines, size, min, weight) {
    let L;
    for (; ; size -= 4) { c.font = `${weight} ${size}px ${SANS}`; L = wrap(c, text, max); if (L.length <= lines || size <= min) break; }
    if (L.length > lines) { L = L.slice(0, lines); L[lines - 1] = L[lines - 1].slice(0, -1) + "…"; }
    return { L, size };
  }
  const bottleImg = (cat) => new Promise((ok) => {
    const svg = window.bottle(cat).replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="800" color="#fff" ');
    const im = new Image(); im.onload = () => ok(im); im.onerror = () => ok(null);
    im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  });

  async function draw({ food, it, name, style, score, reason, foods }) {   // food 가 없으면 술 한 병만 소개하는 카드
    const { t, nameOf } = A();
    try { await document.fonts?.ready; } catch { /* 글꼴이 없어도 기본 글꼴로 그린다 */ }
    const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    const c = cv.getContext("2d"), [c1, c2] = TONE[it.cat] || TONE.other;
    const g = c.createLinearGradient(0, 0, W * 0.4, H); g.addColorStop(0, c1); g.addColorStop(1, c2);
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.textBaseline = "alphabetic"; c.fillStyle = "#fff";
    const X = 84, MAX = W - X * 2;
    c.globalAlpha = 0.75; c.font = `600 38px ${SANS}`; c.fillText(t(food ? "오늘은 이 한 병" : "이 술 어때요?"), X, 130); c.globalAlpha = 1;
    // 음식
    let y = 130;
    if (food) {
      const f = fit(c, t(food), MAX, 2, 100, 60, 800); y += f.size + 34;
      for (const l of f.L) { c.fillText(l, X, y); y += f.size * 1.18; }
      c.globalAlpha = 0.6; c.font = `400 64px ${SANS}`; c.fillText("×", X, y + 6); c.globalAlpha = 1;
    }
    // 병 그림 + 점수
    const im = await bottleImg(it.cat), by = food ? Math.max(y + 30, 420) : 220, bh = food ? 430 : 600, bw = bh * 0.8;
    if (im) c.drawImage(im, (W - bw) / 2, by, bw, bh);
    if (food) {
    const cx = W - X - 100, cy = by + 110;
    c.beginPath(); c.arc(cx, cy, 100, 0, 7); c.fillStyle = "#fff"; c.fill();
    c.fillStyle = c1; c.textAlign = "center"; c.font = `800 88px ${SANS}`; c.fillText(String(score), cx, cy + 22);
    c.font = `600 28px ${SANS}`; c.fillText(t("궁합"), cx, cy + 62);
    }
    c.textAlign = "left"; c.fillStyle = "#fff";
    // 술 이름 · 스타일 · 이유
    const n = fit(c, name || nameOf(it), MAX, 2, 68, 44, 800); y = by + bh + 50 + n.size;
    for (const l of n.L) { c.fillText(l, X, y); y += n.size * 1.22; }
    c.globalAlpha = 0.8; c.font = `500 36px ${SANS}`; c.fillText([word(style), it.country && word(it.country)].filter(Boolean).join(" · "), X, y); y += 62;
    if (!reason && foods?.length) reason = `${t("어울리는 음식")}: ${foods.map((x) => t(x)).join(", ")}`;
    if (reason) { const r = fit(c, t(reason), MAX, 2, 36, 30, 500); for (const l of r.L) { if (y > H - 110) break; c.fillText(l, X, y); y += r.size * 1.4; } }
    c.globalAlpha = 0.65; c.font = `700 34px ${SANS}`; c.textAlign = "right"; c.fillText(document.title || "오늘술상", W - X, H - 56);
    c.globalAlpha = 1;
    return new Promise((ok, no) => cv.toBlob((b) => (b ? ok(b) : no(new Error("그림을 만들지 못했어요"))), "image/jpeg", 0.92));
  }

  // 나라 이름처럼 화면에서 낱말 사전으로 번역되는 말: 화면에 붙였다 떼어 같은 번역을 얻는다
  function word(s) {
    const I = window.I18N; if (!I || I.lang === "ko") return s;
    const d = document.createElement("div"); d.innerHTML = `<span></span>`; d.firstChild.textContent = s; I.translate(d); return d.textContent || s;
  }
  // 받는 사람 앱에도 있는 술이면 그 술로, 내가 직접 넣은 술이면 음식 추천이나 이름 검색으로 연결
  const shared = (it) => !!it.id && !it.user && window.LIQUORS.some((x) => x.id === it.id && !x.user);
  function linkOf(food, it, name) {
    const e = encodeURIComponent, ok = shared(it);
    const h = food ? `#/pair?f=${e(food)}${ok ? `&b=${e(it.id)}` : ""}` : ok ? `#/item/${e(it.id)}/overview` : `#/search?q=${e(name || A().nameOf(it))}`;
    return location.origin + location.pathname + h;
  }

  async function open(d) {
    const { t, esc, toast, nameOf } = A();
    document.querySelector("#shareSheet")?.remove();
    const el = document.createElement("div"); el.id = "shareSheet"; el.className = "sheet-wrap";
    el.innerHTML = `<div class="sheet-bg"></div><div class="sheet"><div class="grab"></div>
      <h3 class="sheet-h">${d.food ? "이 조합 공유하기" : "이 술 공유하기"}</h3>
      <div class="sc-prev" aria-busy="true"></div>
      <button type="button" class="btn block" data-img disabled>카드 이미지 보내기</button>
      <button type="button" class="btn ghost block" data-link style="margin-top:8px">링크 보내기</button>
      <p class="hint" style="text-align:center">${!shared(d.it) ? "링크를 열면 오늘술상에서 찾아볼 수 있어요" : d.food ? "링크를 열면 같은 추천이 그대로 나와요" : "링크를 열면 이 술 정보가 나와요"}</p>
      <button type="button" class="btn ghost block" data-close>닫기</button></div>`;
    document.body.appendChild(el);
    const close = () => el.remove();
    el.querySelector(".sheet-bg").onclick = close; el.querySelector("[data-close]").onclick = close;
    const nm = d.name || nameOf(d.it), url = linkOf(d.food, d.it, nm), title = d.food ? `${t(d.food)} × ${nm}` : nm, text = d.food ? `${title} — ${t("궁합")} ${d.score}` : `${t("이 술 어때요?")} ${nm}`;
    const cancelled = (e) => e?.name === "AbortError";       // 공유 창을 그냥 닫은 것
    const copy = async () => { try { await navigator.clipboard.writeText(`${text}\n${url}`); toast(t("링크를 복사했어요. 대화창에 붙여 넣어 주세요")); } catch { window.prompt(t("이 링크를 복사해 주세요"), url); } };
    el.querySelector("[data-link]").onclick = async () => {
      if (!navigator.share) return copy();
      try { await navigator.share({ title, text, url }); } catch (e) { if (!cancelled(e)) copy(); }
    };
    const b = el.querySelector("[data-img]"), prev = el.querySelector(".sc-prev");
    try {
      // 공유 창은 손가락으로 누른 바로 그때만 열 수 있어서, 그림을 미리 만들어 둔다
      const blob = await draw(d), file = new File([blob], "drinking-table.jpg", { type: "image/jpeg" });
      if (!el.isConnected) return;
      const src = URL.createObjectURL(blob), im = new Image();
      im.alt = title; im.src = src; prev.replaceChildren(im); prev.removeAttribute("aria-busy"); b.disabled = false;
      const save = () => { const a = document.createElement("a"); a.href = src; a.download = file.name; a.click(); toast(t("이미지를 저장했어요")); };
      b.onclick = async () => {
        if (!navigator.canShare?.({ files: [file] })) return save();
        try { await navigator.share({ files: [file], title, text: `${text}\n${url}` }); } catch (e) { if (!cancelled(e)) save(); }
      };
    } catch (e) { console.error(e); prev.innerHTML = `<p class="hint">${esc(t("그림을 만들지 못했어요. 링크로 보내 주세요."))}</p>`; prev.removeAttribute("aria-busy"); }
  }
  window.ShareCard = { open, draw, linkOf };
})();
