/* 술사전 — 검색 중심 앱 (외부 AI 연동 없음) */
import { setupCellar } from "./cellar.js";
const CATS = window.CATEGORIES;
const DB = window.LIQUORS;
// 사케 평가는 さけのわ(일본 최대 사케 유저 평점·랭킹)만 사용
for (const it of DB) if (it.cat === "sake") it.ratings = (it.ratings || []).filter((r) => r.src.startsWith("さけのわ"));
const $ = (s, r = document) => r.querySelector(s);
// 화면 언어 (i18n.js) — t("한국어 문구") → 선택한 언어
const LANG = window.I18N?.lang || "ko";
const FS_BOOST = 1.5;   // 앱 전체 글자 1.5배 (설정의 글자 크기 배율에 곱함)
const t = window.I18N?.t || ((s) => s);
document.documentElement.lang = LANG;
if (LANG !== "ko") document.title = t("오늘술상");
// 한국어가 아니면 새로 그려지는 화면의 고정 문구를 자동 번역
if (LANG !== "ko" && window.I18N) {
  const tr = (root) => window.I18N.translate(root);
  new MutationObserver((ms) => { for (const m of ms) m.addedNodes.forEach((n) => (n.nodeType === 1 ? tr(n) : n.nodeType === 3 && n.parentElement && tr(n.parentElement))); })
    .observe(document.body, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", () => tr(document.body));
  queueMicrotask(() => tr(document.body));
}
const view = $("#view");

/* ───────── 유틸 ───────── */
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const safeUrl = (u) => (/^https?:\/\//i.test(u || "") ? esc(u) : "#");
const enc = encodeURIComponent;
const fmtUSD = (n) => (n == null ? "—" : "$" + Number(n).toLocaleString("en-US"));
const store = {
  get(k, d) { try { const v = localStorage.getItem("sulsajeon." + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("sulsajeon." + k, JSON.stringify(v)); } catch {} },
  del(k) { try { localStorage.removeItem("sulsajeon." + k); } catch {} },
};
if (store.get("d2", true) === false) store.del("d2");   // v334: 디자인 시안 선택지 제거 — 예전에 '기존 디자인'을 고른 사람도 현재 디자인으로
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.remove("hidden");
  t.onclick = () => t.classList.add("hidden");   // 눌러서 닫기
  // 긴 내용(대시보드 막대 설명 등)은 읽을 시간만큼 더 오래 보여 준다
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.add("hidden"), Math.min(9000, 2600 + String(msg).length * 45));
}
const googleUrl = (q) => `https://www.google.com/search?q=${enc(q)}`;

/* ───────── 한글 검색 엔진 (초성 · 부분 · 조합 중 글자) ───────── */
const CHO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
const JONG = ["", "ㄱ", "ㄲ", "ㄳ", "ㄴ", "ㄵ", "ㄶ", "ㄷ", "ㄹ", "ㄺ", "ㄻ", "ㄼ", "ㄽ", "ㄾ", "ㄿ", "ㅀ", "ㅁ", "ㅂ", "ㅄ", "ㅅ", "ㅆ", "ㅇ", "ㅈ", "ㅊ", "ㅋ", "ㅌ", "ㅍ", "ㅎ"];
// 입력 중인 마지막 글자의 받침이 사실은 다음 글자의 초성일 수 있음: [남는 받침, 다음 초성]
const JONG_SPLIT = {};
JONG.forEach((j, i) => { if (i && CHO.includes(j)) JONG_SPLIT[i] = [0, j]; });
Object.assign(JONG_SPLIT, { 3: [1, "ㅅ"], 5: [4, "ㅈ"], 6: [4, "ㅎ"], 9: [8, "ㄱ"], 10: [8, "ㅁ"], 11: [8, "ㅂ"], 12: [8, "ㅅ"], 13: [8, "ㅌ"], 14: [8, "ㅍ"], 15: [8, "ㅎ"], 18: [17, "ㅅ"] });

function dec(ch) {
  const c = (ch || "").charCodeAt(0) - 0xac00;
  if (!(c >= 0 && c <= 11171)) return null;
  return { cho: (c / 588) | 0, jung: ((c % 588) / 28) | 0, jong: c % 28 };
}
const isJamo = (ch) => ch >= "ㄱ" && ch <= "ㆎ";
const hasHangul = (s) => /[가-힣ㄱ-ㆎ]/.test(s);

/** 정규화: 한글(완성형·자모)은 보존, 나머지는 NFKC + 악센트 제거 + 소문자, 가타카나→히라가나, 공백·기호 제거 */
// 외래어 표기 흔들림 흡수: 까/카, 따/타, 빠/파, 짜/차 · 쟈/자, 죠/조, 쥬/주, 져/저
const TENSE = { 1: 15, 4: 16, 8: 17, 13: 14 };              // ㄲ→ㅋ ㄸ→ㅌ ㅃ→ㅍ ㅉ→ㅊ (초성 인덱스)
const TENSE_J = { "ㄲ": "ㅋ", "ㄸ": "ㅌ", "ㅃ": "ㅍ", "ㅉ": "ㅊ" };
const GLIDE = { 2: 0, 6: 4, 12: 8, 17: 13 };                 // ㅑ→ㅏ ㅕ→ㅓ ㅛ→ㅗ ㅠ→ㅜ (ㅈ·ㅊ 뒤)
function foldKo(ch) {
  const d = dec(ch);
  if (!d) return TENSE_J[ch] || ch;
  let cho = TENSE[d.cho] ?? d.cho, jung = d.jung;
  if ((cho === 12 || cho === 14) && GLIDE[jung] != null) jung = GLIDE[jung];
  return String.fromCharCode(0xac00 + (cho * 21 + jung) * 28 + d.jong);
}
function norm(s) {
  let out = "";
  for (const ch of String(s || "")) {
    if (dec(ch) || isJamo(ch)) { out += foldKo(ch); continue; }
    out += ch.normalize("NFKC").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  }
  return out
    .replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
    .replace(/[\s·・.,'’"\-–_()（）\/&!?:;]/g, "");
}

/** q가 t의 i 위치부터 일치하는지 (초성/조합 중 글자 허용) */
function matchAt(t, i, q) {
  const last = q.length - 1;
  for (let j = 0; j <= last; j++) {
    const qc = q[j], tc = t[i + j];
    if (tc === undefined) return false;
    if (CHO.includes(qc)) {                       // 초성 한 글자: 해당 초성으로 시작하는 음절이면 OK
      const d = dec(tc);
      if (!(tc === qc || (d && CHO[d.cho] === qc))) return false;
      continue;
    }
    const qd = dec(qc);
    if (qd && j === last) {                       // 마지막 음절은 조합 중일 수 있음
      const td = dec(tc);
      if (!td || td.cho !== qd.cho || td.jung !== qd.jung) return false;
      if (qd.jong === 0 || td.jong === qd.jong) continue;
      const sp = JONG_SPLIT[qd.jong];             // 예: '벤' → '베' + 다음 글자 초성 'ㄴ'
      if (sp && td.jong === sp[0]) {
        const nx = t[i + j + 1], nd = dec(nx);
        if ((nd && CHO[nd.cho] === sp[1]) || nx === sp[1]) continue;
      }
      return false;
    }
    if (tc !== qc) return false;                  // 그 밖의 문자는 정확히 일치
  }
  return true;
}
/** 0(불일치) ~ 1.3(앞부분 일치) */
function korScore(t, q) {
  if (!q || q.length > t.length + 1) return 0;
  for (let i = 0; i + q.length <= t.length + 0; i++) if (matchAt(t, i, q)) return i === 0 ? 1.3 : 1.1;
  return 0;
}
const bigrams = (s) => { const a = new Set(); for (let i = 0; i < s.length - 1; i++) a.add(s.slice(i, i + 2)); return a; };
function dice(a, b) {
  if (a.length < 2 || b.length < 2) return a === b ? 1 : 0;
  const A = bigrams(a), B = bigrams(b); let n = 0; A.forEach((x) => B.has(x) && n++);
  return (2 * n) / (A.size + B.size);
}

/* ───────── 사용자 수정 · 사용자 항목 반영 ───────── */
const EDITS = store.get("edits", {});        // { [id]: {필드} } — 내장 항목 수정분
const USER = store.get("useritems", {});     // { [id]: item } — 웹 결과를 저장한 항목
const EMPTY = (v) => v == null || v === "" || v === "—" || (Array.isArray(v) && !v.length);
function applyFields(it, f) {
  for (const [k, v] of Object.entries(f)) {
    if (k === "krw") it.price = v ? { local: Number(v), cur: "KRW", basis: "직접 입력" } : null;        // 예전 버전 수정분
    else if (k === "usd") it.price = v ? { local: Number(v), cur: "USD", basis: "직접 입력" } : null;
    else if (k === "ingredients") it.ingredients = String(v || "").split(/[,/·]/).map((s) => s.trim()).filter(Boolean).map((name) => ({ name }));
    else it[k] = v;
  }
  if (f.cat) it.pairing = pickPreset(it.cat, [it.ko, it.en, it.style].join(" "));
  it.edited = true;
  return it;
}
for (const [id, f] of Object.entries(EDITS)) { const it = DB.find((x) => x.id === id); if (it) applyFields(it, f); }
for (const u of Object.values(USER)) { if (!DB.some((x) => x.id === u.id)) DB.push(u); }
/* 분류 정리: 소주 + 막걸리·전통주 → '한국술', 일본산 기타 주류(쇼추·우메슈·재패니즈 진) → '사케·일본술',
   나머지 기타 주류 → '칵테일·보드카 등' */
const fixCat = (it) => { if (it.cat === "soju") it.cat = "makgeolli"; else if (it.cat === "other" && /일본|japan/i.test(it.country || "")) it.cat = "sake"; return it; };
DB.forEach(fixCat);
if (CATS.makgeolli) Object.assign(CATS.makgeolli, { ko: "한국술", en: "Korean Sool" });
if (CATS.sake) Object.assign(CATS.sake, { ko: "사케&쇼추", en: "Sake & Shochu" });
if (CATS.other) Object.assign(CATS.other, { ko: "칵테일·보드카 등", en: "Cocktails & Spirits" });
delete CATS.soju;
if (LANG !== "ko") for (const c of Object.values(CATS)) c.ko = t(c.ko);

/* ───────── 검색 인덱스 ───────── */
let INDEX = [];
// 원료(영문 품종명)를 한글로도 찾을 수 있게 — "나파 까베르네", "말벡 멘도사" 같은 검색용
const KO_GRAPE = [
  [/cabernet sauvignon/i, "까베르네 소비뇽 카베르네"], [/cabernet franc/i, "까베르네 프랑 카베르네"], [/pinot noir|spätburgunder/i, "피노 누아"],
  [/merlot/i, "메를로 멀롯"], [/syrah|shiraz/i, "시라 쉬라즈 시라즈"], [/malbec/i, "말벡"], [/carmen[eè]re/i, "까르메네르"],
  [/zinfandel|primitivo/i, "진판델 프리미티보"], [/sangiovese/i, "산지오베제"], [/nebbiolo|chiavennasca/i, "네비올로"],
  [/tempranillo|tinto fino|tinta de toro/i, "템프라니요"], [/grenache|garnacha|cannonau/i, "그르나슈 가르나차"], [/mourv[eè]dre|monastrell|mataro/i, "무르베드르 모나스트렐"],
  [/gamay/i, "가메"], [/barbera/i, "바르베라"], [/chardonnay/i, "샤르도네 샤도네이"], [/sauvignon blanc/i, "소비뇽 블랑"],
  [/riesling/i, "리슬링"], [/pinot gri/i, "피노 그리 피노 그리지오"], [/gew[uü]rz/i, "게뷔르츠트라미너"], [/viognier/i, "비오니에"],
  [/chenin/i, "슈냉 블랑"], [/albari/i, "알바리뇨"], [/muscat|moscat/i, "모스카토 뮈스카"], [/gr[uü]ner/i, "그뤼너 펠트리너"],
  [/s[ée]millon/i, "세미용"], [/touriga/i, "투리가 나시오날"], [/pinotage/i, "피노타지"], [/tannat/i, "타나"], [/aglianico/i, "알리아니코"],
  [/nero d'avola/i, "네로 다볼라"], [/corvina/i, "코르비나"], [/assyrtiko/i, "아시르티코"], [/furmint/i, "푸르민트 퍼민트"], [/saperavi/i, "사페라비"],
];
// 한글 표기 흔들림 (같은 이름을 다르게 적는 경우)
const KO_VARIANT = [["패피", "파피"], ["까베르네", "카베르네"], ["샤르도네", "샤도네이"], ["쥬욘다이", "주욘다이"], ["꼬냑", "코냑"], ["샤토", "샤또"], ["끌로", "클로"]];
function buildIndex() {
  INDEX = DB.map((it) => {
    const ing = (it.ingredients || []).map((g) => g.name).join(" ");
    const koGrape = KO_GRAPE.filter(([re]) => re.test(ing)).map(([, k]) => k).join(" ");
    const variants = [];
    for (const [a, b] of KO_VARIANT) { if (it.ko?.includes(a)) variants.push(it.ko.replaceAll(a, b)); else if (it.ko?.includes(b)) variants.push(it.ko.replaceAll(b, a)); }
    return {
      it,
      keys: [...new Set([it.ko, it.en, it.ja, it.zh, it.query, ...variants, ...(it.aliases || [])].filter(Boolean).map(norm))],
      extra: norm([it.producer, it.style, it.region, it.country, CATS[it.cat]?.ko, ing, koGrape].join(" ")),
    };
  });
}
buildIndex();
// 일본어·영어 화면: 한글 술 이름이 화면 어디에 나와도 그 언어 이름으로 바뀌게 등록
if (LANG !== "ko" && window.I18N?.add) for (const it of DB) { const n = LANG === "ja" ? it.ja || it.en : LANG === "zh" ? it.zh || it.en : it.en; if (it.ko && n) window.I18N.add(it.ko, n); }
function searchScored(q, limit = 50) {
  const nq = norm(q); if (!nq) return [];
  const kor = hasHangul(nq);
  const extraOk = kor ? (nq.match(/[가-힣]/g) || []).length >= 2 : nq.length >= 2;
  const toks = [...new Set(String(q).split(/[\s,·/]+/).map(norm).filter(Boolean))];
  const res = [];
  for (const { it, keys, extra } of INDEX) {
    let best = 0;
    for (const k of keys) {
      if (k === nq) { best = 1.5; break; }
      if (kor) best = Math.max(best, korScore(k, nq));
      else if (k.startsWith(nq)) best = Math.max(best, 1.3);
      else if (k.includes(nq)) best = Math.max(best, 1.1);
      else if (nq.length >= 3) { const d = dice(k, nq); if (d >= 0.5) best = Math.max(best, d); }
    }
    // 생산자·스타일·산지 등 보조 필드는 완성 글자 2자 이상일 때만 (초성 검색 잡음 방지)
    if (!best && extraOk && (kor ? korScore(extra, nq) : extra.includes(nq))) best = 0.6;
    // 여러 단어: 순서와 상관없이 모든 단어가 이름(또는 생산자·산지 등)에 들어 있으면 일치
    if (toks.length > 1 && best < 1) {
      let inName = 0, ok = true;
      for (const t of toks) {
        const hit = (s) => (hasHangul(t) ? korScore(s, t) > 0 : s.includes(t));
        if (keys.some(hit)) inName++;
        else if (!hit(extra)) { ok = false; break; }
      }
      if (ok) best = Math.max(best, inName === toks.length ? 1.0 : 0.8);
    }
    if (best) res.push([best, it]);
  }
  return res.sort((a, b) => b[0] - a[0] || (a[1].ko || "").localeCompare(b[1].ko || "", "ko")).slice(0, limit);
}
const search = (q, limit) => searchScored(q, limit).map((r) => r[1]);
const findById = (id) => DB.find((x) => x.id === id);

/* ───────── 이름으로 종류·품종 추론 ───────── */
const GRAPES = [
  ["까베르네 소비뇽", "Cabernet Sauvignon", /(까베르네|카베르네)\s*소비뇽|cabernet\s*sauvignon/i, "레드"],
  ["까베르네 프랑", "Cabernet Franc", /(까베르네|카베르네)\s*프랑|cabernet\s*franc/i, "레드"],
  ["피노 누아", "Pinot Noir", /피노\s*누아|피노\s*느와|pinot\s*noir/i, "레드"],
  ["메를로", "Merlot", /메를로|멀롯|merlot/i, "레드"],
  ["쉬라즈", "Shiraz/Syrah", /쉬라즈|시라즈|시라(?!노)|shiraz|syrah/i, "레드"],
  ["말벡", "Malbec", /말벡|malbec/i, "레드"],
  ["까르메네르", "Carmenère", /까르메네르|카르메네르|carmen[eè]re/i, "레드"],
  ["진판델", "Zinfandel", /진판델|zinfandel/i, "레드"],
  ["산지오베제", "Sangiovese", /산지오베제|sangiovese|키안티|chianti|브루넬로|brunello/i, "레드"],
  ["네비올로", "Nebbiolo", /네비올로|nebbiolo|바롤로|barolo|바르바레스코|barbaresco/i, "레드"],
  ["템프라니요", "Tempranillo", /템프라니요|tempranillo|리오하|rioja/i, "레드"],
  ["그르나슈", "Grenache/Garnacha", /그르나슈|가르나차|grenache|garnacha/i, "레드"],
  ["가메", "Gamay", /가메|gamay|보졸레|beaujolais/i, "레드"],
  ["프리미티보", "Primitivo", /프리미티보|primitivo/i, "레드"],
  ["몬테풀치아노", "Montepulciano", /몬테풀치아노|montepulciano/i, "레드"],
  ["바르베라", "Barbera", /바르베라|barbera/i, "레드"],
  ["샤르도네", "Chardonnay", /샤르도네|샤도네이|샤도네|chardonnay|샤블리|chablis/i, "화이트"],
  ["소비뇽 블랑", "Sauvignon Blanc", /소비뇽\s*블랑|sauvignon\s*blanc|상세르|sancerre/i, "화이트"],
  ["리슬링", "Riesling", /리슬링|riesling/i, "화이트"],
  ["피노 그리지오", "Pinot Grigio/Gris", /피노\s*그리(지오)?|pinot\s*gri(gio|s)/i, "화이트"],
  ["게뷔르츠트라미너", "Gewürztraminer", /게뷔르츠|gew[uü]rztraminer/i, "화이트"],
  ["비오니에", "Viognier", /비오니에|viognier/i, "화이트"],
  ["슈냉 블랑", "Chenin Blanc", /슈냉\s*블랑|chenin\s*blanc/i, "화이트"],
  ["알바리뇨", "Albariño", /알바리뇨|albari[ñn]o/i, "화이트"],
  ["모스카토", "Moscato", /모스카토|moscato|muscat|뮈스카/i, "스위트"],
  ["네로 다볼라", "Nero d'Avola", /네로\s*다볼라|nero\s*d.?avola/i, "레드"],
  ["네렐로 마스칼레제", "Nerello Mascalese", /네렐로\s*마스칼레제|nerello\s*mascalese/i, "레드"],
  ["프라파토", "Frappato", /프라파토|frappato/i, "레드"],
  ["카리칸테", "Carricante", /카리칸테|carricante/i, "화이트"],
  ["그릴로", "Grillo", /그릴로|grillo/i, "화이트"],
  ["인졸리아", "Inzolia", /인졸리아|inzolia/i, "화이트"],
  ["카타라토", "Catarratto", /카타라토|catarratto/i, "화이트"],
  ["그레카니코", "Grecanico", /그레카니코|grecanico/i, "화이트"],
  ["지비보", "Zibibbo", /지비보|zibibbo/i, "스위트"],
];
const NAME_RULES = [
  ["makgeolli", /(막걸리|탁주|동동주|약주|청주(?!.*일본)|전통주|복분자주|매실주|과실주|makgeolli)/i],
  ["makgeolli", /(?<!일본\s?)(소주|희석식|증류식\s*소주|soju)/i],
  ["sake", /(사케|니혼슈|준마이|다이긴죠|긴죠|혼죠조|sake|nihonshu|junmai|ginjo|日本酒|純米|吟醸)/i],
  ["baijiu", /(고량주|백주|바이주|마오타이|우량예|이과두|baijiu|白酒|高粱|茅台|五粮|二锅头)/i],
  ["cognac", /(꼬냑|코냑|브랜디|아르마냑|칼바도스|\bv\.?s\.?o\.?p\b|\bx\.?o\b|cognac|brandy|armagnac|calvados)/i],
  ["whisky", /(위스키|위스키|싱글\s*몰트|블렌디드\s*몰트|버번|스카치|라이\s*위스키|whisk(e)?y|single\s*malt|bourbon|scotch)/i],
  ["beer", /(맥주|라거|에일|\bipa\b|스타우트|필스너|바이젠|둔켈|포터|사워\s*비어|beer|lager|\bale\b|stout|pils(e|ne)r|weiss|porter)/i],
  ["wine", /(와인|포도주|샤또|샤토|도멘|끌로|메종|와이너리|빈야드|에스테이트|그랑\s*크뤼|프르미에|리제르바|레세르바|크리안자|샴페인|스파클링|프로세코|까바|château|chateau|domaine|\bclos\b|winery|vineyard|estate|grand\s*cru|reserva|champagne|prosecco|\bcava\b|wine)/i],
  ["other", /(보드카|\bgin\b|진\s|런던\s*드라이|럼|데킬라|메스칼|리큐어|베르무트|압생트|쇼추|일본\s*소주|vodka|\brum\b|tequila|mezcal|liqueur|vermouth|absinthe|shochu)/i],
];
function inferFromName(name) {
  const s = String(name || "");
  const grapes = GRAPES.filter(([, , re]) => re.test(s));
  let cat = (NAME_RULES.find(([, re]) => re.test(s)) || [null])[0];
  if (!cat && grapes.length) cat = "wine";
  const color = grapes[0]?.[3];
  return {
    cat, grapes: grapes.map(([ko, en]) => ({ name: en, note: ko })),
    style: cat === "wine" && grapes.length ? `${color || "레드"} · ${grapes.map((g) => g[0]).join(" / ")}` : "",
  };
}
const guessCat = (text) => inferFromName(text).cat || "other";
function pickPreset(cat, text) {
  const t = String(text || "").toLowerCase();
  const map = {
    wine: /스파클링|샴페인|champagne|prosecco|cava|sparkling|브뤼|brut/.test(t) ? "bubbly" : /모스카토|moscato|스위트|sweet|아이스와인|포트|port/.test(t) ? "sweet" : /화이트|white|샤르도네|chardonnay|소비뇽 ?블랑|sauvignon blanc|리슬링|riesling|샤블리|chablis/.test(t) ? "whiteCrisp" : /피노 ?누아|pinot noir|부르고뉴|bourgogne|보졸레/.test(t) ? "pinot" : /산지오베제|키안티|chianti|바롤로|barolo|브루넬로/.test(t) ? "italian" : /템프라니요|리오하|rioja/.test(t) ? "spanish" : "redFull",
    sake: /쇼추|shochu|焼酎|고구마 소주|보리 소주/.test(t) ? "shochu" : /우메슈|梅酒|리큐어|liqueur/.test(t) ? "liqueur" : /\bgin\b|진$|재패니즈 진/.test(t) ? "spirit" : /긴죠|ginjo|吟醸/.test(t) ? "sakeGinjo" : /생주|나마|nama|生/.test(t) ? "sakeNama" : "sakeJunmai",
    whisky: /아일라|islay|피트|peat|라프로익|laphroaig|아드벡|ardbeg|탈리스커|talisker|라가불린/.test(t) ? "scotchPeat" : /버번|bourbon|테네시|tennessee|켄터키|kentucky|라이 ?위스키|rye/.test(t) ? "bourbon" : /일본|japan|산토리|suntory|니카|nikka/.test(t) ? "japanese" : /셰리|sherry/.test(t) ? "scotchSherry" : /블렌디드|blended/.test(t) ? "blend" : /아일랜드|irish/.test(t) ? "irish" : "scotchLight",
    cognac: "cognac", baijiu: "baijiu", beer: "beer", soju: "soju",
    makgeolli: /소주|soju|증류/.test(t) ? "soju" : /막걸리|탁주|makgeolli/.test(t) ? "makgeolli" : "yakju",
    other: /리큐어|liqueur|베르무트|vermouth/.test(t) ? "liqueur" : /쇼추|shochu|일본 소주/.test(t) ? "shochu" : "spirit",
  };
  return window.PAIRING_PRESETS[map[cat] || "spirit"];
}

/* ───────── 한글 → 영문 표기 (사전 + 로마자 표기) ───────── */
const KO_DICT = {
  "샤또": "Château", "샤토": "Château", "도멘": "Domaine", "끌로": "Clos", "메종": "Maison", "까베르네": "Cabernet", "카베르네": "Cabernet",
  "소비뇽": "Sauvignon", "피노": "Pinot", "누아": "Noir", "샤르도네": "Chardonnay", "샤도네이": "Chardonnay", "메를로": "Merlot", "블랑": "Blanc",
  "루즈": "Rouge", "그랑": "Grand", "크뤼": "Cru", "리제르바": "Riserva", "레세르바": "Reserva", "리저브": "Reserve", "쉬라즈": "Shiraz", "시라": "Syrah",
  "말벡": "Malbec", "리슬링": "Riesling", "모스카토": "Moscato", "브뤼": "Brut", "로제": "Rosé", "레드": "Red", "화이트": "White", "스파클링": "Sparkling",
  "위스키": "Whisky", "싱글몰트": "Single Malt", "싱글": "Single", "몰트": "Malt", "블렌디드": "Blended", "버번": "Bourbon", "스카치": "Scotch",
  "오크": "Oak", "캐스크": "Cask", "셰리": "Sherry", "배럴": "Barrel", "에디션": "Edition", "엑스트라": "Extra", "블루": "Blue", "블랙": "Black",
  "골드": "Gold", "그린": "Green", "레이블": "Label", "라벨": "Label", "퀴베": "Cuvée", "꼬냑": "Cognac", "코냑": "Cognac", "브랜디": "Brandy",
  "맥주": "beer", "라거": "Lager", "에일": "Ale", "스타우트": "Stout", "사케": "sake", "준마이": "Junmai", "다이긴죠": "Daiginjo", "긴죠": "Ginjo",
  "피노누아": "Pinot Noir", "피노느와": "Pinot Noir", "까베르네소비뇽": "Cabernet Sauvignon", "카베르네소비뇽": "Cabernet Sauvignon", "소비뇽블랑": "Sauvignon Blanc",
  "샤또네프": "Châteauneuf", "그랑크뤼": "Grand Cru", "피노그리지오": "Pinot Grigio", "까베르네프랑": "Cabernet Franc",
  "소주": "soju", "막걸리": "makgeolli", "글렌": "Glen", "더블우드": "DoubleWood", "오리지널": "Original", "클래식": "Classic", "프리미엄": "Premium",
};
const BRAND = {};
// 내장 DB에서 한글·영문 이름의 단어 수가 같으면 단어끼리 짝지어 사전을 자동으로 만든다 (예: 무통→Mouton, 알파→Alpha)
const WORD = { "무똥": "Mouton", "로스차일드": "Rothschild", "라피뜨": "Lafite", "마고": "Margaux", "딸보": "Talbot", "탈보": "Talbot", "맥켈란": "Macallan", "글렌피딕": "Glenfiddich" };
for (const it of DB) {
  const kt = (it.ko || "").split(/\s+/), et = (it.en || "").replace(/^the\s+/i, "").replace(/[\[\]()]/g, "").split(/\s+/);
  if (kt.length === et.length && kt.length <= 6) kt.forEach((k, i) => { if (hasHangul(k) && !KO_DICT[k] && !WORD[k] && /^[A-Za-zÀ-ÿ]/.test(et[i])) WORD[k] = et[i]; });
}
for (const it of DB) {
  const k = (it.ko || "").split(/\s+/)[0], e = (it.en || "").replace(/^the\s+/i, "").split(/\s+/)[0];
  if (k && e && !KO_DICT[k] && !BRAND[k] && hasHangul(k) && /^[A-Za-z]/.test(e)) BRAND[k] = e;
}
const RR_CHO = ["g", "kk", "n", "d", "tt", "r", "m", "b", "pp", "s", "ss", "", "j", "jj", "ch", "k", "t", "p", "h"];
const RR_JUNG = ["a", "ae", "ya", "yae", "eo", "e", "yeo", "ye", "o", "wa", "wae", "oe", "yo", "u", "wo", "we", "wi", "yu", "eu", "ui", "i"];
const RR_JONG = ["", "k", "k", "k", "n", "n", "n", "t", "l", "k", "m", "l", "l", "l", "p", "l", "m", "p", "p", "t", "t", "ng", "t", "t", "k", "t", "p", "t"];
function romanize(word) {
  let out = "";
  for (const ch of word) { const d = dec(ch); out += d ? RR_CHO[d.cho] + RR_JUNG[d.jung] + RR_JONG[d.jong] : ch; }
  return out.charAt(0).toUpperCase() + out.slice(1);
}
function toLatin(q) {
  return q.split(/\s+/).filter(Boolean).map((w) => {
    const y = w.match(/^(\d+)년산?$/); if (y) return `${y[1]} Year`;
    if (!hasHangul(w)) return w;
    if (KO_DICT[w]) return KO_DICT[w];
    if (WORD[w]) return WORD[w];
    if (BRAND[w]) return BRAND[w];
    for (const [k, v] of Object.entries(KO_DICT)) {
      if (w.length <= k.length) continue;
      if (w.endsWith(k)) { const h = w.slice(0, -k.length); return `${KO_DICT[h] || WORD[h] || BRAND[h] || romanize(h)} ${v}`; }
      if (w.startsWith(k)) { const t = w.slice(k.length); return `${v} ${KO_DICT[t] || WORD[t] || BRAND[t] || romanize(t)}`; }
    }
    return romanize(w);
  }).join(" ");
}
/* ───────── 구글 자동완성 (JSONP) ───────── */
let sugSeq = 0;
function jsonp(url, ms = 3000) {
  return new Promise((resolve, reject) => {
    const cb = "__sulsajeon_gs" + (++sugSeq);
    const s = document.createElement("script");
    const done = () => { clearTimeout(timer); delete window[cb]; s.remove(); };
    const timer = setTimeout(() => { done(); reject(new Error("timeout")); }, ms);
    window[cb] = (data) => { done(); resolve(data); };
    s.onerror = () => { done(); reject(new Error("load error")); };
    s.src = url + "&callback=" + cb;
    document.head.appendChild(s);
  });
}
async function googleSuggest(q) {
  const data = await jsonp(`https://suggestqueries.google.com/complete/search?client=chrome&hl=ko&gl=kr&q=${enc(q)}`);
  const list = Array.isArray(data) && Array.isArray(data[1]) ? data[1] : [];
  return list.map((x) => (Array.isArray(x) ? x[0] : x)).filter((x) => typeof x === "string" && x.trim()).slice(0, 8);
}

/* ───────── 카메라 → 라벨 읽기(후보 고르기) · 구글 렌즈 ─────────
 * 구글이 외부 사이트에서 lens.google.com 으로 사진을 직접 올리는 요청(POST)을 403으로 막기 때문에,
 * 휴대폰 공유 기능으로 사진을 넘기고 공유 화면에서 'Google 렌즈'(또는 'Google로 검색')를 고르게 한다.
 * 렌즈가 알려 준 이름은 시트의 입력칸에 넣어 바로 수록된 술에서 찾는다. */
const camInput = $("#camInput");
function openCamera() { camInput.value = ""; camInput.click(); }
/* v355: 사진 검색 순서 — 앱 카메라 → 기기에서 라벨 글자 읽기(자동) → 원하는 술이 없으면 버튼으로 구글 렌즈
   (Gemini 키가 있으면 AI가 먼저). 렌즈에서 술 이름을 길게 눌러 '공유 › 오늘술상' 하면 share_target 으로 돌아와 바로 검색한다.
   렌즈 카메라를 바로 여는 주소(googleapp://lens)는 폰에서 렌즈 소개 웹페이지로만 넘어가서 쓰지 않는다. */
function photoSearch() {
  openCamera();   // 복사해 돌아온 경우는 시트(showLensSheet)가 클립보드를 읽어 처리한다
}
function sharedName(s) {
  s = String(s || "").replace(/https?:\/\/\S+/g, " ").split(/\n/).map((x) => x.trim()).filter(Boolean)[0] || "";
  return s.replace(/^["'“”‘’]+|["'“”‘’]+$/g, "").replace(/\s+/g, " ").trim().slice(0, 80);
}
// 공유로 들어온 경우 (manifest share_target: index.html?title=&text=&url=)
(() => {
  const sp = new URLSearchParams(location.search); if (!sp.has("text") && !sp.has("title")) return;
  const name = sharedName(sp.get("text")) || sharedName(sp.get("title"));
  history.replaceState(null, "", location.pathname + (name ? "#/search?q=" + enc(name) : "#/search"));
})();
camInput.addEventListener("change", async () => {
  const f = camInput.files?.[0]; if (!f) return;
  let shot;
  try { shot = await shrink(f); } catch { toast("사진을 열 수 없어요"); return; }
  shot.file = f;   // 라벨 글자 읽기는 더 큰 원본에서 (label-ocr.js)
  showLensSheet(shot, { ai: !!geminiKey() });
});
function shrink(file, max = 1600) {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const cv = document.createElement("canvas"); cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
      cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
      URL.revokeObjectURL(img.src);
      cv.toBlob((blob) => blob ? res({ blob, w: cv.width, h: cv.height, url: URL.createObjectURL(blob) }) : rej(new Error("encode")), "image/jpeg", 0.88);
    };
    img.onerror = () => rej(new Error("image"));
    img.src = URL.createObjectURL(file);
  });
}
const lensFile = (shot) => new File([shot.blob], "label.jpg", { type: "image/jpeg" });
const canShareShot = (shot) => !!navigator.canShare?.({ files: [lensFile(shot)] });
function openLensPage() {
  window.open("https://lens.google.com/", "_blank", "noopener");
  toast("렌즈 화면에서 방금 찍은 사진을 선택해 주세요");
}
/* v359: 렌즈 직접 업로드(lens.google.com/v3/upload)는 v352·v358 두 방식 모두 폰에서 '403 접근 금지' —
   구글이 다른 사이트에서 사진을 바로 올리는 것을 막는다. 공유 창 → Google(이미지 검색)만 쓴다. */
/* v356: 공유 창으로 보내기 (사용자가 Google 이미지 검색을 고른다)
   사진을 공유 화면으로 넘기고 → 사용자가 Google 렌즈를 고른다 (공식 경로, 렌즈 앱이 사진을 바로 검색). */
async function shareToLens(shot, auto) {   // auto: 찍자마자 자동으로 — 휴대폰이 막으면 조용히 그만두고 버튼을 기다림 (true = 보냄)
  if (!canShareShot(shot)) { if (auto) return false; openLensPage(); return true; }
  try { await navigator.share({ files: [lensFile(shot)] }); return true; }
  catch (e) { if (e?.name === "AbortError") return false; if (auto) return false; openLensPage(); return true; }   // 사용자가 공유 창을 닫은 경우는 그대로 둔다
}
/* ───────── v293: 사진 → Gemini(구글 AI)가 라벨을 읽어 술 이름을 바로 알려 줌 ─────────
 * 키는 사용자가 구글 AI Studio에서 받아 설정에 넣는다 (휴대폰 안 localStorage에만 저장, 이 앱 서버는 없음).
 * 모델은 'gemini-flash-latest' 별칭(새 모델이 나오면 자동으로 따라감) → 안 되면 고정 이름으로 한 번 더 */
// v360: Gemini 키 칸은 일반 사용자에게 숨긴다. 설정 › 데이터의 '앱 버전'을 7번 누르면 나타남(다시 7번 = 숨김). 키가 이미 있으면 항상 보임
const showAI = () => !!geminiKey() || store.get("aiMenu", false) === true;
const geminiKey = () => String(store.get("gemini", "") || "").trim();
const GEMINI_MODELS = ["gemini-flash-latest", "gemini-3.8-flash"];
// v297: 두 모델에 동시에 묻고 먼저 온 답을 쓴다 — 가벼운 모델(Flash-Lite)은 보통 몇 초 안에 답함
const GEMINI_RACE = [{ m: "gemini-flash-lite-latest", think: "minimal" }, { m: "gemini-flash-latest", think: "low" }];
const GEMINI_PROMPT = `You are a sommelier. Identify the alcoholic beverage in this photo (wine, sake, whisky, cognac, baijiu, soju, makgeolli, beer, etc.) by reading the label carefully, including script/cursive fonts.
Return JSON only. If no beverage label is visible, set found=false.
- name: the product name as printed (Latin script if the label is Latin; include appellation/cuvée, e.g. "Meursault Les Grands Charrons"), without producer or vintage
- producer: winery/distillery/brewery as printed
- vintage: 4-digit year if printed, else ""
- name_ko: common Korean name if one exists, else ""
- native: name in original non-Latin script for Japanese/Chinese/Korean labels, else ""
- kind: one of wine, sake, whisky, cognac, baijiu, soju, makgeolli, beer, other
- country, region: as best known
- confidence: 0..1
- alts: up to 3 other plausible full names (producer + name) if unsure
- note: if not found, one short Korean sentence describing what you can see on the label`;
const GEMINI_SCHEMA = { type: "OBJECT", properties: {
  found: { type: "BOOLEAN" }, name: { type: "STRING" }, producer: { type: "STRING" }, vintage: { type: "STRING" }, name_ko: { type: "STRING" }, native: { type: "STRING" },
  kind: { type: "STRING" }, country: { type: "STRING" }, region: { type: "STRING" }, confidence: { type: "NUMBER" }, alts: { type: "ARRAY", items: { type: "STRING" } }, note: { type: "STRING" } },
  required: ["found", "name", "producer", "vintage", "kind", "confidence"] };
const blobB64 = (blob) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(",")[1]); r.onerror = rej; r.readAsDataURL(blob); });
async function geminiCall(model, key, body, ms = 40000) {
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key }, body: JSON.stringify(body), signal: ctl.signal });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) { const e = new Error(d?.error?.message || `HTTP ${r.status}`); e.status = r.status; e.reason = d?.error?.status || ""; throw e; }
    return d;
  } finally { clearTimeout(timer); }
}
// v295: 1차 — 사진만 보고 (빠름). 못 찾거나 확신이 낮으면 2차 — 구글 검색을 붙여 다시 (Gemini 앱처럼 웹에서 확인)
const jsonOf = (txt) => { const t = String(txt || "").replace(/```(json)?/g, ""); const i = t.indexOf("{"), j = t.lastIndexOf("}"); return JSON.parse(i >= 0 && j > i ? t.slice(i, j + 1) : t); };
const textOf = (d) => (d.candidates?.[0]?.content?.parts || []).filter((p) => !p.thought).map((p) => p.text || "").join("");
const fatal = (e) => (e.status === 400 && /key/i.test(e.message)) || e.status === 401 || e.status === 403 || e.status === 429;
// v295~297: 생각(thinking)은 줄이고(Flash-Lite 'minimal', Flash 'low'), 두 모델 동시 요청 → 먼저 성공한 답. 이 설정을 모르는 모델이면 빼고 다시
async function geminiOne(m, think, key, body, ms) {
  const b = { ...body, generationConfig: { ...(body.generationConfig || {}), thinkingConfig: { thinkingLevel: think } } };
  let d;
  try { d = await geminiCall(m, key, b, ms); }
  catch (e) { if (e.status === 400 && /think/i.test(e.message)) d = await geminiCall(m, key, body, ms); else throw e; }
  const r = jsonOf(textOf(d)); r.model = m; return r;
}
function geminiTry(key, body, { ms = 35000, accept = () => true } = {}) {
  return new Promise((res, rej) => {
    const errs = []; let pending = GEMINI_RACE.length, best = null, done = false;
    const finish = () => { if (done || pending) return; done = true; if (best) return res(best); rej(errs.find(fatal) || errs.find((e) => e.name !== "AbortError") || errs[0] || new Error("응답 없음")); };
    for (const { m, think } of GEMINI_RACE) geminiOne(m, think, key, body, ms).then((r) => {
      pending--; if (done) return;
      if (accept(r)) { done = true; return res(r); }   // 쓸 만한 답이면 바로
      best = best || r; finish();
    }).catch((e) => { pending--; e.model = m; errs.push(e); finish(); });
  });
}
async function geminiIdentify(blob, key = geminiKey()) {
  const img = { inline_data: { mime_type: "image/jpeg", data: await blobB64(blob) } };
  let r1 = null, err = null;
  try { r1 = await geminiTry(key, { contents: [{ parts: [img, { text: GEMINI_PROMPT }] }], generationConfig: { responseMimeType: "application/json", responseSchema: GEMINI_SCHEMA, temperature: 0.1 } }, { accept: (r) => r?.found && r.name && (r.confidence ?? 1) >= 0.6 }); }
  catch (e) { if (fatal(e) || e.name === "AbortError") throw e; err = e; }
  if (r1?.found && r1.name && (r1.confidence ?? 1) >= 0.6) return r1;
  geminiIdentify.onSearch?.();
  try {
    const hint = r1?.name ? `\nA first look guessed: ${[r1.producer, r1.name, r1.vintage].filter(Boolean).join(" ")} (unsure). Verify it.` : "";
    const r2 = await geminiTry(key, { contents: [{ parts: [img, { text: GEMINI_PROMPT + hint + `\nUse Google Search with the label text, logo, and bottle shape to identify the exact product. Reply with ONE JSON object only (keys: found, name, producer, vintage, name_ko, native, kind, country, region, confidence, alts, note), no other text.` }] }],
      tools: [{ google_search: {} }], generationConfig: { temperature: 0.1 } }, { accept: (r) => r?.found && r.name });
    if (r2?.found && r2.name) { r2.searched = true; return r2; }
    return r1 || r2;
  } catch (e) { if (r1) return r1; throw err || e; }
}
const geminiErr = (e) => e?.name === "AbortError" ? "AI 응답이 35초 넘게 없어 멈췄어요 — 설정 › 사진 검색 AI › 키 확인하기로 상태를 확인해 보세요"
  : e?.status === 429 ? "오늘 무료 사용량을 다 썼거나 너무 자주 눌렀어요. 잠시 뒤 다시 해 보세요"
  : (e?.status === 400 && /key/i.test(e?.message || "")) || e?.status === 401 || e?.status === 403 ? "API 키가 맞지 않아요. 설정에서 키를 확인해 주세요"
  : !navigator.onLine ? "인터넷에 연결되어 있지 않아요" : `AI가 읽지 못했어요 (${e?.message || e})`;
// 이름에 생산자가 이미 들어 있으면 두 번 붙이지 않음 (예: Grand Tokaj + "Grand Tokaj Tokaji Aszú")
const pn = (r) => { const p = String(r.producer || "").trim(), n = String(r.name || "").trim(), pl = p.toLowerCase(), nl = n.toLowerCase(); return p && !nl.includes(pl) && !pl.includes(nl) ? `${p} ${n}` : n; };
// AI가 알려 준 이름 → 수록된 술 후보 (여러 이름으로 찾아 점수가 높은 순)
function aiMatches(r) {
  const qs = [pn(r), r.name, r.name_ko, r.native, ...(r.alts || [])].map((x) => String(x || "").trim()).filter((x) => x.length >= 2);
  const best = new Map();
  qs.forEach((q, i) => { for (const [sc, it] of searchScored(q, 12)) { if (sc < 1) continue; const v = sc - i * 0.05; if (!best.has(it.id) || best.get(it.id).v < v) best.set(it.id, { v, it }); } });
  // 정확한 이름이 없으면 낱말 하나씩 (산지·생산자: Meursault, Bouzereau …) — 흔한 말은 뺀다
  const STOP = /^(les|la|le|de|du|des|di|del|der|the|and|von|grand|grands|cru|premier|domaine|chateau|château|estate|winery|reserve|réserve|vieilles|vignes|old|year|years|aged|single|malt|blended|whisky|wine|vin|sake|beer)$/i;
  const words = [...new Set(qs.slice(0, 2).join(" ").split(/[\s,·\-']+/).filter((w) => w.length >= 5 && !STOP.test(w) && !/^\d+$/.test(w)))];
  // 낱말이 여러 개 맞을수록, 흔하지 않은 낱말일수록, 나라가 같을수록 위로
  const CTRY = { france: "프랑스", italy: "이탈리아", spain: "스페인", germany: "독일", portugal: "포르투갈", usa: "미국", "united states": "미국", australia: "호주", "new zealand": "뉴질랜드", chile: "칠레", argentina: "아르헨티나", "south africa": "남아공", japan: "일본", china: "중국", korea: "한국", "south korea": "한국", scotland: "스코틀랜드", ireland: "아일랜드", austria: "오스트리아", belgium: "벨기에", mexico: "멕시코" };
  const ctry = CTRY[String(r.country || "").toLowerCase().trim()] || "";
  const acc = new Map();
  for (const w of words) { const hits = searchScored(w, 40).filter((h) => h[0] >= 1), rar = 1 / (1 + Math.log2(Math.max(1, hits.length))); for (const [sc, it] of hits) { if (sc < 1) continue; const a = acc.get(it.id) || { v: 0, it }; a.v += Math.min(sc, 1.1) * 0.75 * (0.5 + rar); acc.set(it.id, a); } }
  for (const a of acc.values()) { let v = Math.min(0.95, a.v) + (ctry && String(a.it.country || "").includes(ctry) ? 0.08 : 0); v = Math.min(0.97, v); if (!best.has(a.it.id) || best.get(a.it.id).v < v) best.set(a.it.id, { v, it: a.it }); }
  // 그래도 없으면 라벨 글자 맞추기(생산자·산지 낱말)로 비슷한 술이라도
  if (window.LabelOCR) if (best.size < 3) for (const c of window.LabelOCR.candidates(qs.slice(0, 2).join(" ")).slice(0, 8)) { const v = c.loose ? 0.62 : 0.8; if (!best.has(c.it.id) || best.get(c.it.id).v < v) best.set(c.it.id, { v, it: c.it }); }
  let out = [...best.values()].sort((a, b) => b.v - a.v).filter((x) => x.v >= 0.6);
  const KIND = { wine: "wine", sake: "sake", whisky: "whisky", cognac: "cognac", baijiu: "baijiu", soju: "soju", makgeolli: "makgeolli", beer: "beer" }[String(r.kind || "").toLowerCase()];
  if (KIND && out.some((x) => x.it.cat === KIND)) out = out.filter((x) => x.it.cat === KIND || x.v >= 1);   // AI가 알려 준 종류(와인·사케…)와 다른 술은 뺌
  if (out[0]?.v >= 1) out = out.filter((x) => x.v >= 0.75);                                               // 딱 맞는 술이 있으면 약한 후보는 덜어 냄
  return out.slice(0, 6);
}
function drawAI(box, shot, onName) {
  box.innerHTML = `<div class="ocr-status"><span class="ocr-spin"></span><span>AI가 라벨을 읽는 중…</span></div>`;
  geminiIdentify.onSearch = () => { if (box.isConnected) box.innerHTML = `<div class="ocr-status"><span class="ocr-spin"></span><span>구글 검색으로 한 번 더 찾는 중…</span></div>`; };
  const t0 = Date.now(), tick = setInterval(() => { const sp = box.querySelector(".ocr-status span:last-child"); if (!box.isConnected) return clearInterval(tick); if (sp && !/초/.test(sp.textContent)) sp.dataset.base = sp.textContent; if (sp) sp.textContent = `${sp.dataset.base || sp.textContent} ${Math.round((Date.now() - t0) / 1000)}초`; }, 1000);
  shrink(shot.file || shot.blob, 1024).then((small) => geminiIdentify(small.blob)).finally(() => clearInterval(tick)).then((r) => {
    if (!box.isConnected) return;
    if (!r?.found || !r.name) { box.innerHTML = `<div class="ocr-h">구글 검색까지 해 봤지만 찾지 못했어요</div>${r?.note ? `<p class="hint ocr-note" style="text-align:left">AI가 본 것: ${esc(r.note)}</p>` : ""}<p class="hint ocr-note" style="text-align:left">라벨 정면이 화면에 크게, 반사 없이 나오게 다시 찍어 보세요.</p>`; return; }
    const full = [pn(r), r.vintage].filter(Boolean).join(" ");
    onName?.(pn(r));
    const list = aiMatches(r), sub = [r.name_ko, [r.region, r.country].filter(Boolean).join(", ")].filter(Boolean).join(" · ");
    box.innerHTML = `<div class="ai-hit"><small>AI가 찾은 술${r.searched ? " · 구글 검색으로 확인" : ""}${r.confidence < 0.5 ? " · 확실하지 않아요" : ""}</small><b>${esc(full)}</b>${sub ? `<span>${esc(sub)}</span>` : ""}
        <a class="btn gold" href="#/web/${enc(pn(r))}/overview">이 술 정보 보기</a></div>
      ${list.length ? `<div class="ocr-h">${list[0].v >= 1 ? "수록된 술 중 이 술인가요?" : "수록된 술 중 비슷한 술"} <small>${list.length}건</small></div><div class="list ocr-list">${list.map((x) => itemRow(x.it)).join("")}</div>`
        : `<p class="hint ocr-note" style="text-align:left">수록된 ${DB.length.toLocaleString()}종 중에는 없어요. ‘이 술 정보 보기’로 웹에서 찾아 드려요.</p>`}`;
    box.querySelectorAll(".item[data-id]").forEach((el) => (el.onclick = () => { box.closest(".sheet-wrap")?.remove(); go(`#/item/${enc(el.dataset.id)}/overview`); }));
    box.querySelector(".ai-hit a").addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); const h = e.currentTarget.getAttribute("href"); box.closest(".sheet-wrap")?.remove(); go(h); });
  }).catch((e) => {
    if (!box.isConnected) return;
    box.innerHTML = `<div class="ocr-h">${esc(geminiErr(e))}</div><p class="hint ocr-note" style="text-align:left">아래 구글 렌즈나 기기 안 글자 읽기로 찾을 수 있어요.</p>`;
    box.closest(".sheet")?.querySelector(".lens-alt")?.classList.remove("hidden");
  });
}

