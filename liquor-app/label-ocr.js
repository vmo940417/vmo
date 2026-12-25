/* 오늘술상 — 라벨 사진의 글자를 기기 안에서 읽어(OCR) 수록된 술에서 찾는다.
 * - 글자 인식: Tesseract.js (vendor/ocr 에 자체 호스팅, 외부 CDN 없음). 처음 한 번 엔진·언어 데이터를 내려받고 이후엔 기기에 저장된 것을 쓴다.
 * - 1차로 영어(라틴 문자) 라벨을 읽고, 맞는 술이 없으면 한국어·일본어·중국어로 한 번 더 읽는다.
 * - 찾기: 라벨 글자 토큰과 술 이름·생산자 토큰을 비교. 흔한 단어(chardonnay, valley 등)는 가중치를 낮추고(IDF) 철자 1~2자 오류는 허용.
 * - 확실한 후보가 없으면 비슷한 이름의 술로 채워 최대 8개를 보여 주고, 사용자가 고른다.
 * app.js 의 카메라 시트(showPhotoSheet)가 window.LabelOCR.attach(상자, 사진)을 부른다.
 */
(() => {
  const BASE = "vendor/ocr";
  const READY_KEY = "sulsajeon.ocrReady";
  const LATIN_STOP = new Set(["the", "and", "of", "de", "la", "le", "les", "du", "des", "di", "del", "della", "da", "von", "van", "et",
    "wine", "vin", "vino", "red", "white", "rouge", "blanc", "product", "produce", "produced", "bottled", "by", "estate", "year", "years", "old", "aged", "ml", "vol", "alc"]);

  const GRAPES = new Set(["sauvignon", "cabernet", "chardonnay", "pinot", "merlot", "syrah", "shiraz", "riesling", "zinfandel", "malbec", "tempranillo", "sangiovese", "nebbiolo", "grenache", "garnacha", "viognier", "chenin", "gewurztraminer", "semillon", "barbera", "carmenere", "mourvedre", "gamay"]);

  /* ── 토큰 ───────────────── */
  const fold = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  // OCR 이 자주 헷갈리는 숫자↔글자(0/O, 1/l, 5/S)를 글자가 섞인 단어 안에서만 바로잡는다
  const deOcr = (w) => (/[a-z]/.test(w) && /[015]/.test(w) ? w.replace(/0/g, "o").replace(/1/g, "l").replace(/5/g, "s") : w);
  const latinTokens = (s) => (fold(s).match(/[a-z0-9][a-z0-9']{2,}/g) || []).map((t) => deOcr(t.replace(/'/g, "")))
    .filter((t) => /^[a-z]/.test(t) && t.length >= 3 && !LATIN_STOP.has(t));
  const numbers = (s) => new Set(String(s || "").match(/\b\d{1,4}\b/g) || []);
  const hangulTokens = (s) => String(s || "").match(/[가-힣]{2,}/g) || [];
  const cjk = (s) => (String(s || "").match(/[぀-ヿ㐀-鿿]+/g) || []).join("");
  const bigrams = (s) => { const a = new Set(); for (let i = 0; i < s.length - 1; i++) a.add(s.slice(i, i + 2)); return a; };

  function lev(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i]; let best = i;
      for (let j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        best = Math.min(best, cur[j]);
      }
      if (best > max) return max + 1;
      prev = cur;
    }
    return prev[b.length];
  }
  // 짧은 단어는 철자 오류를 허용하지 않는다 (aubert↔albert, grand↔grant 오인 방지)
  const allowed = (len) => (len >= 9 ? 2 : len >= 7 ? 1 : 0);

  /* ── 술 이름 색인 (처음 쓸 때 한 번) ───────────────── */
  let INDEX = null;
  function buildIndex(db) {
    const df = new Map();
    const items = db.map((it) => {
      const nameLatin = [...new Set(latinTokens(it.en))];
      const aliasLatin = [...new Set((it.aliases || []).flatMap(latinTokens))].filter((t) => !nameLatin.includes(t));
      const prodLatin = [...new Set(latinTokens(it.producer))].filter((t) => !nameLatin.includes(t));
      const hangul = [...new Set([...hangulTokens(it.ko), ...(it.aliases || []).flatMap(hangulTokens)])];
      const han = [it.ja, it.zh, ...(it.aliases || [])].map(cjk).filter((x) => x.length >= 2);
      const nums = [...numbers(`${it.en} ${it.ko}`)].filter((n) => !/^(19|20)\d\d$/.test(n));  // 빈티지 연도는 제외
      for (const t of new Set([...nameLatin, ...prodLatin, ...hangul])) df.set(t, (df.get(t) || 0) + 1);
      return { it, nameLatin, aliasLatin, prodLatin, hangul, han, nums };
    });
    const N = db.length;
    const idf = (t) => Math.log((N + 1) / ((df.get(t) || 0) + 1));
    // 브랜드 단어: 이름에서 처음 나오는 흔하지 않은 단어(château·domaine 같은 흔한 말은 건너뜀) + 생산자 이름의 흔하지 않은 단어
    for (const x of items) {
      const first = x.nameLatin.find((t) => idf(t) >= 4);
      x.brand = [...(first ? [first] : []), ...x.prodLatin.filter((t) => idf(t) >= 4)];
    }
    // 생산자별 수록 개수 (여러 퀴베를 내는 생산자인지 보려고)
    const perProd = new Map();   // 생산자 → 그 생산자 술 이름에 나오는 단어들
    for (const x of items) { const p = x.pk = fold(x.it.producer || ""); if (!p) continue; const o = perProd.get(p) || { n: 0, w: new Set() }; o.n++; for (const t of [...x.nameLatin, ...x.prodLatin, ...x.aliasLatin]) o.w.add(t); perProd.set(p, o); }
    const cdf = new Map(); for (const x of items) for (const c of new Set(x.han.join(""))) cdf.set(c, (cdf.get(c) || 0) + 1);   // 한자 한 글자가 몇 개 술에 나오는지
    return { items, idf, df, perProd, cdf };
  }

  /** 라벨 글자 → 수록된 술 후보 (점수 높은 순) */
  function match(text, db = window.LIQUORS, limit = 5) {
    INDEX ||= buildIndex(db);
    const { items, idf, df, perProd } = INDEX;
    const ocrLatin = [...new Set(latinTokens(text))];
    // 한 줄을 통째로 차지하는 드문 단어 = 퀴베·밭 이름일 가능성 (예: Aubert 'Eastside'). 그 생산자 술 이름에 없는 단어면 수록되지 않은 술로 본다
    const loneRare = String(text || "").split(/\n/).map((l) => latinTokens(l)).filter((L) => L.length === 1 && L[0].length >= 6 && /[aeiouy]/.test(L[0]) && (df.get(L[0]) || 0) <= 3).map((L) => L[0]);
    const near = (a, b) => a === b || (allowed(a.length) && lev(a, b, allowed(a.length)) <= allowed(a.length));
    const ocrGrapes = ocrLatin.filter((t) => GRAPES.has(t));
    const ocrHangul = new Set(hangulTokens(text));
    const ocrHan = cjk(text);
    const ocrHanBi = bigrams(ocrHan);
    const ocrNums = numbers(text);
    const joined = ocrLatin.join("");
    const hit = (t) => ocrLatin.some((o) => o === t || (allowed(t.length) && lev(o, t, allowed(t.length)) <= allowed(t.length)))
      || (t.length >= 7 && joined.includes(t));
    const out = [];
    for (const x of items) {
      let got = 0, total = 0, distinctive = 0, script = false, latinGot = 0, latinMiss = 0;
      for (const t of x.nameLatin) { const w = idf(t); total += w; if (hit(t)) { got += w; latinGot += w; if (w > 3) distinctive++; } else latinMiss += w; }
      for (const t of x.aliasLatin) { if (hit(t)) { got += idf(t) * 0.8; distinctive++; } }
      for (const t of x.prodLatin) { if (hit(t)) { const w = idf(t) * 0.6; got += w; if (idf(t) > 3) distinctive++; } }
      for (const t of x.hangul) { const w = idf(t); total += w; if ([...ocrHangul].some((o) => o === t || (t.length >= 3 && o.includes(t)) || (o.length >= 3 && o.length >= t.length * 0.6 && t.includes(o)))) { got += w; script = true; if (w > 3) distinctive++; } }
      for (const h of x.han) {
        if (ocrHan.includes(h)) { got += 4 + h.length; distinctive++; script = true; break; }
        const hb = bigrams(h); let common = 0; hb.forEach((b) => ocrHanBi.has(b) && common++);
        if (hb.size && common / hb.size >= 0.6) { got += 3 * common / hb.size + h.length / 2; distinctive++; script = true; break; }
      }
      if (!distinctive || got < 3.5) continue;
      // 라틴 문자로만 맞았다면 브랜드 단어가 하나는 맞아야 한다.
      // 'Russian River Valley Chardonnay' 같은 흔한 산지·품종명만으로 다른 와이너리를 고르지 않게
      if (!script && x.brand.length && !x.brand.some(hit) && !x.aliasLatin.some(hit)) continue;
      const coverage = total ? Math.min(1, got / total) : 0.5;
      const raw = got * (0.5 + coverage);
      let score = raw - (latinGot ? Math.min(latinMiss * 0.6, raw * 0.3) : 0);   // 이름에 있는데 라벨에 없는 단어(예: 'Cask Strength')만큼 뺀다
      const yr = `${x.it.en}`.match(/\b(19|20)\d\d\b/)?.[0];
      if (yr && !ocrNums.has(yr)) score *= 0.5;   // 이름에 연도가 든 한정품(예: 마오타이 1983)은 라벨에 그 연도가 있어야 한다
      const g = x.nameLatin.filter((t) => GRAPES.has(t));
      if (ocrGrapes.length && g.length && !g.some((t) => ocrGrapes.includes(t))) score *= 0.5;   // 라벨에 적힌 품종과 다른 술 (소비뇽 블랑 ↔ 피노 누아)
      if (x.nums.length) score *= x.nums.some((n) => ocrNums.has(n)) ? 1.35 : 0.5;   // 12년·25도·23 같은 숫자로 정확한 제품을 고른다
      if (!script && score < 7) continue;   // 라틴 문자로 약하게만 맞은 후보는 버린다
      // 여러 퀴베를 내는 생산자인데 라벨에 모르는 퀴베 이름이 따로 적혀 있으면, 그 생산자의 다른 술로 단정하지 않는다 (느슨한 후보로만)
      const pr = !script && loneRare.length ? perProd.get(x.pk) : null;
      if (pr && pr.n >= 2 && loneRare.some((u) => ![...pr.w].some((w) => near(w, u)))) continue;
      out.push({ it: x.it, score });
    }
    out.sort((a, b) => b.score - a.score);
    // 1위와 너무 차이 나는 후보는 빼서 엉뚱한 술이 섞이지 않게
    const top = out[0]?.score || 0;
    return out.filter((r) => r.score >= top * 0.45).slice(0, limit);
  }

  /** 느슨한 후보: 확실하진 않지만 라벨 글자와 이름이 비슷한 술 (흐릿·필기체 라벨에서 고를 거리를 주려고) */
  function loose(text, exclude = new Set(), limit = 8, db = window.LIQUORS) {
    INDEX ||= buildIndex(db);
    const { items, idf, cdf } = INDEX;
    const rareHan = [...new Set(cjk(text))].filter((c) => (cdf.get(c) || 0) > 0 && cdf.get(c) <= 40);   // 獺 처럼 드문 한자는 한 글자만 읽혀도 단서
    const ocr = [...new Set(latinTokens(text))].filter((t) => t.length >= 4);
    const ocrHangul = hangulTokens(text);
    const ocrHanBi = bigrams(cjk(text));
    const near = (o, t) => {
      if (o === t) return 1;
      const m = t.length >= 6 ? 2 : t.length >= 5 ? 1 : 0, d = m ? lev(o, t, m) : 9;
      if (d === 1) return 0.9;
      if (o.length >= 5 && t.length >= 5 && o.slice(0, 5) === t.slice(0, 5)) return 0.8;   // 앞 다섯 글자가 같으면 (끝이 잘린 글자)
      return d <= m ? 0.45 : 0;   // 두 글자 틀린 건 약하게 (hennesy → hennessy 는 1, henners 는 2)
    };
    const best = (t) => ocr.reduce((m, o) => Math.max(m, near(o, t)), 0);
    const out = [];
    for (const x of items) {
      if (exclude.has(x.it.id)) continue;
      let s = 0, hits = 0;
      for (const t of [...x.nameLatin, ...x.aliasLatin]) if (t.length >= 4) { const w = best(t); if (w) { s += idf(t) * w; hits++; } }
      for (const t of x.prodLatin) if (t.length >= 4) { const w = best(t); if (w) { s += idf(t) * 0.6 * w; hits++; } }
      for (const t of x.hangul) if (ocrHangul.some((o) => o === t || (o.length >= 2 && t.includes(o)) || o.includes(t))) { s += idf(t); hits++; }
      for (const h of x.han) {
        const hb = bigrams(h); let common = 0; hb.forEach((b) => ocrHanBi.has(b) && common++);
        if (common && common / Math.min(hb.size, ocrHanBi.size) >= 0.5) { s += 3 * common / hb.size + h.length / 3; hits++; break; }
      }
      if (rareHan.length) { const all = x.han.join(""); for (const c of rareHan) if (all.includes(c)) { s += 6; hits++; } }
      if (!hits || s < 3) continue;
      out.push({ it: x.it, score: s, loose: true });
    }
    out.sort((a, b) => b.score - a.score);
    const top = out[0]?.score || 0;
    return out.filter((r) => r.score >= top * 0.35).slice(0, limit);   // 1위와 너무 먼 후보는 뺀다
  }

  /** 사진에서 읽은 글자로 '이 술'이라고 말해도 되는 것만. 병 사진에서는 잡음 글자가 많이 나와서 match 보다 엄격하다:
   *  이름의 절반 이상이 라벨에 있고, 브랜드 글자가 충분히(6자↑) 거의 그대로 읽혀야 한다. 아니면 빈 목록 → 구글 렌즈로 안내 */
  function confident(text, limit = 5) {
    const found = match(text, window.LIQUORS, limit); if (!found.length) return [];
    const { items, idf } = INDEX, byId = (INDEX.byId ||= new Map(items.map((x) => [x.it.id, x])));
    const latin = [...new Set(latinTokens(text))], hangul = new Set(hangulTokens(text)), han = cjk(text), hanBi = bigrams(han);
    const read = (t) => latin.some((o) => o === t || (t.length >= 6 && lev(o, t, 1) <= 1));
    return found.filter(({ it }) => {
      const x = byId.get(it.id);
      if (x.han.some((h) => { const hb = bigrams(h); let c = 0; hb.forEach((b) => hanBi.has(b) && c++); return (h.length >= 3 && han.includes(h)) || (c >= 3 && c / hb.size >= 0.6); })) return true;
      const ko = x.hangul.filter((t) => hangul.has(t)).join("").length;
      const names = [...new Set([...x.nameLatin, ...x.aliasLatin])].filter(read);
      if (ko >= 3 || (ko >= 2 && names.length)) return true;
      const total = x.nameLatin.reduce((s, t) => s + idf(t), 0), got = x.nameLatin.filter(read).reduce((s, t) => s + idf(t), 0);
      const brand = [...new Set([...names, ...x.prodLatin.filter(read)])].filter((t) => !GRAPES.has(t) && idf(t) > 3).join("").length;
      return brand >= 6 && total > 0 && got / total >= 0.5;
    });
  }

  /** 고를 후보: 확실한 것 먼저, 모자라면 비슷한 이름으로 채워 최대 limit 개 */
  function candidates(text, limit = 8) {
    const sure = match(text, window.LIQUORS, limit);
    const ids = new Set(sure.map((r) => r.it.id));
    // 확실한 후보가 있으면 비슷한 이름은 3개까지만 덧붙인다 (엉뚱한 술이 줄줄이 붙지 않게)
    return [...sure, ...loose(text, ids, sure.length ? Math.min(3, limit - sure.length) : limit)];
  }

  /** 웹 검색에 넘길 깔끔한 라벨 글자 (의미 있는 단어만, 최대 8개) */
  function queryFrom(text) {
    const words = [...latinTokens(text).filter((t) => t.length >= 4 || /\d/.test(t)), ...hangulTokens(text)];
    const han = String(text || "").match(/[぀-ヿ㐀-鿿]{2,}/g) || [];
    const years = String(text || "").match(/\b(19|20)\d{2}\b/g) || [];
    const uniq = [...new Set([...words, ...han])].slice(0, 8);
    return [...uniq, ...years.slice(0, 1)].join(" ").replace(/\b\w/g, (c) => c.toUpperCase());
  }

  /* ── 글자 인식 엔진 ───────────────── */
  let libPromise = null, worker = null, workerLangs = "";
  function loadLib() {
    libPromise ||= new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = `${BASE}/tesseract.min.js`; s.onload = () => res(window.Tesseract); s.onerror = () => rej(new Error("엔진을 불러오지 못했어요"));
      document.head.appendChild(s);
    });
    return libPromise;
  }
  // 한 번에 하나씩 (읽는 중에 다시 찍어도 엔진을 두 개 띄우지 않게)
  let queue = Promise.resolve();
  function recognize(...a) { const p = queue.then(() => recognizeNow(...a)); queue = p.catch(() => {}); return p; }
  async function recognizeNow(blob, langs, onProgress) {
    const T = await loadLib();
    const key = langs.join("+");
    if (!worker) {
      worker = await T.createWorker(langs, T.OEM.LSTM_ONLY, {
        workerPath: `${BASE}/worker.min.js`, corePath: `${BASE}/core`, langPath: `${BASE}/lang`, gzip: true,
        logger: (m) => onProgress?.(m),
      });
      workerLangs = key;
    } else if (workerLangs !== key) {
      await worker.reinitialize(langs, T.OEM.LSTM_ONLY);
      workerLangs = key;
    }
    const { data } = await worker.recognize(blob);
    try { localStorage.setItem(READY_KEY, "1"); } catch {}
    return data.text || "";
  }

  /** 글자 인식용 이미지: 원본을 긴 변 2400px 이하로 (작은 글씨가 뭉개지지 않게 렌즈용 1600px 보다 크게) */
  async function ocrImage(shot) {
    if (!shot.file) return shot.blob;
    try {
      const bmp = await createImageBitmap(shot.file);
      const k = Math.min(1, 2400 / Math.max(bmp.width, bmp.height));
      const c = document.createElement("canvas"); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
      const g = c.getContext("2d");
      g.drawImage(bmp, 0, 0, c.width, c.height); bmp.close?.();
      // 흑백으로 바꾸고 밝기 범위를 넓혀(대비) 어두운 병·금박 라벨의 글자를 또렷하게
      const img = g.getImageData(0, 0, c.width, c.height), d = img.data, hist = new Uint32Array(256);
      for (let i = 0; i < d.length; i += 4) { const y = (d[i] * 299 + d[i + 1] * 587 + d[i + 2] * 114) / 1000 | 0; d[i] = y; hist[y]++; }
      const n = d.length / 4; let lo = 0, hi = 255, acc = 0;
      while (lo < 255 && (acc += hist[lo]) < n * 0.01) lo++;
      acc = 0; while (hi > 0 && (acc += hist[hi]) < n * 0.01) hi--;
      const k2 = hi > lo ? 255 / (hi - lo) : 1;
      for (let i = 0; i < d.length; i += 4) { const v = Math.max(0, Math.min(255, (d[i] - lo) * k2)); d[i] = d[i + 1] = d[i + 2] = v; }
      g.putImageData(img, 0, 0);
      return c;
    } catch { return shot.blob; }
  }
  // 의미 있는 글자가 6자 이상일 때만 '읽었다'고 본다 (필기체에서 나오는 'Alin' 같은 잡음 제외)
  const readable = (text) => (String(text).match(/[A-Za-z]{3,}|[가-힣]{2,}|[\u3040-\u30ff\u3400-\u9fff]{2,}/g) || []).join("").length >= 6;

  /* ── 카메라 시트에 붙는 화면 ───────────────── */
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isReady = () => { try { return localStorage.getItem(READY_KEY) === "1"; } catch { return false; } };
  const STAGE = { "loading tesseract core": "글자 인식 엔진 준비 중", "initializing tesseract": "엔진 시작 중", "loading language traineddata": "언어 데이터 받는 중",
    "initializing api": "언어 준비 중", "recognizing text": "라벨 글자 읽는 중" };

  /** 카메라 시트의 상자(box)에 라벨 읽기 → 후보 목록을 그린다. 확실한 술이 있을 때만 목록을 그리고, onResult(찾음?)로 알린다 */
  function attach(box, shot, { onResult } = {}) {
    const close = () => box.closest(".sheet-wrap")?.remove();
    const job = box._job = {};   // 읽는 동안 렌즈에서 복사한 이름을 먼저 보여 줬거나 시트를 닫았으면 이 결과로 덮어쓰지 않는다
    const stale = () => box._job !== job || !box.isConnected;
    const status = (msg, pct) => {
      if (stale()) return;
      box.innerHTML = `<div class="ocr-status"><span class="ocr-spin"></span><span>${esc(msg)}${pct != null ? ` ${pct}%` : ""}</span></div>
        ${isReady() ? "" : `<p class="hint ocr-note">처음 한 번은 글자 인식 데이터(약 7MB)를 내려받아요. 다음부터는 바로 읽습니다.</p>`}`;
    };
    async function run() {
      status("라벨 글자 읽는 중");
      const progress = (m) => status(STAGE[m.status] || "준비 중", m.progress != null && m.progress < 1 ? Math.round(m.progress * 100) : null);
      try {
        const image = await ocrImage(shot);
        let text = await recognize(image, ["eng"], progress);
        if (stale()) return;
        if (!match(text).length) {                // 영어로 확실히 못 찾으면 한·중·일 문자로 한 번 더
          status("한국어·일본어·중국어로 다시 읽는 중");
          text = `${text}\n${await recognize(image, ["kor", "jpn", "chi_sim"], progress)}`;
        }
        if (!stale()) show(text);
      } catch (e) {
        if (stale()) return;
        onResult?.(false);
        box.innerHTML = `<p class="hint ocr-note">라벨을 읽지 못했어요 (${esc(e.message || e)}). 이름을 직접 넣어 찾아보세요.</p>`;
      }
    }
    const show = (text) => {
      const list = confident(text);
      onResult?.(list.length > 0);
      if (list.length) return render(box, text, { list });
      box._job = null; window.LabelOCR.lastText = text;   // 애매하면 엉뚱한 목록 대신 구글 렌즈로
      box.innerHTML = `<div class="ocr-h">라벨 글자만으로는 찾지 못했어요</div>
        <p class="hint ocr-note" style="text-align:left">구글 렌즈는 병과 라벨 모양까지 보고 찾아요.</p>`;
    };
    run();
  }

  /** 글자(라벨 읽기·구글 렌즈에서 복사한 이름) → 수록된 술 후보를 상자에 그린다 */
  function render(box, text, { onText, lens, list = candidates(text) } = {}) {
    const close = () => box.closest(".sheet-wrap")?.remove();
    box._job = null;
    window.LabelOCR.lastText = text;   // 마지막으로 읽은 글자 (문제 확인용)
    const sure = list.filter((r) => !r.loose).length;
    if (lens) onText?.(String(text).replace(/\s+/g, " ").trim().slice(0, 80));
    else if (readable(text)) onText?.(queryFrom(text));
    const { itemRow, go } = window.SulApp;
    box.innerHTML = list.length
      ? `<div class="ocr-h">${sure ? "이 술인가요?" : "비슷한 이름의 술"} <small>눌러서 고르세요</small></div>
         ${sure || lens ? "" : `<p class="hint ocr-note" style="text-align:left">라벨 글자가 흐릿해 정확하지 않을 수 있어요.</p>`}
         <div class="list ocr-list">${list.map((r) => itemRow(r.it)).join("")}</div>`
      : lens ? `<div class="ocr-h">수록된 술에서 찾지 못했어요</div>
         <p class="hint ocr-note" style="text-align:left">아래 칸의 이름으로 <b>찾기</b>를 누르면 웹 정보까지 찾아봐요.</p>`
      : `<div class="ocr-h">${readable(text) ? "수록된 술에서 찾지 못했어요" : "라벨 글자를 읽지 못했어요"}</div>
         <p class="hint ocr-note" style="text-align:left">${readable(text) ? "읽은 글자를 아래 칸에서 고쳐 검색하거나, 구글 렌즈로 찾아보세요."
           : "필기체·장식 글씨는 읽기 어려워요. 라벨이 화면에 가득 차게, 밝은 곳에서 다시 찍거나 구글 렌즈를 써 보세요."}</p>`;
    box.querySelectorAll(".item[data-id]").forEach((el) => (el.onclick = () => { close(); go(`#/item/${encodeURIComponent(el.dataset.id)}/overview`); }));
  }

  window.LabelOCR = { attach, render, match, loose, candidates, confident, queryFrom };
})();
