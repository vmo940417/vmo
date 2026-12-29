/* 오늘술상 — 음식 → 술 페어링 (구 '먹는거 먼저')
 * - 점수 엔진(pairing-engine.js)과 데이터(pairing-data.js)는 wine-sake-pairing 저장소에서 생성·검증한 파일
 * - 수록된 실제 제품(window.LIQUORS)을 페어링 스타일 54종 중 하나에 연결해 양방향으로 이어 준다
 *   · 음식 → 스타일 점수 → 그 스타일의 실제 제품
 *   · 제품 상세 → 어울리는 음식 TOP
 * app.js 의 공통 함수는 window.SulApp 으로 받아 쓴다 (app.js 가 마지막에 넣어 준다).
 */
(() => {
  const DATA = window.PAIRING_DATA;
  const engine = window.PairingEngine.createEngine(DATA);
  const STYLES = Object.fromEntries(DATA.beverages.map((b) => [b.id, b]));
  const TYPE_LABEL = { wine: "와인", sake: "사케&쇼추", whisky: "위스키", brandy: "꼬냑", chinese: "중국술", korean: "전통주" };
  const FILTERS = [["all", "전체"], ...Object.entries(TYPE_LABEL)];
  const SUBS = {
    "한식": ["고기·직화구이", "생선·해산물 구이", "볶음·철판", "찜·조림", "국·탕·찌개", "전·치킨·튀김", "회·무침·김치", "보쌈·족발·수육", "면·밥·분식"],
    "중식": ["마라·훠궈", "사천·두반장", "튀김·탕수", "딤섬·만두", "면·밥·죽", "수프·탕", "해산물·생선", "고기·오리·양고기", "채소·두부"],
    "일식": ["초밥·군함", "사시미·타다키", "면·라멘", "덮밥·카레·밥", "튀김·카츠", "야키토리·꼬치", "구이·철판", "나베·조림·반찬"],
    "이탈리아식": ["파스타·라자냐", "피자·브루스케타", "리조또·뇨끼", "전채·치즈·샐러드", "고기·생선 요리"],
    "프랑스식": ["푸아그라·전채·수프", "해산물·생선", "고기·스튜", "치즈·빵·간식"],
    "스페인식": ["해산물·빠에야", "하몽·타파스", "고기·스튜·수프"],
    "안주·디저트": ["케이크·빵·구움과자", "초콜릿·아이스크림·빙수", "전통·아시안 디저트", "과일·견과", "마른안주·건어물", "스낵·치즈·튀김"],
    "양식": ["미국식·퓨전", "스테이크·그릴", "샌드위치·버거", "해산물 서양식", "독일·중부유럽", "멕시코·중남미", "샐러드·치즈"],
    "아시아": ["태국", "베트남", "인도·남아시아", "동남아 기타", "중동·터키"],
  };
  const CUISINES = ["한식", "중식", "일식", "이탈리아식", "프랑스식", "스페인식", "양식", "아시아", "안주·디저트"];
  const SUGGEST = ["삼겹살", "스테이크", "광어회", "해물파전", "동파육", "떡볶이", "후라이드 치킨", "초콜릿 케이크"];
  const AXES = [["acidity", "산도"], ["sweetness", "당도"], ["body", "바디"], ["tannin", "탄닌"], ["umami", "감칠맛"], ["aroma", "향 강도"], ["alcohol", "알코올"], ["oak", "오크"]];

  /* ── 실제 제품 → 페어링 스타일 ───────────────── */
  const has = (re, s) => re.test(s);
  function wineStyle(it, t) {
    if (has(/스파클링|샴페인|champagne|크레망|crémant|cava|까바|프로세코|prosecco|spumante|franciacorta/i, t)) return "champagne";
    if (has(/포트|\bport\b|porto|마데이라|madeira/i, t)) return "port";
    if (has(/셰리|sherry|jerez|헤레스/i, t)) return "fino_sherry";
    if (has(/소테른|sauternes|바르삭|토카이|tokaj|귀부|아이스바인|eiswein|ice ?wine/i, t)) return "sauternes";
    if (has(/로제|rosé|\brose\b/i, t)) return "rose";
    if (has(/모스카토|moscato|muscat/i, t)) return "moscato_dasti";
    if (has(/아마로네|amarone/i, t)) return "amarone";
    if (has(/레치오토|recioto/i, t)) return "port";
    const g = String(it.ingredients?.[0]?.name || "").toLowerCase();
    const GRAPE = [
      [/cabernet|carmen|petit verdot/, "cabernet_sauvignon"], [/merlot/, "merlot"], [/pinot noir|spätburgunder/, "pinot_noir"],
      [/syrah|shiraz|pinotage/, "syrah"], [/grenache|garnacha|monastrell|mourv|cannonau/, "grenache"], [/malbec/, "malbec"],
      [/sangiovese|montepulciano|nero d|aglianico/, "sangiovese"], [/nebbiolo/, "nebbiolo"], [/tempranillo|touriga|tinta/, "tempranillo"],
      [/zinfandel|primitivo/, "zinfandel"], [/gamay/, "gamay"], [/corvin|rondinella/, "valpolicella"], [/barbera|dolcetto/, "barbera"],
      [/chardonnay/, /샤블리|chablis/i.test(t) ? "chablis" : "chardonnay_oaked"], [/sauvignon blanc|sémillon|semillon/, "sauvignon_blanc"],
      [/riesling/, /카비넷|kabinett|슈페트|spätlese|auslese|스위트|오프|feinherb/i.test(t) ? "riesling_offdry" : "riesling_dry"],
      [/gewürz|gewurz/, "gewurztraminer"], [/chenin/, "chenin_blanc"], [/albari/, "albarino"],
      [/pinot grigio|pinot gris|garganega|glera|vermentino/, "pinot_grigio"], [/viognier/, "viognier"], [/grüner|gruner/, "gruner_veltliner"],
      [/furmint/, "riesling_dry"],
    ];
    for (const [re, id] of GRAPE) if (re.test(g)) return id;
    const white = /화이트|white|blanc/i.test(t);
    if (white) return has(/부르고뉴|burgundy|bourgogne|뫼르소|몽라셰/i, t) ? "chardonnay_oaked" : has(/알자스|alsace|모젤|mosel/i, t) ? "riesling_dry" : "pinot_grigio";
    if (has(/부르고뉴|burgundy|bourgogne/i, t)) return "pinot_noir";
    if (has(/포므롤|pomerol|생테밀리옹|saint-émilion|st-emilion/i, t)) return "merlot";
    if (has(/메독|médoc|medoc|보르도|bordeaux|그랑 크뤼|세컨드/i, t)) return "cabernet_sauvignon";
    if (has(/남부 론|샤토네프|châteauneuf/i, t)) return "grenache";
    if (has(/론|rhône|rhone/i, t)) return "syrah";
    if (has(/리오하|rioja|리베라|ribera/i, t)) return "tempranillo";
    if (has(/키안티|chianti|토스카나|toscana|tuscany|브루넬로|brunello/i, t)) return "sangiovese";
    if (has(/바롤로|barolo|바르바레스코|barbaresco/i, t)) return "nebbiolo";
    return "merlot";
  }
  function sakeStyle(t) {
    if (has(/스파클링|발포|sparkling|スパークリング|泡/i, t)) return "sake_sparkling";
    if (has(/니고리|にごり|nigori|濁/i, t)) return "sake_nigori";
    if (has(/숙성|고슈|古酒|koshu/i, t)) return "sake_koshu";
    if (has(/키모토|기모토|야마하이|生酛|山廃|kimoto|yamahai/i, t)) return "sake_kimoto";
    if (has(/생주|생원주|나마|生酒|生原酒|\bnama/i, t)) return "sake_nama";
    if (has(/다이긴|大吟醸|daiginjo/i, t)) return "sake_junmai_daiginjo";
    if (has(/긴죠|긴조|吟醸|ginjo/i, t)) return has(/준마이|純米|junmai/i, t) ? "sake_junmai_ginjo" : "sake_ginjo";
    if (has(/혼죠조|혼조조|本醸造|honjozo|보통주|普通酒/i, t)) return "sake_honjozo";
    return "sake_junmai";
  }
  function whiskyStyle(t) {
    if (has(/피티드|피트|아일라|islay|peat|smok|라프로익|laphroaig|아드벡|ardbeg|라가불린|lagavulin|쿨 ?일라|caol ila|보모어|bowmore|탈리스커|talisker|포트 엘렌/i, t)) return "whisky_islay_peated";
    if (has(/버번|bourbon|테네시|tennessee|켄터키|kentucky|\brye\b|라이 위스키/i, t)) return "bourbon";
    if (has(/하이볼|highball|가쿠빈|角瓶|\btoki\b|토키/i, t)) return "japanese_highball";
    if (has(/셰리|sherry|올로로소|oloroso|\bpx\b|맥캘란|macallan|글렌드로낙|glendronach|글렌파클라스|glenfarclas|아벨라워|aberlour|달모어|dalmore/i, t)) return "whisky_sherry_cask";
    return "whisky_scotch_classic";
  }
  function styleOf(it) {
    if (!it) return null;
    const t = [it.style, it.ko, it.en, it.ja, it.zh, it.region].filter(Boolean).join(" ");
    switch (it.cat) {
      case "wine": return wineStyle(it, t);
      case "sake":   // 사케·일본술: 쇼추·우메슈·재패니즈 진은 사케 스타일로 계산하지 않음
        if (has(/쇼추|shochu|焼酎|고구마 소주|보리 소주|우메슈|梅酒|리큐어|liqueur|\bgin\b|재패니즈 진/i, t)) return null;
        return sakeStyle(t);
      case "whisky": return whiskyStyle(t);
      case "cognac": return has(/\bxo\b|xxo|엑스오|엑스트라|extra|최고급|hors d|나폴레옹|napoleon/i, t) ? "cognac_xo" : "cognac_vsop";
      case "baijiu":
        if (has(/장향|酱香|마오타이|茅台|moutai|랑주|郎酒|习酒|시주/i, t)) return "baijiu_sauce";
        if (has(/청향|清香|분주|汾酒|fenjiu|이과두|二锅头|erguotou/i, t)) return "baijiu_light";
        if (has(/황주|소흥|绍兴|黄酒|shaoxing|huangjiu/i, t)) return "huangjiu";
        return "baijiu_strong";
      case "soju": return has(/증류|distill|화요|안동|일품|오크|숙성/i, t) ? "soju_distilled" : "soju_diluted";
      case "makgeolli":   // 한국술 (소주 포함)
        if (has(/희석식|참이슬|처음처럼|진로|좋은데이|대선|잎새주|c1|한라산|새로/i, t)) return "soju_diluted";
        if (has(/소주|soju/i, t)) return has(/증류|distill|화요|안동|일품|오크|숙성|려|문배/i, t) ? "soju_distilled" : "soju_diluted";
        if (has(/약주|청주|소곡주|법주/i, t)) return "yakju";
        if (has(/복분자|매실|오미자|과실|사과|와인/i, t)) return "bokbunja";
        if (has(/증류|소주/i, t)) return "soju_distilled";
        return "makgeolli";
      default: return null;
    }
  }
  // 스타일 → 술이 먼저야 분류 색(그라데이션·병 그림)
  const catOf = (b) => ({ wine: "wine", sake: "sake", whisky: "whisky", brandy: "cognac", chinese: "baijiu" }[b.type]
    || (b.id.startsWith("soju") ? "soju" : "makgeolli"));

  /* 분류 화면: 주재료가 같은 음식(양념·조리법만 다른 것)은 떨어뜨리지 않고 나란히.
     그룹은 처음 나온 자리에 모이고, 그룹 안은 원래 순서. 앞쪽 키워드가 우선. */
  // [찾을 말, 묶을 그룹] — 요리 종류(파스타·피자·초밥·커리…)를 재료보다 먼저 본다
  const ING_KEYS = [
    ["탕수육", "탕수육"], ["꼬치", "꼬치"], ["야키토리", "꼬치"], ["츠쿠네", "꼬치"], ["가라아게", "가라아게"], ["초밥", "초밥"], ["스시", "초밥"],
    ["파스타", "파스타"], ["피자", "피자"], ["우동", "우동"], ["라멘", "라멘"], ["쌀국수", "쌀국수"], ["커리", "커리"], ["카레", "커리"], ["케밥", "케밥"],
    ["빙수", "빙수"], ["깐풍", "깐풍"], ["떡볶이", "떡볶이"], ["짬뽕", "짬뽕"], ["짜장", "짜장"], ["랍스터", "랍스터"], ["마라", "마라"], ["연어", "연어"], ["참치", "참치"], ["찹스테이크", "스테이크"], ["스테이크", "스테이크"],
    ["샐러드", "샐러드"], ["닭갈비", "닭갈비"], ["닭발", "닭발"], ["똥집", "닭똥집"], ["족발", "족발"], ["보쌈", "보쌈"], ["수육", "보쌈"], ["편육", "보쌈"], ["머리고기", "보쌈"],
    ["곱창", "곱창"], ["막창", "곱창"], ["대창", "곱창"], ["삼겹", "삼겹"], ["소갈비", "소갈비"], ["돼지갈비", "돼지갈비"], ["불고기", "불고기"], ["제육", "제육"],
    ["치킨", "치킨"], ["고등어", "고등어"], ["삼치", "삼치"], ["갈치", "갈치"], ["곰장어", "꼼장어"], ["꼼장어", "꼼장어"], ["장어", "장어"], ["메로", "메로"],
    ["연어", "연어"], ["참치", "참치"], ["방어", "방어"], ["먹태", "노가리"], ["노가리", "노가리"], ["황태", "황태"], ["쥐포", "오징어"], ["한치", "오징어"], ["오징어", "오징어"],
    ["쭈꾸미", "쭈꾸미"], ["낙지", "낙지"], ["새우", "새우"], ["게장", "게장"], ["바지락", "조개"], ["조개", "조개"], ["홍합", "홍합"],
    ["냉면", "냉면"], ["국수", "국수"], ["볶음밥", "볶음밥"], ["덮밥", "덮밥"], ["두부", "두부"], ["가지", "가지"], ["계란", "계란"], ["빈대떡", "전"],
    ["감자전", "전"], ["나초", "나초"], ["감자", "감자"], ["초콜릿", "초콜릿"], ["휘낭시에", "피낭시에"], ["피낭시에", "피낭시에"], ["크로플", "와플"], ["와플", "와플"],
    ["소금빵", "크루아상"], ["크루아상", "크루아상"], ["황도", "과일"], ["과일", "과일"], ["케이크", "케이크"], ["타르트", "타르트"], ["치즈", "치즈"]];
  const ingKey = (n) => { n = n.replace(/\s+/g, ""); for (const [k, g] of ING_KEYS) if (n.includes(k)) return g; if (/(파)?전$|전\b/.test(n) && !/전골|전복/.test(n)) return "전"; return "#" + n; };
  function byIngredient(list) {
    const groups = new Map();
    for (const f of list) { const k = ingKey(f.name_ko); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(f); }
    return [...groups.values()].flat();
  }

  let PRODUCTS = null;
  function productsOf(styleId) {
    if (!PRODUCTS) {
      PRODUCTS = {};
      for (const it of window.LIQUORS) { const s = styleOf(it); if (s) (PRODUCTS[s] ||= []).push(it); }
      // 설명·평가가 있는 상세 항목을 먼저
      for (const k in PRODUCTS) PRODUCTS[k].sort((a, b) => (b.bulk ? 0 : 1) - (a.bulk ? 0 : 1) || (b.ratings?.length || 0) - (a.ratings?.length || 0));
    }
    return PRODUCTS[styleId] || [];
  }

  /* ── v362: 음식 → 실제 병 고르기 ─────────────────
   * 스타일 순위(엔진 점수)에서 윗자리 스타일을 고른 뒤, 그 스타일의 병 중 정보가 충실하고 구하기 쉬운 값의 병을 앞세운다.
   * 점수는 스타일 점수 그대로 쓴다(병마다 따로 지어내지 않음). */
  const SKIP_NAME = /매그넘|하프 ?보틀|magnum|half bottle|\b(375|187|1500|3000) ?ml|미니어처|세트|\bset\b/i;
  // 스타일을 '짐작'으로 넣은 와인(품종을 몰라 기본값으로 분류)은 추천에서 뺀다
  const SURE = { merlot: /merlot/i, pinot_grigio: /pinot gri|garganega|vermentino/i, riesling_dry: /riesling/i };
  let PICKS = null;
  function pickPool(styleId) {
    PICKS ||= {};
    if (PICKS[styleId]) return PICKS[styleId];
    const raw = productsOf(styleId), n = raw.length || 1, wine = STYLES[styleId]?.type === "wine";
    return (PICKS[styleId] = raw.map((it, i) => {
      if (it.user || it.lineup || SKIP_NAME.test(`${it.ko} ${it.en}`)) return null;
      const g = String(it.ingredients?.[0]?.name || "");
      if (wine && !g) return null;
      if (SURE[styleId] && !SURE[styleId].test(g)) return null;
      const krw = A().krwOf(it); if (!krw) return null;
      if (styleId === "soju_diluted" && krw > 8000) return null;   // 초록병 소주만
      const rs = (it.ratings || []).filter((r) => /\d/.test(r.score));
      const viv = parseFloat(rs.find((r) => r.src === "Vivino")?.score) || 0;
      const q = (it.tasting ? 2 : 0) + (it.bulk ? 0 : 1) + (rs.length ? 1.2 : 0) + (viv ? Math.max(-0.6, Math.min(1.4, (viv - 3.7) * 2)) : 0) + (1 - i / n);
      return { it, krw, q };
    }).filter(Boolean).sort((x, y) => y.q - x.q));
  }
  const dayNo = () => Math.floor((Date.now() + 9 * 3600e3) / 864e5);
  const makerOf = (it) => (it.producer || String(it.en || it.ko).split(" ").slice(0, 2).join(" ")).toLowerCase();
  const BANDS = [["가볍게", 0, 35000], ["적당하게", 35000, 90000], ["특별한 날", 90000, 400000]];
  // rows = 엔진 결과(점수순). turn = '다른 병' 누른 횟수, fixed = 공유 링크로 지정된 병
  function pickBottles(rows, { turn = 0, fixed = "" } = {}) {
    if (!rows.length) return { main: null, bands: [], count: 0 };
    const top = rows[0].score;
    const easy = (t, krw) => (t === "wine" || t === "sake" ? (krw >= 18000 && krw <= 90000 ? 1.2 : krw <= 160000 ? 0 : -4) : krw <= 150000 ? 1 : krw <= 300000 ? -1 : -4);
    const lead = rows.filter((r) => r.score >= top - 3 && r.beverage.id !== "sake_koshu").slice(0, 5).flatMap((r) =>
      pickPool(r.beverage.id).slice(0, 30).map((p) => ({ ...p, r, s: p.q + easy(r.beverage.type, p.krw) + (r.score - top) * 0.45 }))).sort((a, b) => b.s - a.s);
    const list = [], maker = new Set(), per = {};
    for (const p of lead) {   // 같은 생산자·같은 스타일로만 채우지 않기
      const m = makerOf(p.it), k = p.r.beverage.id;
      if (maker.has(m) || (per[k] || 0) >= 4) continue;
      maker.add(m); per[k] = (per[k] || 0) + 1; list.push(p); if (list.length >= 10) break;
    }
    const first = list.length ? (dayNo() * 7) % Math.min(5, list.length) : 0, base = list[first] || null;
    let main = list.length ? list[(first + turn) % list.length] : null;
    if (fixed) {
      const it = window.LIQUORS.find((x) => x.id === fixed), sid = it && styleOf(it), r = rows.find((x) => x.beverage.id === sid);
      if (r) main = { it, krw: A().krwOf(it), q: 0, r };
    }
    // 가격대 목록은 오늘의 첫 병을 기준으로 고정한다 — 병을 골라도 목록이 바뀌지 않게
    const used = new Set(base ? [makerOf(base.it)] : []), usedStyle = new Set(base ? [base.r.beverage.id] : []);
    const near = rows.filter((r) => r.score >= top - 8).slice(0, 10);
    const bands = BANDS.map(([label, lo, hi]) => {
      const c = near.flatMap((r) => pickPool(r.beverage.id).filter((p) => p.krw >= lo && p.krw < hi && !used.has(makerOf(p.it))).slice(0, 3)
        .map((p) => ({ ...p, r, label, s: p.q + (r.score - top) * 0.5 - (usedStyle.has(r.beverage.id) ? 1.5 : 0) }))).sort((a, b) => b.s - a.s)[0];
      if (c) { used.add(makerOf(c.it)); usedStyle.add(c.r.beverage.id); }
      return c;
    }).filter(Boolean);
    return { main, bands, count: list.length };
  }

  /* ── 공통 조각 ───────────────── */
  const A = () => window.SulApp;
  const scoreClass = (s) => (s >= 85 ? "s-great" : s >= 70 ? "s-good" : s >= 55 ? "s-ok" : "s-bad");
  // 좋은 이유를 먼저, 아쉬운 점은 뒤에 (한 줄만 보일 때: 어울리는 조합이면 좋은 이유, 안 어울리면 가장 큰 이유)
  const goodFirst = (rs) => [...rs].sort((a, b) => (b.impact >= 0) - (a.impact >= 0));
  const topReason = (rs, score) => (score >= 55 ? goodFirst(rs) : rs)[0];
  const reasonsHtml = (rs, n) => `<ul class="p-reasons">${goodFirst(rs).slice(0, n).map((r) =>
    `<li class="${r.impact >= 0 ? "plus" : "minus"}"><b>${r.impact >= 0 ? "✓" : "✗"}</b>${A().esc(r.text)}</li>`).join("")}</ul>`;
  const recent = {
    get: () => A().store.get("pairRecent", []),
    add: (f) => {
      const keep = [f, ...recent.get().filter((x) => x !== f)].slice(0, 100);
      A().store.set("pairRecent", keep);
      const at = A().store.get("pairRecentAt", {}); at[f] = Date.now();
      for (const k of Object.keys(at)) if (!keep.includes(k)) delete at[k];
      A().store.set("pairRecentAt", at);
    },
  };
  const queryParam = (k) => new URLSearchParams(location.hash.split("?")[1] || "").get(k) || "";

  /* ── 페어링 탭: 음식 → 술 ───────────────── */
  /* 분류로 고르기 UI — 음식 먼저 탭과 셀러 페어링 검색이 같은 화면을 쓴다 */
// v275: 분류 버튼을 그림(이모지)과 함께 — 딱딱한 표 대신 한눈에 알아보게
const P_EMO = {"한식": "🍲", "중식": "🥟", "일식": "🍣", "이탈리아식": "🍝", "프랑스식": "🥐", "스페인식": "🥘", "양식": "🥩", "아시아": "🍜", "안주·디저트": "🍰", "고기·직화구이": "🥓", "생선·해산물 구이": "🐟", "볶음·철판": "🍳", "찜·조림": "🍖", "국·탕·찌개": "🍲", "전·치킨·튀김": "🍗", "회·무침·김치": "🥬", "보쌈·족발·수육": "🐖", "면·밥·분식": "🍜", "마라·훠궈": "🌶️", "사천·두반장": "🫕", "튀김·탕수": "🍤", "딤섬·만두": "🥟", "면·밥·죽": "🍚", "수프·탕": "🥣", "해산물·생선": "🦐", "고기·오리·양고기": "🦆", "채소·두부": "🥦", "초밥·군함": "🍣", "사시미·타다키": "🐟", "면·라멘": "🍜", "덮밥·카레·밥": "🍛", "튀김·카츠": "🍤", "야키토리·꼬치": "🍢", "구이·철판": "🔥", "나베·조림·반찬": "🍲", "파스타·라자냐": "🍝", "피자·브루스케타": "🍕", "리조또·뇨끼": "🍚", "전채·치즈·샐러드": "🧀", "고기·생선 요리": "🍖", "푸아그라·전채·수프": "🥣", "고기·스튜": "🍖", "치즈·빵·간식": "🥖", "해산물·빠에야": "🥘", "하몽·타파스": "🥓", "고기·스튜·수프": "🍲", "케이크·빵·구움과자": "🍰", "초콜릿·아이스크림·빙수": "🍨", "전통·아시안 디저트": "🍡", "과일·견과": "🍇", "마른안주·건어물": "🦑", "스낵·치즈·튀김": "🍟", "미국식·퓨전": "🌭", "스테이크·그릴": "🥩", "샌드위치·버거": "🍔", "해산물 서양식": "🦞", "독일·중부유럽": "🥨", "멕시코·중남미": "🌮", "샐러드·치즈": "🥗", "태국": "🍛", "베트남": "🥢", "인도·남아시아": "🫓", "동남아 기타": "🥥", "중동·터키": "🥙", "하이볼 안주": "🧊", "위스키 안주": "🥃", "와인 안주": "🍷", "막걸리 안주": "🍶", "맥주 안주": "🍺", "혼술 안주": "🌙", "홈파티": "🎉", "캠핑·바비큐": "🏕️", "배달 안주": "🛵", "해장": "🍵", "겨울 (따뜻한)": "⛄", "여름 (시원한)": "🍉"};
const pEmo = (k) => `<span class="p-emo" aria-hidden="true">${P_EMO[k] || "🍽️"}</span>`;
function catPickerHTML(st) {
  // v278: 셀러 랙처럼 — 분류(또는 상황) 타일을 누르면 말풍선에서 세부 분류와 음식을 고른다
  const { esc } = A();
  const occTab = !!st.occTab;
  const pool = st.pool ? DATA.foods.filter((f) => st.pool.has(f.name_ko)) : DATA.foods;
  const hasOcc = (DATA.occasions || []).length > 0;
  const btns = occTab
    ? DATA.occasions.map((o) => { const n = pool.filter((f) => (f.occ || []).includes(o)).length; return n ? `<button data-bo="${esc(o)}" aria-haspopup="dialog">${pEmo(o)}<b>${esc(o)}</b><small>${n}</small></button>` : ""; }).join("")
    : CUISINES.map((c) => { const n = pool.filter((f) => f.cuisine === c).length; return n ? `<button data-bc="${esc(c)}" aria-haspopup="dialog">${pEmo(c)}<b>${esc(c)}</b><small>${n}</small></button>` : ""; }).join("");
  return `
        <div class="section-title">${occTab ? "상황으로 고르기" : "분류로 고르기"} <small>음식 ${pool.length}종</small></div>
        <div class="p-catbox" data-cb-pool="${st.pool ? "cellar" : "all"}">
          ${hasOcc ? `<div class="p-tabs" role="tablist"><button role="tab" class="${occTab ? "" : "on"}" data-t="cat" aria-selected="${!occTab}">분류</button><button role="tab" class="${occTab ? "on" : ""}" data-t="occ" aria-selected="${occTab}">상황</button></div>` : ""}
          ${btns}
        </div>
        <p class="lede p-cb-hint">${occTab ? "상황을" : "분류를"} 누르면 말풍선에서 음식을 고를 수 있어요</p>`;
}
// 말풍선 내용: 세부 분류(가로 줄) + 음식 목록. 음식은 data-pick 이라 부르는 쪽(음식 먼저·셀러 페어링)이 처리한다
function catBubbleHTML(kind, key, sub, pool) {   // v281: 1단계 = 세부 분류만, 2단계 = 그 분류의 음식 이름만
  const { esc } = A();
  const base = kind === "o" ? pool.filter((f) => (f.occ || []).includes(key)) : pool.filter((f) => f.cuisine === key);
  const subOf = (f) => (kind === "o" ? f.cuisine : f.sub);
  const subs = kind === "o" ? CUISINES.filter((c) => base.some((f) => f.cuisine === c)) : (SUBS[key] || []).filter((x) => base.some((f) => f.sub === x));
  if (sub == null && subs.length > 1) {
    return `<div class="p-tip-h">${pEmo(key)}<b>${esc(key)}</b> <small>${base.length}종</small></div>
      <div class="p-tip-rows">${subs.map((x) => `<button data-bs="${esc(x)}"><span>${P_EMO[x] || "•"} ${esc(x)}</span><small>${base.filter((f) => subOf(f) === x).length} ›</small></button>`).join("")}
      <button data-bs=""><span>📋 <span>전체 보기</span></span><small>${base.length} ›</small></button></div>`;
  }
  const foods = byIngredient(base.filter((f) => !sub || subOf(f) === sub));
  const head = sub != null && subs.length > 1
    ? `<button class="p-tip-back" data-bk>‹ ${esc(key)}</button><div class="p-tip-h"><b>${sub ? `${P_EMO[sub] || ""} ${esc(sub)}` : "전체"}</b> <small>${foods.length}종</small></div>`
    : `<div class="p-tip-h">${pEmo(key)}<b>${esc(key)}</b> <small>${foods.length}종</small></div>`;
  return `${head}<div class="p-tip-names">${foods.map((f) => `<button data-pick="${esc(f.name_ko)}">${esc(f.name_ko)}</button>`).join("") || `<p class="hint">음식이 없어요</p>`}</div>`;
}
function wireCatBubbles(root, poolSet) {
  root.__cbPool = poolSet ? DATA.foods.filter((f) => poolSet.has(f.name_ko)) : DATA.foods;
  if (root.__cbWired) return; root.__cbWired = true;
  const close = () => { root.querySelector(".p-tip")?.remove(); root.querySelectorAll(".p-catbox .open").forEach((b) => b.classList.remove("open")); };
  const place = (t, btn) => {
    const pr = root.getBoundingClientRect(), br = btn.getBoundingClientRect(), cx = br.left - pr.left + br.width / 2;
    const w = Math.min(290, pr.width - 8), left = Math.max(4, Math.min(pr.width - w - 4, cx - w / 2));
    t.style.width = w + "px"; t.style.left = left + "px"; t.style.top = (br.bottom - pr.top + 4) + "px"; t.style.setProperty("--ax", Math.max(18, Math.min(w - 18, cx - left)) + "px");
    A().tipRoom(root, t);
  };
  root.addEventListener("click", (e) => {
    const tile = e.target.closest("[data-bc],[data-bo]"), bs = e.target.closest("[data-bs]"), bk = e.target.closest("[data-bk]");
    if (tile) {
      e.stopPropagation();
      if (tile.classList.contains("open")) return close();
      close(); tile.classList.add("open");
      const kind = tile.dataset.bo != null ? "o" : "c", key = tile.dataset.bo ?? tile.dataset.bc;
      const t = document.createElement("div"); t.className = "p-tip"; t.dataset.kind = kind; t.dataset.key = key;
      t.innerHTML = catBubbleHTML(kind, key, null, root.__cbPool); root.appendChild(t); place(t, tile); return;
    }
    if (bs || bk) { e.stopPropagation(); const t = (bs || bk).closest(".p-tip"); t.innerHTML = catBubbleHTML(t.dataset.kind, t.dataset.key, bk ? null : bs.dataset.bs, root.__cbPool); A().tipRoom(root, t); return; }
    if (e.target.closest("[data-pick],[data-t]")) { if (e.target.closest("[data-t]")) close(); return; }   // 부르는 쪽이 처리
    if (!e.target.closest(".p-tip")) close();
  }, true);
}

const D2_CLOCK = `<svg viewBox="0 0 24 24" class="d2-svg"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>`;
function renderPair() {
    const { setChrome, view, esc, enc, go, $, searchStack, wireClear, voiceInput, ICO, t } = A();
    setChrome("pair", "음식 먼저");
    const food = queryParam("f");
    const filter = queryParam("t") || "all";
    const catMode = queryParam("m") === "cat";
    const occ = (DATA.occasions || []).includes(queryParam("o")) ? queryParam("o") : "";
    const occTab = !!occ || queryParam("t") === "occ";
    const cat = occTab ? "" : CUISINES.includes(queryParam("c")) ? queryParam("c") : (catMode ? CUISINES[0] : "");
    const D2 = A().store.get("d2", true);   // v284: 새 디자인 시안
    const hero = D2 ? `
      <section class="home-hero d2-hero ${food || catMode ? "compact" : ""}">
        <div class="d2-top"><span class="d2-eyebrow">${t("음식 먼저")}</span><button type="button" class="h2-gear" aria-label="설정">${document.querySelector("#setBtn svg")?.outerHTML || ""}</button></div>
        <h2 class="d2-title">오늘 뭐 드세요?</h2>
        ${searchStack({ form: "pform", input: "pf", placeholder: t("음식 이름 검색"), value: food, acts: [
          { act: "voice", icon: ICO.mic, label: t("음성 검색") },
          { act: "cat", icon: ICO.grid, label: t("분류/상황별 검색") },
        ] })}
      </section>` : "";
    view.innerHTML = D2 ? `${hero}
      <div id="pcats"></div>
      <div id="pseg"></div>
      <div id="pcellar"></div>
      <div id="pchips"></div>
      <div id="presult"></div>` : `
      <section class="home-hero pair-hero hero2 ${food || catMode ? "compact" : ""}">
        <div class="h2-top"><span class="h2-tag">Food First</span><span class="h2-right"><span class="h2-idx">01 / FOOD</span><button type="button" class="h2-gear" aria-label="설정">${document.querySelector("#setBtn svg")?.outerHTML || ""}</button></span></div>
        <div class="h2-main"><div class="h2-txt"><h2>오늘 뭐 드세요?</h2><p>음식을 입력하면 어울리는 술을 점수 순으로 골라 드려요.</p></div>
          <img class="h2-thumb" src="bg/thumb-pair.webp" alt="" /></div>
        ${searchStack({ form: "pform", input: "pf", placeholder: t("음식 이름 검색"), value: food, acts: [
          { act: "voice", icon: ICO.mic, emo: "🎙️", label: t("음성 검색"), sub: t("음식 이름을 말해 보세요") },
          { act: "cat", icon: ICO.grid, emo: "🍽️", label: t("분류/상황별 검색"), sub: t("한식·중식 등 분류나 하이볼·혼술 등 상황에서 골라요") },
        ] })}
      </section>
      <div id="pcats"></div>
      <div id="pseg"></div>
      <div id="pcellar"></div>
      <div id="pchips"></div>
      <div id="presult"></div>`;
    const input = $("#pf");
    const submit = (v) => { v = v.trim(); if (v) A().goFromSearch(`#/pair?f=${enc(v)}`); };
    $("#pform").onsubmit = (e) => { e.preventDefault(); input.blur(); submit(input.value); };
    input.oninput = () => {
      if (input.value.trim() && !food) A().searchGuard();   // 휴대폰 '뒤로'는 입력만 지우고 이 탭에 머문다
      const m = engine.searchFoods(input.value);
      const box = $("#pfAc");   // 검색창 바로 아래에 겹쳐 뜨는 후보 목록 (네이버·구글처럼)
      box.classList.toggle("hidden", !m.length || input.value.trim() === food);
      box.innerHTML = m.map((f) => `<div class="sug-row"><a href="#/pair?f=${enc(f.name_ko)}"><span>${esc(f.name_ko)}</span><small>${esc(f.cuisine)}</small></a></div>`).join("");
      box.querySelectorAll("a").forEach((x) => (x.onclick = (e) => { e.preventDefault(); input.blur(); submit(decodeURIComponent(x.getAttribute("href").split("f=")[1])); }));
    };
    input.addEventListener("blur", () => setTimeout(() => $("#pfAc")?.classList.add("hidden"), 180));
    input.addEventListener("focus", () => input.value.trim() && input.oninput());
    wireClear(input, () => { $("#pfAc")?.classList.add("hidden"); if (food) go("#/pair"); });
    view.querySelector('[data-act="voice"]').onclick = () => voiceInput(submit);
    const catBtn = view.querySelector('[data-act="cat"]');
    catBtn.classList.toggle("on", catMode);
    // v288: 뒤로 원칙 — 분류 고르기를 닫으면 연 그 칸으로 되돌아간다(새 칸을 쌓지 않음). 분류↔상황 바꾸기도 같은 칸에서 바꿔 끼움
    catBtn.onclick = () => {
      if (!catMode) { history.pushState({ catOpen: 1 }, "", "#/pair?m=cat"); A().render(); return; }
      if (history.state?.catOpen) history.back(); else go("#/pair");
    };
    const swap = (h) => A().popTip(() => { history.replaceState(history.state, "", h); A().render(); });

    // 분류로 검색: 분류 → 그 분류의 음식 → (누르면) 내 셀러에서 고르기 → 목록에서 고르기
    if (catMode) {
      $("#pcats").innerHTML = catPickerHTML({ occTab });
      wireCatBubbles($("#pcats"));

      $("#pcats").onclick = (e) => {
        const c = e.target.closest("[data-c]");
        if (c) return swap(`#/pair?m=cat&c=${enc(c.dataset.c)}`);
        const ob = e.target.closest("[data-oc]");
        if (ob) return swap(`#/pair?m=cat&o=${enc(occ)}&oc=${enc(ob.dataset.oc)}`);
        const sb = e.target.closest("[data-s]");
        if (sb) return swap(`#/pair?m=cat&c=${enc(cat)}${sb.dataset.s ? `&s=${enc(sb.dataset.s)}` : ""}`);
        const tb = e.target.closest("[data-t]");
        if (tb) return swap(tb.dataset.t === "occ" ? "#/pair?m=cat&t=occ" : `#/pair?m=cat&c=${enc(CUISINES[0])}`);
        const o = e.target.closest("[data-o]");
        if (o) return swap(o.dataset.o === occ ? "#/pair?m=cat&t=occ" : `#/pair?m=cat&o=${enc(o.dataset.o)}`);
        const f = e.target.closest("[data-pick]");
        if (f) go(`#/pair?f=${enc(f.dataset.pick)}`);
      };
      // 분류 목록이 바로 보이도록 내려 준다
      requestAnimationFrame(() => $("#pcats").scrollIntoView({ block: "start" }));
      return;
    }

    const rec = recent.get();
    const chipFoods = food ? rec.filter((x) => x !== food) : (rec.length ? rec : SUGGEST);
    const at = A().store.get("pairRecentAt", {});
    const day = (ts) => { if (!ts) return "이전"; const d = new Date(ts), n = new Date(); const diff = Math.round((new Date(n.getFullYear(), n.getMonth(), n.getDate()) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5); return diff <= 0 ? "오늘" : diff === 1 ? "어제" : `${d.getMonth() + 1}월 ${d.getDate()}일`; };
    let hist = "";
    if (rec.length) { let last = ""; const cu = (n) => (DATA.foods.find((x) => x.name_ko === n) || {}).cuisine || ""; for (const f of chipFoods) { const g = day(at[f]); if (g !== last) { hist += `<div class="hist-day">${esc(t(g))}</div>`; last = g; } hist += `<button type="button" class="hist-row" data-f="${esc(f)}"><span>${esc(f)}</span><small>${esc(cu(f))}</small></button>`; } }
    else hist = `<div class="chips" style="flex-wrap:wrap;overflow:visible">${chipFoods.map((f) => `<button class="chip" data-f="${esc(f)}">${esc(f)}</button>`).join("")}</div>`;
    $("#pchips").innerHTML = !chipFoods.length || food ? "" : D2 ? (rec.length ? `
      <section class="d2-sec"><button class="d2-row" id="pRecRow" type="button"><span class="d2-ic">${D2_CLOCK}</span>
        <span class="d2-rt"><b>${t("최근 검색한 음식")}</b><small>${esc(chipFoods.slice(0, 3).join(" · "))}</small></span><span class="d2-n">${rec.length}</span><em>›</em></button></section>` : `
      <section class="d2-sec"><div class="d2-h">${t("이런 음식은 어때요?")}</div>
        <div class="d2-chips">${chipFoods.slice(0, 16).map((f) => `<button type="button" data-f="${esc(f)}">${esc(f)}</button>`).join("")}</div></section>`) : rec.length ? `
      <div class="home-tiles solo"><nav class="segtabs"><button type="button" role="tab" id="pRecTile" data-k="recent" aria-expanded="false"><b>🕘 ${t("최근 검색한 음식")}</b><span>${rec.length}</span></button></nav></div>
      <div class="hist-scroll hist-foods hidden" id="pRecBox">${hist}</div>` : `
      <div class="section-title">이런 음식은 어때요?</div>
      ${hist}`;
    $("#pRecRow")?.addEventListener("click", (e) => {   // v288: 새 시안도 최근 검색한 음식은 말풍선
      const row = e.currentTarget; if (row.classList.contains("tip-open")) return A().closeTip();
      const tp = A().openTip(row, (x) => { x.innerHTML = `<div class="gtip-h">${esc(t("최근 검색한 음식"))}</div><div class="hist-scroll hist-foods">${hist}</div>`; }, "wide");
      tp.onclick = (ev) => { const b = ev.target.closest("[data-f]"); if (b) submit(b.dataset.f); };
    });
    const recBox = $("#pRecBox"); if (recBox) { recBox.remove(); recBox.classList.remove("hidden"); }
    $("#pRecTile")?.addEventListener("click", (e) => {   // v285: 펼치기 대신 말풍선
      const tile = e.currentTarget; if (tile.classList.contains("tip-open")) return A().closeTip();
      const tp = A().openTip(tile, (x) => x.appendChild(recBox), "wide");
      tp.onclick = (ev) => { const b = ev.target.closest("[data-f]"); if (b) submit(b.dataset.f); };
    });
    $("#pchips").onclick = (e) => { const b = e.target.closest("[data-f]"); if (b) submit(b.dataset.f); };
    if (!food) { $("#presult").innerHTML = ""; window.Daily?.mount($("#presult"), "pair"); return; }

    recent.add(food);
    const res = engine.pair(food);
    drawCellar(res.food);
    const rows = res.results.filter((r) => filter === "all" || r.beverage.type === filter);
    const coTop = !!(rows[0]?.coTop && rows[1]?.coTop);   // 막걸리 공동 1등 (둘 다 보일 때만)
    const foodName = res.food.name_ko, fixed = queryParam("b");
    let turn = 0, sel = fixed;   // sel = 가격대에서 고르거나 링크로 받은 병
    const open = A().store.get("pairFull", false);
    $("#presult").innerHTML = `
      ${res.source === "keyword" ? `<p class="hint">등록되지 않은 음식이라 이름으로 맛을 추정했어요. 결과가 대략적일 수 있습니다.</p>` : ""}
      <div class="chips" id="pfilter">${FILTERS.map(([k, v]) => `<button class="chip ${k === filter ? "active" : ""}" data-t="${k}">${v}</button>`).join("")}</div>
      <div id="ppick"></div>
      <button type="button" class="btn ghost block" id="pfullBtn" aria-expanded="${open}"></button>
      <div id="pfull" class="${open ? "" : "hidden"}"><p class="hint">술의 스타일별 점수예요. 누르면 그 스타일의 술을 모두 볼 수 있어요.</p>
        <div class="list">${rows.map((r, i) => { const co = coTop && i < 2; return styleRow(r, co ? 1 : i + 1, foodName, co); }).join("")}</div></div>`;
    // 상세를 보고 '뒤로' 와도 지금 고른 병이 그대로 있게 주소에 남긴다
    const keep = () => {
      const id = $("#ppick .pk-main")?.dataset.id;
      if (id) history.replaceState(history.state, "", `#/pair?f=${enc(food)}${filter === "all" ? "" : `&t=${enc(filter)}`}&b=${enc(id)}`);
    };
    const drawPick = () => {
      const p = pickBottles(rows, { turn, fixed: sel });
      const box = $("#ppick");
      if (!p.main) { box.innerHTML = ""; return; }
      box.innerHTML = pickHTML(p, res.food);
      A().bindItems(box, foodName);
      box.querySelector("[data-share]").onclick = () => share(p.main.it, foodName);
      box.querySelector("[data-next]")?.addEventListener("click", () => {
        const now = p.main.it.id; sel = "";
        for (let i = 0; i < p.count; i++) { turn++; if (pickBottles(rows, { turn }).main.it.id !== now) break; }
        drawPick(); keep();
      });
      // 가격대에서 병을 누르면 상세로 넘어가지 않고 위 카드가 그 병으로 바뀐다
      box.querySelectorAll(".pk-row").forEach((el) => (el.onclick = () => {
        sel = el.dataset.id; drawPick(); keep();
        toCard(box);
      }));
    };
    drawPick();
    const fb = $("#pfullBtn"), label = () => { const on = !$("#pfull").classList.contains("hidden"); fb.setAttribute("aria-expanded", on); fb.textContent = on ? "스타일 순위 접기" : `스타일 순위 전체 보기 (${rows.length})`; };
    label();
    fb.onclick = () => { $("#pfull").classList.toggle("hidden"); A().store.set("pairFull", !$("#pfull").classList.contains("hidden")); label(); };
    // 결과는 버튼으로 나눠 보기: '내 셀러에서 고르기' / '목록에서 고르기' 중 누른 것만
    const { segTabs, wireSeg } = A();
    const hasCellar = !!$("#pcellar .p-row");
    $("#pcellar").dataset.paneOf = "pair"; $("#pcellar").dataset.pane = "cellar";
    $("#presult").dataset.paneOf = "pair"; $("#presult").dataset.pane = "list";
    // 술 종류 필터를 누른 뒤에는 목록을 열어 둔다
    // 검색하면 결과를 바로 펼친다: 셀러에 맞는 병이 있으면 '내 셀러에서 찾기', 없으면 '주종으로 찾기'
    $("#pseg").innerHTML = segTabs("pair", [{ k: "list", label: "추천" }, { k: "cellar", label: `${D2 ? "" : "🍷 "}내 셀러에서 찾기` }], "list");
    wireSeg(view, () => $("#pseg").scrollIntoView({ block: "start", behavior: "smooth" }));
    // 검색 결과가 화면 아래에 가려지지 않게: 결과 버튼 위치로 바로 내려 준다
    requestAnimationFrame(() => $("#pseg").scrollIntoView({ block: "start" }));
    $("#pfilter").onclick = (e) => {
      const b = e.target.closest("[data-t]");
      if (b) go(`#/pair?f=${enc(food)}${b.dataset.t === "all" ? "" : `&t=${enc(b.dataset.t)}`}`);
    };
  }
  /* ── v364: 어느 화면에서 고른 술이든 음식과 함께 공유 ───────────────── */
  const whyTitle = (r) => (r.reasons.some((x) => x.impact >= 0) ? "왜 어울려요?" : "참고할 점");
  // 이 술과 음식의 궁합 (추천 화면과 같은 점수). 스타일을 알 수 없는 술(맥주·칵테일 등)은 null
  function pairInfo(it, foodName) {
    const sid = it && foodName && styleOf(it); if (!sid) return null;
    const res = engine.pair(foodName), r = res.results.find((x) => x.beverage.id === sid);
    return r ? { food: res.food.name_ko, r } : null;
  }
  const topFoods = (it, n) => { const b = STYLES[styleOf(it)]; return b ? DATA.foods.map((f) => ({ f, ...engine.scorePairing(b, f) })).sort((x, y) => y.score - x.score).slice(0, n) : []; };
  function share(it, foodName, name) {
    const p = pairInfo(it, foodName);
    if (p) return window.ShareCard.open({ it, name, food: p.food, style: p.r.beverage.name_ko, score: p.r.score, reason: p.r.reasons.find((x) => x.impact >= 0)?.text });
    window.ShareCard.open({ it, name, style: STYLES[styleOf(it)]?.name_ko || it.style || "", foods: topFoods(it, 3).map((x) => x.f.name_ko) });
  }
  /* ── v366: 음식 × 술 카드 — 추천·셀러·스타일·상세 화면이 모두 이 카드 하나를 쓴다 ─────────────────
     eb = 머리말(HTML), id = 누르면 상세로 갈 술(없으면 누르지 않는 카드), next = '다른 병 보기', reasons = 이유 목록 */
  function cardHTML({ it, r, name, vintage, eb, id = "", next = false, share = "data-share", cls = "" }) {
    const { esc, nameOf, altNames, priceShort, priceTag } = A(), b = r.beverage, price = priceShort(it);
    const alt = altNames(it).split(" · ").find((x) => x && x !== name) || "", tag = id ? "button" : "div";
    return `<section class="pk ${cls} cat-text-${catOf(b)}">
        <div class="pk-eb">${eb}</div>
        <${tag} ${id ? `type="button" data-id="${esc(id)}"` : ""} class="item pk-main">
          <span class="lt lt-${esc(it.cat)} pk-btl">${window.bottle(it.cat)}</span>
          <span class="pk-t"><b class="pk-name">${esc(name || nameOf(it))}${vintage ? ` ${esc(vintage)}` : ""}</b>${alt ? `<small>${esc(alt)}</small>` : ""}
            <span class="pk-meta"><span>${esc(b.name_ko)}</span>${it.country ? `<span>${esc(it.country)}</span>` : ""}${it.abv && it.abv !== "—" ? `<span>${esc(it.abv)}</span>` : ""}</span>
            ${price ? `<span class="pk-price"><b>${esc(price)}</b> <small>${priceTag(it)}</small></span>` : ""}${id ? `<span class="pk-more">자세히 보기 ›</span>` : ""}</span>
          <span class="p-score ${scoreClass(r.score)}"><b>${r.score}</b>점</span></${tag}>
        <div class="pk-why"><b>${whyTitle(r)}</b><a href="#/guide">페어링 원칙 ›</a></div>
        ${reasonsHtml(r.reasons, 2)}
        <div class="pk-acts">${next ? `<button type="button" class="btn ghost" data-next>다른 병 보기</button>` : ""}<button type="button" class="btn" ${share}>공유하기</button></div>
      </section>`;
  }
  const toCard = (box) => box.querySelector(".pk")?.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  // 술 상세·셀러 병 화면: 음식을 고르고 왔으면 맨 위가 같은 카드. x = 셀러 병(내 기록이 점수에 들어감)
  function contextCard(it, foodName, x) {
    const p = pairInfo(it, foodName); if (!p) return "";
    const { esc } = A(), mine = x && cellarRows(engine.findFood(foodName) || engine.parseFood(foodName), [x])[0];
    return cardHTML({ it, r: mine ? mine.r : p.r, name: x?.name, vintage: x?.vintage, eb: `<span>${esc(p.food)}</span> × <span>이 술</span>`, share: "data-share-it", cls: "pk-ctx" });
  }

  /* ── v362: '오늘은 이 한 병' 카드 + 가격대별 병 ───────────────── */
  function pickHTML(p) {
    const { esc, nameOf, priceShort, priceTag } = A(), m = p.main;
    const row = (x) => `<button class="item pk-row" data-id="${esc(x.it.id)}"${x.it.id === m.it.id ? ` aria-current="true"` : ""}>
        <span class="dot cat-${esc(x.it.cat)}">${window.bottle(x.it.cat)}${A().labelThumb(x.it)}</span>
        <span class="meta"><div class="pk-band">${esc(x.label)}</div><div class="name">${esc(nameOf(x.it))}</div>
          <div class="sub"><span>${esc(x.r.beverage.name_ko)}</span> · <span>궁합</span> ${x.r.score}</div></span>
        <div class="score est"><b>${esc(priceShort(x.it))}</b>${priceTag(x.it)}</div></button>`;
    return `${cardHTML({ it: m.it, r: m.r, eb: "오늘은 이 한 병", id: m.it.id, next: p.count > 1 })}
      ${p.bands.length ? `<div class="section-title">가격대로 고르기</div><div class="list">${p.bands.map(row).join("")}</div>` : ""}
      <p class="hint">궁합 점수는 술의 스타일로 계산해요. 같은 스타일의 병은 점수가 같아요.</p>`;
  }
  /* ── 내 셀러에서 고르기 ───────────────── */
  function drawCellar(food) {
    const { $, esc, enc, cellar } = A();
    const box = $("#pcellar"), C = cellar?.();
    if (!box || !C) return;
    const list = C.pairingList();
    if (!list.length) {
      box.innerHTML = `<a class="p-cellar-empty" href="#/cellar">🍷 셀러에 와인을 넣어 두면 ‘${esc(food.name_ko)}’에 맞는 병을 내 셀러에서 골라 드려요 ›</a>`;
      return;
    }
    box.innerHTML = `<div class="section-title">🍷 내 셀러에서 찾기 <small>보유 ${list.length}종 중</small></div><div></div>`;
    mountCellarPicks(box.lastElementChild, food, list);
  }
  // 음식 하나에 대해 보유 병을 점수 매겨 목록 HTML로 (페어링 탭·셀러 화면 공용)
  // 셀러 병별 페어링 점수 (음식 1개 기준)
  function cellarRows(food, list) {
    const fn = food.name_ko;
    const same = (l) => { const t = `${l.food || ""} ${(l.foods || []).join(" ")}`; return t && (t.includes(fn) || (l.food && fn.includes(l.food))); };
    const rows = list.map((x) => {
      const sid = (() => { try { return styleOf(x.it); } catch { return null; } })();
      const st = sid && STYLES[sid];
      if (!st) return null;
      const pr = engine.scorePairing(st, food);
      const mine = x.logs.filter((l) => l.pair && same(l));
      const good = mine.some((l) => l.pair === "good"), bad = mine.some((l) => l.pair === "bad");
      const score = Math.max(1, Math.min(99, pr.score + (good ? 8 : 0) - (bad ? 25 : 0)));
      const tr = topReason(pr.reasons, score);
      const why = bad ? "✗ 직접 마셔 보니 별로였던 조합" : good ? "✓ 내가 좋았던 조합" : tr ? `${tr.impact >= 0 ? "✓" : "✗"} ${tr.text}` : "";
      // 카드에 쓰는 값: 내 기록이 있으면 그 이유를 맨 앞에
      const mineR = bad ? { impact: -99, text: "직접 마셔 보니 별로였던 조합" } : good ? { impact: 99, text: "내가 좋았던 조합" } : null;
      const r = { beverage: st, score, reasons: mineR ? [mineR, ...pr.reasons] : pr.reasons };
      return { x, st, r, score, why, good, plus: !bad && (good || (tr?.impact ?? 0) >= 0) };
    }).filter(Boolean);
    return rows;
  }
  // 셀러 병과 연결된 음식: 열 수 있는 병(시음 적기 등, 숙성 중 제외)이 점수 55점 이상으로 어울리는 음식
  function cellarFoodPool() {
    const list = A().cellar?.()?.pairingList() || [];
    if (!list.length) return new Set();
    return new Set(DATA.foods.filter((f) => cellarRows(f, list).some((r) => r.x.st.c !== "aging" && r.score >= 70)).map((f) => f.name_ko));
  }
  // 고른 병을 카드로, 나머지는 아래 목록으로. 상세를 보고 돌아와도 고르던 병이 그대로 (CPICK)
  const CPICK = {};
  function mountCellarPicks(box, food, list) {
    const { esc, enc, go } = A(), fn = food.name_ko, P = cellarPicks(food, list), S = P.show;
    const draw = () => {
      const i = Math.max(0, S.findIndex((r) => r.x.id === CPICK[fn])), m = S[i];
      if (m) m.r.score = m.score;
      box.innerHTML = `${m ? cardHTML({ it: m.x.it, r: m.r, name: m.x.name, vintage: m.x.vintage, eb: "내 셀러에서는 이 한 병", id: m.x.id, next: S.length > 1 }) : ""}
        ${S.length > 1 ? `<div class="section-title">내 셀러에서 고르기</div>` : ""}${P.html(m)}`;
      if (!m) return;
      const pick = (id) => { CPICK[fn] = id; draw(); toCard(box); };
      box.querySelector(".pk-main").onclick = () => go(`#/cellar/${enc(m.x.id)}?f=${enc(fn)}`);
      box.querySelector("[data-share]").onclick = () => share(m.x.it, fn, [m.x.name, m.x.vintage].filter(Boolean).join(" "));
      box.querySelector("[data-next]")?.addEventListener("click", () => pick(S[(i + 1) % S.length].x.id));
      box.querySelectorAll("[data-cid]").forEach((el) => (el.onclick = () => pick(el.dataset.cid)));
    };
    draw();
  }
  function cellarPicks(food, list) {
    const { esc } = A();
    const fn = food.name_ko;
    const same = (l) => { const t = `${l.food || ""} ${(l.foods || []).join(" ")}`; return t && (t.includes(fn) || (l.food && fn.includes(l.food))); };
    const rows = cellarRows(food, list);
    const urgency = { late: 0, ready: 1, past: 2, any: 3, aging: 9 };
    const open = rows.filter((r) => r.x.st.c !== "aging").sort((a, b) => b.score - a.score || urgency[a.x.st.c] - urgency[b.x.st.c]);
    // 1등 제한(검색 결과와 같은 규칙): 고슈는 언제나, 소흥주는 중국 음식이 아니면 최고 2등까지 — 내가 좋았다고 기록한 조합은 예외
    const capped = (r) => !r.good && (r.st.id === "sake_koshu" || (r.st.id === "huangjiu" && food.cuisine !== "중식"));
    const lead = open.findIndex((r) => !capped(r));
    if (lead > 0) { const [t] = open.splice(lead, 1); open.unshift(t); for (const r of open.slice(1, lead + 1)) r.score = Math.min(r.score, t.score); }
    const aging = rows.filter((r) => r.x.st.c === "aging" && r.score >= 70).length;
    const top = open.filter((r) => r.score >= 55).slice(0, 5);
    const show = top.length ? top : open.slice(0, 2);
    const row = (r, cur) => `<button type="button" class="item p-row pk-row" data-cid="${esc(r.x.id)}"${r === cur ? ` aria-current="true"` : ""}>
        <span class="dot cat-${esc(r.x.it.cat || "wine")}">${window.bottle(r.x.it.cat || "wine")}${A().labelThumb(r.x.it)}</span>
        <span class="meta"><div class="name">${esc(r.x.name)}${r.x.vintage ? ` <b class="vin">${esc(r.x.vintage)}</b>` : ""}</div>
          <div class="sub"><span class="cst ${r.x.st.c}">${esc(r.x.st.t)}</span>${r.x.win !== r.x.st.t ? " " + esc(r.x.win) : ""}${r.x.loc ? ` · ${esc(r.x.loc)}` : ""} · ${r.x.qty}병</div>
          ${r.why ? `<div class="sub p-why ${r.plus ? "plus" : "minus"}">${esc(r.why)}</div>` : ""}</span>
        <span class="p-score ${scoreClass(r.score)}"><b>${r.score}</b>점</span></button>`;
    const note = !show.length ? `<p class="hint">지금 열 수 있는 병이 없어요.</p>` : top.length ? "" : `<p class="hint">셀러에 ${esc(fn)}와(과) 잘 맞는 병이 없어 그나마 나은 병을 보여 드려요.</p>`;
    return { show, html: (cur) => `${show.length > 1 ? `<div class="list">${show.map((r) => row(r, cur)).join("")}</div>` : ""}${note}
      ${aging ? `<p class="hint">숙성 중인 병 ${aging}종도 잘 맞지만 아직 이르러 뺐어요.</p>` : ""}` };
  }
  // 셀러 화면 '페어링 검색': 단어 → 음식(등록 음식 우선, 없으면 이름으로 추정) → 보유 병 추천
  function cellarSearch(q) {
    const known = engine.findFood(q), food = known || engine.parseFood(q);
    const list = A().cellar?.()?.pairingList() || [];
    return { food, known: !!known, mount: (el) => { if (list.length) mountCellarPicks(el, food, list); } };
  }
  function styleRow(r, rank, foodName, co) {
    const { esc, enc } = A();
    const b = r.beverage, n = productsOf(b.id).length, why = topReason(r.reasons, r.score);
    return `<a class="item p-row" href="#/style/${enc(b.id)}?f=${enc(foodName)}">
      <span class="dot cat-${catOf(b)}">${window.bottle(catOf(b))}${A().labelThumb({ cat: catOf(b), ko: b.name_ko, en: b.name_en })}</span>
      <span class="meta"><div class="name"><span class="p-rank">${rank}</span>${esc(b.name_ko)}${co ? `<span class="p-co">${A().t ? A().t("공동 1등") : "공동 1등"}</span>` : ""}</div>
        <div class="sub">${esc(TYPE_LABEL[b.type])} · ${esc(b.category)} · ${b.abv}%${n ? ` · 수록 ${n}종` : ""}</div>
        ${why ? `<div class="sub p-why ${why.impact >= 0 ? "plus" : "minus"}">${why.impact >= 0 ? "✓" : "✗"} ${esc(why.text)}</div>` : ""}</span>
      <span class="p-score ${scoreClass(r.score)}"><b>${r.score}</b>점</span></a>`;
  }

  /* ── 스타일 상세: 설명 + 궁합 + 실제 제품 ───────────────── */
  function renderStyle(id) {
    const { setChrome, view, esc, enc, $, pagedList } = A();
    const b = STYLES[id];
    if (!b) { setChrome("pair", null, true); view.innerHTML = `<div class="empty">스타일을 찾을 수 없습니다.</div>`; return; }
    const foodName = queryParam("f");
    const food = foodName ? engine.findFood(foodName) || engine.parseFood(foodName) : null;
    const pr = food ? engine.scorePairing(b, food) : null;
    const items = productsOf(id);
    setChrome("pair", esc(b.name_ko), true);
    const axes = AXES.filter(([k]) => (k === "tannin" ? b.type === "wine" : k === "oak" ? ["wine", "whisky", "brandy"].includes(b.type) : true));
    const fold = (title, body, id = "") => `<details class="panel fold"${id ? ` id="${id}"` : ""}${id === "sfold" && food ? " open" : ""}><summary><h3>${title}</h3></summary>${body}</details>`;
    const SORTS = { name: "가나다순", priceHigh: "가격 높은순", priceLow: "가격 낮은순" };
    let sort = A().store.get("styleSort", "name"); if (!SORTS[sort]) sort = "name";
    const stats = [["도수", `${b.abv}%`], pr && ["궁합", `${pr.score}점`], ["수록 제품", `${items.length}종`]].filter(Boolean);
    view.innerHTML = `
      <section class="hero cat-${catOf(b)} hero2">
        <div class="h2-top"><span class="h2-tag">${esc(TYPE_LABEL[b.type])} · ${esc(b.category)}</span><span class="h2-idx">01 / STYLE</span></div>
        <div class="h2-main"><div class="h2-txt"><h2>${esc(b.name_ko)}</h2><p class="names">${esc(b.name_en)}</p></div>
          <div class="h2-thumb h2-glyph">${window.bottle(catOf(b))}</div></div>
        <div class="stats" style="grid-template-columns:repeat(${stats.length},1fr)">${stats.map(([k, v]) => `<div class="stat"><small>${k}</small><b>${esc(v)}</b></div>`).join("")}</div>
      </section>
      <div id="scard"></div>
      ${fold("스타일 소개", `<p>${esc(b.summary)}</p>
        <dl class="kv"><dt>대표 산지</dt><dd>${esc(b.regions.join(", "))}</dd><dt>마시는 법</dt><dd>${esc(b.serving_temp)}</dd></dl>`)}
      ${pr ? fold(`${esc(food.name_ko)}와의 궁합 <span class="p-score inline ${scoreClass(pr.score)}"><b>${pr.score}</b>점</span>`, `${reasonsHtml(pr.reasons, 4)}
        ${pr.principles ? `<div class="p-prin"><div class="p-prin-h">페어링 7원칙 점수 <small>원칙별 배점 합계 100</small></div>${pr.principles.map((x) => `<div class="p-pr ${x.score / x.max >= 0.8 ? "good" : x.score / x.max < 0.45 ? "bad" : ""}">
          <div class="p-pr-top"><b>${esc(x.label)}</b><span>${Math.round(x.score)} / ${x.max}</span></div>
          <i><em style="width:${Math.round((x.score / x.max) * 100)}%"></em></i><small>${esc(x.text)}</small></div>`).join("")}</div>` : ""}`) : ""}
      ${fold(`맛 프로파일 <small class="p-muted">0~5</small>`, `<div class="p-bars cat-text-${catOf(b)}">${axes.map(([k, l]) => `<div class="p-bar"><span>${l}</span><i><em style="width:${(b.profile[k] / 5) * 100}%"></em></i><span>${b.profile[k].toFixed(1)}</span></div>`).join("")}</div>`)}
      ${fold(`이 스타일의 술 <small class="p-muted">${items.length ? `수록 ${items.length}종` : "수록 제품 없음"}</small>`, items.length
        ? `<div class="chips" id="sSort" style="padding:0 0 8px">${Object.entries(SORTS).map(([k, v]) => `<button class="chip ${sort === k ? "active" : ""}" data-s="${k}">${v}</button>`).join("")}</div><div id="sprod"></div>`
        : `<p class="hint">대표 제품: ${esc(b.bottles.join(", "))}</p>`, "sfold")}`;
    if (!items.length) return;
    // 음식을 고르고 왔으면 여기서도 '한 병' 카드 — 아래 목록에서 누른 술이 카드로 올라온다
    const sBox = $("#scard"), pool = pickPool(id);
    let cur = pr ? items.find((x) => x.id === queryParam("b")) || pool[dayNo() % Math.min(3, pool.length || 1)]?.it || items[0] : null;
    const mark = () => $("#sprod").querySelectorAll(".item[data-id]").forEach((x) => (x.dataset.id === cur?.id ? x.setAttribute("aria-current", "true") : x.removeAttribute("aria-current")));
    const drawCard = () => {
      if (!cur) return;
      const n = Math.min(10, pool.length);
      sBox.innerHTML = cardHTML({ it: cur, r: { beverage: b, ...pr }, eb: "이 스타일에서는 이 한 병", id: cur.id, next: n > 1 });
      A().bindItems(sBox, foodName);
      sBox.querySelector("[data-share]").onclick = () => share(cur, foodName);
      sBox.querySelector("[data-next]")?.addEventListener("click", () => { const i = pool.slice(0, n).findIndex((x) => x.it.id === cur.id); choose(pool[(i + 1) % n].it.id, false); });
    };
    const choose = (pid, move = true) => {
      cur = items.find((x) => x.id === pid); drawCard(); mark();
      history.replaceState(history.state, "", `#/style/${enc(id)}?f=${enc(foodName)}&b=${enc(pid)}`);
      if (move) toCard(sBox);
    };
    drawCard();
    // 이 스타일의 술: 가나다순 / 가격 높은순 / 가격 낮은순 (가격 없는 술은 맨 뒤)
    const draw = () => {
      const usd = (x) => A().refUSD(x) || 0, ko = (x) => x.ko || x.en || "";
      const list = [...items].sort(sort === "priceHigh" ? (x, y) => usd(y) - usd(x) || ko(x).localeCompare(ko(y), "ko")
        : sort === "priceLow" ? (x, y) => (usd(x) || 1e12) - (usd(y) || 1e12) || ko(x).localeCompare(ko(y), "ko")
        : (x, y) => ko(x).localeCompare(ko(y), "ko"));
      $("#sprod").innerHTML = ""; pagedList($("#sprod"), list, 20, { price: sort !== "name", food: foodName, onPick: pr ? choose : null, after: mark });
    };
    draw();
    $("#sSort").onclick = (e) => { const t = e.target.closest("[data-s]"); if (!t) return; sort = t.dataset.s; A().store.set("styleSort", sort);
      $("#sSort").querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === t)); draw(); };
  }

  /* ── 제품 상세 '페어링' 탭 위에 붙는 추천 음식 ───────────────── */
  function foodsPanel(it) {
    const id = styleOf(it);
    const b = id && STYLES[id];
    if (!b) return "";
    const { esc, enc } = A();
    const now = pairInfo(it, queryParam("f"))?.food, top = topFoods(it, 6), known = !it.web && it.id;
    const href = (f) => (known ? `#/item/${enc(it.id)}/overview?f=${enc(f)}` : `#/style/${enc(b.id)}?f=${enc(f)}`);
    return `<div class="panel">
      <h3>어울리는 음식 <small class="p-muted">오늘술상 점수</small></h3>
      <p class="p-muted" style="font-size:13px">이 술은 <a href="#/style/${enc(b.id)}${now ? `?f=${enc(now)}` : ""}">${esc(b.name_ko)}</a> 스타일로 계산했어요.</p>
      <div class="p-foods">${top.map((x) => `<a class="p-food" href="${href(x.f.name_ko)}"${x.f.name_ko === now ? ` aria-current="true"` : ""}>
        <span class="p-score ${scoreClass(x.score)}"><b>${x.score}</b>점</span>
        <span class="meta"><b>${esc(x.f.name_ko)}</b>${((w) => (w ? `<small>${w.impact >= 0 ? "✓" : "✗"} ${esc(w.text)}</small>` : ""))(topReason(x.reasons, x.score))}</span></a>`).join("")}</div>
      <a class="btn ghost block" style="margin-top:10px;display:block;text-align:center;text-decoration:none" href="#/pair">다른 음식으로 찾아보기</a>
    </div>`;
  }

  window.Pairing = { share, contextCard, pickBottles, renderPair, renderStyle, foodsPanel, styleOf, engine, cellarSearch, catPickerHTML, wireCatBubbles, cellarFoodPool, data: DATA, cuisines: CUISINES };
})();
