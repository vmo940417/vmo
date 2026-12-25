/* 술이 먼저야 — 나의 와인셀러
 * 보유(병) · 시음 적기 · 오늘 뭘 열까(음식 → 보유 와인) · 시음 기록 · 백업
 * 데이터는 이 기기 localStorage("sulsajeon.cellar")에만 저장된다. */
export function setupCellar(ctx) {
  const { store, $, view, esc, enc, toast, go, setChrome, bottle, CATS, findById, search, usdOf, refUSD, krwBand, usdBand, KR, fmtUSDv, fxRate, shrink, cse, cseOn } = ctx;
  const KEY = "cellar";
  const load = () => { const c = store.get(KEY, null) || {}; return { bottles: c.bottles || [], log: c.log || [] }; };
  let C = load();
  const save = () => { try { localStorage.setItem("sulsajeon." + KEY, JSON.stringify(C)); return true; } catch { toast("저장 공간이 부족해요 — 라벨 사진을 줄이거나 백업 후 정리해 주세요"); return false; } };
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const YEAR = () => new Date().getFullYear();
  const today = () => new Date().toISOString().slice(0, 10);
  const itemOf = (b) => (b.itemId && findById(b.itemId)) || null;
  // v276: 외국어 화면에서는 직접 붙인 한글 이름 대신 그 언어의 술 이름을 보여 준다 (수록된 술일 때)
  const nameOf = (b) => {
    const it = itemOf(b), L = window.SulApp?.LANG;
    if (b.name && !(it && L && L !== "ko" && /[가-힣]/.test(b.name))) return b.name;
    return (it && window.SulApp?.nameOf ? window.SulApp.nameOf(it) : it?.ko || it?.en) || b.name || "이름 없는 와인";
  };
  const catOf = (b) => itemOf(b)?.cat || b.cat || "wine";
  const active = () => C.bottles.filter((b) => b.qty > 0);
  const won = (n) => "₩" + Math.round(n).toLocaleString("ko-KR");
  const toUSD = (v, cur) => { const r = fxRate(cur || "USD"); return v && r ? v / r : null; };

  /* ───────── 와인서쳐 시세 ───────── */
  const wsName = (b) => itemOf(b)?.en || b.name || "";
  const wsUrl = (b) => {
    const slug = wsName(b).normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\([^)]*\)/g, " ").replace(/[^a-z0-9가-힣]+/g, "+").replace(/^\++|\++$/g, "");
    return `https://www.wine-searcher.com/find/${slug}${b.vintage ? "/" + b.vintage : ""}`;
  };
  const SYMCUR = { "$": "USD", "US$": "USD", "₩": "KRW", "€": "EUR", "£": "GBP", "¥": "JPY", "HK$": "HKD", "A$": "AUD", "S$": "SGD" };
  // 구글 검색 결과의 와인서쳐 요약에서 평균가(세전, 750ml) 추출
  function wsParse(items, b) {
    for (const x of items) {
      if (!/wine-searcher\.com/.test(x.link || "")) continue;
      if (b.vintage && /\/\d{4}(?:$|[/?#])/.test(x.link) && !x.link.includes("/" + b.vintage)) continue;
      const t = `${x.title || ""} ${x.snippet || ""}`;
      const m = t.match(/(?:avg\.?|average)\s*price[^$₩€£¥\d]{0,30}(US\$|HK\$|A\$|S\$|[$₩€£¥])\s?([\d,]+(?:\.\d+)?)/i)
        || t.match(/(US\$|HK\$|A\$|S\$|[$₩€£¥])\s?([\d,]+(?:\.\d+)?)\s*(?:\/\s*750ml|avg|average)/i);
      const off = x.pagemap?.offer?.[0] || x.pagemap?.aggregateoffer?.[0];
      const cur = m ? SYMCUR[m[1].toUpperCase()] || "USD" : off?.pricecurrency;
      const val = m ? +m[2].replace(/,/g, "") : +(off?.price || off?.lowprice || 0);
      const usd = val ? toUSD(val, cur) : null;
      if (usd && usd > 3) return { usd: Math.round(usd * 100) / 100, at: today(), url: x.link };
    }
    return null;
  }
  async function wsFetch(b) {
    const items = await cse(`site:wine-searcher.com "${wsName(b).replace(/"/g, "")}"${b.vintage ? " " + b.vintage : ""} price`);
    return wsParse(items, b);
  }
  const wsVal = (b) => b.ws?.usd || null;

  /* ───────── 시음 적기 추정 ───────── */
  const RE = {
    spark: /champagne|샴페인|스파클링|sparkling|cava|까바|prosecco|프로세코|crémant|cremant|크레망|spumante|franciacorta|sekt/i,
    sweet: /아이스바인|eiswein|sauternes|소테른|barsac|tokaj|토카이|ice ?wine|아이스 ?와인|beerenauslese|trockenbeeren|yquem|이켐|vin santo/i,
    port: /\bport\b|porto|포트 와인|vintage port|madeira|마데이라/i,
    rose: /로제|rosé|\brose\b|rosado|rosato/i,
    nouveau: /nouveau|누보/i,
    white: /화이트|white|blanc\b|bianco|blanco|riesling|리슬링|chardonnay|샤르도네|sauvignon blanc|소비뇽 블랑|chablis|샤블리|sancerre|상세르|pouilly|meursault|뫼르소|montrachet|몽라셰|gewurz|게뷔르츠|moscato|모스카토|pinot gri|피노 그리|albariño|알바리뇨|grüner|vermentino|viognier|비오니에|chenin|슈냉|semillon|세미용/i,
    long: /\bkai\b|에라주리즈 카이|purple angel|퍼플 엔젤|almaviva|알마비바|don melchor|돈 멜초|\bsena\b|세냐|오렌지|skin.?contact|스킨 컨택트|vitovska|비토브스카|크뤼 클라세|cru class[eé]|pessac|페삭|1er cru|premier cru|프리미에 크뤼|프르미에 크뤼|flaccianello|플라치아넬로|플라차넬로|fontodi|폰토디|tignanello|티냐넬로|solaia|솔라이아|masseto|마세토|barolo|바롤로|barbaresco|바르바레스코|brunello|브루넬로|hermitage|에르미타주|grand cru|그랑 ?크뤼|grange|그랜지|vega sicilia|베가 시실리아|unico|côte[- ]r[oô]tie|코트 로티|amarone|아마로네|pauillac|포이악|margaux|마고|saint[- ]julien|생 ?쥘리앙|saint[- ]est[eè]phe|pomerol|포므롤|petrus|페트뤼스|ch[aâ]teauneuf|샤토뇌프|romanée|로마네|musigny|chambertin|샹베르탱|sassicaia|사시카이아|ornellaia|오르넬라이아|opus one|오퍼스 원|screaming eagle|harlan|할란|penfolds|펜폴즈/i,
  };
  // 보르도 레드: 1등급급 → 2·3등급급 → 4·5등급·세컨드 와인 → 일반 순으로 구간을 정하고, 우안(메를로)은 조금 일찍, 좋은 해는 늦게·길게
  const BDX_AREA = /보르도|bordeaux|메독|médoc|medoc|포므롤|pomerol|생테밀리옹|생떼밀리옹|saint[- ]émilion|saint-emilion|그라브|graves|페삭|pessac|마고|margaux|포이약|pauillac|생쥘리앙|saint[- ]julien|생에스테프|saint[- ]est[eè]phe|프롱삭|fronsac|코트 드 부르|côtes de bourg|카스티용|castillon/i;
  const BDX_T1 = /라피트|lafite|라투르|\blatour\b|château latour|샤또 라투르|샤또 마고|château margaux|chateau margaux|오 ?브리옹|haut-brion|무통 로칠드|mouton[- ]rothschild|오존|ausone|슈발 블랑|cheval blanc|페트뤼스|pétrus|petrus|르 팽|le pin|라플뢰르|lafleur/i;
  const BDX_SECOND = /세컨드 와인|second wine|카뤼아드|carruades|파비용 루즈|pavillon rouge|레 포르 드 라투르|les forts de latour|쁘띠 무통|petit mouton|클라랑스|clarence|바앙|bahans|샤펠 도존|chapelle d.ausone|르 프티 슈발|petit cheval|레 자모뢰르|le petit lion|프티 리옹|alter ego|알테르 에고|아모뢰|amiral|리브르|l.eglise-clinet/i;
  const BDX_T3 = /지스쿠르|giscours|파프 클레망|pape cl[ée]ment|탈보|talbot|슈발리에|chevalier|퐁테 ?카네|pontet[- ]canet/i;
  const BDX_T2 = /레오빌|léoville|leoville|피숑|pichon|코스 데스투르넬|cos d.estournel|뒤크루|ducru|몽로즈|montrose|팔메|palmer|칼롱|calon|그뤼오|gruaud|로장|rauzan|랭슈 ?바주|lynch|브란 ?캉트냑|brane|트로타누아|trotanoy|콩세이앙트|conseillante|클리네|clinet|세르탕|certan|레방질|l.évangile|evangile|라 미션|la mission|앙젤뤼스|angélus|angelus|파비|pavie|라 가펠리에르|la gaffelière|클로 푸르테|clos fourtet|보세주|beau-séjour|벨레르|belair|라 몽도트|la mondotte|트롱 ?롱드|troplong|라 콩세이앙트/i;
  const BDX_GOOD = new Set([1982, 1989, 1990, 1995, 1996, 2000, 2005, 2009, 2010, 2015, 2016, 2018, 2019, 2020, 2022]);
  const BDX_WEAK = new Set([1984, 1987, 1991, 1992, 1993, 1994, 1997, 1999, 2002, 2006, 2007, 2008, 2011, 2012, 2013, 2014, 2017, 2021]);
  function bordeauxWindow(t, it, usd, vint) {
    const style = String(it?.style || "");
    if (!/^(레드|red)/i.test(style) && it) return null;                  // 레드만 (화이트·스위트는 따로 처리)
    const area = BDX_AREA.test(`${style} ${it?.region || ""}`) || (!it && BDX_AREA.test(t));
    const named = BDX_T1.test(t) || BDX_T2.test(t) || BDX_T3.test(t);
    if (!area) return null;                                              // 부르고뉴 ‘루이 라투르’ 같은 동명 오인 방지: 보르도 산지일 때만
    if (/보르도 블렌드|나파|napa|블렌드/.test(style) && !named && !/보르도 그랑|그랑 크뤼|메독|포므롤|생테밀리옹/.test(style)) return null;
    const grade = (style.match(/(\d)\s*등급/) || [])[1];
    const right = /포므롤|pomerol|생테밀리옹|생떼밀리옹|saint[- ]émilion|saint-emilion|프롱삭|fronsac|카스티용|castillon|\bA\s*등급|\bB\s*등급/i.test(`${style} ${t}`) || /슈발 블랑|cheval blanc|페트뤼스|pétrus|petrus|르 팽|le pin|라플뢰르|ausone|오존|앙젤뤼스|angelus|angélus|파비|pavie/i.test(t);
    let s, e, why;
    if (BDX_SECOND.test(`${style} ${t}`)) { [s, e] = [7, 25]; why = "보르도 세컨드 와인 — 1등급급보다 일찍 열림"; }
    else if (BDX_T3.test(t) && !BDX_T2.test(t) && !BDX_T1.test(t)) { [s, e] = [7, 25]; why = "보르도 3·4·5등급·크뤼 클라세"; }
    else if (BDX_T1.test(t) || grade === "1" || /A\s*등급/.test(style)) { [s, e] = [15, 50]; why = "보르도 1등급급 — 어릴 때 닫혀 있고 매우 오래 감"; }
    else if (BDX_T2.test(t) || grade === "2" || grade === "3" || /B\s*등급/.test(style)) { [s, e] = [10, 35]; why = "보르도 2·3등급급 — 중장기 숙성형"; }
    else if (grade === "4" || grade === "5" || /크뤼 클라세|cru class[eé]/i.test(style)) { [s, e] = [7, 25]; why = "보르도 4·5등급·크뤼 클라세"; }
    else if (/포므롤|pomerol/i.test(style)) { [s, e] = [8, 30]; why = "포므롤 — 메를로 중심이라 일찍 열리고 오래 감"; }
    else if (/생테밀리옹|생떼밀리옹|saint[- ]émilion/i.test(style)) { [s, e] = [5, 18]; why = "생테밀리옹 그랑 크뤼"; }
    else if (/메독|médoc|그라브|graves|페삭|pessac|마고|포이약|생쥘리앙/i.test(style)) { [s, e] = [6, 22]; why = "메독·그라브 — 카베르네 중심 중장기 숙성"; }
    else if (/코트|côtes|프롱삭|카스티용|보르도$|^레드 · 보르도 *$/i.test(style)) { [s, e] = [2, 9]; why = "보르도 일반 급(코트·수페리외르) — 비교적 일찍"; }
    else return null;
    if (right && s > 4 && !/1등급|A\s*등급/.test(style) && !BDX_T1.test(t)) { s = Math.max(4, s - 2); why += " · 우안(메를로) 중심이라 시작을 조금 앞당김"; }
    if (BDX_GOOD.has(vint)) { s += 2; e += 5; why += ` · ${vint} 좋은 작황 보정`; }
    else if (BDX_WEAK.has(vint)) { s = Math.max(1, s - 2); e = Math.max(s + 4, e - 5); why += ` · ${vint} 약한 작황 보정`; }
    return { s, e, why };
  }
  // [시작, 끝] = 빈티지 + 년수. 근거: 가격대(품질 등급 대용) × 와인 유형 × 장기 숙성형 산지·생산자
  function estimateWindow(b) {
    const it = itemOf(b), cat = catOf(b);
    const buyY = +(b.buyDate || today()).slice(0, 4);
    // 사용자가 직접 입력한 시음 시기가 있으면 그대로 쓴다 (비우면 자동 추정)
    const mf = +String(b.winFrom || "").slice(0, 4) || null, mt = +String(b.winTo || "").slice(0, 4) || null;
    if (mf || mt) return { from: mf, to: mt, why: "직접 입력한 시음 시기", manual: true };
    const t = `${it?.en || ""} ${it?.ko || ""} ${it?.style || ""} ${it?.region || ""} ${b.name || ""}`;
    // 한국술 중 소주·증류주, 사케 중 쇼추·우메슈·진은 증류주처럼 '언제든'
    if ((cat === "makgeolli" && /소주|soju|증류|화요|문배|안동|일품|이강|감홍로|고량|보드카|\d{2}도|4[0-9]%|2[5-9]%|3[0-9]%/i.test(t)) ||
        (cat === "sake" && /쇼추|shochu|焼酎|고구마 소주|보리 소주|우메슈|梅酒|리큐어|\bgin\b|재패니즈 진/i.test(t)))
      return { from: null, to: null, why: "증류주는 병 숙성이 거의 없어 언제든 (개봉 후 1~2년 내 권장)" };
    if (cat === "makgeolli" && /약주|청주|법주|소곡주|과실|복분자|매실|와인|사이다/.test(t)) return { from: buyY, to: buyY + 2, why: "약주·과실주 — 구매 후 1~2년 이내 권장" };
    if (cat === "sake" && /숙성주|熟成|古酒|고슈/.test(t)) return { from: buyY, to: buyY + 5, why: "숙성주(古酒) — 병 숙성이 완만해 구매 후 5년 내 권장" };
    if (cat === "sake") return { from: buyY, to: buyY + 2, why: "사케는 신선할 때 — 냉장 보관 기준 구매 후 1~2년 이내" };
    if (cat === "beer" || cat === "makgeolli") return { from: buyY, to: buyY + 1, why: "신선할 때 마시는 술 — 구매 후 1년 이내" };
    if (cat !== "wine") return { from: null, to: null, why: "증류주는 병 숙성이 거의 없어 언제든 (개봉 후 1~2년 내 권장)" };
    if (RE.nouveau.test(t)) return { from: buyY, to: buyY + 1, why: "누보 — 출시 직후" };
    const usd = wsVal(b) || (it && usdOf(it)) || 30;
    // 색·유형은 DB 스타일의 첫 단어(레드·화이트·로제·스파클링·스위트·주정강화)를 우선하고, 없으면 이름으로 추정
    const head = String(it?.style || "").split("·")[0];
    const color = /레드|red/i.test(head) ? "red" : /화이트|white/i.test(head) ? "white" : /로제|rosé/i.test(head) ? "rose" : /스파클링|sparkling/i.test(head) ? "spark" : /스위트|sweet/i.test(head) ? "sweet" : /주정강화|fortified/i.test(head) ? "fort" : "";
    const is = (k, re) => (color ? color === k : re.test(t));
    const isWhite = color ? color === "white" : RE.white.test(t) && !/cheval blanc|슈발 ?블랑/i.test(t);
    // 가격대별 기본 구간: 레드는 장기 숙성을 반영해 넉넉하게, 화이트(wb)는 기존 기준
    const wb = usd >= 400 ? [8, 30] : usd >= 150 ? [6, 22] : usd >= 60 ? [4, 14] : usd >= 30 ? [2, 8] : usd >= 15 ? [1, 5] : [0, 3];
    let [s, e] = usd >= 1000 ? [12, 50] : usd >= 400 ? [10, 35] : usd >= 150 ? [7, 24] : usd >= 60 ? [4, 16] : usd >= 30 ? [2, 10] : usd >= 15 ? [1, 6] : [0, 4];
    let why = `가격대($${Math.round(usd)}) 기준`;
    if (is("fort", RE.port)) {
      if (/madeira|마데이라|말름지|세르시알|버델류|부알|malmsey|sercial|verdelho|bual/i.test(t)) { [s, e] = [0, 60]; why = "마데이라 — 산화 숙성이라 병 안에서 거의 변하지 않아 언제든"; }
      else if (/vintage port|빈티지 포트/i.test(t) && !/late bottled|lbv/i.test(t)) { [s, e] = [15, 50]; why = "빈티지 포트 — 장기 숙성형"; }
      else if (/colheita|콜레이타/i.test(t)) { [s, e] = [0, 40]; why = "콜레이타 토니 — 출시 때 이미 숙성 완료"; }
      else if (/fino|manzanilla|피노 셰리|만자니야/i.test(t)) { [s, e] = [0, 2]; why = "피노·만자니야 셰리 — 신선할 때"; }
      else if (/tawny|토니|ruby|루비|lbv|late bottled|reserve|리저브|sherry|셰리|oloroso|amontillado|올로로소|아몬티야도|pedro|페드로/i.test(t)) { [s, e] = [0, 15]; why = "토니·루비·LBV·셰리 — 출시 때 바로 마시도록 숙성 완료"; }
      else { [s, e] = usd >= 50 ? [8, 40] : [0, 15]; why = "주정강화 — 장기 숙성형"; }
    } else if (is("sweet", RE.sweet)) {
      if (/asti|아스티|moscato|모스카토|lambrusco|람브루스코/i.test(t)) { [s, e] = [0, 3]; why = "모스카토 다스티 — 신선한 향이 장점이라 2~3년 내"; }
      else {
        [s, e] = usd >= 80 ? [8, 45] : usd >= 40 ? [5, 30] : usd >= 20 ? [3, 12] : [1, 6];
        why = usd >= 40 ? "귀부·아이스 스위트 — 장기 숙성형" : "스위트 — 가격대가 낮아 비교적 일찍";
        if (/sauternes|소테른|tokaj|토카이|eiswein|아이스바인|beerenauslese|trockenbeeren/i.test(t)) { s = Math.max(s, 3); e = Math.max(e, 15); }   // 귀부·아이스는 싸도 10년 이상
        if (+b.size && +b.size <= 500) e = Math.max(s + 3, Math.round(e * 0.7));   // 하프 병은 숙성이 빠르다
      }
    }
    else if (is("spark", RE.spark)) {
      if (/prosecco|프로세코|asti|아스티|moscato|모스카토|lambrusco|람브루스코/i.test(t)) { [s, e] = [0, 3]; why = "프로세코·아스티 — 신선한 과실이 장점이라 2~3년 내"; }
      else { [s, e] = b.vintage ? (usd >= 100 ? [6, 25] : usd >= 40 ? [3, 12] : [1, 6]) : (usd >= 100 ? [0, 8] : usd >= 40 ? [0, 5] : [0, 3]); why = b.vintage ? "빈티지 샴페인·스파클링" : usd >= 100 ? "프레스티지 논빈티지 — 구매 후 3년 안팎, 더 두어도 좋음" : "논빈티지 스파클링 — 구매 후 2~3년"; }
    }
    else if (is("rose", RE.rose)) { [s, e] = [0, 2]; why = "로제 — 어릴 때"; }
    else if (isWhite) {
      if (/auslese|아우스레제/i.test(t)) { [s, e] = [6, 35]; why = "리슬링 아우스레제 — 산미와 당도로 장기 숙성"; }
      else if (/spätlese|spatlese|슈페트레제/i.test(t)) { [s, e] = [4, 25]; why = "리슬링 슈페트레제 — 장기 숙성형"; }
      else if (/kabinett|카비네트/i.test(t)) { [s, e] = [3, 18]; why = "리슬링 카비네트 — 가벼워도 10년 이상 숙성"; }
      else if (/grand cru|그랑 ?크뤼/i.test(t)) { [s, e] = [5, 22]; why = "화이트 그랑 크뤼 — 장기 숙성형"; }
      else if (/1er cru|premier cru|프리미에 크뤼|프르미에 크뤼/i.test(t)) { [s, e] = [3, 12]; why = "화이트 프리미에 크뤼"; }
      else {
        const longW = RE.long.test(t) || usd >= 80 || (/riesling|리슬링/i.test(t) && usd >= 40);
        [s, e] = longW ? [Math.max(2, Math.round(wb[0] * 0.6)), Math.max(10, Math.round(wb[1] * 0.7))] : [Math.round(wb[0] * 0.4), Math.max(4, Math.round(wb[1] * 0.6))];
        if (/riesling|리슬링/i.test(t)) e = Math.max(e, 10);   // 리슬링은 산미 덕에 보통 10년은 간다
        why = longW ? "장기 숙성형 화이트" : /riesling|리슬링/i.test(t) ? "리슬링 — 산미 덕에 비교적 오래" : "화이트 — 과실이 살아 있을 때";
      }
    } else {
      // 레드: 산지·등급은 가격과 별개로 숙성 구간이 정해져 있다 (싼 바롤로도 어릴 땐 닫혀 있음)
      const R = [
        [/crozes|크로즈/i, [2, 9], "크로즈 에르미타주 — 비교적 일찍 즐기는 북부 론"],
        [/barolo|바롤로|barbaresco|바르바레스코/i, usd >= 80 ? [10, 35] : [7, 22], "바롤로·바르바레스코 — 네비올로는 타닌이 강해 오래 숙성"],
        [/brunello|브루넬로/i, usd >= 80 ? [10, 35] : [6, 22], "브루넬로 — 산지오베제 장기 숙성형"],
        [/amarone|아마로네/i, [6, 22], "아마로네 — 건조 포도 와인, 장기 숙성형"],
        [/hermitage|에르미타주|côte[- ]r[oô]tie|코트 로티/i, usd >= 80 ? [10, 35] : [6, 22], "북부 론 시라 — 장기 숙성형"],
        [/ch[aâ]teauneuf|샤토뇌프|샤또네프|샤토네프|샤또뇌프/i, [4, 16], "샤토뇌프 뒤 파프 — 중장기 숙성"],
        [/gran reserva|그란 레세르바/i, [8, 25], "그란 레세르바 — 오크·병 숙성을 거쳐 출시, 장기 보관 가능"],
        [/(rioja|리오하|ribera|리베라|chianti|키안티).*(reserva|레세르바|riserva|리제르바)|(reserva|레세르바|riserva|리제르바).*(rioja|리오하|ribera|리베라|chianti|키안티)/i, [4, 14], "레세르바·리제르바 — 중기 숙성형"],
        [/크리안자|crianza/i, [2, 7], "크리안자 — 출시 후 몇 년 내"],
        [/chianti classico|키안티 클라시코/i, [2, 8], "키안티 클라시코 — 출시 후 몇 년 내"],
        [/grand cru|그랑 ?크뤼/i, [10, 35], "그랑 크뤼 — 장기 숙성형"],
        [/1er cru|premier cru|프리미에 크뤼|프르미에 크뤼/i, usd >= 80 ? [8, 28] : [6, 20], "프리미에 크뤼 — 중장기 숙성형"],
      ];
      // ── 보르도 전용: 등급·좌우안·작황 ──
      const bdx = b.vintage ? bordeauxWindow(t, it, usd, +b.vintage) : null;
      if (bdx) return { from: +b.vintage + bdx.s, to: +b.vintage + bdx.e, why: bdx.why };
      const hit = R.find(([re]) => re.test(t));
      if (hit) { const top = /그랑 ?크뤼|grand cru|1er cru|premier cru|프리미에 크뤼|프르미에 크뤼/i.test(hit[2] + hit[0].source) && !/barolo|brunello|hermitage|amarone|crozes/i.test(hit[0].source); [s, e] = top ? [Math.max(s, hit[1][0]), Math.max(e, hit[1][1])] : hit[1]; why = hit[2]; }
      else if (RE.long.test(t)) { if (usd >= 40) { s = Math.max(s, 5); e = Math.max(e, 20); why = "장기 숙성형 산지·생산자"; } else { s = Math.max(s, 3); e = Math.max(e, 12); why = "장기 숙성형 산지(가격대는 낮음)"; } }
    }
    if (!b.vintage) return { from: buyY, to: buyY + Math.max(2, Math.round(e / 3)), why: why + " · 빈티지 미입력이라 구매일 기준" };
    return { from: +b.vintage + s, to: +b.vintage + e, why };
  }
  // 시음 적기는 저장하지 않고 조회할 때마다 계산 (빈티지·와인·구매일 기준)
  const windowOf = (b) => estimateWindow(b);
  const SA = () => window.SulApp;
  const ST = {
    aging: { t: "숙성 중", c: "aging", rank: 3 }, ready: { t: "시음 적기", c: "ready", rank: 1 },
    // '서둘러요'는 '시음 적기'로 합쳐 보여 준다 (정렬만 앞쪽)
    late: { t: "시음 적기", c: "ready", rank: 0 }, past: { t: "정점 지남", c: "past", rank: 2 }, any: { t: "언제든", c: "any", rank: 4 },
  };
  function statusOf(b) {
    const w = windowOf(b), y = YEAR();
    if (!w.from && !w.to) return ST.any;
    if (w.from && y < w.from) return ST.aging;
    if (w.to && y > w.to) return ST.past;
    if (w.to && w.to - y <= Math.max(1, Math.round(((w.to - (w.from || w.to)) || 1) * 0.2))) return ST.late;
    return ST.ready;
  }
  const winText = (w) => (w.from || w.to ? `${w.from || "~"}–${w.to || "~"}` : "언제든");

  /* ───────── 음식 → 보유 와인 ───────── */
  const FOODS = [
    ["스테이크·소고기", /스테이크|소고기|갈비|등심|안심|bbq|바비큐|불고기|붉은 ?고기|육류|비프/i],
    ["양고기", /양갈비|양고기|램/],
    ["돼지고기·삼겹살", /삼겹|목살|돼지|족발|보쌈|햄|살라미|샤퀴|하몽|프로슈토|소시지/],
    ["닭·오리", /닭|치킨|오리|가금|칠면조/],
    ["회·초밥", /(^|[\s·(])회($|[\s·)])|생선회|초밥|스시|사시미|굴|카르파초|세비체|날생선/],
    ["해산물·생선", /해산물|생선|새우|랍스터|조개|관자|게\b|게요리|연어|대구|흰살|문어|오징어|해물/],
    ["치즈", /치즈|콩테|파르미|브리|까망베르|고르곤졸라|그뤼에르|체다/],
    ["파스타·피자", /파스타|피자|리조토|라구|라자냐/],
    ["버섯·트러플", /버섯|트러플|송로/],
    ["한식", /불고기|갈비|전\b|부침|잡채|한식|나물|보쌈|찜|구이|김치|떡갈비/],
    ["매운 음식", /매운|마라|떡볶이|카레|타이|스파이시|양념/],
    ["중식", /중식|딤섬|탕수육|베이징|짜장|중국|훠궈/],
    ["디저트", /디저트|케이크|타르트|과일|초콜릿|푸아그라|블루치즈|단 음식/],
    ["튀김·가벼운 안주", /튀김|프라이|감자|견과|안주|아페리티프|핑거|카나페|샐러드/],
  ];
  function pairScore(b, fi) {
    const it = itemOf(b), re = FOODS[fi][1], p = it?.pairing || {};
    const mine = C.log.filter((l) => (l.itemId && l.itemId === b.itemId || l.bottleId === b.id) && (l.foods || []).includes(FOODS[fi][0]));
    if (mine.some((l) => l.pair === "bad")) return { s: -1, why: "직접 마셔 보니 별로였던 조합" };
    if ((p.avoid || []).some((x) => re.test(x))) return { s: -1 };
    const good = (p.good || []).filter((x) => re.test(x));
    let s = good.length * 2 + mine.filter((l) => l.pair === "good").length * 3;
    if (!s) return { s: 0 };
    return { s, why: mine.some((l) => l.pair === "good") ? "내가 좋았던 조합" + (good.length ? ` · ${good[0]}` : "") : `어울림: ${good.slice(0, 2).join(", ")}` };
  }

  /* ───────── 공통 조각 ───────── */
  const badge = (st) => `<span class="cst ${st.c}">${st.t}</span>`;
  function winBar(b) {
    const w = windowOf(b); if (!w.from && !w.to) return "";
    const y = YEAR(), lo = Math.min(+b.vintage || w.from, y) - 1, hi = Math.max(w.to, y) + 2, span = hi - lo || 1;
    const pct = (v) => ((v - lo) / span) * 100;
    return `<div class="winbar"><i class="seg" style="left:${pct(w.from)}%;width:${Math.max(2, pct(w.to + 1) - pct(w.from))}%"></i><i class="now" style="left:${pct(y + 0.5)}%"></i></div>
      <div class="winlab"><span>${lo + 1}</span><span>올해 ${y}</span><span>${hi}</span></div>`;
  }
  // v276: 산지 — 외국어 화면에서 번역이 없는 한글 산지면 나라 이름으로 대신
  const placeOf = (b) => {
    const it = itemOf(b), r = it?.region || "", L = window.SulApp?.LANG;
    if (r && L && L !== "ko" && /[가-힣]/.test(r) && window.I18N?.t && window.I18N.t(r) === r) return it.country || "";
    return r || it?.country || "";
  };
  function bottleRow(b, extra = "") {
    const st = statusOf(b), w = windowOf(b), cat = catOf(b);
    const hurry = (st === ST.late || st === ST.past) && (cat === "wine" || cat === "sake");   // v338: 서둘러 마실 술은 카드에 음영
    return `<button class="item cbtl${hurry ? " hurry" : ""}" data-b="${esc(b.id)}">
      ${b.photo ? `<img class="cthumb" src="${esc(b.photo)}" alt="" />` : `<span class="dot cat-${esc(cat)}">${bottle(cat)}</span>`}
      <span class="meta"><div class="name">${esc(nameOf(b))}${b.vintage ? ` <b class="vin">${esc(b.vintage)}</b>` : ""}</div>
        <div class="sub">${esc([b.size && b.size !== 750 ? (b.size >= 1000 ? b.size / 1000 + "L" : b.size + "ml") : "", b.loc].filter(Boolean).join(" · ") || placeOf(b))}</div>
        <div class="sub">${badge(st)} ${w.from || w.to ? `<span>${esc(winText(w))}</span>` : ""}${wsVal(b) && !extra ? ` · <span class="wsv">WS ${fmtUSDv(wsVal(b))}</span>` : ""}${extra ? ` · ${extra}` : ""}</div></span>
      <div class="score"><b>${b.qty}</b>병</div></button>`;
  }
  const bindRows = (root) => root.querySelectorAll("[data-b]").forEach((el) => (el.onclick = () => go("#/cellar/" + enc(el.dataset.b))));

  /* ───────── 셀러 메인 ───────── */
  /* ───────── 만화식 말풍선: 누른 막대를 꼬리로 가리키고, 그 막대 색을 입는다 ───────── */
  const closeBubble = () => { document.querySelector(".cbub")?.remove(); document.querySelector(".pointed")?.classList.remove("pointed"); };
  window.addEventListener("hashchange", closeBubble);
  document.addEventListener("click", (e) => { if (!e.target.closest(".cbub, [data-tip]")) closeBubble(); }, true);
  function markOf(el) { return el.querySelector(".dtrack i, .dbar i") || el; }
  function bubbleColor(el) {
    const m = el.querySelector(".dtrack i, .dbar i, .dn-li > i, .shelf-bar i") || el;   // v307: 도넛 범례·종류 진열대도 그 색을 입는다
    const cs = getComputedStyle(m); let c = cs.backgroundColor;
    const alpha = (x) => { const a = x.match(/rgba?\([^)]*,\s*([\d.]+)\)$/) || x.match(/\/\s*([\d.]+)\)$/); return a ? +a[1] : x === "transparent" ? 0 : 1; };
    if (alpha(c) < 0.5) { const g = cs.backgroundImage.match(/rgba?\([^)]*\)|#[0-9a-f]{3,8}/i); if (g && alpha(g[0]) >= 0.5) c = g[0]; }   // 그라데이션이면 첫 색
    // 반투명(표의 칸)이거나 색을 못 찾으면 강조색
    if (el.closest(".dmx") || alpha(c) < 0.5) c = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
    const probe = document.createElement("i"); probe.style.color = c; document.body.appendChild(probe);
    const [r, g, b] = (getComputedStyle(probe).color.match(/\d+(\.\d+)?/g) || [0, 0, 0]).map(Number); probe.remove();
    const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    return { bg: c, ink: lum > 0.5 ? "#1d1614" : "#fff" };
  }
  function bubble(el, text) {
    const same = el.classList.contains("pointed"); closeBubble(); if (same) return;
    const [head, rest] = String(text).split(" — ");
    const { bg, ink } = bubbleColor(el), mark = markOf(el), r = mark.getBoundingClientRect();
    const box = document.createElement("div");
    box.className = "cbub"; box.setAttribute("role", "status");
    box.style.setProperty("--bub", bg); box.style.setProperty("--bub-ink", ink);
    box.innerHTML = `<b>${esc(head)}</b>${rest ? `<span>${esc(rest)}</span>` : ""}`;
    document.body.appendChild(box);
    const w = box.offsetWidth, h = box.offsetHeight, vw = document.documentElement.clientWidth;
    const top0 = (document.querySelector(".topbar")?.getBoundingClientRect().bottom || 0) + 8;
    // 가로로 긴 막대는 막대 끝을, 나머지는 가운데를 가리킨다
    const ax = el.classList.contains("drow") ? Math.max(r.left + 8, r.right - 10) : r.left + r.width / 2;
    const left = Math.min(Math.max(12, ax - w * 0.35), vw - w - 12);
    const above = r.top - h - 16 > top0;
    box.classList.add(above ? "above" : "below");
    box.style.left = left + scrollX + "px";
    box.style.top = (above ? r.top - h - 14 : r.bottom + 14) + scrollY + "px";
    box.style.setProperty("--tx", Math.min(Math.max(18, ax - left), w - 22) + "px");
    el.classList.add("pointed");
    box.onclick = closeBubble;
    clearTimeout(bubble._t); bubble._t = setTimeout(closeBubble, Math.min(9000, 3000 + String(text).length * 45));
  }

  /* ───────── 대시보드 ───────── */
  const GRAPE_KO = { "cabernet sauvignon": "까베르네 소비뇽", merlot: "메를로", "pinot noir": "피노 누아", chardonnay: "샤르도네", "sauvignon blanc": "소비뇽 블랑", sangiovese: "산지오베제", nebbiolo: "네비올로",
    syrah: "시라", shiraz: "쉬라즈", tempranillo: "템프라니요", riesling: "리슬링", "nero d'avola": "네로 다볼라", corvina: "코르비나", malbec: "말벡", grenache: "그르나슈", zinfandel: "진판델",
    "cabernet franc": "까베르네 프랑", gamay: "가메", carmenère: "까르메네르", "pinot grigio": "피노 그리지오", viognier: "비오니에", "chenin blanc": "슈냉 블랑", barbera: "바르베라", glera: "글레라" };
  const typeOf = (b) => {
    const it = itemOf(b), cat = catOf(b);
    if (cat !== "wine") return CATS[cat]?.ko || "기타";
    const t = `${it?.en || ""} ${it?.ko || ""} ${it?.style || ""} ${it?.region || ""} ${b.name || ""}`;
    if (RE.spark.test(t)) return "스파클링";
    if (RE.port.test(t)) return "주정강화";
    if (RE.sweet.test(t)) return "스위트";
    if (RE.rose.test(t)) return "로제";
    if (/레드|red/i.test(t) && !/화이트|white/i.test(t)) return "레드";
    if (RE.white.test(t) && !/레드/.test(t)) return "화이트";
    const g = (it?.ingredients?.[0]?.name || ctx.inferFromName?.(b.name)?.grapes?.[0]?.name || "").toLowerCase();
    return /chardonnay|sauvignon blanc|riesling|pinot gri|viognier|chenin|glera|moscato|gewürz|albari|vermentino|grüner/.test(g) ? "화이트" : "레드";
  };
  const grapeOf = (b) => {
    const it = itemOf(b);
    const n = it?.ingredients?.[0]?.name || ctx.inferFromName?.(b.name)?.grapes?.[0]?.name || "";
    if (!n) return "기타·미상";
    const k = n.toLowerCase().replace(/\s*\(.*$/, "");
    return GRAPE_KO[k] || n;
  };
  const priceTier = (b) => {
    const v = wsVal(b) || (itemOf(b) && refUSD(itemOf(b))) || 0;
    if (KR) { const w = (v * (fxRate("KRW") || 1400)) / 1e4; return w >= 50 ? "50만 원 이상" : w >= 20 ? "20–50만 원" : w >= 10 ? "10–20만 원" : w >= 5 ? "5–10만 원" : w > 0 ? "5만 원 미만" : "가격 미상"; }
    return v >= 200 ? "$200 이상" : v >= 100 ? "$100–200" : v >= 60 ? "$60–100" : v >= 30 ? "$30–60" : v > 0 ? "$30 미만" : "가격 미상";
  };
  const TIER_ORDER = KR ? ["5만 원 미만", "5–10만 원", "10–20만 원", "20–50만 원", "50만 원 이상", "가격 미상"] : ["$30 미만", "$30–60", "$60–100", "$100–200", "$200 이상", "가격 미상"];
  const WINE_TYPES = ["레드", "화이트", "로제", "스파클링", "기타"];
  const wineType = (b) => { const t = typeOf(b); return WINE_TYPES.includes(t) ? t : "기타"; };   // 스위트·주정강화 → 기타
  const valUSD = (b) => wsVal(b) || (itemOf(b) && refUSD(itemOf(b))) || 0;
  const countryOf = (b) => itemOf(b)?.country || "기타·미상";
  // 산지: 첫 단어(보르도·부르고뉴·토스카나…). 캘리포니아는 그 아래(나파 밸리·소노마 코스트)까지
  const REGION_ALIAS = { "나파": "나파 밸리", "소노마 코스트": "소노마", "러시안": "소노마", "페네데스": "카탈루냐", "아콩카구아": "아콩카과" };
  const regionOf = (b) => {
    const it = itemOf(b), tk = String(it?.region || "").split(/[\s·,()]+/).filter(Boolean);
    if (!tk.length) return "그 외 지역";
    if (tk[0] === it?.country && tk[1]) tk.shift();   // "슬로베니아 카르스트" → 카르스트
    let r = tk[0] === "캘리포니아" && tk[1] ? tk.slice(1, tk[2] === "밸리" || tk[2] === "코스트" ? 3 : 2).join(" ") : tk[0];
    r = REGION_ALIAS[r] || r;
    return r === it?.country ? "그 외 지역" : r;
  };
  const gradeOf = (b) => String(itemOf(b)?.style || "기타").split(/\s*[(·]/)[0].trim() || "기타";   // 사케 등급·위스키 스타일
  const CAT_ORDER = ["wine", "sake", "whisky", "cognac", "baijiu", "soju", "makgeolli", "beer", "other"];

  function renderDash() {
    setChrome("cellar", "셀러 분석", true);
    C = load();
    const ALL = active();
    if (!ALL.length) { view.innerHTML = `<div class="empty">셀러에 술을 추가하면 대시보드가 채워져요<br><br><a class="btn gold" href="#/cellar" style="display:inline-block;text-decoration:none">셀러로 가기</a></div>`; return; }
    const qtyOf = (L) => L.reduce((s, b) => s + b.qty, 0);
    // 보기 선택: 술 종류(dc) → 와인이면 세부 종류(dt)
    const catQ = new Map(CAT_ORDER.map((c) => [c, qtyOf(ALL.filter((b) => catOf(b) === c))]).filter(([, q]) => q));
    let dc = store.get("dash.c", "all"); if (dc !== "all" && !catQ.has(dc)) dc = "all";
    const W = ALL.filter((b) => catOf(b) === "wine");
    const typeQ = new Map(WINE_TYPES.map((t) => [t, qtyOf(W.filter((b) => wineType(b) === t))]).filter(([, q]) => q));
    let dt = store.get("dash.t", "all"); if (dc !== "wine" || (dt !== "all" && !typeQ.has(dt))) dt = "all";
    const A = ALL.filter((b) => (dc === "all" || catOf(b) === dc) && (dt === "all" || wineType(b) === dt));
    const n = qtyOf(A), label = dc === "all" ? "전체" : (CATS[dc]?.ko || dc) + (dt !== "all" ? ` · ${dt}` : "");
    const y = YEAR(), krw = fxRate("KRW") || 1400;
    const names = (L) => L.slice(0, 5).map((b) => `${nameOf(b)}${b.vintage ? " " + b.vintage : ""}`).join(", ") + (L.length > 5 ? ` 외 ${L.length - 5}종` : "");
    const total = A.reduce((s, b) => s + valUSD(b) * b.qty, 0), known = A.filter((b) => valUSD(b)).length, wsN = A.filter(wsVal).length;
    const pct = (v) => Math.round((v / n) * 100);
    const groupBy = (fn, L = A) => { const m = new Map(); for (const b of L) { const k = fn(b); (m.get(k) || m.set(k, []).get(k)).push(b); } return m; };
    const bars = (m, { order, top = 8 } = {}) => {
      let e = [...m.entries()];
      e = order ? e.sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0])) : e.sort((a, b) => qtyOf(b[1]) - qtyOf(a[1]));
      if (!order && e.length > top) { const rest = e.slice(top - 1), L = rest.flatMap(([, v]) => v); e = [...e.slice(0, top - 1), [`기타 ${rest.length}곳`, L]]; }
      const max = Math.max(...e.map(([, L]) => qtyOf(L)));
      return `<div class="dbars">${e.map(([k, L]) => `<button class="drow" data-tip="${esc(k + " " + qtyOf(L) + "병 — " + names(L))}"><span class="dl">${esc(k)}</span>
        <span class="dtrack"><i style="width:${Math.max(3, (qtyOf(L) / max) * 100)}%"></i></span><span class="dv">${qtyOf(L)}병<small>${pct(qtyOf(L))}%</small></span></button>`).join("")}</div>`;
    };
    const cols = (arr, hi) => { const max = Math.max(1, ...arr.map((c) => c.n)); return `<div class="dcols">${arr.map((c) => `<button class="dcol ${c.k === hi ? "now" : ""}" data-tip="${esc(c.tip)}">
        <b>${c.n || ""}</b><span class="dbar"><i style="height:${c.n ? Math.max(4, Math.round((c.n / max) * 92)) : 0}px"></i></span><em>${esc(c.l)}</em></button>`).join("")}</div>`; };
    // 분석 항목은 제목 버튼을 눌러야 열린다
    const panel = (title, body, sub = "") => body ? `<details class="panel fold"><summary><h3>${title}${sub ? ` <small class="prov">${sub}</small>` : ""}</h3></summary>${body}</details>` : "";

    // 상태 · 시음 적기 사다리
    const stM = groupBy((b) => statusOf(b).c), STN = { late: "시음 적기", ready: "시음 적기", aging: "숙성 중", past: "정점 지남", any: "언제든" };
    const stSeg = ["late", "ready", "aging", "past", "any"].filter((k) => stM.has(k)).map((k) => ({ k, L: stM.get(k), q: qtyOf(stM.get(k)) }));
    const windowed = A.filter((b) => { const w = windowOf(b); return w.from || w.to; });
    const ladder = Array.from({ length: 15 }, (_, i) => {
      const Y = y + i, L = windowed.filter((b) => { const w = windowOf(b); return (!w.from || w.from <= Y) && (!w.to || w.to >= Y); });
      return { k: Y, n: qtyOf(L), l: i % 2 === 0 || i === 14 ? String(Y).slice(2) : "", tip: `${Y}년에 마실 수 있는 병 ${qtyOf(L)}병${L.length ? " — " + names(L) : ""}` };
    });
    const enter = A.filter((b) => statusOf(b).c === "aging").map((b) => ({ b, from: windowOf(b).from })).sort((a, c) => a.from - c.from);
    const urgent = A.filter((b) => statusOf(b).c === "late"), past = A.filter((b) => statusOf(b).c === "past");
    // 빈티지(와인만)
    const vint = groupBy((b) => b.vintage || "NV", A.filter((b) => catOf(b) === "wine"));
    const vys = [...vint.keys()].filter((k) => k !== "NV").map(Number).sort((a, b) => a - b);
    const span = vys.length ? Math.min(30, vys[vys.length - 1] - vys[0] + 1) : 0;
    const vcols = Array.from({ length: span }, (_, i) => { const Y = vys[vys.length - 1] - span + 1 + i, L = vint.get(String(Y)) || [];
      return { k: Y, n: qtyOf(L), l: i % 2 === 0 ? String(Y).slice(2) : "", tip: `${Y} 빈티지 ${qtyOf(L)}병${L.length ? " — " + names(L) : ""}` }; });
    // 국가 × 와인 종류 표
    const matrix = () => {
      const WA = A.filter((b) => catOf(b) === "wine"); if (!WA.length) return "";
      const ts = WINE_TYPES.filter((t) => WA.some((b) => wineType(b) === t));
      const cs = [...groupBy(countryOf, WA).entries()].sort((a, b) => qtyOf(b[1]) - qtyOf(a[1]));
      const max = Math.max(...cs.flatMap(([, L]) => ts.map((t) => qtyOf(L.filter((b) => wineType(b) === t)))));
      const cell = (L, tip) => { const q = qtyOf(L); return q ? `<button data-tip="${esc(tip + " " + q + "병 — " + names(L))}" style="background:color-mix(in srgb, var(--accent) ${Math.round(12 + (q / max) * 48)}%, transparent)">${q}</button>` : `<span>·</span>`; };
      return `<div class="dmx"><table><thead><tr><th></th>${ts.map((t) => `<th>${t}</th>`).join("")}<th>합계</th></tr></thead>
        <tbody>${cs.map(([c, L]) => `<tr><th>${esc(c)}</th>${ts.map((t) => `<td>${cell(L.filter((b) => wineType(b) === t), c + " " + t)}</td>`).join("")}<td class="tot">${qtyOf(L)}</td></tr>`).join("")}
        <tr class="sum"><th>합계</th>${ts.map((t) => `<td>${qtyOf(WA.filter((b) => wineType(b) === t))}</td>`).join("")}<td class="tot">${qtyOf(WA)}</td></tr></tbody></table></div>`;
    };
    // 소비 기록 (전체 보기에서만)
    const cut = Date.now() - 365 * 864e5, drank = C.log.filter((l) => l.bottleId && Date.parse(l.date) >= cut).reduce((s, l) => s + (l.n || 1), 0);
    const scores = C.log.map((l) => +l.score).filter((v) => v > 0), avg = scores.length ? Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 10) / 10 : null;
    const stockYrs = drank ? Math.round((n / drank) * 10) / 10 : null;
    // 살펴볼 점
    const tipsL = [], ctry = groupBy(countryOf);
    if (dc === "wine" && dt === "all" && n >= 5) {
      const lightQ = (typeQ.get("화이트") || 0) + (typeQ.get("스파클링") || 0);
      if (pct(lightQ) < 15) tipsL.push(`화이트·스파클링 비중이 ${pct(lightQ)}%예요. 식전주·해산물용으로 보강을 고려해 보세요.`);
    }
    const [topC, topCL] = [...ctry.entries()].sort((a, b) => qtyOf(b[1]) - qtyOf(a[1]))[0];
    if (n >= 5 && topC !== "기타·미상" && pct(qtyOf(topCL)) >= 50) tipsL.push(`${label}의 ${pct(qtyOf(topCL))}%가 ${topC}산이에요.`);
    if (n >= 5 && windowed.length && pct(qtyOf(stM.get("ready") || []) + qtyOf(stM.get("late") || [])) < 15) tipsL.push(`지금 마시기 좋은 병이 ${pct(qtyOf(stM.get("ready") || []) + qtyOf(stM.get("late") || []))}%뿐이에요. 바로 열 수 있는 병을 보강해 보세요.`);
    if (urgent.length) tipsL.push(`서둘러 마실 병 ${qtyOf(urgent)}병: ${names(urgent)}`);
    if (past.length) tipsL.push(`정점이 지났을 수 있는 병 ${qtyOf(past)}병: ${names(past)} — 가능하면 빨리 열어 보세요.`);

    // 국가별 산지: 국가 머리글 아래 그 나라의 산지 막대
    const nested = (L) => [...groupBy(countryOf, L).entries()].sort((a, b) => qtyOf(b[1]) - qtyOf(a[1])).map(([c, CL]) =>
      `<div class="dgrp"><div class="dgh"><b>${esc(c)}</b><span>${qtyOf(CL)}병 · ${pct(qtyOf(CL))}%</span></div>${bars(groupBy(regionOf, CL), { top: 6 })}</div>`).join("");
    // v299: 입체 그래픽 요약 — 지금 상태(입체 도넛) + 종류별 병 진열대. 접지 않고 늘 보이게
    const STC = { late: "var(--warn)", ready: "var(--good)", aging: "#3d6fa8", past: "#8a8178", any: "#b9b2a6" };
    const donut = () => {
      if (!stSeg.length) return "";
      const R = 52, CIRC = 2 * Math.PI * R, gap = stSeg.length > 1 ? 2.2 : 0; let off = 0;
      const arcs = stSeg.map((x) => { const len = (x.q / n) * CIRC, s = `<circle class="dn-seg" cx="70" cy="70" r="${R}" style="stroke:${STC[x.k]};background:${STC[x.k]}" stroke-dasharray="${Math.max(0.5, len - gap).toFixed(2)} ${CIRC.toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" data-tip="${esc(STN[x.k] + " " + x.q + "병 — " + names(x.L))}"/>`; off += len; return s; });
      const nowQ = qtyOf(stM.get("late") || []) + qtyOf(stM.get("ready") || []);
      return `<div class="dn-wrap"><div class="dn3d">
          <svg class="dn-side" viewBox="0 0 140 140" aria-hidden="true">${arcs.join("").replace(/data-tip="[^"]*"/g, "")}</svg>
          <svg class="dn-top" viewBox="0 0 140 140" role="img" aria-label="지금 상태 분포">${arcs.join("")}<circle class="dn-gloss" cx="70" cy="70" r="${R}"/></svg>
          <div class="dn-c"><b>${nowQ}</b><small>지금 마시기 좋은 병</small></div></div>
        <div class="dn-leg">${stSeg.map((x) => `<button class="dn-li" data-tip="${esc(STN[x.k] + " " + x.q + "병 — " + names(x.L))}"><i style="background:${STC[x.k]}"></i><span>${STN[x.k]}</span><b>${x.q}</b><small>${pct(x.q)}%</small></button>`).join("")}</div></div>`;
    };
    const shelfData = dc === "all" ? [...groupBy(catOf)].sort((a, b) => qtyOf(b[1]) - qtyOf(a[1])).map(([k, L]) => ({ k, cls: k, label: CATS[k]?.ko || "기타", L }))
      : dc === "wine" && dt === "all" ? WINE_TYPES.map((t) => ({ k: t, cls: "wine", label: t, L: A.filter((b) => wineType(b) === t) })).filter((x) => x.L.length) : [];
    const shelf = () => {
      if (shelfData.length < 2) return "";
      const max = Math.max(...shelfData.map((x) => qtyOf(x.L)));
      return `<div class="shelf">${shelfData.map((x) => { const q = qtyOf(x.L); return `<button class="shelf-t" data-tip="${esc(x.label + " " + q + "병 — " + names(x.L))}">
          <span class="dot cat-${esc(x.cls)} shelf-g">${bottle(x.cls)}</span><span class="shelf-l">${esc(x.label)}</span><b>${q}<small>병</small></b>
          <span class="shelf-bar"><i class="cat-${esc(x.cls)}" style="width:${Math.max(6, (q / max) * 100)}%"></i></span><small class="shelf-p">${pct(q)}%</small></button>`; }).join("")}</div>`;
    };
    const overview = `<section class="dviz">${donut()}${shelf()}</section>`;
    const heroCat = dc === "all" ? "wine" : dc;
    const many = (m) => m.size > 1;
    const regions = groupBy(regionOf), grapes = groupBy(grapeOf), grades = groupBy(gradeOf);
    view.innerHTML = `
      <div class="chips dchips" id="dcChips"><button class="chip ${dc === "all" ? "active" : ""}" data-dc="all">전체 <small>${qtyOf(ALL)}</small></button>${[...catQ].map(([c, q]) => `<button class="chip ${dc === c ? "active" : ""}" data-dc="${c}">${CATS[c]?.emoji || ""} ${esc(CATS[c]?.ko || c)} <small>${q}</small></button>`).join("")}</div>
      ${dc === "wine" ? `<div class="chips dchips sub" id="dtChips"><button class="chip ${dt === "all" ? "active" : ""}" data-dt="all">와인 전체 <small>${qtyOf(W)}</small></button>${[...typeQ].map(([t, q]) => `<button class="chip ${dt === t ? "active" : ""}" data-dt="${t}">${t} <small>${q}</small></button>`).join("")}</div>` : ""}
      <section class="hero cat-${esc(heroCat)} cellar-hero hero2">
        <div class="h2-top"><span class="h2-tag">Cellar · ${esc(label)}</span><span class="h2-idx">03 / ANALYSIS</span></div>
        <div class="h2-main"><div class="h2-txt"><h2>${n}병 <small>${A.length}종</small></h2><p>보유 술의 시세·시음 적기·구성을 한눈에 봐요.</p></div>
          <div class="h2-thumb h2-glyph">${bottle(heroCat)}</div></div>
        <div class="stats" style="grid-template-columns:repeat(2,1fr)">
          <div class="stat"><small>시세 합계</small><b>${total ? (KR ? krwBand(total * krw) : usdBand(total)) : "—"}</b></div>
          <div class="stat"><small>병당 평균</small><b>${total ? (KR ? krwBand((total / n) * krw) : usdBand(total / n)) : "—"}</b></div></div></section>
      <p class="hint" style="margin:8px 2px 0">${((x) => (KR ? x.replace("앱 내장 현지 참고가", "앱에 넣어 둔 국내 참고가") : x))(`${wsN ? `시세는 와인서쳐 평균가(${wsN}종)를 우선하고, 없는 병은 앱 내장 현지 참고가(${known - wsN}종)를 씁니다.` : cseOn() ? "시세는 앱 내장 현지 참고가 기준이에요. 셀러 화면의 ‘와인서쳐 시세 모두 불러오기’를 쓰면 와인은 더 정확해져요." : "시세는 앱 내장 현지 참고가(추정치) 기준이에요. 최신 시세는 각 병 화면의 와인서쳐 링크에서 확인하세요."}${known < A.length ? ` 가격 정보가 없는 ${A.length - known}종은 제외했어요.` : ""} 막대·칸을 누르면 어떤 술인지 보여요.`)}</p>
      ${overview}
      ${tipsL.length ? panel("살펴볼 점", `<ul class="dtips">${tipsL.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`) : ""}
      ${dc === "all" && shelfData.length < 2 ? panel("술 종류", bars(groupBy((b) => CATS[catOf(b)]?.ko || "기타"))) : ""}
      ${windowed.length ? panel("연도별 마실 수 있는 병", `${cols(ladder, y)}
        <p class="hint" style="margin:6px 0 0">각 해에 시음 적기 안에 있는 병 수예요.${windowed.length < A.length ? ` 언제 마셔도 되는 술(증류주 등) ${qtyOf(A) - qtyOf(windowed)}병은 빠져 있어요.` : ""}</p>
        ${enter.length ? `<h3 style="margin-top:14px">곧 적기에 들어오는 병</h3><div class="list">${enter.slice(0, 5).map(({ b, from }) => `<button class="item" data-b="${esc(b.id)}"><span class="dot cat-${esc(catOf(b))}">${bottle(catOf(b))}</span><span class="meta"><div class="name">${esc(nameOf(b))}${b.vintage ? ` <b class="vin">${esc(b.vintage)}</b>` : ""}</div><div class="sub">${from}년부터 · ${from - y}년 뒤</div></span><div class="score"><b>${b.qty}</b>병</div></button>`).join("")}</div>` : ""}`, "시음 적기 사다리") : ""}
      ${dc === "all" && dt === "all" && W.length ? panel("와인 종류", bars(groupBy(wineType, A.filter((b) => catOf(b) === "wine")), { order: WINE_TYPES }), dc === "all" ? "와인만" : "") : ""}
      ${(dc === "wine" || dc === "all") && dt === "all" && many(groupBy(countryOf, A.filter((b) => catOf(b) === "wine"))) ? panel("국가 × 와인 종류", matrix(), "와인만") : ""}
      ${!(dc === "wine" && dt === "all") && (dc === "all" || many(ctry)) ? panel("국가", bars(ctry)) : ""}
      ${dc === "wine" ? panel("국가별 산지", nested(A)) : dc !== "all" && many(regions) ? panel(dc === "sake" ? "현(산지)" : "산지", bars(regions, { top: 12 })) : ""}
      ${dc === "wine" ? panel("주요 품종", bars(grapes)) : ""}
      ${dc === "sake" ? panel("등급", bars(grades)) : ""}
      ${dc === "whisky" || dc === "cognac" || dc === "baijiu" || dc === "other" ? panel("스타일", bars(grades)) : ""}
      ${panel("가격대", bars(groupBy(priceTier), { order: TIER_ORDER }), "병당 시세")}
      ${vcols.length && (dc === "wine" || dc === "all") ? panel("빈티지 분포", `${cols(vcols)}${vint.has("NV") ? `<p class="hint" style="margin:6px 0 0">빈티지 미입력·NV ${qtyOf(vint.get("NV"))}병은 제외했어요.</p>` : ""}`, dc === "all" ? "와인만" : "") : ""}
      ${dc === "all" ? panel("마시는 속도", C.log.length ? `<div class="stats dstats" style="grid-template-columns:repeat(3,1fr)">
          <div class="stat"><small>최근 12개월</small><b>${drank}병</b></div>
          <div class="stat"><small>재고 소진</small><b>${stockYrs ? stockYrs + "년치" : "—"}</b></div>
          <div class="stat"><small>내 평균 점수</small><b>${avg ?? "—"}</b></div></div>
          <p class="hint" style="margin:8px 0 0">총 ${C.log.reduce((s, l) => s + (l.n || 1), 0)}병을 마셨어요. ${stockYrs ? `최근 12개월 속도라면 지금 재고는 약 ${stockYrs}년치예요.` : "최근 12개월 기록이 없어 소진 기간은 계산하지 못했어요."}</p>`
          : `<p class="hint" style="margin:0">‘한 병 마셨어요’로 시음 기록을 남기면 마시는 속도와 재고 소진 기간, 내 평균 점수를 보여드려요.</p>`) : ""}`;
    closeBubble();
    view.querySelectorAll("[data-tip]").forEach((el) => (el.onclick = () => bubble(el, el.dataset.tip)));
    view.querySelectorAll("[data-dc]").forEach((el) => (el.onclick = () => { store.set("dash.c", el.dataset.dc); store.set("dash.t", "all"); renderDash(); }));
    view.querySelectorAll("[data-dt]").forEach((el) => (el.onclick = () => { store.set("dash.t", el.dataset.dt); renderDash(); }));
    bindRows(view);
  }

  // #/cellar/add/<술id>?v=2020&q=1 → 미리 채운 '셀러에 추가' 화면
  function quickAdd(id, qs) {
    const it = findById(id), p = new URLSearchParams(qs || "");
    history.replaceState(null, "", "#/cellar");
    renderCellar();
    if (!it) return toast("해당 술을 찾을 수 없어요");
    openBottleSheet(null, it, { vintage: (p.get("v") || "").replace(/\D/g, "").slice(0, 4), qty: Math.max(1, parseInt(p.get("q")) || 1), loc: p.get("loc") || "", note: p.get("note") || "" });
  }
  // #/cellar/addmany?items=id:빈티지[:병수],id:빈티지 → 확인 후 여러 병을 한 번에 추가 (같은 와인+빈티지는 병 수만 더함)
  function addMany(qs) {
    const list = (new URLSearchParams(qs || "").get("items") || "").split(",").map((x) => x.split(":")).filter(([id]) => findById(id))
      .map(([id, v, q, sz]) => ({ it: findById(id), v: (v || "").replace(/\D/g, "").slice(0, 4), q: Math.max(1, parseInt(q) || 1), sz: +sz || 750 }));
    history.replaceState(null, "", "#/cellar");
    if (!list.length) { renderCellar(); return toast("추가할 와인을 찾을 수 없어요"); }
    renderCellar();
    if (!confirm(`셀러에 ${list.length}종을 추가할까요?\n\n` + list.map(({ it, v, q, sz }) => `· ${it.ko} ${v}${sz !== 750 ? ` (${sz}ml)` : ""} × ${q}병`).join("\n"))) return;
    C = load();
    for (const { it, v, q, sz } of list) {
      const same = C.bottles.find((b) => b.itemId === it.id && String(b.vintage || "") === v && +b.size === sz);
      if (same) same.qty += q; else C.bottles.push({ id: uid(), itemId: it.id, name: "", vintage: v, size: sz, qty: q, buyDate: today(), loc: "", note: "", photo: "", added: today() });
    }
    if (!save()) return;
    toast(`${list.length}종을 셀러에 추가했어요 🍷`); renderCellar();
  }
  /* ───────── v268: 셀러 랙(층별 보기) ─────────
   * 병을 마개 쪽에서 본 모습으로 선반에 눕혀 보여 준다. 한 층 = 한 묶음(종류·상태·국가). */
  const RACK_COL = {   // [병 몸통(유리·액체), 마개(캡슐)]
    "레드": ["#7a1f2b", "#2a1416"], "화이트": ["#e9d68a", "#3c5a3a"], "로제": ["#e79aa6", "#c9c3b8"], "스파클링": ["#3f6b45", "#d4af37"], "기타": ["#b0743a", "#4a2c18"],
    whisky: ["#c27a2c", "#3b2414"], cognac: ["#9c4f1f", "#2d1a10"], sake: ["#dfe6e8", "#5b7f95"], baijiu: ["#f1ede4", "#b5262c"], makgeolli: ["#e8e0cc", "#6b4f2a"], soju: ["#cfe6d4", "#2f6b48"], beer: ["#d99b2b", "#7a5a1e"], brandy: ["#9c4f1f", "#2d1a10"], spirits: ["#d7dde0", "#3a3f44"],
  };
  const rackColor = (b) => { const c = catOf(b); return c === "wine" ? RACK_COL[wineType(b)] : RACK_COL[c] || RACK_COL["기타"]; };
  function rackBottle(b, st, col) {
    const [body, cap] = col || rackColor(b), id = "rg" + Math.random().toString(36).slice(2, 7);
    return `<svg viewBox="0 0 44 44" aria-hidden="true"><defs><radialGradient id="${id}" cx="38%" cy="34%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="${body}"/><stop offset="1" stop-color="${body}" stop-opacity=".78"/></radialGradient></defs>
      <circle cx="22" cy="22" r="19.5" fill="${body}"/><circle cx="22" cy="22" r="19.5" fill="url(#${id})"/><circle cx="22" cy="22" r="19.5" fill="none" stroke="rgba(0,0,0,.25)"/>
      <circle cx="22" cy="22" r="8.2" fill="${cap}"/><circle cx="22" cy="22" r="8.2" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="1.2"/><ellipse cx="19.5" cy="19" rx="3" ry="2" fill="#fff" opacity=".35"/>
      ${st?.c === "ready" ? `<circle cx="22" cy="22" r="21" fill="none" stroke="var(--good)" stroke-width="2"/>` : st?.c === "past" ? `<circle cx="36" cy="8" r="4.5" fill="var(--warn)" stroke="#fff" stroke-width="1.2"/>` : ""}</svg>`;
  }
  // v271~273: 종류별·국가별·상태별 모두 묶음마다 병 하나(색으로 구별). 병을 누르면 말풍선 → 말풍선을 누르면 상세 정보
  const RACK_BY = { type: ["종류별", (b) => (catOf(b) === "wine" ? wineType(b) : CATS[catOf(b)]?.ko || "기타")], status: ["상태별", (b) => statusOf(b).t], country: ["국가별", countryOf] };
  let RACK_G = [];
  const rkQ = (L) => L.reduce((s, b) => s + (b.qty || 0), 0);
  let LIST_G = [];
  const domCol = (L) => { const c = new Map(); for (const b of L) { const k = rackColor(b).join(); c.set(k, (c.get(k) || 0) + (b.qty || 1)); } return [...c.entries()].sort((a, b) => b[1] - a[1])[0][0].split(","); };
  function rackHTML(A) {
    let by = store.get("cellar.rk", "type"); if (!RACK_BY[by]) by = "type";
    const [, keyOf] = RACK_BY[by], m = new Map();
    for (const b of A) { const k = keyOf(b) || "기타"; (m.get(k) || m.set(k, []).get(k)).push(b); }
    const ORDER = by === "type" ? [...WINE_TYPES, ...Object.values(CATS).map((c) => c.ko)] : by === "status" ? ["숙성 중", "시음 적기", "정점 지남"] : [];
    const es = [...m.entries()].sort((a, b) => { const i = ORDER.indexOf(a[0]), j = ORDER.indexOf(b[0]); return (i < 0) - (j < 0) || i - j || rkQ(b[1]) - rkQ(a[1]) || String(a[0]).localeCompare(String(b[0]), "ko"); });
    RACK_G = es;
    const chips = `<div class="chips dchips sub" id="rkBy">${Object.entries(RACK_BY).map(([k, [v]]) => `<button class="chip ${k === by ? "active" : ""}" data-rk="${k}">${v}</button>`).join("")}</div>`;
    // 병 색 — 종류별: 그 종류 색 / 국가별: 그 나라에서 가장 많은 종류의 색 / 상태별(v273): 위쪽 상태 버튼과 같은 색
    const ST_COL = { aging: ["#3a68a8", "#1c2f4f"], ready: ["#2f7a52", "#173d29"], past: ["#c0443b", "#5a1a17"] };
    const colOf = (L) => {
      if (by === "status") return ST_COL[statusOf(L[0]).c] || ["#8b7f77", "#3d3632"];
      if (by === "type") return rackColor(L[0]);
      const c = new Map(); for (const b of L) { const k = rackColor(b).join(); c.set(k, (c.get(k) || 0) + (b.qty || 1)); }
      return [...c.entries()].sort((a, b) => b[1] - a[1])[0][0].split(",");
    };
    const body = `<div class="rk-rows big">${es.map(([k, L], i) => `<button class="rk-b" data-g="${i}" aria-label="${esc(k)}">${rackBottle(null, null, colOf(L))}<span class="rk-lab"><b>${esc(k)}</b> ${rkQ(L)}</span></button>`).join("")}</div>`;
    return `${chips}<div class="rack">${body}</div>
      <div class="rk-leg"><span>병을 누르면 말풍선이 열려요</span></div>`;
  }
  // 말풍선: 병 바로 아래에 띄운다. 바깥을 누르면 닫힘
  function rackTip(P, btn, html) {
    P.querySelector(".rk-tip")?.remove();
    const t = document.createElement("div"); t.className = "rk-tip"; t.innerHTML = html; P.appendChild(t);
    const pr = P.getBoundingClientRect(), br = btn.getBoundingClientRect();
    const w = t.offsetWidth, cx = br.left - pr.left + br.width / 2;
    const left = Math.max(4, Math.min(pr.width - w - 4, cx - w / 2));
    t.style.left = left + "px"; t.style.top = (br.bottom - pr.top - 6) + "px"; t.style.setProperty("--ax", (cx - left) + "px");
    // 아래 탭바에 가리지 않게 필요하면 화면을 살짝 올린다
    requestAnimationFrame(() => window.SulApp.tipRoom(P, t));   // 넓은 말풍선은 부르는 쪽에서 내용을 바꾼 뒤라 한 프레임 늦게 잰다
    return t;
  }
  function wireRackPane(P, A) {

    P.querySelectorAll("[data-rk]").forEach((el) => (el.onclick = () => { store.set("cellar.rk", el.dataset.rk); P.innerHTML = rackHTML(A); wireRackPane(P, A); }));
    P.onclick = (e) => {
      const go1 = e.target.closest("[data-go]"); if (go1) return go("#/cellar/" + enc(go1.dataset.go));
      const u = e.target.closest("[data-u]"), g = e.target.closest("[data-g]");
      if (!u && !g) { if (!e.target.closest(".rk-tip")) P.querySelector(".rk-tip")?.remove(); return; }
      if (u) {
        const b = A.find((x) => x.id === u.dataset.u); if (!b) return;
        const st = statusOf(b), w = windowOf(b);
        rackTip(P, u, `<button class="rk-tip-one" data-go="${esc(b.id)}"><b>${esc(nameOf(b))}${b.vintage ? ` <span class="vin">${esc(b.vintage)}</span>` : ""}</b>
          <small>${badge(st)} ${w.from || w.to ? esc(winText(w)) : ""} · ${b.qty}병</small><em>상세 정보 ›</em></button>`);
      } else {
        const [k, L] = RACK_G[+g.dataset.g] || []; if (!L) return;
        const S = L.slice().sort((a, b) => nameOf(a).localeCompare(nameOf(b), window.SulApp?.LANG || "ko"));
        rackTip(P, g, `<div class="rk-tip-h"><b>${esc(k)}</b> <small>${L.length}종 · ${rkQ(L)}병</small></div>
          <div class="rk-tip-list">${S.map((b) => `<button data-go="${esc(b.id)}"><span>${esc(nameOf(b))}${b.vintage ? ` <span class="vin">${esc(b.vintage)}</span>` : ""}</span><small>${b.qty}병 ›</small></button>`).join("")}</div>`);
      }
    };
  }

  function renderCellar(bid, arg, qs) {
    if (bid === "soon") { SA().segOpen("cellar", "list"); ["cellar.c", "cellar.t"].forEach((x) => store.set(x, "all")); store.set("cellar.g.all", "none"); store.set("cellar.f", "soon"); bid = undefined; }   // v337: 알림·바로가기에서 '서둘러 마실 술' 목록으로
    if (bid === "dash") return renderDash();
    if (bid === "addmany") return addMany(qs);
    if (bid === "add") return quickAdd(arg, qs);
    if (bid) return renderBottle(bid);
    setChrome("cellar", "내 셀러");
    C = load();
    const A = active(), n = A.reduce((s, b) => s + b.qty, 0);
    const wsN = A.filter(wsVal).length, ws = A.reduce((s, b) => s + (wsVal(b) || 0) * b.qty, 0);
    const val = A.reduce((s, b) => s + ((itemOf(b) && refUSD(itemOf(b))) || 0) * b.qty, 0);
    const krw = fxRate("KRW") || 1400;
    const band = (usd) => (KR ? krwBand(usd * krw) : usdBand(usd));
    const cnt = (k) => A.filter((b) => statusOf(b).c === k).reduce((s, b) => s + b.qty, 0);
    const filt = store.get("cellar.f", "all"), sort = store.get("cellar.s", "window");
    // 목록 세분화: 술 종류(lc) → 와인 종류(lt) → 묶어 보기(lg)
    const qOf = (L) => L.reduce((s, b) => s + b.qty, 0);
    const catQ = new Map(CAT_ORDER.map((c) => [c, qOf(A.filter((b) => catOf(b) === c))]).filter(([, q]) => q));
    let lc = store.get("cellar.c", "all"); if (lc !== "all" && !catQ.has(lc)) lc = "all";
    const WA = A.filter((b) => catOf(b) === "wine");
    const typeQ = new Map(WINE_TYPES.map((t) => [t, qOf(WA.filter((b) => wineType(b) === t))]).filter(([, q]) => q));
    let lt = store.get("cellar.t", "all"); if (lc !== "wine" || (lt !== "all" && !typeQ.has(lt))) lt = "all";
    const GROUPS = {
      all: [["none", "전체"], ["grape", "품종"], ["country", "국가"]],
      wine: [["none", "전체"], ["country", "국가"], ["region", "산지"], ["grape", "품종"], ...(lt === "all" ? [["type", "와인 종류"]] : []), ["vintage", "빈티지"]],
      sake: [["none", "전체"], ["region", "현"], ["grade", "등급"]],
    }[lc] || [["none", "전체"], ["country", "국가"], ["grade", "스타일"]];
    let lg = store.get("cellar.g." + lc, lc === "wine" ? "country" : "none"); if (!GROUPS.some(([k]) => k === lg)) lg = "none";
    const GFN = { cat: (b) => CATS[catOf(b)]?.ko || "기타", country: countryOf, grape: grapeOf, type: wineType, grade: gradeOf, vintage: (b) => b.vintage || "NV",
      region: (b) => (lc === "wine" ? `${countryOf(b)} · ${regionOf(b)}` : regionOf(b)) };
    const base = A.filter((b) => (lc === "all" || catOf(b) === lc) && (lt === "all" || wineType(b) === lt));
    const isSoon = (b) => { const s = statusOf(b); return (s === ST.late || s === ST.past) && ["wine", "sake"].includes(itemOf(b)?.cat || b.cat || "wine"); };
    const fl = base.filter((b) => filt === "all" || (filt === "soon" ? isSoon(b) : statusOf(b).c === filt));
    const key = { window: (b) => [statusOf(b).rank, windowOf(b).to || 9999], buy: (b) => [-(Date.parse(b.buyDate) || 0)], price: (b) => [-(wsVal(b) || (itemOf(b) && refUSD(itemOf(b))) || 0)], name: (b) => [nameOf(b)] }[sort] || ((b) => [0]);
    fl.sort((a, b) => { const x = key(a), y = key(b); for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1; return 0; });
    function listHTML() {
      if (!fl.length) return `<div class="empty">해당하는 병이 없어요</div>`;
      if (lg === "none") return `<div class="list">${fl.map((b) => bottleRow(b)).join("")}</div>`;
      const m = new Map(); for (const b of fl) { const k = GFN[lg](b); (m.get(k) || m.set(k, []).get(k)).push(b); }
      const es = [...m.entries()].sort(lg === "vintage" ? (a, b) => (a[0] === "NV") - (b[0] === "NV") || String(b[0]).localeCompare(String(a[0]))
        : lg === "type" ? (a, b) => WINE_TYPES.indexOf(a[0]) - WINE_TYPES.indexOf(b[0]) : (a, b) => qOf(b[1]) - qOf(a[1]) || String(a[0]).localeCompare(String(b[0]), "ko"));
      // v279: 묶음은 병 그림 타일로 보여 주고, 누르면 말풍선에 상세 카드 목록 (셀러 랙과 같은 방식)
      LIST_G = es;
      return `<div class="lg-tiles">${es.map(([k, L], i) => `<button class="lg-t" data-lgt="${i}" aria-haspopup="dialog">${rackBottle(null, null, domCol(L))}<span class="lg-n">${esc(k)}</span><small>${L.length}종 · ${qOf(L)}병</small></button>`).join("")}</div>
        <p class="hint" style="text-align:center;margin:6px 0 0">묶음을 누르면 말풍선에 병 목록이 열려요</p>`;
    }
    const D2 = store.get("d2", true);   // v286: 새 디자인 시안
    const heroD2 = `
      <section class="home-hero d2-hero d2-cellar">
        <div class="d2-top"><span class="d2-eyebrow">${SA().t("내 셀러")}</span><button type="button" class="h2-gear" aria-label="설정">${$("#setBtn svg")?.outerHTML || ""}</button></div>
        <h2 class="d2-title">${n ? `${n}병 <small>${A.length}종</small>` : "셀러가 비어 있어요"}</h2>
        ${n ? `<div class="d2-sum"><div class="d2-rt"><small>참고 가격 합계 (추정)</small><b>${val ? band(val) : "—"}</b></div></div>
          <div class="d2-acts"><button class="sbtn" id="cAdd" type="button"><b>＋ 셀러에 추가</b></button><button class="sbtn" id="cDash" type="button"><b>셀러 분석</b></button></div>` : `<p class="d2-sub">와인을 추가하면 시음 적기와 페어링을 관리해 드려요</p>`}
      </section>`;
    view.innerHTML = D2 ? `${heroD2}
      ${n ? "" : `<button class="btn gold block" id="cAdd" style="margin:12px 16px 0;width:calc(100% - 32px)">＋ 셀러에 추가</button>`}` + REST() : `
      <section class="hero cat-wine cellar-hero hero2">
        <div class="h2-top"><span class="h2-tag">My Cellar</span><span class="h2-right"><span class="h2-idx">03 / CELLAR</span><button type="button" class="h2-gear" aria-label="설정">${$("#setBtn svg")?.outerHTML || ""}</button></span></div>
        <div class="h2-main"><div class="h2-txt"><h2>${n ? `${n}병 <small>${A.length}종</small>` : "셀러가 비어 있어요"}</h2><p>${n ? "오늘 열기 좋은 병을 확인해 보세요." : "와인을 추가하면 시음 적기와 페어링을 관리해 드려요"}</p></div>
          <img class="h2-thumb" src="bg/thumb-cellar.webp" alt="" /></div>
        ${n ? `<div class="stats" style="grid-template-columns:1fr">
          <div class="stat c-sum"><div><small>참고 가격 합계 (추정)</small><b>${val ? band(val) : "—"}</b></div>
            <div class="c-mini"><button class="mini" id="cAdd">＋ 셀러에 추가</button><button class="mini" id="cDash">📊 셀러 분석</button></div></div></div>` : ""}
      </section>
      ${n ? "" : `<button class="btn gold block" id="cAdd" style="margin-top:12px">＋ 셀러에 추가</button>`}` + REST();
    function REST() { return `
      ${n && cseOn() ? `<button class="btn ghost block" id="cWsAll" style="margin-top:8px">와인서쳐 시세 모두 불러오기</button>` : ""}
      ${n ? `<div class="alerts a3">
        <button data-f="aging" class="al aging"><b>${cnt("aging")}</b><span>숙성 중</span></button>
        <button data-f="ready" class="al ready"><b>${cnt("ready")}</b><span>시음 적기</span></button>
        <button data-f="past" class="al past"><b>${cnt("past")}</b><span>정점 지남</span></button></div>
      ${SA().segTabs("cellar", [{ k: "rack", label: "셀러 랙" }, { k: "list", label: "상세 목록", n: qOf(A) }, { k: "pair", label: "페어링" }, { k: "log", label: "마신 기록", n: C.log.length || undefined }], "rack")}
      <div data-pane-of="cellar" data-pane="rack" id="rkPane">${(() => { try { return rackHTML(A); } catch (e) { console.error(e); return `<p class="hint">셀러 랙을 그리지 못했어요 (${esc(e?.message || e)}). 보유 목록 탭은 그대로 쓸 수 있어요.</p>`; } })()}</div>
      <div class="panel" data-pane-of="cellar" data-pane="pair"><h3>페어링 검색</h3><p class="hint" style="margin:0 0 10px">음식을 고르면 내 셀러에 있는 술 중에서만 어울리는 병을 점수 순으로 골라 드려요</p>
        ${SA().searchStack({ form: "pfForm", input: "pfQ", placeholder: SA().t("단어로 검색 (광어회, 마라탕)"), value: store.get("cellar.pq", ""), acts: [
          { act: "voice", icon: SA().ICO.mic, label: SA().t("음성으로 검색"), sub: SA().t("음식 이름을 말해 보세요") },
          { act: "cat", icon: SA().ICO.grid, label: SA().t("분류/상황별 검색"), sub: SA().t("한식·중식 등 분류나 하이볼·혼술 등 상황에서 골라요") },
        ] })}
        <div id="pcats"></div>
        <div id="pick"></div></div>
      <div data-pane-of="cellar" data-pane="list">
      <div class="section-title">상세 목록 <small>${fl.length}종 · ${qOf(fl)}병</small></div>
      <div class="chips dchips" id="lcChips"><button class="chip ${lc === "all" ? "active" : ""}" data-lc="all">전체 <small>${n}</small></button>${[...catQ].map(([c, q]) => `<button class="chip ${lc === c ? "active" : ""}" data-lc="${c}">${CATS[c]?.emoji || ""} ${esc(CATS[c]?.ko || c)} <small>${q}</small></button>`).join("")}</div>
      ${lc === "wine" ? `<div class="chips dchips sub" id="ltChips"><button class="chip ${lt === "all" ? "active" : ""}" data-lt="all">와인 전체 <small>${qOf(WA)}</small></button>${[...typeQ].map(([t, q]) => `<button class="chip ${lt === t ? "active" : ""}" data-lt="${t}">${t} <small>${q}</small></button>`).join("")}</div>` : ""}
      <div class="chips dchips sub lgroup" id="lgChips">${GROUPS.map(([k, v]) => `<button class="chip ${lg === k ? "active" : ""}" data-lg="${k}">${v}</button>`).join("")}</div>
      <div class="chips" id="cf">${[["all", "전체"], ["soon", "서둘러 마실 술"], ["ready", "시음 적기"], ["aging", "숙성 중"], ["past", "지남"], ["any", "언제든"]].map(([k, v]) => `<button class="chip ${k === filt ? "active" : ""}" data-f="${k}">${v}</button>`).join("")}
</div>
      <div class="chips" id="cs">${[["window", "적기순"], ["buy", "최근 구매"], ["price", "시세"], ["name", "이름"]].map(([k, v]) => `<button class="chip ${k === sort ? "active" : ""}" data-s="${k}">${v}</button>`).join("")}</div>
      <div id="clist">${listHTML()}</div></div>` : ""}
      <div ${n ? `data-pane-of="cellar" data-pane="log"` : `style="margin-top:18px"`} id="logPane">
        <div class="log-head"><div class="section-title">마신 기록 <small>${C.log.length}회</small></div><button type="button" class="btn ghost" id="logAdd">＋ 기록하기</button></div>
        ${C.log.length ? `<div class="list" id="logList">${logSorted().slice(0, 20).map(logRow).join("")}</div>${C.log.length > 20 ? `<button type="button" class="btn ghost block" id="logMore" style="margin-top:10px">더 보기</button>` : ""}`
          : `<div class="panel log-empty">마신 술과 함께 먹은 음식을 적어 두면<br>내 셀러 추천에 반영돼요</div>`}</div>
      ${n ? "" : `<p class="hint" style="margin:14px 2px 0">예전에 저장한 백업 파일이 있으면 <a href="#/settings?open=%EB%8D%B0%EC%9D%B4%ED%84%B0">설정 › 데이터</a>에서 불러올 수 있어요.</p>`}`; }
    // '상세 목록'(v275, 옛 보유 목록)을 열 때마다 술 종류·묶기·상태 필터를 모두 '전체'로 되돌린다
    SA().wireSeg(view, (k) => { if (k !== "list") return; ["cellar.c", "cellar.t", "cellar.f"].forEach((x) => store.set(x, "all")); store.set("cellar.g.all", "none"); renderCellar(); });
    $("#cAdd").onclick = () => openBottleSheet();
    { const P = $("#rkPane"); if (P) wireRackPane(P, A); }
    $("#cDash")?.addEventListener("click", () => go("#/cellar/dash"));
    $("#cWsAll")?.addEventListener("click", async (e) => {
      const btn = e.target, todo = A.filter((b) => (itemOf(b)?.cat || b.cat) === "wine" && b.ws?.at !== today());
      if (!todo.length) return toast("오늘 이미 모두 불러왔어요");
      btn.disabled = true; let ok = 0;
      for (const [i, b] of todo.entries()) {
        btn.textContent = `불러오는 중… ${i + 1}/${todo.length}`;
        try { const r = await wsFetch(b); if (r) { const bb = C.bottles.find((x) => x.id === b.id); bb.ws = r; ok++; } } catch (err) { toast("검색 실패: " + err.message); break; }
      }
      save(); toast(`${ok}종의 시세를 찾았어요${ok < todo.length ? ` (못 찾은 ${todo.length - ok}종은 와인서쳐 링크로 확인)` : ""}`); renderCellar();
    });
    { const CL = $("#clist"); if (CL) CL.addEventListener("click", (e) => {
      const t = e.target.closest("[data-lgt]");
      if (!t) { if (!e.target.closest(".rk-tip")) CL.querySelector(".rk-tip")?.remove(); return; }
      e.stopPropagation();
      if (t.classList.contains("open")) { t.classList.remove("open"); CL.querySelector(".rk-tip")?.remove(); return; }
      CL.querySelectorAll(".lg-t.open").forEach((x) => x.classList.remove("open")); t.classList.add("open");
      const [k, L] = LIST_G[+t.dataset.lgt] || []; if (!L) return;
      const tip = rackTip(CL, t, `<div class="rk-tip-h"><b>${esc(k)}</b> <small>${L.length}종 · ${qOf(L)}병</small></div><div class="list lg-tip-list">${L.map((b) => bottleRow(b)).join("")}</div>`);
      tip.classList.add("wide"); tip.style.left = "0px"; bindRows(tip);
    }); }
    bindRows(view);
    const bindLog = () => view.querySelectorAll("[data-log]").forEach((el) => (el.onclick = () => openDrinkSheet(C.bottles.find((b) => b.id === el.dataset.bid), C.log.find((l) => l.id === el.dataset.log))));
    bindLog();
    $("#logAdd").onclick = () => openDrinkSheet();
    $("#logMore")?.addEventListener("click", (e) => { $("#logList").innerHTML = logSorted().map(logRow).join(""); e.target.remove(); bindLog(); });
    view.querySelectorAll(".alerts [data-f], #cf [data-f]").forEach((el) => (el.onclick = () => { SA().segOpen("cellar", "list"); store.set("cellar.f", el.dataset.f === filt && el.closest(".alerts") ? "all" : el.dataset.f); renderCellar(); }));
    view.querySelectorAll("#cs [data-s]").forEach((el) => (el.onclick = () => { store.set("cellar.s", el.dataset.s); renderCellar(); }));
    const anc = () => $('[data-pane="list"] .section-title');   // v285: 칩 줄은 말풍선 안에 있으므로 제목 위치로 화면을 고정
    const keepY = (fn) => { const y0 = anc().getBoundingClientRect().top; fn(); renderCellar(); const y1 = anc()?.getBoundingClientRect().top; if (y1 != null) window.scrollBy(0, y1 - y0); };
    view.querySelectorAll("[data-lc]").forEach((el) => (el.onclick = () => keepY(() => { store.set("cellar.c", el.dataset.lc); store.set("cellar.t", "all"); })));
    view.querySelectorAll("[data-lt]").forEach((el) => (el.onclick = () => keepY(() => store.set("cellar.t", el.dataset.lt))));
    view.querySelectorAll("[data-lg]").forEach((el) => (el.onclick = () => keepY(() => store.set("cellar.g." + lc, el.dataset.lg))));
    // 페어링 검색: 입력 → 자동완성(등록 음식 323종) → 보유 병 추천
    const pfQ = $("#pfQ");
    if (pfQ) {
      const P = window.Pairing, sug = $("#pfQAc");   // 검색창 바로 아래 후보 목록
      const run = (q) => {
        q = q.trim(); sug.classList.add("hidden"); store.set("cellar.pq", q);
        if (!q) { $("#pick").innerHTML = ""; return; }
        if (!P?.cellarSearch) { $("#pick").innerHTML = `<p class="hint">페어링 엔진을 불러오지 못했어요.</p>`; return; }
        const r = P.cellarSearch(q);
        requestAnimationFrame(() => $("#pick")?.scrollIntoView({ block: "start", behavior: "smooth" }));
        $("#pick").innerHTML = `<div class="pf-head">‘${esc(r.food.name_ko)}’에 어울리는 내 술${r.known ? "" : ` <small>등록되지 않은 음식이라 이름으로 맛을 추정했어요</small>`}</div><div></div>`;
        r.mount($("#pick").lastElementChild);
      };
      pfQ.oninput = () => {
        const q = pfQ.value.trim(), m = q && P?.engine ? P.engine.searchFoods(q).slice(0, 6) : [];
        if (!q) { $("#pick").innerHTML = ""; store.set("cellar.pq", ""); }   // 검색어를 지우면 결과도 지운다
        sug.classList.toggle("hidden", !m.length);
        sug.innerHTML = m.map((f) => `<div class="sug-row"><a href="#" data-f="${esc(f.name_ko)}"><span>${esc(f.name_ko)}</span><small>${esc(f.cuisine)}</small></a></div>`).join("");
        sug.querySelectorAll("[data-f]").forEach((x) => (x.onclick = (e) => { e.preventDefault(); pfQ.value = x.dataset.f; pfQ.blur(); sug.classList.add("hidden"); run(x.dataset.f); }));
      };
      $("#pfForm").onsubmit = (e) => { e.preventDefault(); pfQ.blur(); run(pfQ.value); };
      pfQ.addEventListener("blur", () => setTimeout(() => sug.classList.add("hidden"), 180));
      SA().wireClear(pfQ, () => { sug.classList.add("hidden"); $("#pick").innerHTML = ""; store.set("cellar.pq", ""); });
      const pfv = $("#pfForm").parentElement;
      pfv.querySelector('[data-act="voice"]').onclick = () => SA().voiceInput((v) => { pfQ.value = v; pfQ.dispatchEvent(new Event("input")); run(v); });
      // 분류로 검색: 페어링 탭과 같은 분류 → 음식, 결과는 내 셀러 술로만
      const catBtn = pfv.querySelector('[data-act="cat"]');
      // 분류로 고르기: 음식 먼저 탭과 같은 화면(P.catPickerHTML), 고른 음식은 내 셀러에서 찾는다
      let cs = { cat: P?.cuisines?.[0] || "한식", sub: "", occ: "", oc: "", occTab: false };
      let pool = null;   // 셀러 병과 연결된 음식만
      const drawCats = () => {
        if (!P) return;
        pool = pool || P.cellarFoodPool();
        $("#pcats").innerHTML = P.catPickerHTML({ ...cs, pool });
        P.wireCatBubbles?.($("#pcats"), pool);
        $("#pcats").onclick = (e) => {
          const hit = (sel) => e.target.closest(sel);
          let el;
          if ((el = hit("[data-pick]"))) {
            const name = el.dataset.pick;
            pfQ.value = name; pfQ.dispatchEvent(new Event("input")); sug.classList.add("hidden");
            catBtn.classList.remove("on"); $("#pcats").innerHTML = ""; run(name);
            $("#pick").scrollIntoView({ block: "start", behavior: "smooth" }); return;
          }
          if ((el = hit("[data-c]"))) cs = { ...cs, cat: el.dataset.c, sub: "", occ: "", oc: "", occTab: false };
          else if ((el = hit("[data-t]"))) cs = el.dataset.t === "occ" ? { ...cs, occTab: true, occ: "", oc: "" } : { ...cs, occTab: false, cat: P.cuisines[0], sub: "", occ: "", oc: "" };
          else if ((el = hit("[data-o]"))) cs = { ...cs, occTab: true, occ: el.dataset.o === cs.occ ? "" : el.dataset.o, oc: "" };
          else if ((el = hit("[data-oc]"))) cs = { ...cs, oc: el.dataset.oc };
          else if ((el = hit("[data-s]"))) cs = { ...cs, sub: el.dataset.s };
          else return;
          drawCats();
        };
      };
      catBtn.onclick = () => { const on = !catBtn.classList.contains("on"); catBtn.classList.toggle("on", on); if (on) { cs = { ...cs, occ: "", oc: "", occTab: false }; drawCats(); } else $("#pcats").innerHTML = ""; };
      if (pfQ.value) run(pfQ.value);
    }
    window.Daily?.mount(view, "cellar");
  }
  const logSorted = () => C.log.slice().sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  function logRow(l) {
    const b = C.bottles.find((x) => x.id === l.bottleId), lc = b ? catOf(b) : findById(l.itemId)?.cat || "wine";
    return `<button class="item" data-log="${esc(l.id)}" data-bid="${esc(l.bottleId || "")}">
      <span class="dot cat-${esc(lc)}">${bottle(lc)}${SA().labelThumb(findById(l.itemId) || { cat: lc, ko: l.name, en: l.name })}</span>
      <span class="meta"><div class="name">${esc(l.name || (b ? nameOf(b) : ""))}${l.vintage ? ` <b class="vin">${esc(l.vintage)}</b>` : ""}</div>
        <div class="sub">${esc([l.date, l.with, l.occasion].filter(Boolean).join(" · "))}</div>
        ${l.food || l.foods?.length ? `<div class="sub">${l.pair === "good" ? "👍 " : l.pair === "bad" ? "👎 " : ""}${esc(l.food || l.foods.join(", "))}</div>` : ""}</span>
      ${l.score ? `<div class="score"><b>${esc(l.score)}</b>내 점수</div>` : ""}</button>`;
  }

  /* ───────── 병 상세 ───────── */
  function renderBottle(id) {
    C = load();
    const b = C.bottles.find((x) => x.id === id);
    if (!b) { setChrome("cellar", "나의 와인셀러", true); view.innerHTML = `<div class="empty">이 병을 찾을 수 없어요</div>`; return; }
    const it = itemOf(b), cat = catOf(b), st = statusOf(b), w = windowOf(b), p = it?.pairing || {};
    setChrome("cellar", esc(nameOf(b)), true);
    const pl = pairingList().find((x) => x.id === b.id), card = window.Pairing?.contextCard(pl?.it || it, ctxFood(), pl) || "";   // 음식을 고르고 온 병이면 맨 위가 추천과 같은 카드
    const shIt = pl?.it || it || { cat, ko: b.name, en: b.name }, shName = [nameOf(b), b.vintage].filter(Boolean).join(" ");
    const logs = C.log.filter((l) => l.bottleId === b.id || (b.itemId && l.itemId === b.itemId)).sort((a, c) => (c.date || "").localeCompare(a.date || ""));
    const myPairs = logs.filter((l) => l.pair && (l.food || l.foods?.length));
    const krw = fxRate("KRW") || 1400;
    const rows = [["빈티지", b.vintage || "NV / 미입력"], ["용량", b.size ? (b.size >= 1000 ? b.size / 1000 + "L" : b.size + "ml") : ""], ["보유", `${b.qty}병`],
      ["구매일", b.buyDate], ["보관 위치", b.loc], ["메모", b.note]].filter(([, v]) => v);
    view.innerHTML = `
      ${card}<section class="hero cat-${esc(cat)} hero2${card ? " only-stats" : ""}">
        <div class="h2-top"><span class="h2-tag">My Cellar</span><span class="h2-idx">03 / BOTTLE</span></div>
        <div class="h2-main"><div class="h2-txt"><h2>${esc(nameOf(b))}${b.vintage ? ` ${esc(b.vintage)}` : ""}</h2>${it && it.en && it.en !== nameOf(b) ? `<p class="names">${esc(it.en)}</p>` : ""}</div>
          <div class="h2-thumb h2-glyph">${bottle(cat)}</div></div>
        <div class="stats" style="grid-template-columns:repeat(3,1fr)"><div class="stat"><small>보유</small><b>${b.qty}병</b></div>
          <div class="stat"><small>시음 적기</small><b>${esc(winText(w))}</b></div><div class="stat"><small>상태</small><b>${st.t}</b></div></div></section>
      ${b.photo ? `<figure class="photo"><img src="${esc(b.photo)}" alt="라벨 사진" /></figure>` : ""}
      <div class="panel"><h3>시음 적기</h3>${winBar(b)}
        <p class="hint" style="margin:8px 0 0">${w.manual ? `직접 입력한 시음 시기예요. 수정에서 비우면 자동 추정으로 돌아갑니다.` : `자동 추정 — ${esc(w.why)}. 실제 적기는 빈티지 작황·보관 상태에 따라 달라요. 수정에서 직접 입력할 수도 있어요.`}</p></div>
      <div class="linkbtns" style="margin-top:10px"><button class="btn" id="bDrink" ${b.qty ? "" : "disabled"}>🍷 한 병 마셨어요</button><button class="btn ghost" id="bEdit">수정</button></div>
      <button class="btn ghost block" id="bShare" style="margin-top:8px">이 술 공유하기</button>
      ${cat === "wine" || !it ? `<div class="panel"><h3>와인서쳐 시세 <small class="prov">Wine-Searcher</small></h3>
        ${b.ws ? `<div class="price-card"><div class="price-big">${fmtUSDv(b.ws.usd)}</div>
          <div class="price-sub">평균가(세전·750ml) ≈ ${won(b.ws.usd * krw)} · ${esc(b.ws.at)} 조회</div>
          ${b.qty > 1 ? `<div class="price-sub">보유 ${b.qty}병 합계 ${fmtUSDv(b.ws.usd * b.qty)} (≈ ${won(b.ws.usd * b.qty * krw)})</div>` : ""}</div>`
          : `<p class="hint" style="margin:0 0 10px">${cseOn() ? "아래 버튼으로 와인서쳐 평균가를 불러올 수 있어요." : "최신 평균가는 아래 와인서쳐 링크에서 확인하세요."}</p>`}
        <div class="linkbtns"><a class="btn ghost" href="${esc(b.ws?.url || wsUrl(b))}" target="_blank" rel="noopener">와인서쳐에서 보기 ↗</a>
          ${cseOn() ? `<button class="btn ghost" id="bWs">${b.ws ? "다시 불러오기" : "평균가 불러오기"}</button>` : ""}</div>
        ${it && usdOf(it) ? `<p class="hint" style="margin:10px 0 0">참고: 앱 내장 ${KR ? "참고가" : "현지 참고가"} ${KR ? krwBand(refUSD(it) * krw) : usdBand(usdOf(it))} (빈티지 무관 추정)</p>` : ""}</div>` : ""}
      <div class="panel"><h3>보유 정보</h3><dl class="kv">${rows.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
        ${it ? `<button class="btn ghost block" id="bItem" style="margin-top:12px">술 정보 보기 (설명·가격·평가)</button>` : ""}</div>
      ${p.good?.length || p.avoid?.length || myPairs.length ? `<div class="panel"><h3>페어링</h3>
        ${myPairs.length ? `<div class="mypairs">${myPairs.map((l) => `<div class="${l.pair}">${l.pair === "good" ? "👍" : l.pair === "bad" ? "👎" : "·"} ${esc(l.food || l.foods.join(", "))} <small>${esc(l.date || "")}</small></div>`).join("")}</div>` : ""}
        ${p.good?.length ? `<div class="pair-grid" style="grid-template-columns:repeat(${p.avoid?.length ? 2 : 1},1fr)"><div class="pair-card ok"><h4>잘 어울려요</h4><ul>${p.good.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
          ${p.avoid?.length ? `<div class="pair-card no"><h4>피하세요</h4><ul>${p.avoid.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}</div>` : ""}
        ${[["서빙 온도", p.temp], ["잔", p.glass], ["디캔팅", p.decant]].filter(([, v]) => v).length ? `<div class="serve" style="grid-template-columns:repeat(${[p.temp, p.glass, p.decant].filter(Boolean).length},1fr)">${[["서빙 온도", p.temp], ["잔", p.glass], ["디캔팅", p.decant]].filter(([, v]) => v).map(([k, v]) => `<div><small>${k}</small>${esc(v)}</div>`).join("")}</div>` : ""}
      </div>` : ""}
      ${logs.length ? `<div class="section-title">마신 기록 <small>${logs.length}회</small></div><div class="list">${logs.map(logRow).join("")}</div>` : ""}
      <button class="btn ghost block" id="bDel" style="margin-top:14px;color:var(--warn)">셀러에서 삭제</button>`;
    $("#bDrink").onclick = () => openDrinkSheet(b);
    $("#bShare").onclick = () => window.Pairing.share(shIt, "", shName);
    view.querySelector("[data-share-it]")?.addEventListener("click", () => window.Pairing.share(shIt, ctxFood(), shName));
    $("#bWs")?.addEventListener("click", async (e) => {
      e.target.disabled = true; e.target.textContent = "불러오는 중…";
      try {
        const r = await wsFetch(b);
        if (!r) { toast("검색 결과에서 평균가를 찾지 못했어요 — 와인서쳐 링크로 확인하세요"); e.target.disabled = false; e.target.textContent = "다시 불러오기"; return; }
        C = load(); const bb = C.bottles.find((x) => x.id === b.id); bb.ws = r; save(); toast("시세를 불러왔어요"); renderBottle(b.id);
      } catch (err) { toast("불러오지 못했어요 (" + err.message + ")"); e.target.disabled = false; e.target.textContent = "평균가 불러오기"; }
    });
    $("#bEdit").onclick = () => openBottleSheet(b);
    $("#bItem")?.addEventListener("click", () => go(`#/item/${enc(b.itemId)}/overview${ctxFood() ? `?f=${enc(ctxFood())}` : ""}`));
    view.querySelectorAll("[data-log]").forEach((el) => (el.onclick = () => openDrinkSheet(b, C.log.find((l) => l.id === el.dataset.log))));
    $("#bDel").onclick = () => {
      if (!confirm(`‘${nameOf(b)}’을(를) 셀러에서 삭제할까요? (시음 기록은 남아요)`)) return;
      C.bottles = C.bottles.filter((x) => x.id !== b.id); save(); toast("삭제했어요"); SA().goBack();   // 직전 화면으로 (지운 병 화면으로 되돌아오지 않게)
    };
  }

  /* ───────── 추가·수정 시트 ───────── */
  function sheet(html) {
    $("#editSheet")?.remove();
    const el = document.createElement("div"); el.id = "editSheet"; el.className = "sheet-wrap";
    el.innerHTML = `<div class="sheet-bg"></div><form class="sheet edit-form"><div class="grab"></div>${html}</form>`;
    document.body.appendChild(el);
    const close = () => el.remove();
    el.querySelector(".sheet-bg").onclick = close;
    el.querySelector("[data-close]")?.addEventListener("click", close);
    return { el, form: el.querySelector("form"), close };
  }
  function openBottleSheet(b0, preItem, pre) {
    const edit = !!b0;
    const b = b0 ? { ...b0 } : { id: uid(), itemId: preItem?.id || "", name: "", vintage: "", size: 750, qty: 1, buyDate: today(), loc: "", note: "", photo: "", ...(pre || {}) };
    const { el, form, close } = sheet(`
      <h3 class="sheet-h">${edit ? "보유 와인 수정" : "셀러에 추가"}</h3>
      <div class="field"><label>와인</label><div class="bq-row"><input id="bq" autocomplete="off" placeholder="이름·초성으로 검색 (예: 딸보, ㅇㅍㅅㅇ)" value="${esc(itemOf(b)?.ko || b.name)}" /><button type="button" class="btn ghost bq-cam" id="bCam" aria-label="사진으로 찾기">📷 사진</button></div>
        <input type="file" id="bCamFile" accept="image/*" capture="environment" class="hidden" />
        <div class="picked" id="bPicked">${itemOf(b) ? `✓ ${esc(itemOf(b).ko)} <small>${esc(itemOf(b).en || "")}</small>` : b.name ? `직접 입력: ${esc(b.name)}` : ""}</div>
        <div class="list mini" id="bRes"></div></div>
      <div class="frow"><div class="field"><label>빈티지</label><input name="vintage" inputmode="numeric" placeholder="예: 2018 (NV는 비움)" value="${esc(b.vintage)}" /></div>
        <div class="field"><label>수량(병)</label><input name="qty" type="number" min="0" inputmode="numeric" value="${esc(b.qty)}" /></div></div>
      <div class="frow"><div class="field"><label>구매일</label><input name="buyDate" type="date" value="${esc(b.buyDate)}" /></div>
        <div class="field"><label>용량</label><select name="size">${[[375, "375ml (하프)"], [500, "500ml"], [750, "750ml"], [1500, "1.5L (매그넘)"], [3000, "3L"]].map(([v, t]) => `<option value="${v}" ${+b.size === v ? "selected" : ""}>${t}</option>`).join("")}</select></div></div>
      <div class="field"><label>시음 시기 직접 입력 <small style="color:var(--muted);font-weight:500">(비우면 자동 추정)</small></label>
        <div class="frow" style="margin:0"><input name="winFrom" inputmode="numeric" maxlength="4" placeholder="시작 연도" value="${esc(b.winFrom || "")}" /><input name="winTo" inputmode="numeric" maxlength="4" placeholder="끝 연도" value="${esc(b.winTo || "")}" /></div>
        <p class="hint" id="bWinAuto" style="margin:6px 2px 0"></p></div>
      <a class="wslink" id="bWsLink" target="_blank" rel="noopener" href="#">와인서쳐에서 시세 보기 ↗</a>
      <div class="field"><label>보관 위치</label><input name="loc" placeholder="예: 셀러 A · 3단 · 왼쪽 2번째" value="${esc(b.loc)}" /></div>
      <div class="field"><label>메모</label><textarea name="note" rows="2" placeholder="선물 받음, 결혼기념일용 등">${esc(b.note)}</textarea></div>
      <div class="field"><label>라벨 사진</label><div class="frow" style="margin:0;align-items:center">${b.photo ? `<img id="bPh" class="cthumb lg" src="${esc(b.photo)}" alt="" />` : `<img id="bPh" class="cthumb lg hidden" alt="" />`}
        <button type="button" class="btn ghost" id="bPhoto" style="flex:1">📷 사진 ${b.photo ? "바꾸기" : "추가"}</button></div>
        <input type="file" id="bPhFile" accept="image/*" capture="environment" class="hidden" /></div>
      <button class="btn block" type="submit">${edit ? "저장" : "셀러에 추가"}</button>
      <button class="btn ghost block" type="button" data-close style="margin-top:8px">취소</button>`);
    const q = el.querySelector("#bq"), res = el.querySelector("#bRes"), picked = el.querySelector("#bPicked");
    const hint = () => {
      const f = new FormData(form);
      const lk = el.querySelector("#bWsLink"), nm = wsName(b);
      lk.classList.toggle("hidden", !nm); lk.href = wsUrl({ ...b, vintage: String(f.get("vintage") || "").replace(/\D/g, "").slice(0, 4) });
      lk.textContent = `와인서쳐에서 ‘${nm}${f.get("vintage") ? " " + f.get("vintage") : ""}’ 시세 보기 ↗`;
      const au = estimateWindow({ ...b, winFrom: "", winTo: "", vintage: String(f.get("vintage") || "").replace(/\D/g, "").slice(0, 4), buyDate: f.get("buyDate") || b.buyDate });
      el.querySelector("#bWinAuto").textContent = `자동 추정: ${winText(au)} (${au.why})`;
    };
    const pick = (it) => { b.itemId = it.id; b.name = ""; q.value = it.ko || it.en; res.innerHTML = ""; picked.innerHTML = `✓ ${esc(it.ko)} <small>${esc(it.en || "")}</small>`; hint(); };
    q.oninput = () => {
      const s = q.value.trim(); b.itemId = ""; b.name = s;
      picked.textContent = s ? `직접 입력: ${s}` : "";
      const r = s ? search(s, 8) : [];
      res.innerHTML = r.map((it) => `<button type="button" class="item" data-pid="${esc(it.id)}"><span class="dot cat-${esc(it.cat)}">${bottle(it.cat)}</span><span class="meta"><div class="name">${esc(it.ko || it.en)}</div><div class="sub">${esc([it.en !== it.ko ? it.en : "", it.country].filter(Boolean).join(" · "))}</div></span></button>`).join("");
      res.querySelectorAll("[data-pid]").forEach((x) => (x.onclick = () => pick(findById(x.dataset.pid))));
      hint();
    };
    ["vintage", "buyDate"].forEach((n) => form.elements[n].addEventListener("input", hint));
    hint();
    // v298: 사진으로 찾기 — Gemini가 라벨을 읽어 수록된 술 후보를 보여 주고, 빈티지·라벨 사진도 채움 (키가 없으면 라벨 사진만)
    el.querySelector("#bCam").onclick = () => { const i = el.querySelector("#bCamFile"); i.value = ""; i.click(); };
    el.querySelector("#bCamFile").onchange = async (e) => {
      const f = e.target.files?.[0]; if (!f) return;
      const A = window.SulApp;
      let small;
      try {
        const thumb = await shrink(f, 520);
        b.photo = await new Promise((r) => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(thumb.blob); });
        const im = el.querySelector("#bPh"); im.src = b.photo; im.classList.remove("hidden"); el.querySelector("#bPhoto").textContent = "📷 사진 바꾸기";
        small = await shrink(f, 1024);
      } catch { toast("사진을 열 수 없어요"); return; }
      if (!A.geminiKey()) { res.innerHTML = `<p class="hint" style="margin:6px 2px">라벨 사진을 넣었어요. 술 이름은 검색해서 골라 주세요.</p>`; return; }
      const t0 = Date.now(), msg = (m) => { res.innerHTML = `<div class="ocr-status"><span class="ocr-spin"></span><span>${m} ${Math.round((Date.now() - t0) / 1000)}초</span></div>`; };
      let stage = "AI가 라벨을 읽는 중…"; msg(stage); const tick = setInterval(() => (el.isConnected ? msg(stage) : clearInterval(tick)), 1000);
      A.geminiIdentify.onSearch = () => { stage = "구글 검색으로 한 번 더 찾는 중…"; msg(stage); };
      try {
        const r = await A.geminiIdentify(small.blob); clearInterval(tick);
        if (!r?.found || !r.name) { res.innerHTML = `<p class="hint" style="margin:6px 2px">라벨에서 와인을 찾지 못했어요. 이름을 직접 입력해 주세요.</p>`; return; }
        const name = A.aiName(r), list = A.aiMatches(r);
        if (r.vintage && !form.elements.vintage.value) form.elements.vintage.value = r.vintage;
        if (list[0] && list[0].v >= 1) pick(list[0].it); else { b.itemId = ""; b.name = name; q.value = name; picked.textContent = `직접 입력: ${name}`; hint(); }
        res.innerHTML = `<div class="ai-hit sm"><small>AI가 읽은 라벨${r.searched ? " · 구글 검색으로 확인" : ""}</small><b>${esc([name, r.vintage].filter(Boolean).join(" "))}</b></div>`
          + (list.length ? `<div class="hint" style="margin:4px 2px">${list[0].v >= 1 ? "맞는 술을 골랐어요 — 다르면 아래에서 고르세요" : "수록된 비슷한 술 — 같은 술이면 누르세요 (아니면 AI가 읽은 이름으로 저장돼요)"}</div>`
            + list.map((x) => `<button type="button" class="item${x.it.id === b.itemId ? " on" : ""}" data-pid="${esc(x.it.id)}"><span class="dot cat-${esc(x.it.cat)}">${bottle(x.it.cat)}</span><span class="meta"><div class="name">${esc(x.it.ko || x.it.en)}</div><div class="sub">${esc([x.it.en !== x.it.ko ? x.it.en : "", x.it.country, x.it.style].filter(Boolean).join(" · "))}</div></span></button>`).join("") : "");
        res.querySelectorAll("[data-pid]").forEach((x) => (x.onclick = () => { pick(findById(x.dataset.pid)); }));
        hint();
      } catch (err) { clearInterval(tick); res.innerHTML = `<p class="hint" style="margin:6px 2px">${esc(A.geminiErr(err))}</p>`; }
    };
    el.querySelector("#bPhoto").onclick = () => el.querySelector("#bPhFile").click();
    el.querySelector("#bPhFile").onchange = async (e) => {
      const f = e.target.files?.[0]; if (!f) return;
      try {
        const shot = await shrink(f, 520);
        b.photo = await new Promise((r) => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(shot.blob); });
        const im = el.querySelector("#bPh"); im.src = b.photo; im.classList.remove("hidden");
      } catch { toast("사진을 열 수 없어요"); }
    };
    form.onsubmit = (e) => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(form));
      if (!b.itemId && !b.name) { toast("와인을 검색해서 고르거나 이름을 입력해 주세요"); return; }
      const num = (v) => String(v || "").replace(/[^\d.]/g, "");
      Object.assign(b, { vintage: num(f.vintage).slice(0, 4), qty: Math.max(0, parseInt(f.qty) || 0), buyDate: f.buyDate, size: +f.size,
        loc: f.loc.trim(), note: f.note.trim() });
      delete b.from; delete b.to;
      const wf = num(f.winFrom).slice(0, 4), wt = num(f.winTo).slice(0, 4);
      if (wf && wt && +wf > +wt) { toast("시음 시작 연도가 끝 연도보다 늦어요"); return; }
      if (wf) b.winFrom = wf; else delete b.winFrom;
      if (wt) b.winTo = wt; else delete b.winTo;
      if (!b.itemId) b.cat = "wine";
      if (b0 && (b0.vintage !== b.vintage || b0.itemId !== b.itemId || b0.name !== b.name)) delete b.ws;
      C = load();
      const i = C.bottles.findIndex((x) => x.id === b.id);
      if (i >= 0) C.bottles[i] = b; else C.bottles.push({ ...b, added: today() });
      if (!save()) return;
      close(); toast(edit ? "저장했어요" : free ? "마신 기록에 남겼어요" : "셀러에 추가했어요 🍷");
      go("#/cellar/" + enc(b.id));
    };
  }

  /* ───────── 시음 기록 시트 ───────── */
  const ctxFood = () => new URLSearchParams(location.hash.split("?")[1] || "").get("f") || "";   // 음식을 고르고 온 화면이면 그 음식
  function openDrinkSheet(b, l0, item) {   // b = 셀러 병, item = 셀러에 없는 술(상세 화면에서), 둘 다 없으면 이름을 적는다
    const edit = !!l0, free = !b && !edit;
    const l = l0 ? { ...l0, foods: [...(l0.foods || [])] } : { id: uid(), bottleId: b?.id, itemId: b?.itemId || item?.id || "", name: b ? nameOf(b) : item ? SA().nameOf(item) : "", vintage: b?.vintage || "", date: today(), n: 1, with: "", occasion: "", food: ctxFood(), foods: [], pair: "", score: "", note: "" };
    const { el, form, close } = sheet(`
      <h3 class="sheet-h">${edit || free ? "마신 기록" : "한 병 마셨어요"} <small>${esc(l.name)}${l.vintage ? " " + esc(l.vintage) : ""}</small></h3>
      ${free ? `<div class="frow"><div class="field"><label>술 이름</label><input name="nm" value="${esc(l.name)}" placeholder="예: 오퍼스 원" autocomplete="off" required /><div class="log-sug" id="dSug"></div></div>
        <div class="field" style="max-width:96px"><label>빈티지</label><input name="vt" inputmode="numeric" maxlength="4" placeholder="2019" /></div></div>` : ""}
      <div class="frow"><div class="field"><label>날짜</label><input name="date" type="date" value="${esc(l.date)}" /></div>
        ${edit || free ? "" : `<div class="field" style="max-width:96px"><label>병 수</label><input name="n" type="number" min="1" max="${b?.qty || 1}" value="1" /></div>`}</div>
      <div class="frow"><div class="field"><label>함께한 사람</label><input name="with" value="${esc(l.with)}" placeholder="예: 가족, 김 대표" /></div>
        <div class="field"><label>자리</label><input name="occasion" value="${esc(l.occasion)}" placeholder="예: 생일, 접대" /></div></div>
      <div class="field"><label>음식</label><input name="food" value="${esc(l.food)}" placeholder="예: 한우 채끝 스테이크" />
        <div class="chips" id="dFoods" style="margin:8px -16px 0;padding-bottom:4px">${FOODS.map(([f]) => `<button type="button" class="chip ${l.foods.includes(f) ? "active" : ""}" data-f="${esc(f)}">${esc(f)}</button>`).join("")}</div></div>
      <div class="field"><label>페어링은 어땠나요?</label><div class="seg3" id="dPair">${[["good", "👍 좋았어요"], ["ok", "보통"], ["bad", "👎 별로"]].map(([k, v]) => `<button type="button" data-p="${k}" class="${l.pair === k ? "active" : ""}">${v}</button>`).join("")}</div></div>
      <div class="field"><label>내 점수 (100점)</label><input name="score" type="number" min="50" max="100" inputmode="numeric" value="${esc(l.score)}" placeholder="예: 92" /></div>
      <div class="field"><label>한 줄 노트</label><textarea name="note" rows="2" placeholder="향·맛·상태 (예: 2시간 디캔팅 후 활짝)">${esc(l.note)}</textarea></div>
      <button class="btn block" type="submit">${edit || free ? "저장" : "기록하고 1병 빼기"}</button>
      ${edit ? `<button class="btn ghost block" type="button" id="dDel" style="margin-top:8px;color:var(--warn)">기록 삭제</button>` : ""}
      <button class="btn ghost block" type="button" data-close style="margin-top:8px">취소</button>`);
    if (free) {
      const nm = form.elements.nm, sug = el.querySelector("#dSug");
      nm.oninput = () => {
        l.itemId = ""; const q = nm.value.trim();
        sug.innerHTML = q.length < 2 ? "" : search(q, 4).map((x) => `<button type="button" data-i="${esc(x.id)}">${esc(SA().nameOf(x))}</button>`).join("");
      };
      sug.onclick = (e) => { const x = findById(e.target.closest("[data-i]")?.dataset.i); if (!x) return; nm.value = SA().nameOf(x); l.itemId = x.id; sug.innerHTML = ""; };
    }
    el.querySelector("#dFoods").onclick = (e) => { const c = e.target.closest("[data-f]"); if (!c) return; c.classList.toggle("active"); const f = c.dataset.f; l.foods = l.foods.includes(f) ? l.foods.filter((x) => x !== f) : [...l.foods, f]; };
    // 입력한 음식 이름으로 분류 칩 자동 선택
    form.elements.food.addEventListener("change", () => {
      const v = form.elements.food.value;
      FOODS.forEach(([f, re]) => { if (re.test(v) && !l.foods.includes(f)) { l.foods.push(f); el.querySelector(`#dFoods [data-f="${CSS.escape(f)}"]`)?.classList.add("active"); } });
    });
    el.querySelector("#dPair").onclick = (e) => { const c = e.target.closest("[data-p]"); if (!c) return; l.pair = l.pair === c.dataset.p ? "" : c.dataset.p; el.querySelectorAll("#dPair button").forEach((x) => x.classList.toggle("active", x.dataset.p === l.pair)); };
    el.querySelector("#dDel")?.addEventListener("click", () => {
      if (!confirm("이 시음 기록을 삭제할까요? (병 수는 그대로예요)")) return;
      C = load(); C.log = C.log.filter((x) => x.id !== l.id); save(); close(); toast("삭제했어요"); ctx.render();
    });
    form.onsubmit = (e) => {
      e.preventDefault();
      const f = Object.fromEntries(new FormData(form));
      if (free) { l.name = f.nm.trim(); l.vintage = (f.vt || "").trim(); if (!l.name) return; }
      Object.assign(l, { date: f.date, with: f.with.trim(), occasion: f.occasion.trim(), food: f.food.trim(), score: f.score ? Math.min(100, Math.max(0, +f.score)) : "", note: f.note.trim() });
      FOODS.forEach(([fd, re]) => { if (re.test(l.food) && !l.foods.includes(fd)) l.foods.push(fd); });
      C = load();
      if (edit) C.log = C.log.map((x) => (x.id === l.id ? l : x));
      else {
        const n = Math.max(1, parseInt(f.n) || 1); l.n = n; C.log.push(l);
        const bb = b && C.bottles.find((x) => x.id === b.id); if (bb) bb.qty = Math.max(0, bb.qty - n);
      }
      if (!save()) return;
      close();
      const left = C.bottles.find((x) => x.id === l.bottleId)?.qty;
      toast(edit ? "저장했어요" : left ? `기록했어요 · 남은 ${left}병` : "기록했어요 · 마지막 병이었어요");
      ctx.render();
    };
  }

  /* ───────── 백업 ───────── */
  function download(name, text, type) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  // v306: 전체 백업 — 셀러·내가 고친/저장한 술·최근 기록·화면 설정을 한 파일로 (캐시와 Gemini 키는 제외)
  const SKIP = /^sulsajeon\.(web2?|img)\.|^sulsajeon\.gemini$/;
  function backupStats(o) { const c = o.cellar || {}; return { bottles: (c.bottles || []).length, log: (c.log || []).length, edits: Object.keys(o.edits || {}).length, user: Object.keys(o.useritems || {}).length }; }
  function exportAll() {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!k?.startsWith("sulsajeon.") || SKIP.test(k)) continue; try { data[k.slice(10)] = JSON.parse(localStorage.getItem(k)); } catch {} }
    const out = { app: "오늘술상", kind: "full-backup", v: 2, at: new Date().toISOString(), data };
    download(`oneulsulsang-backup-${today()}.json`, JSON.stringify(out), "application/json");
    const st = backupStats(data);
    toast(`백업 파일을 저장했어요 (셀러 ${st.bottles}종 · 시음 기록 ${st.log}회 · 내 수정 ${st.edits}건) — 다운로드 폴더를 확인하세요`);
  }
  async function importAll(file) {
    let d; try { d = JSON.parse(await file.text()); } catch { toast("백업 파일을 읽을 수 없어요"); return false; }
    // 옛 셀러 백업(v1: cellar·edits·useritems·firstRun)도 그대로 받는다
    const src = d?.kind === "full-backup" && d.data ? d.data : d?.cellar?.bottles ? { cellar: d.cellar, edits: d.edits, useritems: d.useritems, firstRun: d.firstRun } : null;
    if (!src) { toast("오늘술상 백업 파일이 아니에요"); return false; }
    const st = backupStats(src);
    if (!confirm(`백업(${d.at ? d.at.slice(0, 10) + " · " : ""}셀러 ${st.bottles}종 · 시음 기록 ${st.log}회 · 내 수정 ${st.edits}건 · 저장한 술 ${st.user}건)을 불러올까요?\n\n셀러와 기록은 지금 것과 합치고, 화면 설정은 백업 값으로 바꿔요.`)) return false;
    const byId = (arr, add) => { const m = new Map((arr || []).map((x) => [x.id, x])); for (const x of add || []) m.set(x.id, x); return [...m.values()]; };
    const uniq = (a, b) => [...new Set([...(a || []), ...(b || [])])];
    for (const [k, v] of Object.entries(src)) {
      if (v == null || SKIP.test("sulsajeon." + k)) continue;
      if (k === KEY) { const cur = load(); C = { bottles: byId(cur.bottles, v.bottles), log: byId(cur.log, v.log) }; save(); }
      else if (k === "edits" || k === "useritems" || k === "recentAt" || k === "pairRecentAt") store.set(k, { ...store.get(k, {}), ...v });
      else if (k === "recent" || k === "pairRecent") store.set(k, uniq(v, store.get(k, [])).slice(0, 60));
      else if (k === "firstRun") { const fr = store.get("firstRun", null); if (v?.at && !isNaN(Date.parse(v.at)) && (!fr?.at || Date.parse(v.at) < Date.parse(fr.at))) store.set("firstRun", v); }   // v266: 더 이른 첫 실행일 유지
      else store.set(k, v);
    }
    toast("백업을 불러왔어요"); setTimeout(() => location.reload(), 700); return true;
  }
  function exportCSV() {
    const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const B = load();
    const head = ["와인", "영문", "빈티지", "용량ml", "수량", "구매일", "보관위치", "시음적기 시작", "시음적기 끝", "상태", "와인서쳐 평균가USD", "조회일", "현지참고가USD", "와인서쳐 링크", "메모"];
    const rows = B.bottles.map((b) => { const it = itemOf(b), w = windowOf(b); return [nameOf(b), it?.en || "", b.vintage, b.size, b.qty, b.buyDate, b.loc, w.from || "", w.to || "", statusOf(b).t, b.ws?.usd || "", b.ws?.at || "", it && usdOf(it) ? Math.round(usdOf(it)) : "", b.ws?.url || wsUrl(b), b.note]; });
    const lhead = ["날짜", "와인", "빈티지", "병수", "함께", "자리", "음식", "페어링", "내점수", "노트"];
    const lrows = B.log.map((l) => [l.date, l.name, l.vintage, l.n || 1, l.with, l.occasion, [l.food, ...(l.foods || [])].filter(Boolean).join(" / "), { good: "좋음", ok: "보통", bad: "별로" }[l.pair] || "", l.score, l.note]);
    const csv = "﻿" + [head, ...rows].map((r) => r.map(q).join(",")).join("\r\n") + "\r\n\r\n" + [lhead, ...lrows].map((r) => r.map(q).join(",")).join("\r\n");
    download(`oneulsulsang-cellar-${today()}.csv`, csv, "text/csv");
    toast("CSV를 저장했어요 — 엑셀에서 열 수 있어요");
  }

  /* ───────── 술 상세 화면 연동 ───────── */
  function itemCellarHTML(it) {
    const mine = load().bottles.filter((b) => b.itemId === it.id && b.qty > 0);
    const n = mine.reduce((s, b) => s + b.qty, 0);
    return `<div class="incellar">${n ? `<button class="incellar-on" id="inCellar">🍷 내 셀러에 <b>${n}병</b> · ${mine.map((b) => `${b.vintage || "NV"} ${statusOf(b).t}(${winText(windowOf(b))})`).join(", ")} ›</button>` : ""}
      <button class="btn ghost block" id="toCellar">＋ 내 셀러에 추가</button>
      <button class="btn ghost block" id="toLog" style="margin-top:8px">✓ 마셨어요</button></div>`;
  }
  function wireItemCellar(it) {
    $("#toCellar")?.addEventListener("click", () => openBottleSheet(null, it));
    $("#toLog")?.addEventListener("click", () => { const mine = load().bottles.filter((x) => x.itemId === it.id && x.qty > 0); C = load(); openDrinkSheet(mine.length === 1 ? mine[0] : null, null, it); });
    $("#inCellar")?.addEventListener("click", () => { const b = load().bottles.find((x) => x.itemId === it.id && x.qty > 0); if (b) go("#/cellar/" + enc(b.id) + (ctxFood() ? `?f=${enc(ctxFood())}` : "")); });
  }
  // 홈 화면 알림용
  function dueSummary() {
    // v310: '서둘러요'(ST.late)는 c가 "ready"라 c==="late"로는 늘 0이었다 → 상태 객체로 센다. 아이콘 배지용 soon·windows 추가
    const A = load().bottles.filter((b) => b.qty > 0), q = (L) => L.reduce((s, b) => s + b.qty, 0);
    const S = A.map((b) => [b, statusOf(b)]), of = (f) => S.filter(([, s]) => f(s)).map(([b]) => b);
    const hurry = of((s) => s === ST.late), past = of((s) => s === ST.past);
    // v311: 아이콘 배지는 와인·사케만 센다 (맥주처럼 신선할 때 마시는 술은 늘 '곧 끝남'이라 배지가 의미 없어짐)
    const BADGE_CATS = new Set(["wine", "sake"]), forBadge = (b) => BADGE_CATS.has(itemOf(b)?.cat || b.cat || "wine");
    const soonL = [...hurry, ...past].filter(forBadge);
    return { hurry: q(hurry), past: q(past), late: q(past), ready: q(of((s) => s.c === "ready")), total: q(A), soon: q(soonL),
      soonNames: soonL.map(nameOf),
      windows: A.filter(forBadge).map((b) => { const w = windowOf(b); return w.from || w.to ? { f: w.from || 0, t: w.to || 0, q: b.qty, n: nameOf(b) } : null; }).filter(Boolean) };
  }
  // 페어링 탭용: 보유 중인 병 + 그 병(같은 와인)의 내 시음 기록
  function pairingList() {
    C = load();
    return active().map((b) => ({
      id: b.id, it: itemOf(b) || (() => { const g = ctx.inferFromName?.(b.name) || {}; return { cat: b.cat || "wine", ko: b.name, en: b.name, style: g.style || "", ingredients: g.grapes || [] }; })(), name: nameOf(b), vintage: b.vintage, qty: b.qty, loc: b.loc, st: statusOf(b), win: winText(windowOf(b)),
      logs: C.log.filter((l) => l.bottleId === b.id || (b.itemId && l.itemId === b.itemId)),
    }));
  }
  return { renderCellar, itemCellarHTML, wireItemCellar, dueSummary, estimateWindow, statusOf, pairingList, exportAll, importAll, exportCSV, backupStats: () => backupStats({ cellar: load(), edits: store.get("edits", {}), useritems: store.get("useritems", {}) }) };
}