// v355: 키가 없으면 라벨 글자부터 읽고, 못 찾으면 구글 렌즈로 — 렌즈가 알아낸 이름을 복사해 돌아오면 바로 수록된 술에서 찾아 보여 준다
//  (렌즈는 외부 사이트에 결과를 돌려주지 않아 '복사 → 돌아오기'만 사람이 한다. 기기 안 라벨 읽기는 보조로 남김)
function showLensSheet(shot, { ai } = {}) {
  $("#lensSheet")?.remove();
  const el = document.createElement("div");
  el.id = "lensSheet"; el.className = "sheet-wrap";
  el.innerHTML = `<div class="sheet-bg"></div><div class="sheet">
      <div class="grab"></div>
      <div class="ocr-top">
        <img class="shot-thumb" src="${shot.url}" alt="찍은 사진" />
        <div><h3 class="sheet-h">사진 속 술 찾기</h3><p class="hint" style="margin:0">${ai ? "구글 AI(Gemini)가 라벨을 읽어 바로 찾아 드려요" : "라벨 글자를 읽어 수록된 술에서 찾아 드려요"}</p></div>
      </div>
      <div class="ocr-box ${ai ? "ai-box" : ""}"></div>
      <div class="lens-alt ${ai ? "hidden" : ""}">
      <div class="ocr-h">${ai ? "구글 렌즈로 찾기" : "찾는 술이 없나요? 구글 렌즈로 찾기"}</div>
      <ol class="lens-steps">
        <li>구글 렌즈 열기 › 공유 창에서 Google (이미지 검색)을 고르면 렌즈가 이 사진으로 검색해요</li>
        <li>렌즈 결과에서 술 이름을 길게 눌러 복사하거나 오늘술상으로 공유</li>
        <li>복사했다면 이 앱으로 돌아와 붙여넣고 찾기</li>
      </ol>
      <div class="lens-main">
        <button class="btn gold" type="button" data-a="lens">구글 렌즈 열기</button>
        <button class="btn" type="button" data-a="paste">붙여넣고 찾기</button>
      </div>
      </div>
      <form class="lens-name" id="lensName" autocomplete="off">
        <label for="lensQ">이름으로 찾기</label>
        <div class="lens-name-row"><input id="lensQ" type="search" enterkeyhint="search" placeholder="Meursault Les Grands Charrons" /><button class="btn" type="submit">찾기</button></div>
      </form>
      <div class="linkbtns">
        ${ai ? `<button class="btn ghost" type="button" data-a="showlens">구글 렌즈로 찾기</button>` : ""}
        <button class="btn ghost" type="button" data-a="retake">다시 찍기</button>
      </div>
    </div>`;
  document.body.appendChild(el);
  const box = el.querySelector(".ocr-box"), q = el.querySelector("#lensQ");
  let sent = false, last = "";
  const close = () => { el.remove(); document.removeEventListener("visibilitychange", onBack); };
  const show = (text) => {
    text = String(text || "").trim(); if (!text || text === last) return false;
    last = text; q.value = "";
    window.LabelOCR?.render(box, text, { lens: true, onText: (v) => (q.value = v) });
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    return true;
  };
  const readClip = async (quiet) => {
    try { const t = await navigator.clipboard.readText(); if (!show(t) && !quiet && !t.trim()) toast("복사한 이름이 없어요 — 렌즈에서 이름을 길게 눌러 복사해 주세요"); }
    catch { if (!quiet) { toast("붙여넣기가 막혀 있어요 — 아래 칸을 길게 눌러 붙여넣어 주세요"); q.focus(); } }
  };
  const lens = async (auto) => { sent = true; const ok = await shareToLens(shot, auto); if (ok) el.querySelector(".lens-main").classList.add("sent"); };
  function onBack() { if (!document.hidden && sent && document.body.contains(el)) readClip(true); }   // 렌즈에서 돌아오면 복사한 이름을 바로 찾아 봄
  document.addEventListener("visibilitychange", onBack);
  el.querySelector(".sheet-bg").onclick = close;
  el.querySelector("[data-a=lens]").onclick = () => lens(false);
  el.querySelector("[data-a=paste]").onclick = () => readClip(false);
  el.querySelector("[data-a=showlens]")?.addEventListener("click", (e) => { e.currentTarget.remove(); el.querySelector(".lens-alt").classList.remove("hidden"); lens(false); });
  el.querySelector("[data-a=retake]").onclick = () => { close(); openCamera(); };
  el.querySelector("#lensName").onsubmit = (e) => {
    e.preventDefault();
    const v = q.value.trim(); if (!v) return;
    close(); go(`#/search?q=${enc(v)}`);
  };
  new MutationObserver((_, o) => { if (!document.body.contains(el)) { document.removeEventListener("visibilitychange", onBack); o.disconnect(); } }).observe(document.body, { childList: true });
  if (ai) drawAI(box, shot, (v) => { if (!q.value) q.value = v; });
  else window.LabelOCR?.attach(box, shot, { onResult: (ok) => { const h = el.querySelector(".lens-alt .ocr-h"); if (h) h.textContent = t(ok ? "찾는 술이 없나요? 구글 렌즈로 찾기" : "구글 렌즈로 찾기"); if (!ok) el.querySelector(".lens-main")?.scrollIntoView({ block: "nearest", behavior: "smooth" }); } });   // 라벨 글자부터 읽는다 (앱을 떠나지 않음)
}

/* ───────── 외부 링크 ─────────
 * 특정 술 한 건으로 바로 가도록: 구글 '첫 결과로 바로 이동'(btnI) + 사이트·정확한 이름 제한 */
