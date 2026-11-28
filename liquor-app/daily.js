/* 오늘의 카드 — 버튼을 누르기 전 빈 화면을 채우는 매일 바뀌는 콘텐츠 (광고 대신)
 *  · 페어링: 오늘의 페어링   · 술검색: 오늘의 한 병 + 이달의 제철 술
 *  · 셀러: 오늘 열기 좋은 내 병   · 랭킹: 산지 이야기 (위키미디어 공용 풍경 사진 + 촬영자·라이선스 표시)
 * 날짜(한국 시간)로 고르므로 하루 동안은 같고, 다음 날 바뀐다. */
(() => {
  const A = () => window.SulApp;
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const enc = encodeURIComponent;
  // 한국 날짜 기준 일련번호
  const dayNo = () => Math.floor((Date.now() + 9 * 3600e3) / 86400e3);
  const pick = (arr, salt = 0) => (arr.length ? arr[(dayNo() * 7919 + salt * 104729) % arr.length] : null);
  const card = (cls, eyebrow, body) => `<section class="daily ${cls}"><div class="d-eyebrow">${eyebrow}</div>${body}</section>`;

  /* ── 페어링 탭: 오늘의 페어링 ── */
  function pairCard() {
    const P = window.Pairing; if (!P?.data) return "";
    const foods = P.data.foods.filter((f) => f.cuisine !== "안주·디저트" || dayNo() % 3 === 0);
    const f = pick(foods, 1); if (!f) return "";
    const r = P.engine.pair(f.name_ko).results;
    const top = r[0], second = r[1];
    const why = top.reasons[0]?.text || "";
    return card("d-pair", "🍽 오늘의 페어링", `
      <a class="d-main" href="#/pair?f=${enc(f.name_ko)}">
        <div class="d-title">${esc(f.name_ko)} <span class="d-x">×</span> ${esc(top.beverage.name_ko)}</div>
        <div class="d-score"><b>${top.score}</b>점</div></a>
      ${why ? `<p class="d-why">✓ ${esc(why)}</p>` : ""}
      <p class="d-sub">2위 ${esc(second.beverage.name_ko)} ${second.score}점 · <a href="#/pair?f=${enc(f.name_ko)}">전체 순위 보기 ›</a></p>`);
  }

  /* ── 술검색 탭: 오늘의 한 병 ── */
  function drinkCard() {
    const DB = window.LIQUORS || [];
    // 설명·맛 정보가 있는 술 중에서
    const pool = DB.filter((x) => x.desc && x.tasting && x.cat !== "other");
    const it = pick(pool, 2); if (!it) return "";
    const t = it.tasting || {};
    return card("d-drink", "🍷 오늘의 한 병", `
      <a class="d-main" href="#/item/${enc(it.id)}/overview">
        <span class="dot cat-${esc(it.cat)}">${window.bottle(it.cat)}</span>
        <span><div class="d-title">${esc(it.ko || it.en)}</div><div class="d-sub">${esc([it.en !== it.ko ? it.en : "", it.country, it.region].filter(Boolean).join(" · "))}</div></span></a>
      <p class="d-why">${esc(it.desc)}</p>
      ${t.nose || t.palate ? `<p class="d-sub">향 ${esc(t.nose || "—")} · 맛 ${esc(t.palate || "—")}</p>` : ""}`);
  }

  /* ── 술검색 탭: 이달의 제철 술 ── */
  const SEASON = {
    1: ["겨울 신주 ‘시보리타테’ 생사케가 한창이에요", ["시보리타테", "아이스와인", "꼬냑 XO"]],
    2: ["갓 짠 생주(나마자케)와 따뜻하게 데운 준마이가 좋은 때", ["나마자케", "준마이", "포트"]],
    3: ["봄의 시작 — 가벼운 로제와 스파클링으로", ["로제", "스파클링", "프로세코"]],
    4: ["벚꽃 철 ‘하나미’ 사케와 프로방스 로제", ["준마이 긴죠", "프로방스 로제", "샴페인"]],
    5: ["초여름 — 산뜻한 소비뇽 블랑·그뤼너 펠틀리너", ["소비뇽 블랑", "그뤼너 펠틀리너", "알바리뇨"]],
    6: ["장마 전 청량하게 — 하이볼과 라거", ["하이볼", "라거", "비뉴 베르드"]],
    7: ["여름 사케 ‘나쓰자케’와 차갑게 칠링한 화이트", ["나쓰자케", "리슬링", "로제"]],
    8: ["한여름 — 탄산과 청량감이 최고", ["스파클링 사케", "하이볼", "카바"]],
    9: ["가을 숙성 사케 ‘히야오로시’ 출하 시작", ["히야오로시", "피노 누아", "보졸레"]],
    10: ["히야오로시 제철 — 버섯·생선구이와 함께", ["히야오로시", "기모토", "네비올로"]],
    11: ["햇와인 보졸레 누보(셋째 목요일)와 진한 레드의 계절", ["보졸레", "카베르네 소비뇽", "시라"]],
    12: ["연말 — 샴페인으로 축배, 포트·꼬냑으로 마무리", ["샴페인", "포트", "꼬냑"]],
  };
  function seasonCard() {
    const m = new Date(Date.now() + 9 * 3600e3).getUTCMonth() + 1;
    const [text, words] = SEASON[m];
    return card("d-season", `📅 ${m}월의 제철 술`, `<p class="d-why">${esc(text)}</p>
      <div class="chips" style="margin:6px 0 0;padding:0">${words.map((w) => `<a class="chip" href="#/search?q=${enc(w)}">${esc(w)}</a>`).join("")}</div>`);
  }

  /* ── 셀러 탭: 오늘 열기 좋은 내 병 ── */
  function cellarCard() {
    const C = A().cellar?.(), P = window.Pairing; if (!C || !P) return "";
    const list = C.pairingList().filter((x) => x.st?.c === "ready");
    const x = pick(list, 3); if (!x) return "";
    let best = null;
    try {
      const sid = P.styleOf(x.it), b = sid && P.data.beverages.find((v) => v.id === sid);
      if (b) best = P.data.foods.map((f) => ({ f, ...P.engine.scorePairing(b, f) })).sort((a, c) => c.score - a.score).slice(0, 3);
    } catch {}
    return card("d-cellar", "🥂 오늘 열기 좋은 내 병", `
      <a class="d-main" href="#/cellar/${enc(x.id)}">
        <span class="dot cat-${esc(x.it.cat || "wine")}">${window.bottle(x.it.cat || "wine")}</span>
        <span><div class="d-title">${esc(x.name)}${x.vintage ? ` <b class="vin">${esc(x.vintage)}</b>` : ""}</div><div class="d-sub">${esc(x.st.t)} ${esc(x.win || "")} · ${x.qty}병</div></span></a>
      ${best ? `<p class="d-sub" style="margin-top:8px">함께 먹으면 좋은 음식</p><div class="chips" style="margin:4px 0 0;padding:0">${best.map((r) => `<a class="chip" href="#/pair?f=${enc(r.f.name_ko)}">${esc(r.f.name_ko)} <small>${r.score}</small></a>`).join("")}</div>` : ""}`);
  }

  /* ── 랭킹 탭: 산지 이야기 (풍경 사진) ── */
  // [한글 이름, 위키백과(영문) 문서, 이야기, 앱 검색어]
  const REGIONS = [
    ["부르고뉴 코트 드 뉘", "Vosne-Romanée", "로마네 콩티가 있는 본 로마네 마을. 한 줄 차이로 등급이 갈리는 ‘클리마’ 밭들이 유네스코 세계유산에 올라 있어요.", "본 로마네"],
    ["보르도 생테밀리옹", "Saint-Émilion", "중세 석회암 마을과 메를로 포도밭이 어우러진 우안의 중심. 마을 전체가 세계유산이에요.", "생테밀리옹"],
    ["샹파뉴 오빌레르", "Hautvillers", "수도사 동 페리뇽이 샴페인 양조를 다듬었다고 전해지는 언덕 마을이에요.", "샴페인"],
    ["론 에르미타주", "Tain-l'Hermitage", "론 강가 가파른 화강암 언덕에서 시라 한 품종으로 장기 숙성형 레드를 만들어요.", "에르미타주"],
    ["피에몬테 바롤로", "Barolo, Piedmont", "‘와인의 왕’ 바롤로의 고향. 가을이면 랑게 언덕이 안개(네비아)에 잠겨 네비올로라는 이름이 붙었어요.", "바롤로"],
    ["토스카나 몬탈치노", "Montalcino", "산지오베제 100%로 만드는 브루넬로 디 몬탈치노의 언덕 마을이에요.", "브루넬로"],
    ["포르투갈 도우루 밸리", "Alto Douro Wine Region", "계단식 편암 포도밭이 강을 따라 이어지는 포트 와인의 고향, 세계유산이에요.", "포트"],
    ["독일 모젤", "Mosel (wine region)", "강변 급경사 점판암 밭에서 가볍고 산뜻한 리슬링이 나와요.", "모젤 리슬링"],
    ["오스트리아 바하우", "Wachau", "도나우 강 계곡의 계단식 밭 — 그뤼너 펠틀리너와 리슬링의 명산지예요.", "바하우"],
    ["스페인 리오하", "Haro, La Rioja", "보데가가 모인 아로 마을. 미국·프랑스 오크로 오래 숙성한 템프라니요가 유명해요.", "리오하"],
    ["스페인 헤레스", "Jerez de la Frontera", "셰리의 고향. 플로르 효모 아래 숙성하는 피노부터 진한 올로로소까지 만들어요.", "셰리"],
    ["헝가리 토카이", "Tokaj wine region", "귀부 포도로 만드는 토카이 아수 — 루이 14세가 ‘와인의 왕’이라 불렀다는 스위트 와인이에요.", "토카이"],
    ["미국 나파 밸리", "Napa Valley", "1976년 ‘파리의 심판’ 이후 세계적 까베르네 소비뇽 산지로 떠올랐어요.", "나파 까베르네"],
    ["호주 바로사 밸리", "Barossa Valley", "100년 넘은 고목 쉬라즈가 남아 있는 진하고 풍성한 레드의 산지예요.", "바로사 쉬라즈"],
    ["뉴질랜드 말보로", "Marlborough, New Zealand", "자몽·패션프루트 향이 터지는 소비뇽 블랑으로 세계를 놀라게 한 곳이에요.", "말보로 소비뇽 블랑"],
    ["아르헨티나 멘도사", "Mendoza Province", "안데스 고지대의 강한 햇살이 진한 말벡을 만들어요.", "말벡"],
    ["남아공 스텔렌보스", "Stellenbosch", "케이프 더치 양식 와이너리와 산이 어우러진 남아공 와인의 중심지예요.", "피노타지"],
    ["스코틀랜드 스페이사이드", "River Spey", "스페이 강을 따라 50곳 넘는 증류소가 모인 싱글 몰트의 심장부예요.", "스페이사이드"],
    ["스코틀랜드 아일라", "Islay", "바닷바람과 피트 연기의 섬 — 라프로익·아드벡·라가불린의 고향이에요.", "아일라"],
    ["미국 켄터키", "Bardstown, Kentucky", "‘세계 버번의 수도’ 바즈타운. 석회암 지하수가 버번의 맛을 만든다고 해요.", "버번"],
    ["프랑스 꼬냑", "Cognac, Charente", "샤랑트 강가 마을. 그랑드 샹파뉴의 백악질 토양 원액이 최고급으로 꼽혀요.", "꼬냑"],
    ["프랑스 아르마냑", "Armagnac", "꼬냑보다 오래된 프랑스 브랜디의 고향, 단식 증류의 깊은 풍미가 특징이에요.", "아르마냑"],
    ["일본 니가타", "Uonuma, Niigata", "눈 녹은 물과 고햐쿠만고쿠 쌀 — 깔끔한 ‘탄레이 가라쿠치’ 사케의 본고장이에요.", "핫카이산"],
    ["일본 교토 후시미", "Fushimi-ku, Kyoto", "부드러운 연수가 솟는 사케 양조 마을. 겟케이칸 등 오래된 양조장이 모여 있어요.", "겟케이칸"],
    ["일본 고베 나다", "Nada-Gogō", "‘미야미즈’라는 경수로 힘 있는 사케를 빚는 일본 최대 양조 지역이에요.", "기쿠마사무네"],
    ["중국 마오타이진", "Maotai, Guizhou", "적수하 강가의 작은 마을에서 장향형 백주 마오타이가 탄생했어요.", "마오타이"],
    ["중국 사오싱", "Shaoxing", "운하의 도시 — 찹쌀로 빚어 오래 숙성한 황주(소흥주)의 고향이에요.", "소흥주"],
    ["한국 안동", "Andong", "500년 내림 가양주 전통의 안동소주와 하회마을의 고장이에요.", "안동소주"],
  ];
  const IMG_KEY = (t) => "regionImg." + t;
  async function loadRegionImage(title) {
    const S = A().store;
    const c = S.get(IMG_KEY(title), null);
    if (c && Date.now() - c.at < 30 * 86400e3) return c.img;
    let img = null;
    try {
      const s = await (await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${enc(title.replace(/ /g, "_"))}`)).json();
      const src = s.originalimage?.source || s.thumbnail?.source || "";
      let file = decodeURIComponent(src.split("/").pop() || "");
      if (src.includes("/thumb/")) file = decodeURIComponent(src.split("/").slice(-2, -1)[0] || "");
      if (file && !/map|locator|location|flag|coat_of_arms|logo|\.svg/i.test(file)) {
        const q = await (await fetch(`https://commons.wikimedia.org/w/api.php?action=query&titles=File:${enc(file)}&prop=imageinfo&iiprop=extmetadata|url&iiurlwidth=900&format=json&origin=*`)).json();
        const ii = Object.values(q.query?.pages || {})[0]?.imageinfo?.[0];
        if (ii?.thumburl) {
          const md = ii.extmetadata || {}, strip = (h) => String(h || "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
          img = { url: ii.thumburl, page: ii.descriptionurl, artist: strip(md.Artist?.value).slice(0, 60) || "작자 미상", license: strip(md.LicenseShortName?.value) || "" };
        }
      }
    } catch {}
    S.set(IMG_KEY(title), { img, at: Date.now() });
    return img;
  }
  function regionCard() {
    const r = pick(REGIONS, 4);
    const [name, title, story, q] = r;
    return card("d-region", "🗺 오늘의 산지 이야기", `
      <div class="d-photo" data-title="${esc(title)}"><div class="d-photo-ph">${esc(name)}</div></div>
      <div class="d-title" style="margin-top:10px">${esc(name)}</div>
      <p class="d-why">${esc(story)}</p>
      <a class="d-link" href="#/search?q=${enc(q)}">이 산지의 술 찾아보기 ›</a>`);
  }
  async function hydrate(root) {
    const box = root.querySelector(".d-photo[data-title]"); if (!box) return;
    const img = await loadRegionImage(box.dataset.title);
    if (!img || !box.isConnected) return;
    box.innerHTML = `<img src="${esc(img.url)}" alt="" loading="lazy" decoding="async" />
      <a class="d-credit" href="${esc(img.page)}" target="_blank" rel="noopener">📷 ${esc(img.artist)}${img.license ? ` · ${esc(img.license)}` : ""} · Wikimedia Commons</a>`;
    const im = box.querySelector("img");
    im.onerror = () => { box.innerHTML = `<div class="d-photo-ph">${esc(box.dataset.title)}</div>`; };
  }

  // 화면 맨 아래에 붙인다
  function mount(el, which) {
    if (!el) return;
    const html = { pair: pairCard, search: () => drinkCard() + seasonCard(), cellar: cellarCard, ranking: regionCard }[which]?.() || "";
    if (!html) return;
    const wrap = document.createElement("div");
    wrap.className = "daily-wrap";
    wrap.innerHTML = html;
    el.appendChild(wrap);
    hydrate(wrap);
  }
  window.Daily = { mount, pairCard, drinkCard, seasonCard, cellarCard, regionCard };
})();