// 구글 검색(사이트 한정). 모바일 구글은 '첫 결과 바로 이동(btnI)'을 무시하므로 결과 맨 위 항목을 한 번 누르는 방식.
// 이름은 따옴표·쉼표·괄호를 빼서 너무 엄격하지 않게 (예: "Domaine de la Romanée-Conti, Romanée-Conti" → 결과 0건 방지)
const cleanName = (n) => String(n || "").replace(/\([^)]*\)/g, " ").replace(/[",]/g, " ").replace(/\s+/g, " ").trim();
const lucky = (q) => googleUrl(q.replace(/"/g, ""));
const quoted = (n) => `"${String(n).replace(/"/g, "")}"`;
/* 출처별: site(도메인 한정 검색) · kw(도메인이 없는 국내 시상은 키워드) · lang(그 출처가 쓰는 이름) · score(점수 형식) */
const SOURCE_INFO = {
  "Vivino": { site: "vivino.com", score: "5", d: "전 세계 사용자 평점 평균(5점 만점)" },
  "Robert Parker (Wine Advocate)": { site: "robertparker.com", score: "100", d: "로버트 파커 와인 애드버킷(100점 만점)" },
  "Wine Spectator": { site: "winespectator.com", score: "100", d: "미국 와인 전문지(100점 만점)" },
  "James Suckling": { site: "jamessuckling.com", score: "100", d: "제임스 서클링(100점 만점)" },
  "さけのわ (Sakenowa)": { site: "sakenowa.com", lang: "ja", score: "5", d: "일본 최대 사케 체크인 앱 인기 랭킹" },
  "World Whiskies Awards": { site: "worldwhiskiesawards.com", score: "medal", d: "Whisky Magazine 주관 세계 위스키 어워드" },
  "ISC": { site: "isc.co.uk", score: "medal", d: "International Spirits Challenge (영국)" },
  "IWSC": { site: "iwsc.net", score: "medal", d: "International Wine & Spirit Competition (영국)" },
  "San Francisco WSC": { site: "sfspiritscomp.com", score: "medal", d: "San Francisco World Spirits Competition" },
  "Whisky Bible": { site: "whiskybible.com", score: "100", d: "Jim Murray's Whisky Bible" },
  "BNIC 등급": { site: "cognac.fr", score: "medal", d: "꼬냑 사무국(BNIC) 숙성 등급 규정" },
  "中国名酒(全国评酒会)": { kw: "中国名酒 全国评酒会", lang: "zh", score: "medal", d: "중국 전국평주회(1952~1989) 선정 '명주'" },
  "Untappd": { site: "untappd.com", score: "5", d: "세계 최대 맥주 체크인 앱 평점(5점 만점)" },
  "RateBeer": { site: "ratebeer.com", score: "100", d: "맥주 평점 커뮤니티(100점 환산)" },
  "World Beer Cup": { site: "worldbeercup.org", score: "medal", d: "미국 양조협회 주최 세계 맥주 대회" },
  "대한민국 우리술 품평회": { kw: "대한민국 우리술 품평회", lang: "ko", score: "medal", d: "농림축산식품부 주최 전통주 품평회" },
  "대한민국주류대상": { kw: "대한민국주류대상", lang: "ko", score: "medal", d: "국내 주류 시장 소비자·전문가 평가 시상" },
  "우리술 대축제": { kw: "우리술 대축제", lang: "ko", score: "medal", d: "한국 전통주 박람회·품평" },
  "Concours Mondial de Bruxelles": { site: "concoursmondial.com", score: "medal", d: "브뤼셀 국제 품평회 Spirits Selection" },
};
const srcKey = (src) => Object.keys(SOURCE_INFO).find((k) => src.startsWith(k) || k.startsWith(src));
// 그 출처가 실제로 쓰는 표기로 검색 (사케는 일본어, 중국술은 한자, 국내 시상은 한글)
function nameFor(it, lang) {
  if (typeof it === "string") return it;
  if (lang === "ja") return it.ja || it.en || it.ko;
  if (lang === "zh") return it.zh || it.ja || it.en || it.ko;
  if (lang === "ko") return it.ko || it.en;
  return it.en || it.ko;
}
function sourceQuery(src, it) {
  const k = srcKey(src), info = k ? SOURCE_INFO[k] : {};
  const n = cleanName(nameFor(it, info.lang));
  return info.site ? `site:${info.site} ${n}` : `${n} ${info.kw || src}`;
}
const sourceUrl = (src, it) => lucky(sourceQuery(src, it));
function priceLinks(it) {
  const n = it.en || it.ko;
  const L = [["Wine-Searcher", `https://www.wine-searcher.com/find/${enc(n.replace(/\s+/g, "+"))}`]];
  if (it.cat === "wine") L.push(["Vivino", (store.get("score." + it.id)?.rs || []).find((r) => r.src === "Vivino" && r.url)?.url || sourceUrl("Vivino", it)]);
  if (it.cat === "sake") L.push(["楽天 (일본)", `https://search.rakuten.co.jp/search/mall/${enc(it.ja || n)}/`]);
  if (it.cat === "baijiu") L.push(["京东 (중국)", `https://search.jd.com/Search?keyword=${enc(it.zh || it.ja || n)}`]);
  L.push(["Google 쇼핑", `https://www.google.com/search?tbm=shop&q=${enc(quoted(n))}`]);
  L.push(["네이버 쇼핑", `https://search.shopping.naver.com/search/all?query=${enc(it.ko || n)}`]);
  return L;
}
/* ───────── 현지가 → USD (실시간 환율) ───────── */
let FX = store.get("fx", null);                       // { rates, date, at }
const fxRate = (cur) => (FX?.rates?.[cur]) || window.FX_REF?.[cur] || null;
async function loadFX() {
  if (FX && Date.now() - FX.at < 6 * 3600e3) return;
  try {
    const d = await (await fetch("https://open.er-api.com/v6/latest/USD")).json();
    if (d?.result === "success" && d.rates) { FX = { rates: d.rates, date: (d.time_last_update_utc || "").slice(5, 16), at: Date.now() }; store.set("fx", FX); }
  } catch {}
}
const usdOf = (it) => { const p = it.price; if (!p?.local) return null; const r = fxRate(p.cur); return r ? p.local / r : null; };
const fmtUSDv = (v) => v == null ? "" : "$" + (v >= 100 ? Math.round(v).toLocaleString("en-US") : v >= 10 ? v.toFixed(1).replace(/\.0$/, "") : v.toFixed(2));
/* v361: 가격은 대부분 추정치라 정확한 값처럼 보이지 않게 '약 5만 원대'처럼 묶어서 보여 준다.
 *  · 한국어: 국내에서 살 때의 값(price.krw). 없으면 현지가를 환율로 바꾼 값 — 이때는 '현지 추정'이라고 적는다
 *  · 다른 언어: 현지가를 달러 두 자리 숫자로 반올림 */
const KR = LANG === "ko";
const krwOf = (it) => { const p = it?.price; if (!p) return null; if (p.krw) return p.krw; const u = usdOf(it); return u ? u * (fxRate("KRW") || 1400) : null; };
function krwBand(v) {
  if (!v) return "";
  if (v < 1e4) return `약 ${Math.max(1, Math.round(v / 1e3))}천 원`;
  if (v >= 1e8) return `약 ${(Math.floor(v / 1e7) / 10).toLocaleString("ko-KR")}억 원대`;
  const man = v / 1e4, step = man < 10 ? 1 : man < 30 ? 5 : man < 100 ? 10 : man < 1000 ? 10 : 100;
  return `약 ${(Math.floor(man / step + 1e-9) * step).toLocaleString("ko-KR")}만 원대`;
}
const usdBand = (u) => { if (!u) return ""; const d = 10 ** Math.max(0, Math.floor(Math.log10(u)) - 1); return "≈ $" + (Math.round(u / d) * d).toLocaleString("en-US"); };
const refUSD = (it) => (KR ? (krwOf(it) || 0) / (fxRate("KRW") || 1400) || null : usdOf(it));   // 정렬·합계용 (화면에 보이는 값과 같은 기준)
const priceLong = (it) => (KR ? krwBand(krwOf(it)) : usdBand(usdOf(it)));
const priceShort = (it) => priceLong(it).replace("약 ", "");   // 좁은 칸용 (옆에 '추정'이라고 적혀 있음)
const priceTag = (it) => (it.price?.basis === "직접 입력" ? "직접 입력" : KR && it.price?.krw ? "국내 추정" : "현지 추정");

/* ───────── 라우팅 ───────── */
// 탭 화면에서 검색어를 입력하기 시작하면 기록을 하나 쌓아 둔다 → 휴대폰 '뒤로'를 누르면 다른 탭으로 가지 않고 검색만 지워진다
function searchGuard() { if (!history.state?.srch && !/[?&]q=./.test(location.hash)) history.pushState({ srch: 1 }, "", location.href); }
// 검색 결과로 이동: 검색 중 쌓아 둔 기록이 있으면 그 자리를 결과로 바꿔 '뒤로' 한 번에 탭 첫 화면으로 돌아오게
// '뒤로'로 검색 전 기록에 돌아왔는데 주소가 같아 화면이 그대로면(음식 먼저 입력 중) 다시 그려 입력을 비운다
window.addEventListener("popstate", (e) => { if (!e.state?.srch && !e.state?.sheet && document.querySelector("#pf")?.value && !/[?&]f=/.test(location.hash)) render(); });
function goFromSearch(h) { if (history.state?.srch) { history.replaceState(null, "", h); render(); } else go(h); }
const noTip = () => { const s = { ...(history.state || {}) }; delete s.tip; return s; };   // 다른 화면으로 바꿔 끼울 때 말풍선 표시는 떼어 냄
// 바텀시트(셀러에 추가 등)를 열면 기록을 하나 쌓아, 휴대폰 '뒤로'는 시트만 닫고 지금 탭에 머문다
let sheetBack = null;
const go = (h) => { onSheets(sheetObs.takeRecords()); if (sheetBack) { sheetBack.then(() => go(h)); return; }
  const st = history.state || {};
  if (st.tip) return popTip(() => go(h));                                                      // 말풍선 칸을 먼저 되돌린 뒤 이동 (말풍선 칸 위에 화면을 쌓거나 덮지 않게)
  if (isTabRoot(h)) return goTab(h);
  if (location.hash === h) return render();
  if (sameScreen(h)) { history.replaceState(noTip(), "", h); render(); } else location.hash = h; };
/* v366: '뒤로' = 언제나 직전 화면. 탭·목록·상세·검색 결과 모두 들어간 순서대로 한 칸씩 쌓는다 (v290의 3단 제한은 없앰)
   · 같은 화면에서 내용만 바꾼 것(추천 결과의 병·술 종류, 같은 술에 다른 음식, 둘러보기 종류)은 칸을 바꿔 끼운다
   · 돌아왔을 때 스크롤 위치와 열어 둔 부분도 되살린다 (NAVMEM) */
function screenKey(h) {
  const [p, q = ""] = String(h || "").split("?"), s = p.split("/"), f = new URLSearchParams(q).get("f");
  if (s[1] === "pair" && f) return "pair?" + f;
  if ((s[1] === "item" || s[1] === "style" || s[1] === "cellar") && s[2]) return s[1] + "/" + s[2];
  return s[1] === "browse" ? "browse" : h;
}
const sameScreen = (h) => screenKey(h) === screenKey(location.hash);
const TAB_ROOT = /^#?\/?(pair|search|cellar)?$/;
function isTabRoot(h) { h = String(h || ""); return !h.includes("?") && TAB_ROOT.test(h); }   // 검색어가 붙은 결과 화면은 상세 화면처럼 쌓음
const tabOf = (h) => (String(h || "").match(TAB_ROOT) || [])[1] || "pair";   // 주소가 비어 있으면 첫 탭(음식 먼저)
function goTab(h) {
  const cur = location.hash, tab = tabOf(h);
  if (history.state?.srch && (cur.split("?")[0].split("/")[1] || "pair") === tab) {   // 검색하던 탭을 다시 누름 → 검색 전 첫 화면으로
    addEventListener("popstate", () => setTimeout(render, 0), { once: true }); return history.back();
  }
  if (isTabRoot(cur) && tabOf(cur) === tab) return render();
  history.pushState({}, "", h); render();
}
// 화면마다 스크롤 위치와 열어 둔 부분을 기억했다가 '뒤로' 왔을 때 되살린다
const NAVMEM = {}, navKey = () => hdNow() + location.hash.split("?")[0];
let navBack = null;
history.scrollRestoration = "manual";
addEventListener("scroll", () => { (NAVMEM[navKey()] ||= {}).y = scrollY; }, { passive: true });
addEventListener("popstate", (e) => { navBack = e.state?._d != null ? NAVMEM[navKey()] || null : null; });
function navRestore(m) {
  if (!m?.y) return;
  const go = () => { for (let i = 0; i < 40 && document.documentElement.scrollHeight < m.y + innerHeight; i++) { const b = view.querySelector("[data-more]"); if (!b) break; b.click(); } scrollTo(0, m.y); };
  requestAnimationFrame(() => requestAnimationFrame(go));
  const h = location.hash, t = setTimeout(() => { if (location.hash === h) go(); }, 200);   // 늦게 그려지는 부분까지 자리 잡은 뒤 한 번 더
  addEventListener("touchstart", () => clearTimeout(t), { once: true, passive: true });
}
window.addEventListener("hashchange", () => hdSync());   // v274: 새 칸의 깊이를 먼저 매긴 뒤 화면을 그림 (그리는 중 replaceState가 깊이를 0으로 덮지 않게)
window.addEventListener("hashchange", () => { const m = navBack; navBack = null; navSeg = m?.seg || null; render(); navSeg = null; navRestore(m); });
let navSeg = null;
function onSheets(ms) {
  for (const m of ms) {
    for (const n of m.addedNodes) if (n.classList?.contains("sheet-wrap") && !history.state?.sheet) history.pushState({ sheet: 1 }, "", location.href);
    for (const n of m.removedNodes) if (n.classList?.contains("sheet-wrap") && !n.__popped && history.state?.sheet && !document.querySelector(".sheet-wrap")) {
      sheetBack = new Promise((r) => addEventListener("popstate", () => { sheetBack = null; r(); }, { once: true }));
      history.back();
    }
  }
}
// ── 기록 깊이 관리 (v186의 3칸 제한은 v274에서 풀었음 — 탭 이동만 1칸에서 바꿔 끼우고, 상세 화면은 직전 화면으로 정확히 돌아가게) ──
const HCAP = 60;   // v366: 직전 화면으로 정확히 돌아가도록 제한을 풀었다 (끝없이 쌓이지 않게 60칸까지만)
const _hpush = history.pushState.bind(history), _hrep = history.replaceState.bind(history);
let _hd = 0;
const hdNow = () => (history.state && history.state._d) || 0;
history.pushState = (s, t, u) => {
  const d = hdNow();
  if (d >= HCAP && !(s && (s.sheet || s.tip || s.seg || s.srch || s.catOpen))) { _hrep({ ...(s || {}), _d: d }, t, u); return; }
  _hd = d + 1; _hpush({ ...(s || {}), _d: d + 1 }, t, u);
};
history.replaceState = (s, t, u) => _hrep({ ...(s || {}), _d: hdNow() }, t, u);
function hdSync() {                                       // 링크·location.hash 로 새로 생긴 칸은 깊이를 이어 붙인다
  if (history.state && history.state._d != null) { _hd = history.state._d; return; }
  _hd = Math.min(_hd + 1, HCAP + 1); _hrep({ _d: _hd }, "", location.href);
}
if (history.state?._d == null) _hrep({ ...(history.state || {}), _d: 0 }, "", location.href);   // v274: 앱을 연 첫 화면은 깊이 0
_hd = hdNow();
/* v374: 휴대폰 '뒤로'를 이어서 네 번 누르면 앱이 꺼진다. 세 번까지는 직전 화면으로 가고, 세 번째에 도착한 화면을 기록 맨 앞 칸으로 옮겨
   다음 '뒤로'가 곧 앱 종료가 되게 한다 (웹에서는 앱을 직접 끌 수 없음). 화면을 누르거나 글을 쓰면 다시 센다.
   앱이 스스로 되돌리는 history.back()(말풍선·시트 닫기, 화면 안 ← 단추)은 세지 않는다 */
const BACK_EXIT = 4, _hback = history.back.bind(history);
let backN = 0, selfBack = false, backJump = null, backSkip = "";
history.back = () => { selfBack = true; _hback(); };
for (const ev of ["click", "input"]) document.addEventListener(ev, () => { backN = 0; selfBack = false; }, true);
function backCollapse() {
  const d = hdNow(), st = history.state || {};
  if (backN < BACK_EXIT - 1 || !d || st.tip || sheetBack || backJump) return;   // 말풍선 빈 칸은 앱이 한 번 더 되돌린 뒤에 다시 불린다
  const { tip, sheet, ...keep } = st, j = backJump = { url: location.href, st: keep, mem: NAVMEM[navKey()] };
  setTimeout(() => { if (backJump === j) backJump = null; }, 1000);
  history.go(-d);
}
window.addEventListener("popstate", (e) => {
  const d = history.state?._d, j = backJump; backJump = null;
  if (j && d === 0) {                                      // 맨 앞 칸에 도착 — 보던 화면을 그대로 옮겨 적는다 (다시 그리지 않음)
    e.stopImmediatePropagation(); backSkip = location.href !== j.url ? j.url : "";
    _hd = 0; _hrep({ ...j.st, _d: 0 }, "", j.url); if (j.mem) NAVMEM[navKey()] = j.mem; return;
  }
  const self = selfBack; selfBack = false;
  if (d == null || d >= _hd) { backN = 0; return; }        // 새 화면으로 가거나 '앞으로'
  if (!self) backN++;
  setTimeout(backCollapse, 0);
}, true);
window.addEventListener("hashchange", (e) => { const s = backSkip; backSkip = ""; if (s && e.oldURL === s) e.stopImmediatePropagation(); }, true);
window.addEventListener("popstate", () => { if (history.state && history.state._d != null) _hd = history.state._d; });
document.addEventListener("click", (e) => {               // 이미 3칸이면 새 화면은 쌓지 않고 현재 칸에 덮어쓴다
  const a = e.target.closest?.('a[href^="#/"]'); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey) return;
  const href = a.getAttribute("href");
  if (isTabRoot(href) && href !== location.hash) { e.preventDefault(); goTab(href); return; }
  if (href !== location.hash && (hdNow() >= HCAP || history.state?.tip || sameScreen(href))) { e.preventDefault(); go(href); }
}, true);
const sheetObs = new MutationObserver(onSheets); sheetObs.observe(document.body, { childList: true });
window.addEventListener("popstate", () => {
  if (sheetBack) return;                                  // 시트를 버튼으로 닫으며 스스로 되돌린 것
  const w = document.querySelectorAll(".sheet-wrap"); if (!w.length) return;
  w.forEach((x) => { x.__popped = true; x.remove(); });   // 뒤로 = 시트만 닫기
});
// 공유 링크 등으로 바로 열린 화면(앞 화면이 없음)에서는 앱 밖으로 나가지 않고 그 화면이 속한 탭으로
function goBack() {
  if (hdNow() > 0) return history.back();
  history.replaceState({}, "", "#/" + (document.documentElement.dataset.tab || "search")); render();
}
$("#backBtn").onclick = goBack;
$("#tabbar").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-tab]"); if (!b) return;
  go("#/" + b.dataset.tab);
});
/* 좌우로 밀어서 탭 이동 (추천 ↔ 검색 ↔ 내 술)
   손가락을 따라 화면이 움직이고, 놓으면 이전 화면은 밀려나고 다음 화면이 옆에서 들어온다 (빈 화면 없이 이어짐) */
const TABS = ["pair", "search", "cellar"];   // 음식 먼저 · 술 먼저 · 내 셀러 (랭킹은 검색 안, 페어링 원칙은 추천 결과 안)
(() => {
  const view = $("#view");
  let sx = 0, sy = 0, st = 0, on = false, lock = null, dx = 0, cur = null, idx = -1, busy = false;
  const W = () => view.clientWidth || innerWidth;
  const scrollerX = (el) => { for (; el && el !== document.body; el = el.parentElement) { if (el.scrollWidth > el.clientWidth + 2 && /(auto|scroll)/.test(getComputedStyle(el).overflowX)) return el; } return null; };
  let sc = null;
  const ease = "transform .32s cubic-bezier(.22,.61,.36,1)";
  const reset = () => { view.style.transition = ""; view.style.transform = ""; view.style.willChange = ""; };
  document.addEventListener("touchstart", (e) => {
    on = false; lock = null; dx = 0; if (busy || e.touches.length !== 1) return;
    const t = e.target;
    if (!t.closest("#view") || t.closest("input, textarea, select, .cbub, [data-noswipe]")) return;
    sc = scrollerX(t);                                                           // 가로 스크롤 줄(칩 등) 위라면, 그 줄이 끝까지 간 뒤에만 탭 이동
    const x = e.touches[0].clientX; if (x < 18 || x > innerWidth - 18) return;   // 가장자리는 브라우저 뒤로가기 제스처에 양보
    cur = document.querySelector("#tabbar button.active")?.dataset.tab; idx = TABS.indexOf(cur);
    const route = location.hash.split(/[\/?]/)[1] || "pair";
    if (idx < 0 || route !== cur) return;                                       // 탭 화면에서만
    sx = x; sy = e.touches[0].clientY; st = Date.now(); on = true;
  }, { passive: true });
  document.addEventListener("touchmove", (e) => {
    if (!on) return;
    const mx = e.touches[0].clientX - sx, my = e.touches[0].clientY - sy;
    if (!lock) { if (Math.abs(mx) < 8 && Math.abs(my) < 8) return; lock = Math.abs(mx) > Math.abs(my) * 1.3 ? "x" : "y";
      if (lock === "x" && sc && (mx < 0 ? sc.scrollLeft < sc.scrollWidth - sc.clientWidth - 1 : sc.scrollLeft > 1)) lock = "y";
      if (lock === "y") { on = false; return; } view.style.willChange = "transform"; }
    e.preventDefault();                                                          // 가로로 미는 동안 세로 스크롤 막기
    const edge = (mx > 0 && idx === 0) || (mx < 0 && idx === TABS.length - 1);
    dx = edge ? mx * 0.25 : mx;                                                  // 끝 탭에선 고무줄처럼 조금만
    view.style.transition = "none"; view.style.transform = `translateX(${dx}px)`;
  }, { passive: false });
  const end = () => {
    if (!on) return; on = false;
    if (lock !== "x") return reset();
    const w = W(), fast = Math.abs(dx) > 40 && Date.now() - st < 300;
    const j = idx + (dx < 0 ? 1 : -1);
    if (!(Math.abs(dx) > w * 0.28 || fast) || j < 0 || j >= TABS.length) {      // 되돌리기
      view.style.transition = ease; view.style.transform = "translateX(0)";
      setTimeout(reset, 340); return;
    }
    busy = true;
    const dir = dx < 0 ? -1 : 1, r = view.getBoundingClientRect();
    // 지금 화면을 그대로 복제해 밀려나는 쪽에 띄워 둔다
    const ghost = view.cloneNode(true); ghost.removeAttribute("id"); ghost.setAttribute("aria-hidden", "true"); ghost.classList.add("swipe-ghost");
    Object.assign(ghost.style, { position: "fixed", left: r.left + "px", top: r.top + "px", width: r.width + "px", height: (innerHeight - r.top) + "px",
      overflow: "hidden", margin: "0", animation: "none", zIndex: "5", pointerEvents: "none", transition: "none", transform: `translateX(${dx}px)`, background: "var(--bg)" });
    document.body.appendChild(ghost);
    try { goTab("#/" + TABS[j]); } catch (err) { console.error(err); }   // v290: 밀어서 탭 이동도 탭바와 같은 규칙 (탭 칸 바꿔 끼우기)
    view.style.transition = "none"; view.style.transform = `translateX(${-dir * w + dx}px)`;
    void view.offsetWidth;
    requestAnimationFrame(() => {
      ghost.style.transition = ease; ghost.style.transform = `translateX(${dir * w}px)`;
      view.style.transition = ease; view.style.transform = "translateX(0)";
    });
    setTimeout(() => { ghost.remove(); reset(); busy = false; }, 360);
  };
  document.addEventListener("touchend", end, { passive: true });
  document.addEventListener("touchcancel", () => { if (on) { on = false; view.style.transition = ease; view.style.transform = "translateX(0)"; setTimeout(reset, 340); } }, { passive: true });
})();
function setChrome(tab, title, back = false) {
  document.documentElement.dataset.tab = tab;
  document.querySelectorAll("#tabbar button").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
  const h1 = $("#title");
  h1.innerHTML = title ?? `<span class="seal">${bottle("wine")}</span>오늘술상`;
  const tabIco = document.querySelector(`#tabbar button[data-tab="${tab}"] svg`);
  const home = !back && title != null && !!tabIco;
  if (home) h1.innerHTML = "";
  document.documentElement.dataset.home = home ? "1" : "0";
  document.documentElement.dataset.d2 = store.get("d2", true) ? "1" : "0";   // v283: '술 먼저' 새 디자인 시안
  $("#backBtn").classList.toggle("hidden", !back);
  window.scrollTo(0, 0);
}
let lastRoute = "";
function render() {
  // v269: 화면을 그리다 오류가 나도 멈춘 것처럼 보이지 않게 — 오류 내용을 화면에 보여 준다 (원인 확인용)
  try { renderRoute(); }
  catch (e) {
    console.error(e);
    view.innerHTML = `<div class="panel" style="margin-top:16px"><h3>화면을 여는 중 문제가 생겼어요</h3>
      <p class="hint">아래 내용을 캡처해서 알려 주시면 고칠게요. [새로고침]을 누르면 최신 버전으로 다시 열어요.</p>
      <pre style="white-space:pre-wrap;font-size:12px;background:var(--chip,#eee);padding:10px;border-radius:10px;max-height:40vh;overflow:auto">${esc(APP_VERSION + " · " + location.hash + "\n" + (e && (e.stack || e.message) || e))}</pre>
      <button class="btn block" id="errReload">새로고침</button></div>`;
    $("#errReload").onclick = () => location.reload();
  }
  if (typeof updateBadge === "function" && CELLAR) updateBadge(false);   // v310: 병을 넣고 빼면 숫자 배지도 바로
  if (store.get("d2", true)) view.querySelectorAll(".hero2 .h2-tag").forEach((g) => {   // v287 시안: 영어 머리말 → 우리말
    const MAP = { "Ranking": "랭킹", "Pairing Guide": "페어링 원칙", "My Cellar": "셀러" }, s = g.textContent.trim();
    const m = s.match(/^[A-Za-z][A-Za-z &]* · (.+)$/);
    g.textContent = MAP[s] ? t(MAP[s]) : m ? m[1] : s;
  });
  if (document.documentElement.dataset.home === "1" && !view.querySelector(".h2-gear")) {
    view.insertAdjacentHTML("afterbegin", `<div class="h2-row"><button type="button" class="h2-gear" aria-label="설정">${$("#setBtn svg")?.outerHTML || ""}</button></div>`);
  }
}
function renderRoute() {
  { const r = location.hash.split("?")[0]; if (r !== lastRoute) { for (const k in SEG) delete SEG[k]; for (const k in SEGP) delete SEGP[k]; lastRoute = r; if (navSeg) Object.assign(SEG, navSeg);
      const hs = history.state; if (hs?.seg && hs.k) { SEG[hs.seg] = hs.k; SEGP[hs.seg] = 1; } } }   // v280: 상세에서 '뒤로' 오면 펼쳐 둔 칸을 다시 연다
  const [, route = "pair", a, b] = location.hash.split(/[\/?]/).map(decodeURIComponent);
  const qs = location.hash.split("?")[1] || "";
  if ((route === "search" || route === "pair") && new URLSearchParams(qs).get("recent") === "1") {   // v339: 아이콘 꾹 누르기 › 최근 본 음식 / 최근 본 술 — 해당 목록을 바로 펼친다
    history.replaceState(history.state, "", "#/" + route);
    let n = 0; const open = () => { const el = document.querySelector(route === "pair" ? "#pRecRow, #pRecTile" : "#recRow, #home [data-k=recent], [data-pane-of=home]~* [data-k=recent], .segtabs [data-k=recent]"); if (el) el.click(); else if (++n < 12) setTimeout(open, 150); }; setTimeout(open, 150);
  }
  applyTheme();
  $("#editSheet")?.remove();
  if (route === "item") return renderDetail(a, b || "overview");
  if (route === "web") return renderWeb(a || "", b || "overview");
  if (route === "browse") return renderBrowse(a);
  if (route === "ranking") return renderRanking(a || "wine");
  if (route === "guide") return window.Guide?.render();
  if (route === "settings") return renderSettings();
  if (route === "howto") return renderHowto();
  if (route === "cellar") return CELLAR.renderCellar(a, b, qs);
  if (route === "pair") return window.Pairing.renderPair();
  if (route === "style") return window.Pairing.renderStyle(a);
  return renderSearch(new URLSearchParams(location.hash.split("?")[1] || "").get("q") || "");
}

/* ───────── 공통 렌더 조각 ───────── */
function topScore(it, priceFirst) {
  if (priceFirst) { const p = priceShort(it); return `<div class="score est"><b>${esc(p || "—")}</b>${p ? priceTag(it) : "가격 정보 없음"}</div>`; }
  const r = (it.ratings || []).find((x) => /\d/.test(x.score));
  if (r) return `<div class="score"><b>${esc(r.score)}</b>${esc(r.src.split(" (")[0])}</div>`;
  const p = priceShort(it);
  return p ? `<div class="score est"><b>${esc(p)}</b>${priceTag(it)}</div>` : "";
}
// 언어에 맞는 대표 이름과 나머지 이름
const nameOf = (it) => (LANG === "ja" ? it.ja || it.en || it.ko : LANG === "zh" ? it.zh || it.en || it.ko : LANG === "ko" ? it.ko || it.en : it.en || it.ko);
const altNames = (it) => [...new Set((LANG === "ko" ? [it.ko, it.en, it.ja || it.zh] : LANG === "ja" ? [it.en, it.ja] : []).filter((x) => x && x !== nameOf(it)))].join(" · ");
function itemRow(it, opt = {}) {
  const c = CATS[it.cat] || CATS.other;
  const sub2 = [c.ko, it.country, it.style, it.abv].filter((x) => !EMPTY(x)).join(" · ");
  return `<button class="item" data-id="${esc(it.id)}">
    <span class="dot cat-${esc(it.cat)}">${bottle(it.cat)}${labelThumb(it)}</span>
    <span class="meta"><div class="name">${esc(nameOf(it))}${it.user || it.edited ? ' <small class="mine">내 정보</small>' : ""}</div>
      ${altNames(it) ? `<div class="sub">${esc(altNames(it))}</div>` : ""}
      <div class="sub">${esc(sub2)}</div></span>
    ${topScore(it, opt.price)}</button>`;
}
const hashFood = () => new URLSearchParams(location.hash.split("?")[1] || "").get("f") || "";
// food: 음식을 고르고 온 목록이면 상세 화면에도 그 음식을 넘겨 궁합·공유가 이어지게 한다
function bindItems(root = view, food = "", onPick = null) {   // onPick: 같은 화면에서 고르는 목록 (위 카드가 바뀜)
  root.querySelectorAll(".item[data-id]").forEach((el) => (el.onclick = () => onPick ? onPick(el.dataset.id) : go(`#/item/${enc(el.dataset.id)}/overview${food ? `?f=${enc(food)}` : ""}`)));
}
/** 긴 목록은 60개씩 끊어서 */
function pagedList(root, items, step = 60, opt = {}) {
  let n = 0;
  const box = document.createElement("div"); box.className = "list"; root.appendChild(box);
  const more = document.createElement("button"); more.className = "btn ghost block"; more.style.marginTop = "10px"; more.dataset.more = "1";
  const draw = () => {
    box.insertAdjacentHTML("beforeend", items.slice(n, n + step).map((x) => itemRow(x, opt)).join("")); n += step;
    bindItems(box, opt.food, opt.onPick); opt.after?.();
    if (n >= items.length) more.remove(); else more.textContent = `더 보기 (${items.length - n}개 남음)`;
  };
  more.onclick = draw; root.appendChild(more); draw();
}
const ICO = {
  cam: `<svg viewBox="0 0 24 24"><path d="M4 8h3l1.6-2.2h6.8L17 8h3v11H4z"/><circle cx="12" cy="13.3" r="3.4"/></svg>`,
  search: `<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
  fill: `<svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg>`,
  edit: `<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/></svg>`,
  g: `<svg viewBox="0 0 24 24"><path d="M21 12.2c0-.7-.1-1.3-.2-1.9H12v3.6h5.1a4.4 4.4 0 0 1-1.9 2.9v2.4h3.1c1.8-1.7 2.7-4.1 2.7-7z" fill="#4285F4" stroke="none"/><path d="M12 21.5c2.6 0 4.7-.9 6.3-2.3l-3.1-2.4c-.9.6-2 .9-3.2.9-2.5 0-4.6-1.7-5.3-3.9H3.5v2.5A9.5 9.5 0 0 0 12 21.5z" fill="#34A853" stroke="none"/><path d="M6.7 13.8a5.7 5.7 0 0 1 0-3.6V7.7H3.5a9.5 9.5 0 0 0 0 8.6z" fill="#FBBC05" stroke="none"/><path d="M12 6.3c1.4 0 2.6.5 3.6 1.4l2.7-2.7A9.5 9.5 0 0 0 3.5 7.7l3.2 2.5C7.4 8 9.5 6.3 12 6.3z" fill="#EA4335" stroke="none"/></svg>`,
};

ICO.mic = `<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/></svg>`;
ICO.grid = `<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></svg>`;

/* ───────── 검색 묶음: 단어로 · 음성으로 · (사진/분류로) 를 세로로 ───────── */
// acts: [{ act, icon, label, sub }]
function searchStack({ form, input, placeholder, value = "", acts = [] }) {
  return `<div class="sstack">
    <form class="searchbox" id="${form}" role="search">
      <span class="s-ico">${ICO.search}</span>
      <input id="${input}" type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(placeholder)}" value="${esc(value)}" />
      <button type="button" class="s-clear ${value ? "" : "hidden"}" aria-label="${t("지우기")}">×</button>
    </form>
    <div class="sug ac hidden" id="${input}Ac" role="listbox"></div>
    ${acts.map((a) => `<button type="button" class="sbtn" data-act="${a.act}"><i>${a.icon}</i>${a.emo ? `<i class="emo">${a.emo}</i>` : ""}<span><b>${esc(a.label)}</b>${a.sub ? `<small>${esc(a.sub)}</small>` : ""}</span><em>›</em></button>`).join("")}
  </div>`;
}
// 지우기(×) 버튼 연결: 값이 있을 때만 보이고, 누르면 비우고 onClear 호출
function wireClear(inputEl, onClear) {
  // 후보 목록(.sug.ac)은 검색창 바로 밑에 붙인다 — 글자 크기에 따라 검색창 높이가 달라지므로 실제 높이로 계산
  const form = inputEl.closest("form"), ac = form?.parentElement?.querySelector(".sug.ac");
  if (ac) { const place = () => { ac.style.top = form.offsetTop + form.offsetHeight + 6 + "px"; }; place(); new ResizeObserver(place).observe(form); inputEl.addEventListener("input", place); }
  const btn = inputEl.parentElement.querySelector(".s-clear");
  if (!btn) return;
  const sync = () => btn.classList.toggle("hidden", !inputEl.value);
  inputEl.addEventListener("input", sync);
  btn.onclick = () => { inputEl.value = ""; sync(); inputEl.focus(); onClear?.(); inputEl.dispatchEvent(new Event("input")); };
}
// 음성 검색 (브라우저 음성 인식) — 알아들은 문장을 onText로
function voiceInput(onText) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return toast(t("이 브라우저는 음성 검색을 지원하지 않아요. Chrome·Safari 최신 버전에서 써 주세요."));
  const r = new SR();
  r.lang = { ko: "ko-KR", ja: "ja-JP", en: "en-US", fr: "fr-FR", it: "it-IT", zh: "zh-CN" }[LANG] || "ko-KR";
  r.interimResults = false; r.maxAlternatives = 1;
  let got = false;
  r.onresult = (e) => { got = true; const v = (e.results[0]?.[0]?.transcript || "").trim().replace(/[.。]$/, ""); if (v) onText(v); };
  r.onerror = (e) => { got = true; toast(e.error === "not-allowed" || e.error === "service-not-allowed" ? t("마이크 권한을 허용해 주세요") : t("음성을 알아듣지 못했어요. 다시 말씀해 주세요")); };
  r.onend = () => { document.body.classList.remove("listening"); if (!got) toast(t("음성을 알아듣지 못했어요. 다시 말씀해 주세요")); };
  document.body.classList.add("listening");
  toast("🎤 " + t("듣고 있어요… 말씀해 주세요"));
  try { r.start(); } catch { document.body.classList.remove("listening"); }
}

/* ───────── 결과 나눠 보기: 버튼을 누른 부분만 보이게 ───────── */
// tabs: [{ k, label, n? }] — 아래쪽 요소에 data-pane-of="id" data-pane="k" 를 붙여 두면
// 처음에는 모두 닫혀 있고, 버튼을 누른 부분만 열린다 (같은 버튼을 다시 누르면 닫힘).
// 열린 상태는 같은 화면 안에서만 기억한다 (다른 화면으로 가면 다시 닫힘).
const SEG = {};
const SEGP = {};   // v280: 펼칠 때 기록을 하나 쌓은 칸 → 휴대폰 '뒤로'는 그 칸만 접는다
window.addEventListener("popstate", () => {
  for (const id in SEGP) {
    if (history.state?.seg === id) continue;
    delete SEGP[id]; SEG[id] = "";
    document.querySelectorAll(`.segtabs[data-seg="${CSS.escape(id)}"]`).forEach((n) => n.__show?.(""));
  }
});
function segTabs(id, tabs, open = "") {
  const act = SEG[id] !== undefined ? SEG[id] : open;
  return `<nav class="segtabs" data-seg="${esc(id)}" data-act="${esc(act)}" role="tablist">${tabs.map((x) =>
    `<button role="tab" data-k="${esc(x.k)}" class="${x.k === act ? "active" : ""}" aria-selected="${x.k === act}">${x.label}${x.n != null ? ` <small>${x.n}</small>` : ""}</button>`).join("")}</nav>`;
}
function wireSeg(root, onChange) {
  root.querySelectorAll(".segtabs").forEach((nav) => {
    if (nav.hasAttribute("data-tipnav")) return;   // v285: 말풍선으로 여는 버튼
    const id = nav.dataset.seg;
    const panes = () => [...root.querySelectorAll(`[data-pane-of="${id}"]`)];
    const show = (k) => {
      nav.dataset.act = k;
      nav.querySelectorAll("[data-k]").forEach((b) => { const on = b.dataset.k === k; b.classList.toggle("active", on); b.setAttribute("aria-selected", on); });
      panes().forEach((p) => p.classList.toggle("hidden", p.dataset.pane !== k));
    };
    nav.onclick = (e) => {
      const b = e.target.closest("[data-k]"); if (!b) return;
      const prev = nav.dataset.act || "";
      const k = prev === b.dataset.k ? "" : b.dataset.k;   // 같은 버튼 → 닫기
      if (k && !prev) { history.pushState({ seg: id, k }, "", location.href); SEGP[id] = 1; }          // 펼침 = 기록 한 칸
      else if (k && history.state?.seg === id) history.replaceState({ ...history.state, k }, "", location.href);
      else if (!k && SEGP[id] && history.state?.seg === id) { delete SEGP[id]; SEG[id] = ""; show(""); history.back(); return; }   // 버튼으로 접어도 쌓은 칸을 되돌림
      SEG[id] = k; (NAVMEM[navKey()] ||= {}).seg = { ...SEG }; show(k); if (k) onChange?.(k);
    };
    nav.__show = show;
    show(nav.dataset.act);
    fitSeg(nav); requestAnimationFrame(() => fitSeg(nav)); setTimeout(() => fitSeg(nav), 120);   // 번역이 적용된 뒤 한 번 더
  });
}
// 나눔 버튼 글자가 한 줄에 다 보이도록: 넘치면 글자를 한 단계씩 줄인다 (언어·글자 크기 설정에 맞춰 자동)
// 아래 탭 이름이 칸을 넘치면 그 칸만 글자를 조금씩 줄인다 (한·중·일은 한 줄 유지)
function fitTabbar() {
  document.querySelectorAll("#tabbar button span").forEach((sp) => {
    sp.style.fontSize = "";
    const btn = sp.closest("button"); let px = parseFloat(getComputedStyle(sp).fontSize);
    for (let i = 0; i < 12 && (sp.getBoundingClientRect().width > btn.clientWidth - 2) && px > 8.5; i++) { px -= 0.5; sp.style.fontSize = px + "px"; }
  });
}
addEventListener("resize", fitTabbar);
setTimeout(fitTabbar, 60); setTimeout(fitTabbar, 400); setTimeout(fitTabbar, 1500);
function fitSeg(nav) {
  const bs = [...nav.querySelectorAll("button")]; if (!bs.length) return;
  bs.forEach((b) => (b.style.fontSize = ""));
  let px = parseFloat(getComputedStyle(bs[0]).fontSize);
  const over = () => nav.scrollWidth > nav.clientWidth + 1 || bs.some((b) => b.scrollWidth > b.clientWidth + 1);
  for (let i = 0; i < 14 && over() && px > 11; i++) { px -= 1; bs.forEach((b) => (b.style.fontSize = px + "px")); }
}
const segOpen = (id, k) => { SEG[id] = k; (NAVMEM[navKey()] ||= {}).seg = { ...SEG }; };
/* ───────── v285: 이용 방식 통일 — '고르기'는 모두 말풍선 ─────────
   · 칩 필터·정렬·묶어 보기 줄 → [이름 ▾] 버튼 하나, 누르면 말풍선에서 고름
   · 펼치는 칸(술사전에서 찾기·최근 본 술·수록 목록) → 말풍선
   · 휴대폰 '뒤로'는 열린 말풍선만 닫음 (셀러 랙·음식 분류 말풍선 포함) */
let TIP = null;
function closeTip() {
  const x = TIP; TIP = null; if (!x) return;
  x.__restore?.(); x.remove();
  document.querySelectorAll(".tip-open").forEach((b) => b.classList.remove("tip-open"));
}
function openTip(anchor, fill, cls = "") {
  closeTip();
  const box = view, x = document.createElement("div");
  x.className = "gtip " + cls; fill(x); box.appendChild(x); TIP = x;
  const pr = box.getBoundingClientRect(), br = anchor.getBoundingClientRect(), w = x.offsetWidth, cx = br.left - pr.left + br.width / 2;
  const left = Math.max(4, Math.min(pr.width - w - 4, cx - w / 2));
  x.style.left = left + "px"; x.style.top = (br.bottom - pr.top + 8) + "px"; x.style.setProperty("--ax", Math.max(16, Math.min(w - 16, cx - left)) + "px");
  anchor.classList.add("tip-open");
  tipRoom(box, x);
  return x;
}
document.addEventListener("click", (e) => {
  if (!TIP) return;
  if (!TIP.isConnected) { TIP = null; return; }
  if (e.target.closest?.("a[download]")) return;   // v306: 파일 저장용 숨은 링크 클릭은 바깥 누름이 아님
  if (!TIP.contains(e.target) && !e.target.closest(".tip-open, .cbub")) closeTip();   // v299: 말풍선 안 막대의 작은 말풍선(.cbub)을 눌러도 큰 말풍선은 유지
}, true);
const BSEL = { catChips: "종류", sortChips: "정렬", rChips: "종류", dcChips: "종류", dtChips: "와인", rkBy: "보기", lcChips: "종류", ltChips: "와인", lgChips: "묶어 보기", cf: "상태", cs: "정렬", pfilter: "술 종류", sSort: "정렬" };
function bselText(row) {
  const a = row.querySelector(".chip.active"); if (!a) return t("전체");
  const c = a.cloneNode(true); c.querySelectorAll("small").forEach((x) => x.remove());
  return c.textContent.replace(/\s+/g, " ").trim();
}
function bselify(root = view) {
  root.querySelectorAll(".chips[id]").forEach((row) => {
    if (row.__bs) return;
    const id = row.id, pre = BSEL[id] ?? (id.startsWith("f_") ? row.querySelector(".chip-lab")?.textContent?.trim() : null);
    if (pre == null) return;
    row.__bs = 1; row.classList.add("bs-src");
    const btn = document.createElement("button"); btn.type = "button"; btn.className = "bsel"; btn.dataset.bsel = id;
    const upd = () => { btn.innerHTML = `<small>${esc(t(pre))}</small><b>${esc(bselText(row))}</b><i>▾</i>`; };
    upd(); row.before(btn);
    row.addEventListener("click", (e) => { if (e.target.closest(".chip")) setTimeout(() => { if (row.isConnected && TIP?.contains(row)) { upd(); closeTip(); } }, 0); });
    btn.onclick = (e) => {
      e.stopPropagation();
      if (btn.classList.contains("tip-open")) return closeTip();
      openTip(btn, (x) => {
        x.innerHTML = `<div class="gtip-h">${esc(t(pre))}</div>`; x.appendChild(row);
        x.__restore = () => { if (btn.isConnected) btn.after(row); };
      });
    };
  });
  // 여러 개가 이어지면 한 줄에 나란히
  root.querySelectorAll(".bsel").forEach((b) => {
    if (b.parentElement.classList.contains("bsel-bar")) return;
    const bar = document.createElement("div"); bar.className = "bsel-bar"; b.before(bar);
    let n = b; while (n && (n.classList?.contains("bsel") || n.classList?.contains("bs-src"))) { const nx = n.nextElementSibling; bar.appendChild(n); n = nx; }
  });
}
new MutationObserver(() => bselify()).observe(view, { childList: true, subtree: true });
// 말풍선 기록: 열면 한 칸 쌓고, '뒤로'는 말풍선만 닫는다
let tipBack = false;
const tipSel = ".gtip, .rk-tip, .p-tip";
// v288: 말풍선 칸을 먼저 되돌린 뒤 다른 일을 한다 (말풍선이 열린 채 같은 화면에서 주소만 바꿔 끼울 때)
function popTip(then) {
  if (!history.state?.tip) return then();
  tipBack = true; addEventListener("popstate", () => setTimeout(then, 0), { once: true }); history.back();
}
let tipT = 0;
new MutationObserver(() => {   // 한 번의 누름에서 닫기→화면 이동이 이어질 수 있어, 그 누름이 끝난 뒤에 판단한다
  clearTimeout(tipT);
  tipT = setTimeout(() => {
    const open = !!view.querySelector(tipSel);
    if (open && !history.state?.tip) history.pushState({ ...(history.state || {}), tip: 1 }, "", location.href);
    else if (!open && history.state?.tip && !tipBack) { tipBack = true; history.back(); }
  }, 0);
}).observe(view, { childList: true, subtree: true });
window.addEventListener("popstate", () => {
  if (tipBack) { tipBack = false; return; }                    // 버튼·바깥 누름으로 닫으며 스스로 되돌린 것
  const open = view.querySelector(tipSel);
  if (open && !history.state?.tip) {                          // 뒤로 = 말풍선만 닫기
    tipBack = true; closeTip(); view.querySelectorAll(tipSel).forEach((x) => x.remove());
    view.querySelectorAll(".p-catbox .open").forEach((b) => b.classList.remove("open"));
    setTimeout(() => (tipBack = false), 0);
  } else if (!open && history.state?.tip) { tipBack = true; setTimeout(() => history.back(), 0); }   // 말풍선에서 다른 화면으로 갔다 돌아온 빈 칸은 건너뜀
});
// v282: 말풍선이 화면 맨 아래 칸에서 열리면 페이지가 더 내려가지 않아 탭바에 가려졌다 → 말풍선 길이만큼 아래 여백을 붙여 위로 밀 수 있게
function tipRoom(box, tip) {
  if (!box || !tip) return;
  const need = tip.offsetTop + tip.offsetHeight - box.clientHeight + 24;
  box.style.marginBottom = need > 0 ? need + "px" : "";
  if (!box.__tro) { box.__tro = new MutationObserver(() => { if (!box.querySelector(":scope > .rk-tip, :scope > .p-tip")) box.style.marginBottom = ""; }); box.__tro.observe(box, { childList: true }); }
  requestAnimationFrame(() => { const r = tip.getBoundingClientRect(), lim = innerHeight - 96; if (r.bottom > lim) scrollBy({ top: Math.min(r.bottom - lim, r.top - 70), behavior: "smooth" }); });
}

/* ───────── 검색(홈) ───────── */
function renderSearch(q) {
  setChrome("search", "술 먼저");
  const D2 = store.get("d2", true);
  view.innerHTML = D2 ? `
    <section class="home-hero d2-hero">
      <div class="d2-top"><span class="d2-eyebrow">${t("술 먼저")}</span><button type="button" class="h2-gear" aria-label="설정">${$("#setBtn svg")?.outerHTML || ""}</button></div>
      <h2 class="d2-title">오늘의 한잔은?</h2>
      ${searchStack({ form: "sform", input: "q", placeholder: t("술 이름 검색"), value: q, acts: [
        { act: "voice", icon: ICO.mic, label: t("음성 검색") },
        { act: "photo", icon: ICO.cam, label: t("사진 검색") },
      ] })}
    </section>
    <div id="results"></div>` : `
    <section class="home-hero hero2">
      <div class="h2-top"><span class="h2-tag">Drink Finder</span><span class="h2-right"><span class="h2-idx">02 / DRINK</span><button type="button" class="h2-gear" aria-label="설정">${$("#setBtn svg")?.outerHTML || ""}</button></span></div>
      <div class="h2-main"><div class="h2-txt"><h2>오늘의 한잔은?</h2><p>마시고 싶은 술로 찰떡궁합 음식을 찾으세요!</p></div>
        <img class="h2-thumb" src="bg/thumb-search.webp" alt="" /></div>
      ${searchStack({ form: "sform", input: "q", placeholder: t("술 이름 검색"), value: q, acts: [
        { act: "voice", icon: ICO.mic, emo: "🎙️", label: t("음성 검색"), sub: t("술 이름을 말해 보세요") },
        { act: "photo", icon: ICO.cam, emo: "📷", label: t("사진 검색"), sub: t("라벨을 찍으면 이름을 읽어 찾아요") },
      ] })}
    </section>
    <div id="results"></div>`;
  const input = $("#q");
  view.querySelector('[data-act="photo"]').onclick = photoSearch;
  if (new URLSearchParams(location.hash.split("?")[1] || "").get("cam") === "1") {   // v310: 아이콘 꾹 누르기 › 사진으로 찾기 — 카메라는 터치가 있어야 열려서 버튼을 짚어 준다
    history.replaceState(history.state, "", "#/search");
    const pb = view.querySelector('[data-act="photo"]'); pb.classList.add("sc-pulse"); setTimeout(() => pb.classList.remove("sc-pulse"), 4200);
    toast(t("📷 사진 검색을 눌러 라벨을 찍어 주세요"));
  }
  view.querySelector('[data-act="voice"]').onclick = () => voiceInput((v) => { input.value = v; input.dispatchEvent(new Event("input")); requestAnimationFrame(draw); });
  wireClear(input, () => requestAnimationFrame(draw));
  input.form?.addEventListener("submit", () => saveRecentQ(input.value));
  view.addEventListener("click", (e) => { if (e.target.closest("#results [data-id], #results .gsearch, #qAc a")) saveRecentQ(input.value); }, true);
  let sugTimer = 0, lastQ = null;
  const draw = () => {
    const v = input.value.trim();
    if (v === lastQ) return; lastQ = v;
    view.querySelector(".home-hero")?.classList.toggle("compact", !!v);
    if (v) searchGuard();                                   // 휴대폰 '뒤로'는 검색만 지우고 이 탭에 머문다
    history.replaceState(history.state, "", v ? "#/search?q=" + enc(v) : "#/search");
    const out = $("#results");
    if (!v) { drawAc("", []); drawHome(out); return; }
    const r = search(v, 30);
    drawAc(v, r);
    out.innerHTML = `
      ${segTabs("search", [{ k: "db", label: "📚 수록된 술", n: r.length ? `${r.length}${r.length === 30 ? "+" : ""}` : 0 }, { k: "web", label: "🌐 웹에서 찾기" }], r.length ? "db" : "web")}
      <div data-pane-of="search" data-pane="db">
        ${r.length ? `<div class="list">${r.map(itemRow).join("")}</div>` : `<p class="hint">수록된 ${DB.length.toLocaleString()}종 중에는 없어요. ‘웹에서 찾기’를 눌러 보세요.</p>`}
      </div>
      <div data-pane-of="search" data-pane="web">
        <div id="sugBox" class="hidden"><div class="section-title">구글 추천 검색어</div><div class="sug" id="sugList"></div></div>
        <a class="gsearch" href="${safeUrl(googleUrl(v))}" target="_blank" rel="noopener">${ICO.g}<span>구글에서 ‘<b>${esc(v)}</b>’ 검색</span><i>↗</i></a>
      </div>`;
    wireSeg(out);
    bindItems(out);
    clearTimeout(sugTimer);
    sugTimer = setTimeout(() => loadSuggest(v), 150);
  };
  // 입력하는 동안 검색창 바로 아래에 비슷한 이름 후보(자동완성)
  const ac = $("#qAc");
  const hl = (name, v) => { const i = name.toLowerCase().indexOf(v.toLowerCase()); return i < 0 ? esc(name) : esc(name.slice(0, i)) + "<b>" + esc(name.slice(i, i + v.length)) + "</b>" + esc(name.slice(i + v.length)); };
  const drawAc = (v, r) => {
    if (!v || document.activeElement !== input) { ac.classList.add("hidden"); return; }
    const top = r.slice(0, 7);
    ac.innerHTML = top.map((it) => `<div class="sug-row"><a href="#/item/${enc(it.id)}/overview"><span class="dot cat-${esc(it.cat)}">${bottle(it.cat)}</span><span class="ac-t"><span>${hl(nameOf(it), v)}</span><small>${esc([nameOf(it) !== it.en ? it.en : it.ko, it.country].filter((x) => !EMPTY(x)).join(" · "))}</small></span></a></div>`).join("")
      + `<div class="sug-row"><a href="#/web/${enc(v)}/overview">${ICO.search}<span>${t("웹에서 찾기")}: ‘${esc(v)}’</span></a></div>`;
    ac.classList.remove("hidden");
  };
  input.addEventListener("focus", () => { lastQ = null; requestAnimationFrame(draw); });
  input.addEventListener("blur", () => setTimeout(() => ac.classList.add("hidden"), 180));
  const loadSuggest = async (v) => {
    try {
      const list = await googleSuggest(v);
      if (input.value.trim() !== v) return;
      const box = $("#sugBox"); if (!box) return;
      if (!list.length) { box.classList.add("hidden"); return; }
      $("#sugList").innerHTML = list.map((s) => `
        <div class="sug-row"><a href="#/web/${enc(s)}">${ICO.search}<span>${esc(s)}</span></a>
        <button class="sug-fill" data-s="${esc(s)}" aria-label="검색창에 넣기">${ICO.fill}</button></div>`).join("");
      $("#sugList").querySelectorAll(".sug-fill").forEach((b) => (b.onclick = () => { input.value = b.dataset.s; input.focus(); draw(); }));
      box.classList.remove("hidden");
    } catch { $("#sugBox")?.classList.add("hidden"); }
  };
  ["input", "compositionupdate", "compositionend", "keyup"].forEach((ev) => input.addEventListener(ev, () => requestAnimationFrame(draw)));
  $("#sform").onsubmit = (e) => {
    e.preventDefault(); input.blur(); ac.classList.add("hidden");
    const v = input.value.trim(); if (!v) return;
    const r = searchScored(v, 2);
    if (r.length === 1 || (r[0] && r[0][0] >= 1.5)) return go(`#/item/${enc(r[0][1].id)}/overview`);
    // 고급 기능(Google)을 안 쓰면: 수록된 후보가 있으면 웹으로 넘기지 않고 그 목록을 펼쳐 보여 준다
    if (!cseOn() && r.length) { segOpen("search", "db"); lastQ = null; draw(); $("#results")?.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    go(`#/web/${enc(v)}/overview`);
  };
  draw();
}
const RQ_KEY = "rq";
function saveRecentQ(v) {
  v = String(v || "").trim(); if (!v) return;
  const a = store.get(RQ_KEY, []).filter((x) => x !== v); a.unshift(v); store.set(RQ_KEY, a.slice(0, 10));
}
function histDay(ts) { if (!ts) return "이전"; const d = new Date(ts), n = new Date(); const diff = Math.round((new Date(n.getFullYear(), n.getMonth(), n.getDate()) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5); return diff <= 0 ? "오늘" : diff === 1 ? "어제" : `${d.getMonth() + 1}월 ${d.getDate()}일`; }
function histGroups(items, at, row) {
  let last = "", html = "";
  for (const it of items) { const g = histDay(at[it.id]); if (g !== last) { html += `<div class="hist-day">${esc(t(g))}</div>`; last = g; } html += row(it); }
  return html;
}
// v283 시안: 라벨형 썸네일 — 같은 병 아이콘 대신 술 종류 색 라벨 + 이름 첫 글자
function labelThumb(it) {
  const n = String(nameOf(it) || "").trim(), ini = [...n][0] || "·";
  const v = (String(it.vintage || "").match(/\d{4}/) || [])[0] || "";   // 빈티지가 있을 때만 작게
  return `<span class="lt lt-${esc(it.cat)}"><b>${esc(ini)}</b>${v ? `<small>${esc(v)}</small>` : ""}</span>`;
}
function drawHome2(out) {
  const recentAll = store.get("recent", []).map(findById).filter(Boolean);
  const rq = store.get(RQ_KEY, []);
  const due = CELLAR.dueSummary();
  const keys = Object.keys(CATS).filter((k) => DB.some((x) => x.cat === k));
  out.innerHTML = `
    ${rq.length ? `<section class="d2-sec"><div class="d2-h">${t("최근 검색")}<button class="linkbtn" id="rqClear" type="button">${t("지우기")}</button></div><div class="d2-chips">${rq.map((q) => `<button type="button" data-rq="${esc(q)}">${esc(q)}</button>`).join("")}</div></section>` : ""}
    <section class="d2-sec"><button class="d2-row" id="cellarCta" type="button"><span class="d2-ic">${bottle("wine")}</span>
      <span class="d2-rt"><b>${t("내 셀러")}</b><small>${due.total}${t("병")}${due.ready ? ` · ${t("시음 적기")} ${due.ready}` : ""}${due.past ? ` · ${t("정점 지남")} ${due.past}` : ""}</small></span><em>›</em></button></section>
    ${recentAll.length ? `<section class="d2-sec"><button class="d2-row" id="recRow" type="button"><span class="d2-ic"><svg viewBox="0 0 24 24" class="d2-svg"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg></span>
      <span class="d2-rt"><b>${t("최근 본 술")}</b><small>${esc(recentAll.slice(0, 2).map(nameOf).join(" · "))}</small></span><span class="d2-n">${recentAll.length}</span><em>›</em></button></section>` : ""}
    <section class="d2-sec"><div class="d2-h">${t("술 종류")}<span class="d2-n">${t("총")} ${DB.length.toLocaleString()}${t("종")}</span></div>
      <div class="d2-cats">${keys.map((k) => `<button class="d2-cat" data-cat="${k}"><span class="lt lt-${k}">${bottle(k)}</span><span class="d2-ct"><b>${CATS[k].ko}</b><small>${DB.filter((x) => x.cat === k).length.toLocaleString()}${t("종")}</small></span></button>`).join("")}</div></section>
    <section class="d2-sec"><a class="d2-row" href="#/ranking/wine"><span class="d2-ic"><svg viewBox="0 0 24 24" class="d2-svg"><path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7"/></svg></span>
      <span class="d2-rt"><b>${t("랭킹")}</b><small>${t("공식 랭킹과 산지 이야기")}</small></span><em>›</em></a></section>`;
  window.Daily?.mount(out, "search");
  out.querySelectorAll(".d2-cat").forEach((x) => (x.onclick = () => go("#/browse/" + x.dataset.cat)));
  $("#recRow")?.addEventListener("click", (e) => {   // v288: 최근 본 술은 말풍선
    const row = e.currentTarget; if (row.classList.contains("tip-open")) return closeTip();
    const tp = openTip(row, (x) => { x.innerHTML = `<div class="gtip-h">${t("최근 본 술")}</div><div class="hist-scroll">${histGroups(recentAll, store.get("recentAt", {}), itemRow)}</div>`; }, "wide");
    bindItems(tp);
  });
  $("#cellarCta")?.addEventListener("click", () => go("#/cellar"));
  out.querySelector("#rqClear")?.addEventListener("click", () => { store.del(RQ_KEY); drawHome2(out); });
  out.querySelectorAll("[data-rq]").forEach((b) => (b.onclick = () => { const inp = $("#q"); if (!inp) return; inp.value = b.dataset.rq; inp.dispatchEvent(new Event("input")); inp.focus(); }));
  bindItems(out);
}
function drawHome(out) {
  if (store.get("d2", true)) return drawHome2(out);
  const recentAll = store.get("recent", []).map(findById).filter(Boolean);
  const rq = store.get(RQ_KEY, []);
  const due = CELLAR.dueSummary();
  out.innerHTML = `${rq.length ? `<div class="rq"><div class="section-title">🔎 ${t("최근 검색")} <button class="linkbtn" id="rqClear" type="button">${t("지우기")}</button></div><div class="chips">${rq.map((q) => `<button class="chip" type="button" data-rq="${esc(q)}">${esc(q)}</button>`).join("")}</div></div>` : ""}<div class="home-tiles">${`<button class="cellar-cta" id="cellarCta"><span class="glyph">${bottle("wine")}</span><b>🍷 ${t("내 셀러")} (${t("현재")} ${due.total}${t("병")})</b></button>`}
    ${segTabs("home", [{ k: "cats", label: `<span class="glyph">${bottle("wine")}</span><b>📚 ${t("술사전에서 찾기")} <em class="cnt">(${t("총")} ${DB.length.toLocaleString()}${t("종")})</em></b>` }, ...[{ k: "recent", label: `<span class="glyph">${bottle("whisky")}</span><b>🕘 ${t("최근 본 술")}</b><span>${recentAll.length}</span>` }]])}</div>
    <div data-pane-of="home" data-pane="cats">${catGrid()}</div>
    <div data-pane-of="home" data-pane="recent">${recentAll.length ? `<div class="hist-scroll">${histGroups(recentAll, store.get("recentAt", {}), itemRow)}</div>` : `<p class="hint" style="text-align:center">${t("아직 본 술이 없어요")}</p>`}</div>`;
  // v285: 펼치는 칸 대신 말풍선 — 패널 내용을 떼어 두었다가 버튼을 누르면 말풍선에 담는다
  const hnav = out.querySelector('.segtabs[data-seg="home"]'); hnav?.setAttribute("data-tipnav", "");
  const hp = {}; out.querySelectorAll('[data-pane-of="home"]').forEach((p) => { hp[p.dataset.pane] = p; p.remove(); p.classList.remove("hidden"); });
  hnav?.addEventListener("click", (e) => {
    const b = e.target.closest("[data-k]"); if (!b) return;
    if (b.classList.contains("tip-open")) return closeTip();
    openTip(b, (x) => { x.appendChild(hp[b.dataset.k]); }, "wide");
    TIP.querySelectorAll(".cat-tile").forEach((t) => (t.onclick = () => go("#/browse/" + t.dataset.cat)));
    bindItems(TIP);
  });
  wireSeg(out);
  window.Daily?.mount(out, "search");
  $("#cellarCta")?.addEventListener("click", () => go("#/cellar"));
  out.querySelector("#rqClear")?.addEventListener("click", () => { store.del(RQ_KEY); drawHome(out); });
  out.querySelectorAll("[data-rq]").forEach((b) => (b.onclick = () => { const inp = $("#q"); if (!inp) return; inp.value = b.dataset.rq; inp.dispatchEvent(new Event("input")); inp.focus(); }));
  bindItems(out);
}
function catGrid() {
  const keys = Object.keys(CATS).filter((k) => DB.some((x) => x.cat === k));
  return `<div class="cat-grid">${keys.map((k, i) => {
    const c = CATS[k]; const n = DB.filter((x) => x.cat === k).length;
    return `<button class="cat-tile cat-${k} ${i === keys.length - 1 && keys.length % 2 ? "wide" : ""}" data-cat="${k}">
      <span class="glyph">${bottle(k)}</span><b>${c.ko}</b><small>${c.en} · <em class="n">${n.toLocaleString("ko-KR")}</em>종</small></button>`;
  }).join("")}</div>`;
}

/* ───────── 분류 ───────── */
const priceVal = (x) => refUSD(x) || 0;
function renderBrowse(cat) {
  if (cat === "soju") cat = "makgeolli";
  setChrome("search", cat && CATS[cat] ? `${CATS[cat].ko} <small style="font-family:var(--sans);font-size:12px;color:var(--muted)">${CATS[cat].en}</small>` : "분류", true);
  const sel = CATS[cat] ? cat : "all";
  const sorts = { name: "이름순", price: "가격 높은순", priceLow: "가격 낮은순" };
  const sort = store.get("sort", "name");
  view.innerHTML = `
    <div class="chips" id="catChips">
      <button class="chip ${sel === "all" ? "active" : ""}" data-c="">전체</button>
      ${Object.entries(CATS).filter(([k]) => DB.some((x) => x.cat === k)).map(([k, c]) => `<button class="chip ${sel === k ? "active" : ""}" data-c="${k}">${c.emoji} ${c.ko}</button>`).join("")}
    </div>
    <div class="chips" id="sortChips" style="padding-top:0">${Object.entries(sorts).map(([k, v]) => `<button class="chip ${sort === k ? "active" : ""}" data-s="${k}">${v}</button>`).join("")}</div>
    ${FILTERS[sel] ? filterHTML(sel) : ""}
    ${sel !== "all" ? `<p class="hint">평가 기준: ${CATS[sel].sources.join(" · ")}</p>` : ""}
    <div id="blist"></div>`;
  let items = DB.filter((x) => sel === "all" || x.cat === sel);
  if (FILTERS[sel]) items = items.filter((x) => FILTERS[sel].every((f) => { const v = store.get(`f_${sel}_${f.k}`, ""); return !v || [].concat(f.fn(x)).includes(v); }));
  items.sort(sort === "price" ? (a, b) => priceVal(b) - priceVal(a) : sort === "priceLow" ? (a, b) => (priceVal(a) || 1e12) - (priceVal(b) || 1e12) : (a, b) => (a.ko || "").localeCompare(b.ko || "", "ko"));
  pagedList($("#blist"), items, 60, { price: sort !== "name" });
  $("#catChips").onclick = (e) => { const b = e.target.closest("[data-c]"); if (b) go("#/browse/" + b.dataset.c); };
  $("#sortChips").onclick = (e) => { const b = e.target.closest("[data-s]"); if (b) { store.set("sort", b.dataset.s); render(); } };
  (FILTERS[sel] || []).forEach((f) => { const q = `#f_${f.k}`, c = $(q + " .chip.active"); if (c) $(q).scrollLeft = Math.max(0, c.offsetLeft - 70); });
  (FILTERS[sel] || []).forEach((f) => $(`#f_${f.k}`)?.addEventListener("click", (e) => { const b = e.target.closest("[data-v]"); if (b) { store.set(`f_${sel}_${f.k}`, b.dataset.v); render(); } }));
}
/* 와인 분류 필터: 국가 · 품종(가장 비중이 큰 품종 기준) */
const GRAPE_ALIAS = { Shiraz: "Syrah", Garnacha: "Grenache", "Pinot Nero": "Pinot Noir", "Pinot Gris": "Pinot Grigio", Semillon: "Sémillon", "Moscato Bianco": "Moscato", Muscat: "Moscato", Carignano: "Carignan", "Pinot Blanc": "Pinot Bianco", Monastrell: "Mourvèdre", "Tinta de Toro": "Tempranillo", Aragonez: "Tempranillo", Viura: "Macabeo" };
const GRAPE_KO = { "Cabernet Sauvignon": "까베르네 소비뇽", Chardonnay: "샤르도네", "Pinot Noir": "피노 누아", Merlot: "메를로", "Sauvignon Blanc": "소비뇽 블랑", Sangiovese: "산지오베제", Riesling: "리슬링", Nebbiolo: "네비올로", Syrah: "쉬라즈/시라", Tempranillo: "템프라니요", Grenache: "그르나슈", Malbec: "말벡", "Touriga Nacional": "투리가 나시오날", Corvina: "코르비나", Zinfandel: "진판델", Carmenère: "까르메네르", Glera: "글레라(프로세코)", "Pinot Grigio": "피노 그리지오", "Chenin Blanc": "슈냉 블랑", "Cabernet Franc": "까베르네 프랑", Viognier: "비오니에", "Nero d'Avola": "네로 다볼라", Barbera: "바르베라", Sémillon: "세미용", Gamay: "가메", Palomino: "팔로미노", "Grüner Veltliner": "그뤼너 펠트리너", Gewürztraminer: "게뷔르츠트라미너", Garganega: "가르가네가", Aglianico: "아글리아니코", Montepulciano: "몬테풀치아노", Moscato: "모스카토", Albariño: "알바리뇨", "Touriga Franca": "투리가 프랑카", Furmint: "푸르민트", Primitivo: "프리미티보", Marsanne: "마르산", "Nerello Mascalese": "네렐로 마스칼레제", Mourvèdre: "무르베드르", Vermentino: "베르멘티노", "Ribolla Gialla": "리볼라 지알라", Cinsault: "생소", Assyrtiko: "아시르티코", Macabeo: "마카베오", Malvasia: "말바시아", Roussanne: "루산", Negroamaro: "네그로아마로", "Pinot Bianco": "피노 비앙코", "Petite Sirah": "쁘띠 시라", Xinomavro: "크시노마브로", Pinotage: "피노타주", Fiano: "피아노", Verdejo: "베르데호", Koshu: "고슈", Tannat: "타나", Cortese: "코르테제", Arneis: "아르네이스", "Pedro Ximénez": "페드로 히메네스", Saperavi: "사페라비", Verdicchio: "베르디키오", Greco: "그레코", Carignan: "카리냥", Brachetto: "브라케토", Friulano: "프리울라노", Carricante: "카리칸테", Frappato: "프라파토", Grillo: "그릴로", Inzolia: "인졸리아", Catarratto: "카타라토", Grecanico: "그레카니코", Zibibbo: "지비보", Trebbiano: "트레비아노", Vernaccia: "베르나차", Timorasso: "티모라소", Falanghina: "팔랑기나", Clairette: "클레레트", "Muscat Bailey A": "머스캣 베일리 A", Silvaner: "질바너", Aragonez: "아라고네스", Loureiro: "로우레이루", Rkatsiteli: "흐카체리", Mtsvane: "므츠바네" };
const wineGrape = (x) => { const g = (x.ingredients || []).reduce((m, i) => (!m || (i.pct || 0) > (m.pct || 0) ? i : m), null)?.name; return g ? GRAPE_ALIAS[g] || g : ""; };
const SAKE_GRADE = (x) => { const t = x.style || ""; return /리큐어|우메슈/.test(t) ? "리큐어·우메슈" : /스파클링/.test(t) ? "스파클링" : /니고리/.test(t) ? "니고리" : /숙성|고슈/.test(t) ? "숙성(고슈)" : /생원주|생쓰메|나마|생주/.test(t) ? "생주·한정" : /한정/.test(t) ? "생주·한정" : /준마이.*다이긴죠/.test(t) ? "준마이 다이긴죠" : /준마이.*긴죠/.test(t) ? "준마이 긴죠" : /다이긴죠/.test(t) ? "다이긴죠" : /긴죠/.test(t) ? "긴죠" : /준마이/.test(t) ? "준마이" : /혼죠조/.test(t) ? "혼죠조" : /보통주|후쓰슈/.test(t) ? "보통주" : "기타"; };
const SAKE_RICE = (x) => { const n = ((x.ingredients || [])[0]?.name || "").split(/[ (]/)[0]; return /^(주조호적미|쌀|$)/.test(n) || /[^산]산$/.test(n) ? "" : n; };
const WHISKY_KIND = (x) => { const t = x.style || ""; return /버번/.test(t) ? "버번" : /라이/.test(t) ? "라이" : /테네시/.test(t) ? "테네시" : /블렌디드 몰트/.test(t) ? "블렌디드 몰트" : /블렌디드|블렌드/.test(t) ? "블렌디드" : /그레인/.test(t) ? "그레인" : /팟 ?스틸/.test(t) ? "싱글 팟 스틸" : /싱글 몰트|몰트/.test(t) ? "싱글 몰트" : "기타"; };
const WHISKY_TRAIT = (x) => { const t = x.style || "", o = []; if (/피트|피티드/.test(t)) o.push("피티드"); if (/캐스크 스트렝스/.test(t)) o.push("캐스크 스트렝스"); if (/싱글 배럴/.test(t)) o.push("싱글 배럴"); if (/배럴 프루프|BiB/.test(t)) o.push("배럴 프루프·BiB"); if (/피니시|더블/.test(t)) o.push("피니시·더블우드"); return o; };
const firstTok = (r) => { const v = (r || "").split(/[ /]/)[0].replace(/[(（].*$/, "").replace(/(.)현$/, "$1"); return /^(—|블렌디드|)$/.test(v) ? "" : v; };
const T = (x) => `${x.style || ""} ${x.ko || ""} ${x.en || ""}`;
const KOR_KIND = (x) => { const t = x.style || ""; return /리큐어|과일 소주/.test(t) ? "과일·리큐어 소주" : /희석식/.test(t) ? "희석식 소주" : /증류/.test(t) ? "증류식 소주" : /막걸리|탁주/.test(t) ? "막걸리" : /약주|청주/.test(t) ? "약주·청주" : /매실|복분자|와인|과실|오미자/.test(t) ? "과실주·와인" : "기타"; };
const KOR_ING = (x) => { const n = ((x.ingredients || [])[0]?.name || "").replace(/^(국내산|여주|문경|예산|원주)\s*/, "").split(/[ (]/)[0]; return n; };
const OTHER_KIND = (x) => { const t = x.style || ""; return /칵테일/.test(t) ? "칵테일" : /보드카/.test(t) ? "보드카" : /(^|\s)진(\s|$)|드라이 진/.test(t) ? "진" : /럼/.test(t) ? "럼" : /데킬라|메스칼/.test(t) ? "데킬라·메스칼" : /리큐어|베르무트|비터|아페리티프|아마로/.test(t) ? "리큐어·베르무트" : /소주|쇼추/.test(t) ? "소주(쇼추)" : "기타"; };
const BRANDY_KIND = (x) => { const t = x.style || ""; return /꼬냑|코냑/.test(t) ? "꼬냑" : /아르마냑/.test(t) ? "아르마냑" : /칼바도스/.test(t) ? "칼바도스" : /그라파/.test(t) ? "그라파" : /피스코/.test(t) ? "피스코" : /팔링카/.test(t) ? "팔링카" : /오 드 비/.test(t) ? "오 드 비" : /헤레스|스페인/.test(t) ? "스페인 브랜디" : /브랜디/.test(t) ? "그 외 브랜디" : "기타"; };
const BRANDY_GRADE = (x) => { const t = T(x); return /VSOP/i.test(t) ? "VSOP" : /\bXO\b|엑스오/i.test(t) ? "XO" : /\bVS\b/i.test(t) ? "VS" : /나폴레옹/.test(t) ? "나폴레옹" : /최고급|Hors|엑스트라|Extra|이니셜|Initio|Louis XIII|루이 13/i.test(t) ? "최고급·엑스트라" : ""; };
const BAIJIU_KIND = (x) => { const t = x.style || ""; const m = t.match(/(농향|장향|청향|겸향|봉향|노백간향|지마향|복욱향|특향|동향|형향|면유)(형)?/); return /황주/.test(t) ? "황주" : m ? m[1] + "형" : "기타"; };
const BEER_KIND = (x) => { const t = x.style || ""; return /밀|바이젠|위트/.test(t) ? "밀맥주" : /필스너/.test(t) ? "필스너" : /스타우트|포터/.test(t) ? "스타우트·포터" : /에일|IPA/.test(t) ? "에일·IPA" : /사이더/.test(t) ? "사이더" : /라거|발포주/.test(t) ? "라거" : "기타"; };
const WINE_COLOR = (x) => { const t = (x.style || "").split(" · ")[0]; return /스파클링|샴페인/.test(t) ? "스파클링" : /^레드/.test(t) ? "레드" : /^화이트/.test(t) ? "화이트" : /로제/.test(t) ? "로제" : /오렌지/.test(t) ? "오렌지" : /스위트|주정강화|셰리/.test(t) ? "스위트·주정강화" : "기타"; };
const FILTERS = {
  wine: [
    { k: "color", label: "종류", fn: WINE_COLOR, min: 1, order: ["레드", "화이트", "스파클링", "로제", "스위트·주정강화", "오렌지"] },
    { k: "country", label: "국가", fn: (x) => x.country || "", min: 3 },
    { k: "grape", label: "품종", fn: wineGrape, ko: GRAPE_KO, min: 5 },
  ],
  sake: [
    { k: "grade", label: "등급", fn: SAKE_GRADE, min: 1, order: ["준마이 다이긴죠", "다이긴죠", "준마이 긴죠", "긴죠", "준마이", "혼죠조", "보통주", "생주·한정", "숙성(고슈)", "니고리", "스파클링", "리큐어·우메슈"] },
    { k: "pref", label: "지역", fn: (x) => firstTok(x.region), min: 8 },
    { k: "rice", label: "쌀", fn: SAKE_RICE, min: 5 },
  ],
  makgeolli: [
    { k: "kind", label: "종류", fn: KOR_KIND, min: 1, order: ["희석식 소주", "증류식 소주", "과일·리큐어 소주", "막걸리", "약주·청주", "과실주·와인"] },
    { k: "reg", label: "지역", fn: (x) => firstTok(x.region), min: 3 },
    { k: "ing", label: "원료", fn: KOR_ING, min: 2 },
  ],
  other: [
    { k: "kind", label: "종류", fn: OTHER_KIND, min: 1, order: ["칵테일", "보드카", "진", "럼", "데킬라·메스칼", "리큐어·베르무트", "소주(쇼추)"] },
    { k: "country", label: "국가", fn: (x) => x.country || "", min: 2 },
  ],
  cognac: [
    { k: "kind", label: "종류", fn: BRANDY_KIND, min: 1, order: ["꼬냑", "아르마냑", "칼바도스", "스페인 브랜디", "그라파", "피스코", "오 드 비", "팔링카", "그 외 브랜디"] },
    { k: "grade", label: "등급", fn: BRANDY_GRADE, min: 1, order: ["VS", "VSOP", "XO", "나폴레옹", "최고급·엑스트라"] },
    { k: "country", label: "국가", fn: (x) => x.country || "", min: 3 },
  ],
  baijiu: [
    { k: "kind", label: "향형", fn: BAIJIU_KIND, min: 3 },
    { k: "reg", label: "지역", fn: (x) => firstTok(x.region), min: 5 },
    { k: "ing", label: "원료", fn: (x) => ((x.ingredients || [])[0]?.name || "").split(/[ (]/)[0], min: 5 },
  ],
  beer: [
    { k: "kind", label: "종류", fn: BEER_KIND, min: 1, order: ["라거", "필스너", "에일·IPA", "밀맥주", "스타우트·포터", "사이더"] },
    { k: "country", label: "국가", fn: (x) => x.country || "", min: 3 },
  ],
  whisky: [
    { k: "country", label: "국가", fn: (x) => x.country || "", min: 2 },
    { k: "kind", label: "종류", fn: WHISKY_KIND, min: 1, order: ["싱글 몰트", "블렌디드", "블렌디드 몰트", "그레인", "버번", "라이", "테네시", "싱글 팟 스틸"] },
    { k: "reg", label: "지역", fn: (x) => firstTok(x.region), min: 5 },
    { k: "trait", label: "특징", fn: WHISKY_TRAIT, min: 3 },
  ],
};
const _fc = {};
function filterHTML(cat) {
  const rowsDef = FILTERS[cat];
  if (!_fc[cat]) {
    const all = DB.filter((x) => x.cat === cat);
    _fc[cat] = rowsDef.map((f) => {
      const c = {}; all.forEach((x) => [].concat(f.fn(x)).forEach((v) => { if (v) c[v] = (c[v] || 0) + 1; }));
      let list = Object.entries(c).filter(([k, n]) => n >= (f.min || 1) && k !== "기타");
      list = f.order ? f.order.map((k) => [k, c[k]]).filter(([, n]) => n) : list.sort((a, b) => b[1] - a[1]);
      return list;
    });
  }
  return rowsDef.map((f, i) => {
    const cur = store.get(`f_${cat}_${f.k}`, ""), ko = f.ko || {};
    return `<div class="chips" id="f_${f.k}" style="padding-top:0"><span class="chip-lab" style="align-self:center;color:var(--muted);font-size:12px;white-space:nowrap">${f.label}</span>
    <button class="chip ${cur ? "" : "active"}" data-v="">전체</button>${_fc[cat][i].map(([k, n]) => `<button class="chip ${cur === k ? "active" : ""}" data-v="${esc(k)}">${esc(ko[k] || k)} <small>${n}</small></button>`).join("")}</div>`;
  }).join("");
}

/* ───────── 상세 ───────── */
const ING_LABEL = { wine: "품종", sake: "쌀·정미", whisky: "원료·캐스크", cognac: "포도·크뤼", baijiu: "원료·향형", soju: "원료", makgeolli: "원료", beer: "원료·스타일", other: "원료" };
function renderDetail(id, tab) {
  const it = findById(id);
  if (!it) { setChrome("search", "오늘술상", true); view.innerHTML = `<div class="empty">항목을 찾을 수 없습니다.</div>`; return; }
  const recent = store.get("recent", []).filter((x) => x !== id); recent.unshift(id); const keep = recent.slice(0, 100); store.set("recent", keep);
  const at = store.get("recentAt", {}); at[id] = Date.now(); for (const k of Object.keys(at)) if (!keep.includes(k)) delete at[k]; store.set("recentAt", at);
  renderItem(it, tab, `#/item/${enc(id)}/`);
}
function renderItem(it, tab, base) {
  const c = CATS[it.cat] || CATS.other;
  setChrome(hashFood() ? "pair" : "search", esc(nameOf(it)), true);   // 음식을 고르고 온 술이면 아래 탭도 '추천' 그대로
  const tabs = [["overview", "개요"], ["price", "가격"], ["ingredients", ING_LABEL[it.cat] || "원료"], ["ratings", "평가"], ["pairing", "페어링"]];
  const food = hashFood(), card = window.Pairing?.contextCard(it, food) || "";
  const stats = [["도수", it.abv], ["산지", it.country], [priceTag(it), priceShort(it)]].filter(([, v]) => !EMPTY(v));
  view.innerHTML = `
    ${card || `<section class="hero cat-${esc(it.cat)} hero2">
      <div class="h2-top"><span class="h2-tag">${esc(c.en)}${c.ko !== c.en ? ` · ${esc(c.ko)}` : ""}${it.web ? " · WEB" : ""}${it.user || it.edited ? " · 내 정보" : ""}</span><span class="h2-idx">02 / DRINK</span></div>
      <div class="h2-main"><div class="h2-txt"><h2>${esc(nameOf(it))}</h2>${altNames(it) ? `<p class="names">${esc(altNames(it).replaceAll(" · ", "  ·  "))}</p>` : ""}</div>
        <div class="h2-thumb h2-glyph">${bottle(it.cat)}</div></div>
      ${stats.length ? `<div class="stats" style="grid-template-columns:repeat(${stats.length},1fr)">${stats.map(([k, v]) => `<div class="stat"><small>${k}</small><b>${esc(v)}</b></div>`).join("")}</div>` : ""}
    </section>`}
    <nav class="dtabs" id="dtabs">${tabs.map(([k, v]) => `<button data-t="${k}" class="${k === tab ? "active" : ""}">${v}</button>`).join("")}</nav>
    <div id="pane"></div>`;
  view.querySelector("[data-share-it]")?.addEventListener("click", () => window.Pairing.share(it, food));
  $("#dtabs").onclick = (e) => {
    const b = e.target.closest("[data-t]"); if (!b) return;
    history.replaceState(null, "", base + b.dataset.t + (food ? `?f=${enc(food)}` : ""));
    document.querySelectorAll("#dtabs button").forEach((x) => x.classList.toggle("active", x === b));
    drawPane(it, b.dataset.t);
  };
  drawPane(it, tab);
}
function drawPane(it, tab) {
  const P = { overview: paneOverview, price: panePrice, ingredients: paneIngredients, ratings: paneRatings, pairing: panePairing }[tab] || paneOverview;
  $("#pane").innerHTML = P(it);
  if (tab === "overview" || !P || P === paneOverview) { loadPhoto(it); const e = $("#editBtn"); if (e) e.onclick = () => openEditor(it); CELLAR.wireItemCellar(it); $("#shareIt")?.addEventListener("click", () => window.Pairing.share(it, "")); }
  if (tab === "ratings") wireLiveScore(it);
  bindItems($("#pane"));                                  // '이 술을 찾으셨나요?' 후보 등 목록 줄을 누르면 상세로
}
function autoDesc(it) {
  if (!it.bulk && !it.user) return "";
  const tr = window.AutoDesc?.(it, CATS[it.cat]?.ko); if (tr) return tr;   // 외국어 화면: 항목별로 번역한 문장 (i18n-auto.js)
  const where = [it.country, it.region].filter((x) => !EMPTY(x)).join(" ");
  return [it.producer && `${it.producer}의`, where && `${where}산`, it.style || CATS[it.cat]?.ko].filter(Boolean).join(" ") + (it.abv ? ` (${it.abv})` : "") + ".";
}
const prov = (it, k) => it.prov?.[k] ? ` <small class="prov">${esc(it.prov[k])}</small>` : "";
function kvRows(it) {
  const v = window.AutoInfo?.(it) || { ...it, year: it.inception ? `${it.inception}년` : "" };   // 외국어 화면: 번역한 값 (i18n-auto.js)
  const rows = [
    ["생산자", v.producer, "producer"], ["국가 · 산지", [v.country, v.region].filter((x) => !EMPTY(x)).join(" · "), "country"],
    ["스타일", v.style, "style"], ["도수", v.abv, "abv"], [priceTag(it), priceShort(it), "price"],
    ["출시", v.year, "inception"],
  ].filter(([, v]) => !EMPTY(v));
  const site = it.website ? `<dt>공식 사이트</dt><dd><a href="${safeUrl(it.website)}" target="_blank" rel="noopener">${esc(it.website.replace(/^https?:\/\//, ""))}</a></dd>` : "";
  return rows.length || site ? `<h3>기본 정보</h3><dl class="kv">${rows.map(([k, v, f]) => `<dt>${k}</dt><dd>${esc(v)}${prov(it, f)}</dd>`).join("")}${site}</dl>` : "";
}
function paneOverview(it) {
  const t = it.tasting || {};
  const tast = [["NOSE 향", t.nose], ["PALATE 맛", t.palate], ["FINISH 여운", t.finish]].filter(([, v]) => !EMPTY(v));
  const sim = it.web && it.similar?.length ? `<div class="list">${it.similar.map((id) => findById(id)).filter(Boolean).map(itemRow).join("")}</div>` : "";
  const desc = it.desc || autoDesc(it);
  const srcs = (it.sources || []).filter((s) => s.url);
  return `${it.web && !it.desc && sim ? `<div class="section-title">이 술을 찾으셨나요?</div>${sim}<div style="height:6px"></div>` : ""}
    <figure class="photo hidden" id="photo"><img alt="" referrerpolicy="no-referrer" /><figcaption></figcaption></figure>
    <div class="panel">
      ${desc ? `<p class="lede">${esc(desc)}</p>` : it.web ? `<p class="lede">공개 자료에서 이 술의 설명을 찾지 못했어요. 아는 정보가 있다면 아래 ‘정보 수정’으로 직접 채워 두세요.</p>` : ""}
      ${srcs.length ? `<div class="src-line">출처: ${srcs.map((s) => `<a href="${safeUrl(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a>`).join(" · ")}</div>` : ""}
      ${it.user || it.edited ? `<div class="src-line">✎ 직접 수정한 정보가 반영되어 있어요</div>` : ""}
      ${it.lineup ? `<div class="src-line">ⓘ 브랜드·양조장은 실재하며, 이 항목은 등급별 <b>대표 라인업</b> 기준이에요. 실제 상품명·도수·가격은 양조장 정보로 확인하고, 다르면 ‘정보 수정’으로 고쳐 주세요.</div>` : ""}
      ${tast.length ? `<h3>테이스팅 노트</h3><div class="tasting" style="grid-template-columns:repeat(${tast.length},1fr)">${tast.map(([k, v]) => `<div><small>${k}</small>${esc(v)}</div>`).join("")}</div>` : ""}
      ${tast.length ? "" : window.Taste.panel(it)}
      ${window.Taste.serve(it)}
      ${kvRows(it)}
      <a class="gsearch" style="margin-top:14px" href="${safeUrl(googleUrl(it.en || it.ko))}" target="_blank" rel="noopener">${ICO.g}<span>구글에서 ‘<b>${esc(it.ko || it.en)}</b>’ 더 보기</span><i>↗</i></a>
      <button class="btn ghost block" id="editBtn" style="margin-top:10px">${ICO.edit} 정보 수정</button>
      ${CELLAR.itemCellarHTML(it)}
      <button class="btn ghost block" id="shareIt" style="margin-top:8px">이 술 공유하기</button>
    </div>
    ${buyPanel(it)}
    ${it.web ? "" : window.Taste.similarHTML(it)}
    ${it.web && it.desc && sim ? `<div class="section-title">수록된 비슷한 술</div>${sim}` : ""}`;
}
/* 살 수 있는 곳: 데일리샷 검색(온라인 주문·매장 픽업) + 지도 앱의 내 주변 매장.
 * 위치는 지도 앱이 직접 쓰므로 오늘술상은 위치 정보를 받지 않는다. */
const DAILYSHOT = (q) => `https://dailyshot.co/m/search/result?q=${enc(q)}`;
const SHOP_WORD = { wine: "와인샵", soju: "주류 판매점", makgeolli: "주류 판매점", beer: "주류 판매점" };
function buyPanel(it) {
  const name = cleanName(it.ko || it.en);
  const shop = SHOP_WORD[it.cat] || "바틀샵";
  return `<div class="panel buy">
      <h3>살 수 있는 곳</h3>
      <a class="buy-main" href="${safeUrl(DAILYSHOT(name))}" target="_blank" rel="noopener">
        <span><b>데일리샷에서 ‘${esc(name)}’ 찾기</b><small>온라인으로 주문하고 가까운 매장에서 픽업</small></span><i>↗</i></a>
      <div class="linkbtns" style="grid-template-columns:1fr">
        <a href="${safeUrl(`https://www.google.com/maps/search/${enc(shop)}`)}" target="_blank" rel="noopener">구글 지도 ↗<small>내 주변 ${esc(shop)}</small></a>
      </div>
      <p class="hint" style="margin:10px 2px 0">지도는 휴대폰 위치로 가까운 매장을 보여줘요. 오늘술상은 위치를 받거나 저장하지 않아요.</p>
    </div>`;
}
function panePrice(it) {
  const p = it.price || {}, usd = usdOf(it);
  return `<div class="panel">
      ${usd ? `<h3>참고 가격 <span class="est-tag">추정</span></h3>
      <div class="price-card"><div class="price-big">${esc(priceLong(it))}</div>
        <div class="price-sub">${KR && p.krw ? "국내에서 살 때" : (KR ? esc(it.country || "") + " " : "") + "현지에서 살 때"} · ${it.cat === "sake" ? "720ml" : it.cat === "beer" || it.cat === "soju" || it.cat === "makgeolli" ? "1병" : "750ml"} 기준</div>
        ${KR && p.krw && p.cur !== "KRW" ? `<div class="price-sub">${esc(it.country || "")} 현지에서는 ${esc(krwBand(usd * (fxRate("KRW") || 1400)))}</div>` : ""}</div>` : ""}
      <h3>최신 시세 확인</h3>
      <div class="linkbtns">${priceLinks(it).map(([n, url]) => `<a href="${safeUrl(url)}" target="_blank" rel="noopener">${esc(n)} ↗</a>`).join("")}</div>
      <div class="notice">${usd ? "참고 가격은 실제 판매가가 아니라 대략 계산한 값이에요. 매장·빈티지에 따라 많이 달라질 수 있어요. " : ""}실제 판매가는 위 사이트에서 확인하세요.</div>
    </div>`;
}
function paneIngredients(it) {
  const g = (it.ingredients?.length ? it.ingredients : it.cat === "wine" ? inferFromName(`${it.ko} ${it.en}`).grapes : []);
  const extra = {
    wine: "블렌딩 비율은 빈티지마다 달라질 수 있습니다.",
    sake: "정미보합(精米歩合): 쌀을 깎고 남은 비율. 다이긴죠 ≤50%, 긴죠 ≤60%. 준마이 = 쌀·누룩·물만 사용(양조알코올 무첨가).",
    whisky: "싱글 몰트 = 한 증류소의 100% 맥아 보리. 블렌디드 = 몰트 + 그레인. 버번 = 옥수수 51% 이상, 새 탄화 오크통.",
    cognac: "꼬냑 크뤼: Grande Champagne > Petite Champagne > Borderies > Fins Bois 순. 숙성 등급: VS 2년 / VSOP 4년 / XO 10년 이상.",
    soju: "희석식 소주 = 주정(타피오카·쌀 등) + 물 + 감미료. 증류식 소주 = 쌀·보리 등을 발효 후 단식 증류.",
    makgeolli: "막걸리 = 쌀·누룩을 발효한 탁주, 약주·청주 = 맑게 거른 술. 생막걸리는 살아 있는 효모로 냉장 보관 필수.",
    beer: "라거 = 하면발효(깔끔), 에일 = 상면발효(풍부한 향), IPA = 홉을 많이 쓴 에일, 스타우트 = 볶은 맥아의 흑맥주.",
    other: "보드카(곡물·감자), 진(주니퍼베리), 럼(사탕수수), 데킬라(블루 아가베) 등 원료에 따라 스타일이 갈린다.",
    baijiu: "향형: 장향(茅台) · 농향(五粮液·泸州) · 청향(汾酒) · 미향(米香) · 봉향(西凤) 등. 주원료는 수수, 누룩(大曲)은 밀·보리·완두.",
  }[it.cat];
  return `${g.length ? `<div class="panel">
      <h3>${esc(ING_LABEL[it.cat] || "원료")} 구성</h3>
      ${g.map((x) => `<div class="grape"><b>${esc(x.name)}${x.note ? `<br><small style="color:var(--muted);font-weight:400">${esc(x.note)}</small>` : ""}</b>
        ${x.pct ? `<div class="bar"><i style="width:${Math.min(100, +x.pct)}%"></i></div><span>${esc(x.pct)}%</span>` : `<div style="flex:1"></div><span>${x.pct === 0 ? "보조" : ""}</span>`}</div>`).join("")}
      ${it.ingredientNote ? `<div class="notice">${esc(it.ingredientNote)}</div>` : ""}
    </div>` : ""}
    ${extra ? `<div class="panel"><h3>알아두기</h3><p>${esc(extra)}</p></div>` : ""}`;
}
function ratingCard(r, it) {
  const s = String(r.score ?? "확인");
  return `<div class="rating"><div class="medal ${s.length > 5 ? "sm" : ""}">${esc(s)}</div>
    <div class="body"><div class="src">${esc(r.src)}</div>${r.note ? `<div class="note">${esc(r.note)}</div>` : ""}
    <div class="note"><a href="${safeUrl(r.url || sourceUrl(r.src, it))}" target="_blank" rel="noopener">출처 확인 ↗</a></div></div></div>`;
}
function paneRatings(it) {
  const c = CATS[it.cat] || CATS.other, name = it.en || it.ko;
  const live = store.get("score." + it.id)?.rs || [];
  const exact = Object.fromEntries(live.filter((r) => r.url).flatMap((r) => [[r.src, r.url], [srcKey(r.src) || r.src, r.url]]));
  const have = new Set((it.ratings || []).map((r) => r.src.split(" (")[0]));
  const withUrl = (r) => { const u = exact[r.src] || exact[srcKey(r.src)]; return u && !r.url ? { ...r, url: u } : r; };
  const list = [...(it.ratings || []), ...c.sources.filter((src) => !have.has(src.split(" (")[0])).map((src) => ({ src, score: "확인", note: "이 술의 최신 점수·수상 이력은 출처에서 확인" }))].map(withUrl);
  return `<div class="panel">
      <h3>공신력 있는 평가</h3>
      ${list.map((r) => ratingCard(r, it)).join("")}
      <div id="liveScore"></div>
      ${cseOn() ? `<button class="btn gold block" id="liveScoreBtn" style="margin-top:10px">실시간 점수 불러오기 (Google 검색)</button>`
        : `<p class="hint" style="margin:10px 2px 0">최신 점수·수상 이력은 각 출처의 ‘확인’ 링크에서 볼 수 있어요.</p>`}
      <div class="notice">점수는 최근 빈티지/출품 기준 통상 범위이며 '확인'은 출처에서 최신 점수를 보세요. 출처 링크는 해당 사이트로 한정한 구글 검색을 엽니다 — 맨 위 결과를 누르면 이 술의 페이지입니다. ‘실시간 점수 불러오기’를 한 번 하면 찾은 출처는 그 술의 페이지로 바로 연결됩니다.</div>
    </div>
    <div class="panel"><h3>${esc(c.ko)} 평가 기관</h3>${c.sources.map((s) => {
      const k = srcKey(s), u = exact[s] || exact[k];
      return `<div class="price-row"><span><b>${esc(s)}</b>${k ? `<br><small style="color:var(--muted)">${esc(SOURCE_INFO[k].d)}</small>` : ""}</span><a href="${safeUrl(u || sourceUrl(s, it))}" target="_blank" rel="noopener">↗</a></div>`;
    }).join("")}</div>`;
}
function panePairing(it) {
  const p = it.pairing || {};
  const serve = [["서빙 온도", p.temp], ["잔", p.glass], ["디캔팅/브리딩", p.decant]].filter(([, v]) => !EMPTY(v));
  const cards = [p.good?.length && `<div class="pair-card ok"><h4>잘 어울려요</h4><ul>${p.good.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`,
    p.avoid?.length && `<div class="pair-card no"><h4>피하세요</h4><ul>${p.avoid.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`].filter(Boolean);
  return `${window.Pairing?.foodsPanel(it) || ""}<div class="panel">
      ${cards.length ? `<div class="pair-grid" style="grid-template-columns:repeat(${cards.length},1fr)">${cards.join("")}</div>` : ""}
      ${serve.length ? `<div class="serve" style="grid-template-columns:repeat(${serve.length},1fr)">${serve.map(([k, v]) => `<div><small>${k}</small>${esc(v)}</div>`).join("")}</div>` : ""}
      ${p.caution ? `<div class="caution"><b>유의사항</b><br>${esc(p.caution)}</div>` : ""}
    </div>
    <div class="notice">공통 유의: 고도주(40%↑)는 물과 함께 천천히, 공복 음용과 탄산·에너지음료 혼합은 피하세요. 복용 중인 약이 있다면 음주 전 확인이 필요합니다.</div>`;
}

/* ───────── 외부 조회 공통 ───────── */
async function getJSON(url, ms = 7000) {
  const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), ms);
  try { const r = await fetch(url, { signal: ctl.signal }); if (!r.ok) throw new Error(String(r.status)); return await r.json(); }
  finally { clearTimeout(tm); }
}
const DRINK_RE = /(술|주류|와인|포도주|위스키|버번|브랜디|코냑|꼬냑|사케|청주|니혼슈|소주|맥주|막걸리|약주|전통주|증류|양조|리큐어|보드카|럼주|데킬라|고량|백주|바이주|샴페인|와이너리|증류소|wine|whisk|bourbon|brandy|cognac|sake|soju|beer|lager|ale\b|liquor|spirit|vodka|\bgin\b|\brum\b|tequila|baijiu|champagne|distill|brew|winery|château|酒|焼酎|ワイン|ウイスキー|ビール|啤酒)/i;
const STRIP_WORDS = /\s*(가격|최저가|추천|후기|리뷰|할인|구매|파는\s*곳|판매처?|면세점?|코스트코|이마트|도수|칼로리|맛|종류|안주|price|review|buy)\s*$/i;
function cleanQuery(q) { let s = q.trim(); for (let i = 0; i < 4; i++) s = s.replace(STRIP_WORDS, "").trim(); return s || q.trim(); }
const simKey = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9가-힣぀-ヿ一-鿿]/g, "");

const ORG_RE = /brewer|winery|wine\s?(?:maker|producer|estate)|distill|vineyard|sake|company|manufactur|producer|양조|주조|와이너리|증류|酒造|酒蔵|醸造|ワイナリー|蒸溜|蒸留/i;
const PERSON_RE = /\b(?:actor|actress|singer|rapper|footballer|politician|born\s+\d|\(born)\b|배우|가수|\d{4}년\s*\d{1,2}월\s*\d{1,2}일\s*(?:~|-|출생|생)/i;
const PLACEHOLDER_RE = /확인\s*필요|미상|불명|미확인|unknown|n\/a|없음|^-+$/i;
async function wikiSearchLang(lang, q, strict, orgOnly) {
  const s = await getJSON(`https://${lang}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${enc(q)}&srlimit=4&format=json&origin=*`);
  const hits = (s?.query?.search || []).map((h) => h.title);
  const sums = await Promise.all(hits.map((t) => getJSON(`https://${lang}.wikipedia.org/api/rest_v1/page/summary/${enc(t.replace(/ /g, "_"))}`).catch(() => null)));
  for (const sum of sums) {
    if (!sum || sum.type === "disambiguation") continue;
    if (strict) { const a = simKey(sum.title), b = simKey(q); if (!(a.length >= 4 && (b.includes(a) || a.includes(b)))) continue; }
    if (orgOnly) { const t = `${sum.description || ""} ${sum.extract || ""}`.slice(0, 400); if (!ORG_RE.test(t) || PERSON_RE.test(t)) continue; }
    else if (!DRINK_RE.test(`${sum.title} ${sum.description || ""} ${sum.extract || ""}`)) continue;
    return { lang, title: sum.title, desc: sum.description || "", extract: sum.extract || "", thumb: sum.thumbnail?.source, url: sum.content_urls?.mobile?.page || sum.content_urls?.desktop?.page, qid: sum.wikibase_item };
  }
  return null;
}
async function wikidataSearch(q, lang) {
  const d = await getJSON(`https://www.wikidata.org/w/api.php?action=wbsearchentities&search=${enc(q)}&language=${lang}&uselang=${lang}&limit=5&format=json&origin=*`);
  const hit = (d?.search || []).find((x) => DRINK_RE.test(`${x.label || ""} ${x.description || ""}`));
  return hit ? { qid: hit.id, desc: hit.description || "", label: hit.label } : null;
}
async function wikidata(qid) {
  const api = "https://www.wikidata.org/w/api.php?format=json&origin=*&action=wbgetentities";
  const d = await getJSON(`${api}&ids=${qid}&props=labels|claims|descriptions&languages=ko|en|ja|zh`);
  const e = d?.entities?.[qid]; if (!e) return {};
  const vals = (pp) => (e.claims?.[pp] || []).map((c) => c.mainsnak?.datavalue?.value).filter((v) => v != null);
  const ids = (pp) => vals(pp).map((v) => v.id).filter(Boolean);
  const need = [...new Set([...ids("P31"), ...ids("P176"), ...ids("P495"), ...ids("P17"), ...ids("P186"), ...ids("P279")])].slice(0, 45);
  let lab = {};
  if (need.length) { try { lab = (await getJSON(`${api}&ids=${need.join("|")}&props=labels&languages=ko|en`))?.entities || {}; } catch {} }
  const L = (id) => lab[id]?.labels?.ko?.value || lab[id]?.labels?.en?.value;
  const own = (l) => e.labels?.[l]?.value;
  const abv = vals("P2665")[0]?.amount;
  const img = vals("P18")[0];
  return {
    ko: own("ko"), en: own("en"), ja: own("ja"), zh: own("zh"),
    desc: e.descriptions?.ko?.value || e.descriptions?.en?.value || "",
    types: [...ids("P31"), ...ids("P279")].map(L).filter(Boolean),
    maker: ids("P176").map(L).filter(Boolean),
    country: (ids("P495").length ? ids("P495") : ids("P17")).map(L).filter(Boolean),
    materials: ids("P186").map(L).filter(Boolean),
    abv: abv ? `${parseFloat(abv)}%` : "",
    inception: (vals("P571")[0]?.time || "").slice(1, 5),
    website: vals("P856")[0],
    image: img ? `https://commons.wikimedia.org/wiki/Special:FilePath/${enc(img)}?width=600` : "",
  };
}

/* ───────── Google Custom Search (선택) ───────── */
const cseCfg = () => store.get("gcse", { key: "", cx: "" });
// 고급 기능 스위치: 꺼져 있거나 키가 없으면 앱 전체가 내장 DB·위키백과·링크 방식으로만 검색한다
const cseOn = () => false;   // 고급 기능(Google 검색 연동) 제거 — 항상 꺼짐
async function cse(q, image = false) {
  const { key, cx } = cseCfg();
  const d = await getJSON(`https://www.googleapis.com/customsearch/v1?key=${enc(key)}&cx=${enc(cx)}&hl=ko&num=${image ? 1 : 6}&q=${enc(q)}${image ? "&searchType=image&safe=active" : ""}`, 8000);
  return d.items || [];
}
const COUNTRIES = [["대한민국", /대한민국|한국산|국내산|korea/i], ["프랑스", /프랑스|france|french/i], ["이탈리아", /이탈리아|italy|italian/i], ["스페인", /스페인|spain|spanish/i],
  ["미국", /미국|usa|united states|california|napa|kentucky|캘리포니아|켄터키/i], ["칠레", /칠레|chile/i], ["아르헨티나", /아르헨티나|argentina/i], ["호주", /호주|australia/i],
  ["뉴질랜드", /뉴질랜드|new zealand/i], ["독일", /독일|germany|german/i], ["포르투갈", /포르투갈|portugal/i], ["남아프리카공화국", /남아공|남아프리카|south africa/i],
  ["일본", /일본|japan|japanese/i], ["중국", /중국|china|chinese/i], ["대만", /대만|taiwan/i], ["스코틀랜드", /스코틀랜드|scotland|scotch/i], ["아일랜드", /아일랜드|ireland|irish/i],
  ["영국", /영국|england|united kingdom/i], ["캐나다", /캐나다|canada/i], ["멕시코", /멕시코|mexico/i], ["벨기에", /벨기에|belgium/i], ["네덜란드", /네덜란드|netherlands/i],
  ["체코", /체코|czech/i], ["오스트리아", /오스트리아|austria/i], ["그리스", /그리스|greece/i], ["헝가리", /헝가리|hungary/i], ["태국", /태국|thailand/i], ["베트남", /베트남|vietnam/i], ["인도", /인도(?!네시아)|india\b/i]];
function extractFacts(items) {
  const text = items.map((x) => `${x.title} ${x.snippet} ${x.pagemap?.metatags?.[0]?.["og:description"] || ""}`).join(" \n ");
  const facts = {};
  const abvs = [...text.matchAll(/(?:알코올|도수|abv|alc\.?|alcohol)[^\d]{0,12}(\d{1,2}(?:[.,]\d{1,2})?)\s*(?:%|도|vol)|(\d{1,2}(?:\.\d{1,2})?)\s*%\s*(?:vol|abv|alc)?/gi)]
    .map((m) => parseFloat((m[1] || m[2]).replace(",", "."))).filter((v) => v >= 0.5 && v <= 70);
  if (abvs.length) { const f = {}; abvs.forEach((v) => (f[v] = (f[v] || 0) + 1)); facts.abv = `${Object.entries(f).sort((a, b) => b[1] - a[1])[0][0]}%`; }
  const cnt = COUNTRIES.map(([n, re]) => [n, (text.match(new RegExp(re.source, "gi")) || []).length]).filter(([, c]) => c).sort((a, b) => b[1] - a[1]);
  if (cnt.length) facts.country = cnt[0][0];
  const pm = text.match(/(?:생산자|제조사|제조원|제조|양조장|와이너리|증류소|producer|winery|distillery|brewery|made by|produced by)\s*[:：]?\s*([A-Za-z가-힣][\w가-힣&'.\-]{1,30}(?:\s[\w가-힣&'.\-]{1,20}){0,3})/i);
  if (pm) facts.producer = pm[1].split(/[.;|·]\s|[.;|·]$/)[0].replace(/[.,]$/, "").trim();
  const sn = items.find((x) => x.snippet && x.snippet.length > 40);
  if (sn) facts.desc = sn.snippet.replace(/\s+/g, " ").trim();
  facts.image = items.map((x) => x.pagemap?.cse_image?.[0]?.src).find(Boolean) || "";
  facts.sources = items.slice(0, 3).map((x) => ({ label: `Google: ${(x.displayLink || x.title || "").slice(0, 28)}`, url: x.link }));
  return facts;
}

/* ───────── 웹 결과 만들기 ───────── */
async function buildWebItem(query) {
  const q = cleanQuery(query);
  const cacheKey = "web2." + q + (cseOn() ? ".g" : "");
  const cached = store.get(cacheKey);
  if (cached && Date.now() - cached.at < 7 * 864e5) return cached.it;

  const inf = inferFromName(q);
  const qEn = hasHangul(q) ? toLatin(q) : q;
  // ① 위키백과(한/영) + 위키데이터를 동시에 검색 — 한글명은 영문 표기로도
  const jobs = [];
  const script = /[぀-ヿ]/.test(q) ? "ja" : /[一-鿿]/.test(q) && !hasHangul(q) ? "zh" : null;
  if (script) jobs.push(wikiSearchLang(script, q));
  if (hasHangul(q)) jobs.push(wikiSearchLang("ko", q));
  jobs.push(wikiSearchLang("en", qEn));
  if (!hasHangul(q) && !script) jobs.push(wikiSearchLang("ko", q));
  const wdJobs = [wikidataSearch(q, hasHangul(q) ? "ko" : "en"), hasHangul(q) ? wikidataSearch(qEn, "en") : Promise.resolve(null)];
  const [wikis, wds] = await Promise.all([Promise.all(jobs.map((p) => p.catch(() => null))), Promise.all(wdJobs.map((p) => p.catch(() => null)))]);
  const wiki = wikis.find(Boolean) || null;
  const qid = wiki?.qid || wds.find(Boolean)?.qid;
  let wd = {};
  if (qid) { try { wd = await wikidata(qid); } catch {} }

  const text = [q, wiki?.title, wiki?.desc, wiki?.extract, wd.desc, ...(wd.types || [])].join(" ");
  const sim = search(q, 4);
  let cat = inf.cat || inferFromName(text).cat || (sim[0]?.cat) || "other";
  const it = {
    id: "web:" + q, web: true, query: q, cat,
    ko: q, en: wd.en || (wiki?.lang === "en" ? wiki.title : "") || (hasHangul(q) ? "" : q), ja: wd.ja || "", zh: wd.zh || "",
    producer: (wd.maker || []).join(", "), country: (wd.country || []).join(", "), region: "",
    style: inf.style || (wd.types || []).slice(0, 2).join(" · ") || wiki?.desc || wd.desc || "",
    abv: wd.abv || "", inception: wd.inception || "", website: wd.website || "",
    desc: wiki?.extract || wd.desc || "", thumb: wiki?.thumb || wd.image || "",
    ingredients: (wd.materials || []).length ? wd.materials.map((name) => ({ name })) : inf.grapes,
    price: null, ratings: [], prov: {}, sources: [],
    similar: sim.map((x) => x.id),
  };
  if (wiki) it.sources.push({ label: "위키백과", url: wiki.url });
  if (qid) it.sources.push({ label: "위키데이터", url: `https://www.wikidata.org/wiki/${qid}` });
  ["producer", "country", "abv"].forEach((k) => { if (it[k]) it.prov[k] = "위키데이터"; });

  // ② 그래도 비어 있으면 Google Custom Search 요약에서 정규식 추출 (키가 있을 때만)
  if (cseOn() && (!it.abv || !it.country || !it.producer || !it.desc)) {
    try {
      const f = extractFacts(await cse(q + (cat !== "other" ? " " + (CATS[cat]?.ko || "") : "")));
      for (const k of ["abv", "country", "producer"]) if (!it[k] && f[k]) { it[k] = f[k]; it.prov[k] = "Google 검색 요약"; }
      if (!it.desc && f.desc) { it.desc = f.desc; it.prov.desc = "Google 검색 요약"; }
      if (!it.thumb && f.image) it.thumb = f.image;
      it.sources.push(...f.sources);
      if (cat === "other") { const c2 = inferFromName(`${q} ${f.desc || ""}`).cat; if (c2) it.cat = cat = c2; }
    } catch { it.cseError = true; }
  }
  it.pairing = pickPreset(cat, text + " " + it.style);
  if (it.sources.length || it.desc) store.set(cacheKey, { at: Date.now(), it });
  return it;
}
async function renderWeb(query, tab) {
  const q = cleanQuery(query);
  // 이미 저장(수정)한 항목이나 정확히 같은 이름의 수록 술이 있으면 그쪽으로
  const exact = DB.find((x) => [x.ko, x.en, x.query].some((n) => n && norm(n) === norm(q)));
  if (exact) { history.replaceState(noTip(), "", `#/item/${enc(exact.id)}/${tab}`); return render(); }   // 칸을 바꿔 끼움 — 쌓으면 뒤로가 여기로 와서 다시 튕긴다
  setChrome("search", esc(q), true);
  view.innerHTML = `<div class="skel" style="height:190px;border-radius:22px"></div>
    <div class="skel" style="height:50px;margin-top:10px"></div><div class="skel" style="height:220px;margin-top:10px"></div>
    <p class="hint" style="text-align:center">‘${esc(q)}’ 정보를 위키백과·위키데이터${cseOn() ? "·Google" : ""}에서 찾는 중…</p>`;
  const it = await buildWebItem(query);
  if (!location.hash.startsWith(`#/web/${enc(query)}`)) return;
  renderItem(it, tab, `#/web/${enc(query)}/`);
}

/* ───────── 실시간 점수 (Google Custom Search 요약·구조화 데이터) ───────── */
const CRITIC_SITES = [["Wine Spectator", "winespectator.com"], ["Robert Parker (Wine Advocate)", "robertparker.com"], ["James Suckling", "jamessuckling.com"], ["Decanter", "decanter.com"], ["Wine Enthusiast", "wineenthusiast.com"]];
const MEDAL_RE = /(double gold|platinum|grand gold|best in show|best in class|trophy|gold|silver|bronze|chairman'?s trophy|金賞|入賞|最高金賞|プラチナ|金奖|银奖|大金奖|대상|최우수상|금상|은상|동상|우수상|名酒)/i;
const MEDAL_KO = { "double gold": "더블 골드", platinum: "플래티넘", "grand gold": "그랜드 골드", "best in show": "최고상", "best in class": "부문 최고", trophy: "트로피", gold: "금상", silver: "은상", bronze: "동상", "金賞": "금상", "最高金賞": "최고 금상", "入賞": "입상", "プラチナ": "플래티넘", "金奖": "금상", "银奖": "은상", "大金奖": "대금상" };
function scoreFrom(kind, x) {
  const t = `${x.title || ""} ${x.snippet || ""}`;
  const ar = x.pagemap?.aggregaterating?.[0];
  if (kind === "5") {
    const v = ar?.ratingvalue || (t.match(/\b([0-4]\.\d{1,2}|5\.0)\s*(?:\/\s*5|stars?|rating|평점|点)/i) || [])[1];
    return v ? { score: String(v).slice(0, 4), extra: ar?.reviewcount || ar?.ratingcount ? `평가 ${ar.reviewcount || ar.ratingcount}건` : "" } : null;
  }
  if (kind === "100") {
    const v = (t.match(/\b(7\d|8\d|9\d|100)(?:\.\d)?\s*(?:\/\s*100|points|pts|-point|점)/i) || [])[1];
    return v ? { score: `${v}점` } : null;
  }
  const m = t.match(MEDAL_RE);
  if (!m) return null;
  const yr = (t.match(/\b(20[0-2]\d)\b/) || [])[1];
  return { score: MEDAL_KO[m[1].toLowerCase()] || MEDAL_KO[m[1]] || m[1], extra: yr ? `${yr}` : "" };
}
// 결과가 정말 이 술인지: 이름의 핵심 단어(라틴 4자+ / 한·중·일 앞 2자)가 제목·요약·주소에 있어야 채택
const GENERIC = new Set(["year", "years", "old", "the", "junmai", "daiginjo", "ginjo", "single", "malt", "whisky", "whiskey", "scotch", "blended", "edition", "reserve", "vol", "beer", "lager", "draught"]);
function relevantTo(n) {
  const fold = (t) => String(t || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").normalize("NFC").toLowerCase();
  const lat = fold(n).split(/[^a-z0-9]+/).filter((w) => w.length >= 4 && !GENERIC.has(w) && !/^\d+$/.test(w));
  const cjk = (String(n).match(/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7a3]{2,}/g) || []).map((w) => w.slice(0, 2));
  const keys = [...lat, ...cjk];
  return (x) => !keys.length || keys.some((k) => fold(`${x.title} ${x.snippet} ${decodeURIComponent(x.link || "")}`).includes(k));
}
async function fetchLiveScores(it) {
  const c = CATS[it.cat] || CATS.other;
  const srcs = [...new Set([...c.sources, ...(it.ratings || []).map((r) => r.src)])].map((s) => [s, srcKey(s)]).filter(([, k], i, A) => k && A.findIndex(([, k2]) => k2 === k) === i);
  if (it.cat === "wine") for (const [label] of CRITIC_SITES) if (!srcs.some(([s]) => s === label)) srcs.push([label, null]);
  const site = (s, k) => (k ? SOURCE_INFO[k].site : CRITIC_SITES.find(([l]) => l === s)?.[1]);
  // 도메인 있는 출처는 언어별로 묶어 한 번에(검색 할당량 절약), 키워드형 국내·중국 시상은 각각
  const groups = {};
  for (const [s, k] of srcs) {
    const dom = site(s, k); if (!dom) continue;
    const n = cleanName(nameFor(it, k ? SOURCE_INFO[k].lang : "")); (groups[n] ||= []).push([s, dom, k]);
  }
  const jobs = Object.entries(groups).map(([n, L]) => cse(`"${n}" (${L.map(([, d]) => "site:" + d).join(" OR ")})`).then((r) => ({ L, r: r.filter(relevantTo(n)) })).catch(() => ({ L, r: [] })));
  for (const [s, k] of srcs) if (k && !SOURCE_INFO[k].site) jobs.push(cse(sourceQuery(s, it)).then((r) => ({ kw: [s, k], r: r.filter(relevantTo(nameFor(it, SOURCE_INFO[k].lang))) })).catch(() => ({ kw: [s, k], r: [] })));
  const out = [];
  for (const { L, kw, r } of await Promise.all(jobs)) {
    const pairs = L ? L.map(([s, dom, k]) => [s, k, r.filter((x) => (x.displayLink || x.link || "").includes(dom))]) : [[kw[0], kw[1], r.filter((x) => `${x.title} ${x.snippet}`.includes(SOURCE_INFO[kw[1]].kw.split(" ")[0]))]];
    for (const [s, k, hits] of pairs) {
      if (!hits.length) continue;
      const kind = k ? SOURCE_INFO[k].score : "100";
      const hit = hits.find((x) => scoreFrom(kind, x)) || hits[0], sc = scoreFrom(kind, hit);
      out.push({ src: s, score: sc ? sc.score : "확인", note: `실시간 · ${[sc?.extra, (hit.title || "").slice(0, 40)].filter(Boolean).join(" · ")}`, url: hit.link });
    }
  }
  return out;
}
function wireLiveScore(it) {
  const btn = $("#liveScoreBtn"), box = $("#liveScore"); if (!box) return;
  const key = "score." + it.id, cached = store.get(key);
  const draw = (rs) => {
    box.innerHTML = rs.length ? `<h3 style="margin-top:14px">실시간 점수 <small class="prov">Google 검색 결과 기준</small></h3>${rs.map((r) => ratingCard(r, it)).join("")}`
      : `<p class="hint">검색 결과에서 점수를 찾지 못했어요. 위 출처 링크에서 확인해 주세요.</p>`;
  };
  if (cached && Date.now() - cached.at < 7 * 864e5) draw(cached.rs);
  if (btn) btn.onclick = async () => {
    btn.disabled = true; btn.textContent = "불러오는 중…";
    try { const rs = await fetchLiveScores(it); store.set(key, { at: Date.now(), rs }); draw(rs); }
    catch (e) { box.innerHTML = `<p class="hint">불러오지 못했어요 (${esc(e.message)})</p>`; }
    finally { btn.disabled = false; btn.textContent = "실시간 점수 다시 불러오기"; }
  };
}

/* ───────── 사진 ───────── */
async function findPhoto(it) {
  if (it.photo) return { src: it.photo, cap: "직접 등록한 사진" };
  if (it.thumb) return { src: it.thumb, cap: it.sources?.some((s) => s.label === "위키백과") ? "사진: 위키백과" : "사진: 웹 검색" };
  const names = [it.en, it.ko].filter(Boolean);
  if (cseOn()) {
    try { const im = await cse(`${quoted(names[0])} ${it.cat === "beer" ? "beer" : "bottle"}`, true); if (im[0]?.link) return { src: im[0].link, cap: `사진: Google 이미지 (${im[0].displayLink || ""})`, href: im[0].image?.contextLink }; } catch {}
  }
  for (const [lang, n] of [["en", it.en], ["ko", it.ko]]) {
    if (!n) continue;
    try { const w = await wikiSearchLang(lang, n, true); if (w?.thumb) return { src: w.thumb, cap: "사진: 위키백과", href: w.url }; } catch {}
  }
  if (it.en) { try { const h = await wikidataSearch(it.en, "en"); if (h) { const d = await wikidata(h.qid); if (d.image) return { src: d.image, cap: "사진: 위키미디어 공용", href: `https://www.wikidata.org/wiki/${h.qid}` }; } } catch {} }
  const prod = String(it.producer || "").split(/[,(]/)[0].trim();
  if (prod.length >= 3 && !PLACEHOLDER_RE.test(it.producer)) { try { const w = await wikiSearchLang("en", prod, true, true); if (w?.thumb) return { src: w.thumb, cap: `생산자 사진: ${w.title} (위키백과)`, href: w.url }; } catch {} }
  return null;
}
async function loadPhoto(it) {
  const fig = $("#photo"); if (!fig) return;
  const key = "img2." + it.id;
  let ph = store.get(key);
  if (ph === undefined || (ph && ph.at && Date.now() - ph.at > 30 * 864e5)) {
    fig.classList.remove("hidden"); fig.classList.add("loading-photo");
    ph = await findPhoto(it).catch(() => null);
    store.set(key, ph ? { ...ph, at: Date.now() } : null);
  }
  if ($("#photo") !== fig) return;
  fig.classList.remove("loading-photo");
  if (!ph) { fig.classList.add("hidden"); return; }
  const img = fig.querySelector("img");
  img.onerror = () => { fig.classList.add("hidden"); store.del(key); };
  img.src = ph.src;
  fig.querySelector("figcaption").innerHTML = ph.href ? `<a href="${safeUrl(ph.href)}" target="_blank" rel="noopener">${esc(ph.cap)} ↗</a>` : esc(ph.cap);
  fig.classList.remove("hidden");
}

/* ───────── 정보 수정 · 저장 ───────── */
const EDIT_FIELDS = [["ko", "한글명"], ["en", "영문명"], ["cat", "종류"], ["style", "스타일"], ["abv", "도수 (예: 40%)"], ["country", "국가"], ["region", "산지"],
  ["producer", "생산자"], ["usd", "현지 참고가 (USD)"], ["ingredients", "품종·원료 (쉼표로 구분)"], ["photo", "사진 주소 (https://…)"], ["desc", "설명"]];
function openEditor(it) {
  $("#editSheet")?.remove();
  const val = (k) => k === "usd" ? (usdOf(it) ? Math.round(usdOf(it) * 100) / 100 : "") : k === "ingredients" ? (it.ingredients || []).map((g) => g.name).join(", ") : (it[k] || "");
  const el = document.createElement("div");
  el.id = "editSheet"; el.className = "sheet-wrap";
  el.innerHTML = `<div class="sheet-bg"></div><form class="sheet edit-form">
      <div class="grab"></div><h3 class="sheet-h">정보 수정</h3>
      <p class="hint" style="margin-top:0">저장하면 이 기기에서 다음 검색부터 이 값을 사용합니다.</p>
      ${EDIT_FIELDS.map(([k, label]) => `<div class="field"><label>${label}</label>${
        k === "cat" ? `<select name="cat">${Object.entries(CATS).map(([c, v]) => `<option value="${c}" ${c === it.cat ? "selected" : ""}>${v.ko}</option>`).join("")}</select>`
        : k === "desc" ? `<textarea name="desc" rows="4">${esc(val(k))}</textarea>`
        : `<input name="${k}" value="${esc(val(k))}" ${k === "usd" ? 'inputmode="decimal"' : ""} />`}</div>`).join("")}
      <button class="btn block" type="submit">저장</button>
      ${it.edited || it.user ? `<button class="btn ghost block" type="button" id="resetEdit" style="margin-top:8px">수정 내용 삭제</button>` : ""}
      <button class="btn ghost block" type="button" id="cancelEdit" style="margin-top:8px">취소</button>
    </form>`;
  document.body.appendChild(el);
  const close = () => el.remove();
  el.querySelector(".sheet-bg").onclick = close;
  el.querySelector("#cancelEdit").onclick = close;
  el.querySelector("#resetEdit")?.addEventListener("click", () => {
    if (it.user) { const u = store.get("useritems", {}); delete u[it.id]; store.set("useritems", u); }
    const e = store.get("edits", {}); delete e[it.id]; store.set("edits", e);
    toast("수정 내용을 지웠어요"); location.hash = "#/search"; location.reload();
  });
  el.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target), f = {};
    for (const [k] of EDIT_FIELDS) { const v = String(fd.get(k) ?? "").trim(); if (v !== String(val(k))) f[k] = k === "usd" ? v.replace(/[^\d.]/g, "") : k === "abv" && /^\d+(\.\d+)?$/.test(v) ? v + "%" : v; }
    if (!Object.keys(f).length) { close(); return; }
    let target = it;
    if (it.web) {
      // 웹 결과 → 내 항목으로 저장 (다음 검색부터 내장 DB처럼 검색됨)
      const id = "u-" + (simKey(it.query) || Date.now());
      target = { ...it, id, web: false, user: true, similar: undefined };
      applyFields(target, f);
      const u = store.get("useritems", {}); u[id] = target; store.set("useritems", u);
      DB.push(target);
    } else {
      applyFields(target, f);
      if (it.user) { const u = store.get("useritems", {}); u[it.id] = target; store.set("useritems", u); }
      else { const all = store.get("edits", {}); all[it.id] = { ...(all[it.id] || {}), ...f }; store.set("edits", all); }
    }
    store.del("img2." + target.id);
    buildIndex(); close(); toast("저장했어요 — 다음 검색부터 반영됩니다");
    go(`#/item/${enc(target.id)}/overview`);
  };
}

/* ───────── 랭킹 (공식 출처 바로가기) ───────── */
const RANK_INFO = {
  wine: { t: "와인 랭킹", d: "Wine Spectator Top 100 · Vivino · James Suckling", links: [["WS Top 100", "https://top100.winespectator.com/"], ["Vivino", "https://www.vivino.com/"], ["James Suckling", "https://www.jamessuckling.com/"], ["Robert Parker", "https://www.robertparker.com/"]] },
  sake: { t: "사케 랭킹", d: "さけのわ 인기 랭킹 (일본 최대 사케 유저 평점)", links: [["さけのわ ランキング", "https://sakenowa.com/ranking"]] },
  whisky: { t: "위스키 랭킹", d: "World Whiskies Awards · ISC · IWSC · SFWSC", links: [["WWA", "https://www.worldwhiskiesawards.com/"], ["ISC", "https://www.isc.co.uk/"], ["IWSC", "https://www.iwsc.net/"], ["SFWSC", "https://sfspiritscomp.com/"]] },
  cognac: { t: "꼬냑 랭킹", d: "IWSC · San Francisco WSC · ISC 꼬냑 부문", links: [["IWSC", "https://www.iwsc.net/"], ["SFWSC", "https://sfspiritscomp.com/"], ["ISC", "https://www.isc.co.uk/"], ["BNIC", "https://www.cognac.fr/"]] },
  baijiu: { t: "중국술 랭킹", d: "中国名酒(전국평주회) · SFWSC · CMB 바이주 부문", links: [["SFWSC", "https://sfspiritscomp.com/"], ["CMB Spirits", "https://concoursmondial.com/"], ["中国名酒 검색", googleUrl("中国名酒 名单")], ["IWSC", "https://www.iwsc.net/"]] },
  soju: { t: "소주 랭킹", d: "대한민국주류대상 · 우리술 품평회 증류주 부문", links: [["대한민국주류대상", googleUrl("대한민국주류대상 소주 수상")], ["우리술 품평회", googleUrl("대한민국 우리술 품평회 증류주 대상")]] },
  makgeolli: { t: "한국술 랭킹", d: "소주·막걸리·전통주 — 대한민국 우리술 품평회 · 대한민국주류대상", links: [["우리술 품평회", googleUrl("대한민국 우리술 품평회 대상")], ["대한민국주류대상 (소주)", googleUrl("대한민국주류대상 소주 수상")], ["대한민국주류대상 (막걸리)", googleUrl("대한민국주류대상 막걸리")]] },
  beer: { t: "맥주 랭킹", d: "World Beer Cup · Untappd · RateBeer", links: [["World Beer Cup", "https://www.worldbeercup.org/"], ["Untappd Top", "https://untappd.com/beer/top_rated"], ["RateBeer Top", "https://www.ratebeer.com/top"]] },
};
function renderRanking(cat) {
  setChrome("search", "랭킹", true);
  if (cat === "soju") cat = "makgeolli";
  for (const k of Object.keys(RANK_INFO)) if (!CATS[k]) delete RANK_INFO[k];
  if (!RANK_INFO[cat]) cat = "wine";
  const info = RANK_INFO[cat];
  view.innerHTML = `
    <section class="hero cat-${cat} hero2" style="margin-bottom:12px">
      <div class="h2-top"><span class="h2-tag">Ranking</span><span class="h2-right"><span class="h2-idx">04 / RANKING</span></span></div>
      <div class="h2-main"><div class="h2-txt"><h2>${esc(info.t)}</h2><p>${esc(info.d)}</p></div><img class="h2-thumb" src="bg/thumb-ranking.webp" alt="" /></div></section>
    <div class="chips" id="rChips">${Object.keys(RANK_INFO).map((k) => `<button class="chip ${k === cat ? "active" : ""}" data-c="${k}">${CATS[k].emoji} ${CATS[k].ko}</button>`).join("")}</div>
    <div class="panel"><h3>최신 순위 공식 사이트</h3><div class="linkbtns">${info.links.map(([n, u]) => `<a href="${safeUrl(u)}" target="_blank" rel="noopener">${esc(n)} ↗</a>`).join("")}</div></div>
    ${segTabs("rank", [{ k: "list", label: `📋 ${t("수록된")} ${esc(CATS[cat].ko)} (${t("이름순")})`, n: `${DB.filter((x) => x.cat === cat).length}종` }])}
    <div id="rlist" data-pane-of="rank" data-pane="list"></div>`;
  const rl = $("#rlist"); rl.remove(); rl.classList.remove("hidden");
  const rnav = view.querySelector('.segtabs[data-seg="rank"]'); rnav.setAttribute("data-tipnav", "");
  rnav.onclick = (e) => {   // v285: 수록 목록도 말풍선으로
    const b = e.target.closest("[data-k]"); if (!b) return;
    if (b.classList.contains("tip-open")) return closeTip();
    openTip(b, (x) => { x.appendChild(rl); rl.classList.add("gtip-scroll"); }, "wide");
    if (!rl.__done) { rl.__done = 1; pagedList(rl, DB.filter((x) => x.cat === cat).sort((a, b) => (a.ko || "").localeCompare(b.ko || "", "ko"))); }
    tipRoom(view, TIP);
  };
  wireSeg(view);
  window.Daily?.mount(view, "ranking");
  $("#rChips").onclick = (e) => { const b = e.target.closest("[data-c]"); if (b) { history.replaceState(history.state, "", "#/ranking/" + b.dataset.c); render(); } };   // 종류만 바꾸는 것이라 뒤로가기 칸은 쌓지 않는다
}

/* ───────── 설정 ───────── */
// 견본: 왼쪽 = 대표색(상단 큰 카드 색), 오른쪽 = 앱 배경색 — 7종 모두 같은 형식
const sw = (hero, bg) => `${hero} left/55% 100% no-repeat, ${bg}`;
const STYLES_UI = [["wine", "와인 레드", sw("linear-gradient(140deg,#4a0d22,#7a1f3d 55%,#a3385a)", "#f7f2ea")], ["navy", "미드나잇 네이비", sw("linear-gradient(140deg,#0f2340,#1f3f6e 55%,#3f6aa3)", "#f3f5f8")],
  ["forest", "포레스트 그린", sw("linear-gradient(140deg,#0f2a1f,#24503b 55%,#4f8a68)", "#f2f5f0")], ["champagne", "샴페인 골드", sw("linear-gradient(140deg,#4a3712,#8a6a2a 55%,#c9a35a)", "#faf6ee")],
  ["mono", "모노 미니멀", sw("linear-gradient(140deg,#111,#2b2b2b 55%,#4a4a4a)", "#f4f4f4")],
  ["portal", "그린 포털 (네이버풍)", sw("linear-gradient(#03c75a,#03c75a)", "#f5f6f7")], ["clean", "클린 화이트 (구글풍)", sw("linear-gradient(#1a73e8,#1a73e8)", "#ffffff")]];
// 글꼴: body = 본문(--sans), head = 제목(--serif, 없으면 본문과 같게). gf = Google Fonts 패밀리 지정, css = 그 밖의 CSS 주소
const FB = `-apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif`;
const PRET = `"Pretendard Variable", Pretendard, ${FB}`;
const FONTS = [
  { k: "pretendard", g: "고딕", n: "Pretendard", d: "산뜻한 기본", body: PRET },
  { k: "suit", g: "고딕", n: "SUIT", d: "둥글고 경쾌하게", body: `"SUIT Variable", SUIT, ${FB}`, css: "https://cdn.jsdelivr.net/gh/sun-typeface/SUIT@2/fonts/variable/woff2/SUIT-Variable.css" },
  { k: "notosans", g: "고딕", n: "본고딕", d: "단정하고 반듯하게", body: `"Noto Sans KR", ${FB}`, gf: "Noto+Sans+KR:wght@400;500;700;800" },
  { k: "plex", g: "고딕", n: "IBM Plex", d: "또렷한 테크 감성", body: `"IBM Plex Sans KR", ${FB}`, gf: "IBM+Plex+Sans+KR:wght@400;500;700" },
  { k: "nanumgothic", g: "고딕", n: "나눔고딕", d: "친숙한 고딕", body: `"Nanum Gothic", ${FB}`, gf: "Nanum+Gothic:wght@400;700;800" },
  { k: "gowundodum", g: "고딕", n: "고운돋움", d: "부드러운 손맛", body: `"Gowun Dodum", ${FB}`, gf: "Gowun+Dodum" },
  { k: "serif", g: "명조", n: "명조 제목", d: "본문은 고딕", body: PRET, head: `"Noto Serif KR", serif`, gf: "Noto+Serif+KR:wght@600;700;800" },
  { k: "hahmlet", g: "명조", n: "함렛", d: "모던 세리프", body: `"Hahmlet", serif`, gf: "Hahmlet:wght@400;500;700;800" },
  { k: "gowunbatang", g: "명조", n: "고운바탕", d: "책처럼 차분하게", body: `"Gowun Batang", serif`, gf: "Gowun+Batang:wght@400;700" },
  { k: "nanummyeongjo", g: "명조", n: "나눔명조", d: "클래식 와인 노트", body: `"Nanum Myeongjo", serif`, gf: "Nanum+Myeongjo:wght@400;700;800" },
  { k: "dohyeon", g: "개성", n: "도현 제목", d: "굵은 간판체", body: PRET, head: `"Do Hyeon", ${FB}`, gf: "Do+Hyeon" },
  { k: "blackhan", g: "개성", n: "검은고딕 제목", d: "강렬한 헤드라인", body: PRET, head: `"Black Han Sans", ${FB}`, gf: "Black+Han+Sans" },
  { k: "jua", g: "개성", n: "주아 제목", d: "동글동글 귀엽게", body: PRET, head: `"Jua", ${FB}`, gf: "Jua" },
  { k: "singleday", g: "개성", n: "싱글데이", d: "말랑말랑 장난스럽게", body: PRET, head: `"Single Day", ${FB}`, gf: "Single+Day" },
  { k: "himelody", g: "개성", n: "하이멜로디 손글씨", d: "통통 튀는 메모 느낌", body: `"Hi Melody", ${FB}`, gf: "Hi+Melody" },
  { k: "gaegu", g: "개성", n: "개구 손글씨", d: "손으로 쓴 시음 노트", body: `"Gaegu", ${FB}`, gf: "Gaegu:wght@400;700" },
];
const fontOf = (k) => FONTS.find((f) => f.k === k) || FONTS[0];
function addCss(id, href) {
  if (document.getElementById(id)) return;
  const l = document.createElement("link"); l.rel = "stylesheet"; l.href = href; l.id = id; document.head.appendChild(l);
}
function loadFontCss(k) {
  const f = fontOf(k);
  if (f.css) addCss("font-" + f.k, f.css);
  if (f.gf) addCss("font-" + f.k, `https://fonts.googleapis.com/css2?family=${f.gf}&display=swap`);
}
// 설정 화면 미리보기: 카드에 쓰는 글자('가나Aa')만 받아 가볍게
function loadFontPreviews() {
  const gfs = FONTS.filter((f) => f.gf).map((f) => "family=" + f.gf.split(":")[0]).join("&");
  addCss("font-previews", `https://fonts.googleapis.com/css2?${gfs}&text=${encodeURIComponent("가나Aa")}&display=swap`);
  FONTS.filter((f) => f.css).forEach((f) => addCss("font-" + f.k, f.css));
}
function applyTheme() {
  const de = document.documentElement;
  de.style.setProperty("--fs", String(+(store.get("fs", 0.8) * FS_BOOST).toFixed(3)));   // 설정 배율 × 전체 1.5배
  const st = store.get("style", "forest"), fo = store.get("font", "pretendard");
  if (st === "wine") de.removeAttribute("data-style"); else de.setAttribute("data-style", st);
  const f = fontOf(fo);
  de.removeAttribute("data-font");
  if (f.k === "pretendard") { de.style.removeProperty("--sans"); de.style.removeProperty("--serif"); }
  else { loadFontCss(f.k); de.style.setProperty("--sans", f.body); de.style.setProperty("--serif", f.head || f.body); }
  const t = store.get("theme", "system");
  if (t === "system") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", t);
}
// v296: 설정도 메뉴만 보여 주고, 누르면 말풍선으로 펼침
let SET_OPEN = null;
const SET_IC = { "앱 사용법": "📖", "화면 언어": "🌐", "화면 스타일": "🎨", "사진 검색 AI (Gemini)": "📷", "아이콘 배지": "🔔", "데이터": "💾", "검색 팁": "💡" };
function settingsTips(reopen) {
  const panels = [...view.querySelectorAll(":scope > .panel")]; if (!panels.length) return;
  const sum = (title, p) => title === "화면 언어" ? (p.querySelector("#langPick option:checked")?.textContent || "")
    : title === "화면 스타일" ? [p.querySelector(".stylepick.active")?.textContent, p.querySelector("#theme .chip.active")?.textContent].filter(Boolean).map((x) => x.trim()).join(" · ")
    : title.startsWith("사진 검색 AI") ? (geminiKey() ? "키 등록됨" : "키 없음 — 라벨 글자 읽기 · 구글 렌즈")
    : title === "앱 사용법" ? "화면 사진으로 보는 기능 안내" : title === "데이터" ? `백업·복원 · 앱 버전 ${APP_VERSION}` : title === "검색 팁" ? "초성 · 일부 글자 · 섞어서" : title === "아이콘 배지" ? (store.get("badge", false) ? `켜짐 · 서둘러 마실 술 ${CELLAR.dueSummary().soon}병` : "꺼짐 — 서둘러 마실 술을 아이콘에 표시") : "";
  const list = document.createElement("div"); list.className = "set-list";
  panels.forEach((p, i) => {
    const h = p.querySelector(":scope > h3"), title = h?.textContent.trim() || "";
    const row = document.createElement("button"); row.type = "button"; row.className = "set-row"; row.dataset.sp = title;
    row.innerHTML = `<span class="set-ic">${SET_IC[title] || "⚙️"}</span><span class="set-t"><b>${esc(t(title))}</b><small>${esc(sum(title, p))}</small></span><em>›</em>`;
    h?.remove(); p.remove(); p.classList.add("set-pane");
    const open = () => { SET_OPEN = title; openTip(row, (x) => { x.innerHTML = `<div class="gtip-h">${esc(t(title))}</div>`; x.appendChild(p); }, "wide set-tip"); loadFontPreviews?.(); };
    row.onclick = p.dataset.go ? () => go(p.dataset.go) : () => (row.classList.contains("tip-open") ? (closeTip(), SET_OPEN = null) : open());   // v300: 사용법은 말풍선 대신 사진 페이지로
    list.appendChild(row);
    if (reopen === title) row.__open = open;
  });
  view.prepend(list);
  [...list.children].find((r) => r.__open)?.__open();   // 같은 흐름에서 바로 다시 열어야 '뒤로' 기록이 흔들리지 않음
}
function aiPanelHTML() {
  return `<div class="panel" id="aiPanel">
      <h3>사진 검색 AI (Gemini)</h3>
      <p class="hint" style="margin-top:0">키를 넣어 두면 <b>사진만 찍어도</b> 구글 AI가 라벨(필기체 포함)을 읽어 술 이름을 바로 알려 줘요. 키는 이 휴대폰에만 저장돼요.</p>
      <div class="gem-state ${geminiKey() ? "on" : ""}">${geminiKey() ? `✓ 키 등록됨 (…${esc(geminiKey().slice(-4))})` : "키가 없어요 — 지금은 라벨 글자를 읽거나 구글 렌즈로 찾아요"}</div>
      <div class="lens-name-row" style="margin-top:10px"><input id="gemKey" type="password" autocomplete="off" placeholder="AI Studio에서 복사한 키 붙여넣기" /><button class="btn" id="gemSave">저장</button></div>
      ${geminiKey() ? `<div class="linkbtns"><button class="btn ghost" id="gemTest">키 확인하기</button><button class="btn ghost" id="gemDel">키 지우기</button></div>` : ""}
      <ol class="lens-steps">
        <li><a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener"><b>구글 AI Studio 키 페이지</b></a> 열기 (구글 계정 로그인)</li>
        <li><b>API 키 만들기</b>(Create API key) 누르기</li>
        <li>만들어진 키를 복사해 위 칸에 붙여넣고 <b>저장</b></li>
      </ol>
      <p class="hint" style="margin:0">무료 사용량 안에서는 요금이 나오지 않아요 (결제 정보를 등록하지 않으면 유료로 넘어가지 않음). 사진은 인식에만 쓰여 구글로 전송돼요.</p>
    </div>`;
}
function renderSettings() {
  const reopen = TIP?.isConnected ? SET_OPEN : new URLSearchParams(location.hash.split("?")[1] || "").get("open");   // v306: 셀러에서 설정 › 데이터로 바로   // v296: 말풍선 안에서 고르면 화면을 다시 그리므로, 같은 말풍선을 다시 연다
  setChrome("settings", "설정");
  const g = cseCfg();
  const nEdit = Object.keys(store.get("edits", {})).length, nUser = Object.keys(store.get("useritems", {})).length;
  view.innerHTML = `
    <div class="panel" data-go="#/howto"><h3>앱 사용법</h3></div>
    <div class="panel">
      <h3>화면 언어</h3>
      <select id="langPick" class="lang-select" aria-label="Language">${(window.I18N?.langs || [["ko", "한국어"]]).map(([k, v]) => `<option value="${k}" ${LANG === k ? "selected" : ""}>${v}</option>`).join("")}</select>
    </div>
    <div class="panel">
      <h3>화면 스타일</h3>
      <div class="setlab">색 테마</div>
      <div class="stylegrid" id="stylePick">${STYLES_UI.map(([k, v, g]) => `<button class="stylepick ${store.get("style", "forest") === k ? "active" : ""}" data-st="${k}"><i style="background:${g}"></i>${v}</button>`).join("")}</div>
      <div class="setlab">글꼴</div>
      ${["고딕", "명조", "개성"].map((g) => `<div class="fontgrp">${g === "개성" ? "개성 (제목·손글씨)" : g}</div><div class="fontpick" id="fontPick-${g}">${FONTS.filter((f) => f.g === g).map((f) => `<button class="${fontOf(store.get("font", "pretendard")).k === f.k ? "active" : ""}" data-fo="${f.k}"><b style="font-family:${esc(f.head || f.body)}">가나Aa</b>${esc(f.n)}<small>${esc(f.d)}</small></button>`).join("")}</div>`).join("")}
      <div class="setlab">밝기</div>
      <div class="chips" id="theme" style="margin:0;padding:0">${[["system", "시스템 따라"], ["light", "라이트"], ["dark", "다크"]].map(([k, v]) => `<button class="chip ${store.get("theme", "system") === k ? "active" : ""}" data-t="${k}">${v}</button>`).join("")}</div>
      <div class="setlab">글자 크기</div>
      <div class="chips" id="fsize" style="margin:0;padding:0">${[[0.67, "아주 작게"], [0.8, "작게"], [1, "보통"], [1.12, "크게"], [1.25, "아주 크게"]].map(([k, v]) => `<button class="chip ${store.get("fs", 0.8) === k ? "active" : ""}" data-fs="${k}">${v}</button>`).join("")}</div>
      <p class="hint" style="margin:12px 0 0">고르는 즉시 앱 전체에 적용돼요. 와인·사케 등 술 종류별 색은 구분을 위해 그대로 둡니다.</p>
    </div>
    ${showAI() ? aiPanelHTML() : ""}
    ${badgePanelHTML()}
    <div class="panel">
      <h3>데이터</h3>
      <p class="hint" style="margin-top:0"><span id="appVer">앱 버전 ${APP_VERSION}</span> · 수록 ${DB.length.toLocaleString()}종 · 내가 수정한 술 ${nEdit}건 · 내가 저장한 술 ${nUser}건 · <a href="privacy.html">개인정보처리방침</a></p>
      <div class="setlab" style="margin-top:4px">백업 · 복원</div>
      <p class="hint" style="margin-top:0">셀러·시음 기록·내가 고친 술·저장한 술·최근 기록·화면 설정이 모두 <b>이 휴대폰에만</b> 저장돼요. 폰을 바꾸거나 앱을 다시 설치하기 전에 백업 파일을 저장해 두세요.${(() => { const b = CELLAR.backupStats?.(); return b ? ` <br>지금: 셀러 ${b.bottles}종 · 시음 기록 ${b.log}회` : ""; })()}</p>
      <button class="btn block" id="bkSave">전체 백업 파일 저장</button>
      <button class="btn ghost block" id="bkLoad" style="margin-top:8px">백업 파일 불러오기</button>
      <button class="btn ghost block" id="bkCsv" style="margin-top:8px">셀러 목록 엑셀(CSV)로 저장</button>
      <input type="file" id="bkFile" accept="application/json,.json" class="hidden" />
      ${showAI() ? `<p class="hint" style="margin:8px 0 14px">Gemini 키는 백업에 넣지 않아요 (파일이 공유돼도 키가 새지 않도록). 새 폰에서는 키를 다시 넣어 주세요.</p>` : ""}
      <div class="setlab">정리</div>
      <button class="btn ghost block" id="clear">최근 본 기록 지우기</button>
      <button class="btn ghost block" id="clearCache" style="margin-top:8px">웹 검색·사진 캐시 지우기</button>
      <button class="btn ghost block" id="clearMine" style="margin-top:8px">내 수정·저장 정보 모두 지우기</button>
    </div>
    <div class="panel">
      <h3>검색 팁</h3>
      <p>· 초성만: <b>ㅊㅇㅅ</b> → 참이슬, <b>ㅂㅂㄴ</b> → 발베니<br>· 일부 글자: <b>발베</b>, <b>맥캘</b><br>· 섞어서: <b>발ㅂ</b>, <b>참ㅇ</b><br>· 영어·일본어·중국어: <b>macallan</b>, <b>獺祭</b>, <b>茅台</b><br>· 없는 술은 Enter 또는 구글 추천어를 누르면 웹에서 정보를 모아 같은 형식으로 보여줍니다</p>
    </div>
    `;
  loadFontPreviews();
  $("#langPick").onchange = (e) => { const v = e.target.value; if (v && v !== LANG) { store.set("lang", v); location.reload(); } };
  $("#stylePick").onclick = (e) => { const b = e.target.closest("[data-st]"); if (b) { store.set("style", b.dataset.st); applyTheme(); renderSettings(); } };
  view.querySelectorAll(".fontpick").forEach((el) => (el.onclick = (e) => { const b = e.target.closest("[data-fo]"); if (b) { store.set("font", b.dataset.fo); applyTheme(); renderSettings(); } }));
  $("#fsize").onclick = (e) => { const b = e.target.closest("[data-fs]"); if (b) { store.set("fs", +b.dataset.fs); applyTheme(); renderSettings(); fitTabbar(); } };
  let taps = 0, tapAt = 0;
  $("#appVer").onclick = () => {
    taps = Date.now() - tapAt < 1500 ? taps + 1 : 1; tapAt = Date.now(); if (taps < 7) return; taps = 0;
    if (geminiKey()) return toast("키가 등록돼 있어 사진 검색 AI가 계속 보여요");
    const on = !showAI(); store.set("aiMenu", on); closeTip(); renderSettings(); toast(on ? "사진 검색 AI 설정이 나타났어요" : "사진 검색 AI 설정을 숨겼어요");
  };
  if ($("#gemSave")) $("#gemSave").onclick = () => { const v = $("#gemKey").value.replace(/\s+/g, "").replace(/^["'`]+|["'`]+$/g, ""); if (!v) return toast("키를 붙여넣어 주세요"); if (v.length < 20) return toast("키가 너무 짧아요 — 키 전체를 복사해 붙여넣어 주세요"); store.set("gemini", v); renderSettings(); $("#gemTest")?.click(); };   // v294: 키 모양(AIza…·AQ.… 등)은 바뀔 수 있어 길이만 보고, 저장하면 바로 연결 확인
  $("#gemDel")?.addEventListener("click", () => { store.set("gemini", ""); renderSettings(); toast("키를 지웠어요"); });
  $("#gemTest")?.addEventListener("click", async (e) => {
    const b = e.currentTarget; b.disabled = true; b.textContent = "확인 중…";
    // v297: 모델마다 사진 한 장(작은 시험 그림)으로 실제 응답 시간을 재서 보여 준다
    const out = b.closest(".panel, .set-pane")?.querySelector(".gem-diag") || Object.assign(document.createElement("div"), { className: "gem-diag" });
    b.closest(".linkbtns").after(out); out.innerHTML = GEMINI_RACE.map(({ m }) => `<div data-m="${m}"><b>${m}</b> <span>확인 중…</span></div>`).join("");
    const cv = document.createElement("canvas"); cv.width = 240; cv.height = 120; const g = cv.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, 240, 120); g.fillStyle = "#000"; g.font = "bold 28px serif"; g.fillText("Château Test", 20, 70);
    const data = cv.toDataURL("image/jpeg", 0.8).split(",")[1];
    const body = { contents: [{ parts: [{ inline_data: { mime_type: "image/jpeg", data } }, { text: "What text is on this label? Reply in 3 words." }] }] };
    const rs = await Promise.all(GEMINI_RACE.map(async ({ m, think }) => {
      const t0 = Date.now(), el = out.querySelector(`[data-m="${m}"] span`);
      try { const d = await geminiCall(m, geminiKey(), { ...body, generationConfig: { thinkingConfig: { thinkingLevel: think } } }, 35000); const sec = ((Date.now() - t0) / 1000).toFixed(1); el.textContent = `✓ ${sec}초 · ${textOf(d).trim().slice(0, 30)}`; el.className = "ok"; return true; }
      catch (err) { el.textContent = `✗ ${err.name === "AbortError" ? "35초 응답 없음" : (err.status ? err.status + " " : "") + (err.message || "").slice(0, 80)}`; el.className = "bad"; if (fatal(err)) toast(geminiErr(err)); return false; }
    }));
    toast(rs.some(Boolean) ? "연결됐어요 — 응답 시간은 아래에 표시돼요" : "두 모델 모두 응답하지 않았어요 — 아래 내용을 알려 주세요");
    b.disabled = false; b.textContent = "키 확인하기";
  });
  $("#theme").onclick = (e) => { const b = e.target.closest("[data-t]"); if (b) { store.set("theme", b.dataset.t); renderSettings(); applyTheme(); } };
  $("#badgePick").onclick = (e) => { const b = e.target.closest("[data-b]"); if (b) setBadge(b.dataset.b === "1"); };
  $("#bkSave").onclick = () => CELLAR.exportAll();
  $("#bkCsv").onclick = () => CELLAR.exportCSV();
  $("#bkLoad").onclick = () => $("#bkFile").click();
  $("#bkFile").onchange = (e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) CELLAR.importAll(f); };
  $("#clear").onclick = () => { store.del("recent"); store.del("recentAt"); toast("최근 본 기록을 지웠습니다"); };
  $("#clearCache").onclick = () => { Object.keys(localStorage).filter((k) => /^sulsajeon\.(web2?|img)\./.test(k)).forEach((k) => localStorage.removeItem(k)); toast("캐시를 지웠습니다"); };
  $("#clearMine").onclick = () => { if (!confirm("직접 수정·저장한 정보를 모두 지울까요?")) return; store.del("edits"); store.del("useritems"); location.reload(); };
  settingsTips(reopen);
}

/* ───────── v300: 앱 사용법 (화면 사진 위주) ───────── */
const HOWTO = [
  ["pair", "음식 먼저 — 음식에 맞는 술 찾기", [["01-pair", "① 먹을 음식을 검색하거나 ② 추천 음식을 눌러요"], ["02-pair-result", "오늘의 한 병과 이유가 나와요. ① 다른 병 보기 ② 공유하기"]],
    "가격대별 병과 스타일 순위는 아래에 있어요. 내 셀러에서도 골라 볼 수 있어요."],
  ["search", "술 먼저 — 술 이름으로 찾기", [["03-search", "① 이름 검색 ② 사진 검색 · 아래는 술 종류별 목록"], ["04-search-chosung", "초성만 쳐도 찾아요 (ㅂㅂㄴ → 발베니)"]],
    "영어·일본어·중국어 이름도 돼요. 없는 술은 Enter를 누르면 웹에서 정보를 모아 같은 형식으로 보여 줘요."],
  ["photo", "사진으로 찾기", [["05-photo", "라벨 글자로 알아낸 술을 바로 보여 줘요. 못 찾으면 구글 렌즈 열기"]],
    "렌즈 결과에서 술 이름을 길게 눌러 복사하거나 오늘술상으로 공유"],
  ["item", "술 정보 보기", [["06-item", "도수·산지·추정 가격과 개요·가격·품종·평가·페어링 탭"], ["07-item-more", "① 내 셀러에 추가 ② 마셨어요 · 그 아래는 살 수 있는 곳"]],
    "정보가 틀리면 ‘정보 수정’으로 직접 고칠 수 있어요 (이 휴대폰에만 저장)."],
  ["cellar", "내 셀러 — 보유한 술과 마신 기록", [["08-cellar", "① 셀러에 추가 ② 마신 기록"], ["09-cellar-add", "술 이름을 검색해 고르고 빈티지·병수를 적어요. ① 라벨 사진도 넣을 수 있어요"]],
    "마신 술은 ‘마신 기록’에 남겨요. 셀러에 없는 술도 적을 수 있어요. 백업·복원은 설정 › 데이터에서 앱 전체를 한 번에 할 수 있어요."],
  ["dash", "셀러 분석", [["10-cellar-dash", "지금 마시기 좋은 병, 종류별 비중, 연도별 시음 적기를 그래픽으로"]],
    "도넛·막대를 누르면 해당하는 술 목록이 말풍선으로 나와요.", "#/cellar/dash"],
  ["rank", "랭킹 · 페어링 원칙", [["11-ranking", "술 먼저 화면 아래 ‘랭킹’에서 열어요"], ["12-guide", "추천 결과의 ‘왜 어울려요?’에서 열어요"]], ""],
  ["icon", "아이콘 — 꾹 누르기 · 배지", [["14-shortcut", "① 아이콘을 꾹 누르면 바로가기 ② 서둘러 마실 와인·사케가 있으면 아이콘에 점"], ["15-badge", "설정 › 아이콘 배지에서 ① 켜기 — 지금 해당하는 병도 보여 줘요"]],
    "안드로이드는 아이콘에 점, 아이폰(홈 화면에 추가한 앱)·PC는 숫자로 보여요. 꾹 누르기 메뉴는 앱을 설치하면 생겨요.", "#/settings?open=%EC%95%84%EC%9D%B4%EC%BD%98%20%EB%B0%B0%EC%A7%80"],
  ["set", "설정", [["13-settings", "언어·화면 스타일·아이콘 배지·데이터(백업·복원)"]], ""],
];
function renderHowto() {
  setChrome("settings", "앱 사용법", true);
  const HT_DIR = ["ja", "fr", "en", "it", "zh"].includes(LANG) ? `howto/${LANG}/` : "howto/";   // v317: 언어별 캡처본 (없으면 한국어)
  const fig = ([f, cap], i) => `<figure class="ht-fig"><button type="button" class="ht-img" data-img="${HT_DIR}${f}.webp" aria-label="크게 보기"><img src="${HT_DIR}${f}.webp" alt="${esc(cap)}" loading="${i < 2 ? "eager" : "lazy"}" width="540" height="1169" /></button><figcaption>${esc(t(cap))}</figcaption></figure>`;
  view.innerHTML = `<p class="hint ht-lead">화면 사진의 <b class="ht-n">①</b> 표시를 따라 해 보세요. 사진을 누르면 크게 볼 수 있어요.</p>
    <nav class="ht-nav">${HOWTO.map(([k, h]) => `<button type="button" data-j="${k}">${esc(t(h.split(" — ")[0]))}</button>`).join("")}</nav>
    ${HOWTO.map(([k, h, figs, tip, link], si) => `<section class="ht-step" id="ht-${k}"><h3><span>${si + 1}</span>${esc(t(h))}</h3>
      <div class="ht-figs ${figs.length > 1 ? "two" : "one"}">${figs.map((x, i) => fig(x, si * 2 + i)).join("")}</div>
      ${tip ? `<p class="ht-tip">${esc(t(tip))}</p>` : ""}${link ? `<a class="btn ghost ht-go" href="${link}">바로 가 보기 ›</a>` : ""}</section>`).join("")}
    <section class="ht-step"><h3><span>✓</span>${t("알아 두면 좋은 것")}</h3><ul class="ht-list">
      <li>화면을 <b>좌우로 밀면</b> 아래 탭이 옆으로 바뀌어요.</li>
      <li><b>뒤로가기를 세 번</b> 누르면 앱이 닫혀요.</li>
      <li>앱 아이콘을 <b>꾹 누르면</b> 최근 본 음식·최근 본 술로 바로 가요.</li>
      <li>설정 › 아이콘 배지를 켜면 서둘러 마실 술이 있을 때 아이콘에 표시돼요.</li>
      <li>인터넷이 없어도 저장된 정보는 볼 수 있어요.</li>
      <li>내 셀러·수정한 정보는 모두 <b>이 휴대폰에만</b> 저장돼요.</li></ul></section>`;
  view.querySelector(".ht-nav").onclick = (e) => { const b = e.target.closest("[data-j]"); if (b) $("#ht-" + b.dataset.j)?.scrollIntoView({ behavior: "smooth", block: "start" }); };
  view.addEventListener("click", (e) => {
    const b = e.target.closest(".ht-img"); if (!b) return;
    const ov = document.createElement("div"); ov.className = "ht-zoom"; ov.innerHTML = `<img src="${b.dataset.img}" alt="" />`;
    const close = () => ov.remove(); ov.onclick = close; addEventListener("hashchange", close, { once: true }); document.body.appendChild(ov);
  });
}

/* ───────── 시작 ───────── */
// 페어링 모듈(pairing.js)이 쓰는 공통 함수
window.SulApp = { kvRows, paneIngredients, paneRatings, geminiKey, geminiIdentify, geminiErr, aiMatches, aiName: pn, usdOf, refUSD, krwOf, priceShort, priceLong, priceTag, searchGuard, goFromSearch, goBack, nameOf, altNames, labelThumb, LANG, $, view, esc, enc, go, store, setChrome, pagedList, itemRow, bindItems, segTabs, wireSeg, segOpen, tipRoom, openTip, closeTip, popTip, render, searchStack, wireClear, voiceInput, ICO, t, toast };
$("#setBtn").onclick = () => go("#/settings");
document.addEventListener("click", (e) => { if (e.target.closest(".h2-gear")) go("#/settings"); });
const APP_VERSION = "2026.11-v374";
// v266: 첫 실행 날짜 기록 — 나중에 유료화할 때 초기 사용자(평생 무료) 구분용. 화면에는 보이지 않음.
if (!store.get("firstRun", null)) store.set("firstRun", { at: new Date().toISOString(), v: APP_VERSION });
var CELLAR; window.SulApp.cellar = () => CELLAR;
CELLAR = setupCellar({ store, $, view, esc, enc, toast, go, setChrome, bottle: window.bottle, CATS, findById, search, usdOf, refUSD, krwBand, usdBand, KR, fmtUSDv, fxRate, shrink, cse, cseOn, inferFromName, render: () => render() });
loadFX().then(() => { if (/#\/(item|browse|ranking)/.test(location.hash)) render(); });

/* ───────── v310: 아이콘 배지 — 서둘러 마실 술(시음 적기 끝물 + 정점 지남) ─────────
   - 숫자 배지(setAppBadge): 아이폰 홈 화면 앱(알림 허용 시)·PC 크롬/엣지
   - 안드로이드 크롬은 숫자 배지를 지원하지 않고 '알림이 있으면 아이콘에 점'만 찍는다 →
     조용한 알림(소리·진동 없음)을 개수가 바뀌었을 때나 일주일에 한 번만 띄운다. 판단은 서비스 워커(dueCheck)가 한다
   - 하루 한 번 백그라운드 확인(periodicSync)은 크롬이 허락한 설치 앱에서만 돈다 — 안 되면 앱을 닫을 때 확인 */
function badgePanelHTML() {
  const on = store.get("badge", false), d = CELLAR.dueSummary(), perm = typeof Notification === "undefined" ? "none" : Notification.permission;
  const names = d.soonNames.slice(0, 3).map(esc).join(", ") + (d.soonNames.length > 3 ? ` ${t("외")} ${d.soonNames.length - 3}` : "");
  return `<div class="panel" id="badgePanel">
      <h3>아이콘 배지</h3>
      <p class="hint" style="margin-top:0">셀러에 <b>서둘러 마실 와인·사케</b>(시음 적기가 곧 끝나거나 정점이 지난 병)가 있으면 앱 아이콘에 표시해요.</p>
      <div class="gem-state ${d.soon ? "on" : ""}">${d.soon ? `지금 ${d.soon}병 — ${names}` : "지금은 서둘러 마실 술이 없어요"}</div>
      <div class="chips" id="badgePick" style="margin:10px 0 0;padding:0">${[[1, "켜기"], [0, "끄기"]].map(([k, v]) => `<button class="chip ${+on === k ? "active" : ""}" data-b="${k}">${v}</button>`).join("")}</div>
      ${on && perm === "denied" ? `<p class="hint" style="margin:10px 0 0;color:var(--warn)">알림이 꺼져 있어 안드로이드에서는 아이콘 점이 안 보여요. 크롬 › 설정 › 사이트 설정 › 알림에서 이 앱을 허용해 주세요.</p>` : ""}
      <p class="hint" style="margin:10px 0 0">· 안드로이드: 숫자 대신 아이콘에 <b>점</b>이 찍혀요. 이를 위해 조용한 알림(소리·진동 없음)이 개수가 바뀌었을 때나 일주일에 한 번만 와요.<br>· 아이폰(홈 화면에 추가한 앱)·PC: 아이콘에 <b>숫자</b>로 보여요.</p>
    </div>`;
}
async function setBadge(on) {
  if (on && typeof Notification !== "undefined" && Notification.permission === "default") { try { await Notification.requestPermission(); } catch {} }
  store.set("badge", on);
  if (on) regPeriodic();
  await updateBadge(true);
  toast(on ? (typeof Notification !== "undefined" && Notification.permission === "denied" ? "배지를 켰어요 — 알림이 차단돼 있어 안드로이드 점은 안 보여요" : "배지를 켰어요") : "배지를 껐어요");
  if (location.hash.startsWith("#/settings")) renderSettings();
}
async function regPeriodic() {
  try { const r = await navigator.serviceWorker?.ready; if (!r?.periodicSync) return;
    const p = await navigator.permissions.query({ name: "periodic-background-sync" }); if (p.state === "granted") await r.periodicSync.register("due-check", { minInterval: 12 * 3600e3 }); } catch {}
}
var badgeN = -1;
async function updateBadge(sync) {
  let d; try { d = CELLAR.dueSummary(); } catch { return; }
  const on = store.get("badge", false), n = on ? d.soon : 0;
  if (n !== badgeN) { badgeN = n; try { if (navigator.setAppBadge) await (n ? navigator.setAppBadge(n) : navigator.clearAppBadge()); } catch {} }
  if (!sync || !("caches" in window)) return;
  try {   // 서비스 워커가 앱이 닫혀 있을 때도 판단할 수 있게 병마다 시음 기간만 넘겨 둔다
    const c = await caches.open("sulsajeon-meta");
    await c.put("badge.json", new Response(JSON.stringify({ on, w: d.windows, label: t("서둘러 마실 술"), unit: t("병"), title: t("오늘술상") }), { headers: { "content-type": "application/json" } }));
    (await navigator.serviceWorker?.ready)?.active?.postMessage({ type: "due-check" });
  } catch {}
}
updateBadge(true); if (store.get("badge", false)) regPeriodic();
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") updateBadge(true); });
navigator.serviceWorker?.addEventListener("message", (e) => { if (e.data?.type === "go" && e.data.hash) location.hash = e.data.hash; });   // 알림을 누르면 셀러로
// 이전 버전에서 저장된 AI 설정·캐시 정리
try { Object.keys(localStorage).filter((k) => /^sulsajeon\.(settings|aiItems|live\.|rank\.|regionImg\.)/.test(k)).forEach((k) => localStorage.removeItem(k)); } catch {}
/* 자동 업데이트: 새 버전이 올라오면 앱을 껐다 켤 필요 없이 스스로 바꿔 끼운다
   - 앱으로 돌아올 때(화면 켜짐·전환)와 30분마다 새 버전 확인
   - 새 버전이 준비되면, 입력 중이 아닐 때 조용히 새로고침 (입력 중이면 다음 화면 이동 때) */
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  const hadCtrl = !!navigator.serviceWorker.controller;
  let reloading = false;
  const busyNow = () => { const a = document.activeElement; return (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) || !!document.querySelector("#editSheet, .sheet"); };
  const swap = () => { if (reloading) return; reloading = true; location.reload(); };
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadCtrl) return;                                   // 첫 설치는 새로고침 불필요
    if (document.hidden || !busyNow()) swap();
    else window.addEventListener("hashchange", swap, { once: true });
  });
  navigator.serviceWorker.register("sw.js").then((reg) => {
    const check = () => reg?.update?.().catch(() => {});
    document.addEventListener("visibilitychange", () => { if (!document.hidden) check(); });
    setInterval(check, 30 * 60e3);
  }).catch(() => {});
}
render();
