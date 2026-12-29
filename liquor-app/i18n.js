/* 오늘술상 화면 언어 — 한국어(기본) · 日本語 · English
 * 화면에 나오는 고정 문구를 사전으로 바꾼다. 술 이름은 언어별 이름(en/ja)을 우선해 보여 준다.
 * 사전에 없는 문구는 한국어 그대로 둔다. */
(() => {
  // [한국어, 日本語, English]
  const D = [
    ["페어링", "ペアリング", "Pairing"], ["술검색", "お酒検索", "Search"], ["셀러", "セラー", "Cellar"], ["랭킹", "ランキング", "Ranking"],
    ["설정", "設定", "Settings"], ["나의 와인셀러", "マイセラー", "My Cellar"], ["뒤로", "戻る", "Back"],
    ["오늘 뭐 드세요?", "今日は何を食べますか?", "What are you eating today?"],
    ["음식을 입력하면 어울리는 와인·사케·위스키·꼬냑·중국술·전통주를 점수 순으로 골라 드려요", "料理を入れると合うワイン・日本酒・ウイスキー・コニャック・中国酒・韓国酒をスコア順に選びます", "Enter a dish and we'll rank the wines, sake, whisky, cognac, baijiu and Korean drinks that pair best"],
    ["오늘의 한 잔을", "今日の一杯を", "Find today's"], ["찾아보세요", "探しましょう", "perfect glass"],
    ["초성(ㅂㅂㄴ) · 한국어 · English · 日本語 · 中文", "韓国語 · English · 日本語 · 中文 で検索", "Search in Korean · English · 日本語 · 中文"],
    ["단어로 검색 (발베, 獺祭)", "キーワード検索 (獺祭)", "Search by name"],
    ["단어로 검색 (양념갈비, 연어)", "キーワード検索 (焼肉)", "Search by name"],
    ["단어로 검색 (광어회, 마라탕)", "キーワード検索 (刺身)", "Search by name"],
    ["음성으로 검색", "音声で検索", "Search by voice"], ["술 이름을 말해 보세요", "お酒の名前を話してください", "Say the name of a drink"],
    ["음식 이름을 말해 보세요", "料理名を話してください", "Say the name of a dish"],
    ["사진으로 검색", "写真で検索", "Search by photo"], ["라벨을 찍으면 이름을 읽어 찾아요", "ラベルを撮ると名前を読み取ります", "Snap a label and we'll read it"],
    ["분류로 검색", "カテゴリで検索", "Browse by category"], ["한식·중식·일식 등 분류에서 음식을 골라요", "韓国料理・中華・和食などから選ぶ", "Pick a dish: Korean, Chinese, Japanese and more"],
    ["분류에서 음식을 고르면 내 셀러에서 찾아요", "カテゴリから料理を選ぶとセラーから探します", "Pick a dish and we'll find matches in your cellar"],
    ["지우기", "クリア", "Clear"], ["듣고 있어요… 말씀해 주세요", "聞いています…話してください", "Listening…"],
    ["음성을 알아듣지 못했어요. 다시 말씀해 주세요", "聞き取れませんでした。もう一度どうぞ", "Sorry, I didn't catch that. Please try again."],
    ["마이크 권한을 허용해 주세요", "マイクの許可をオンにしてください", "Please allow microphone access"],
    ["이 브라우저는 음성 검색을 지원하지 않아요. Chrome·Safari 최신 버전에서 써 주세요.", "このブラウザは音声検索に対応していません。最新のChrome・Safariをご利用ください。", "This browser doesn't support voice search. Please use the latest Chrome or Safari."],
    ["총", "全", "Total"], ["종 수록", "種収録", " drinks"], ["내 셀러", "マイセラー", "My cellar"], ["병", "本", " bottles"], ["지금 시음 적기", "今が飲み頃", "Ready to drink now"],
    ["최근 본 술", "最近見たお酒", "Recently viewed"], ["수록된 술", "収録されたお酒", "In our database"], ["일치 없음", "該当なし", "No match"],
    ["최근 검색한 음식", "最近検索した料理", "Recent dishes"], ["이런 음식은 어때요?", "こんな料理はいかが?", "Try one of these"],
    ["분류로 고르기", "カテゴリから選ぶ", "Pick by category"], ["내 셀러에서 고르기", "マイセラーから選ぶ", "From my cellar"], ["목록에서 고르기", "リストから選ぶ", "From the list"],
    ["한식", "韓国料理", "Korean"], ["중식", "中華", "Chinese"], ["일식", "和食", "Japanese"], ["양식", "洋食", "Western"], ["아시아", "アジア", "Asian"], ["안주·디저트", "おつまみ・デザート", "Snacks & dessert"],
    ["전체", "すべて", "All"], ["와인", "ワイン", "Wine"], ["사케", "日本酒", "Sake"], ["위스키", "ウイスキー", "Whisky"], ["꼬냑", "コニャック", "Cognac"],
    ["중국술", "中国酒", "Baijiu"], ["한국술", "韓国酒", "Korean"], ["맥주", "ビール", "Beer"], ["칵테일·보드카 등", "カクテル・ウォッカ等", "Cocktails & spirits"],
    ["개요", "概要", "Overview"], ["가격", "価格", "Price"], ["품종", "品種", "Grapes"], ["평가", "評価", "Ratings"],
    ["기본 정보", "基本情報", "Basic info"], ["생산자", "生産者", "Producer"], ["국가 · 산지", "国 · 産地", "Country · region"], ["스타일", "スタイル", "Style"],
    ["도수", "度数", "ABV"], ["산지", "産地", "Region"], ["현지가", "現地価格", "Local price"], ["현지 참고가", "現地参考価格", "Local reference price"],
    ["셀러에 추가", "セラーに追加", "Add to cellar"], ["셀러 분석", "セラー分析", "Cellar analysis"], ["페어링 검색", "ペアリング検索", "Pairing search"],
    ["시음 적기", "飲み頃", "Drink now"], ["숙성 중", "熟成中", "Aging"], ["정점 지남", "ピーク過ぎ", "Past peak"], ["보유 목록", "保有リスト", "My bottles"],
    ["백업", "バックアップ", "Backup"], ["화면 언어", "表示言語", "Language"], ["화면 스타일", "画面スタイル", "Appearance"], ["색 테마", "カラーテーマ", "Color theme"],
    ["글꼴", "フォント", "Font"], ["밝기", "明るさ", "Brightness"], ["글자 크기", "文字サイズ", "Text size"], ["시스템 따라", "システムに合わせる", "System"],
    ["라이트", "ライト", "Light"], ["다크", "ダーク", "Dark"], ["보통", "標準", "Normal"], ["크게", "大", "Large"], ["아주 크게", "特大", "Extra large"],
    ["데이터", "データ", "Data"], ["검색 팁", "検索のヒント", "Search tips"], ["저장", "保存", "Save"], ["연결 테스트", "接続テスト", "Test connection"],
    ["최근 본 기록 지우기", "閲覧履歴を消去", "Clear recently viewed"], ["웹 검색·사진 캐시 지우기", "ウェブ検索・写真キャッシュを消去", "Clear web & photo cache"],
    ["내 수정·저장 정보 모두 지우기", "自分の編集・保存をすべて消去", "Clear all my edits & saves"],
    ["Google 검색 보강 (선택)", "Google検索で補完 (任意)", "Google search boost (optional)"],
    ["고르는 즉시 앱 전체에 적용돼요. 와인·사케 등 술 종류별 색은 구분을 위해 그대로 둡니다.", "選ぶとすぐアプリ全体に反映されます。お酒の種類ごとの色はそのままです。", "Applied instantly. Drink-type colors stay the same for clarity."],
    ["이름순", "名前順", "A–Z"], ["최신 순위 공식 사이트", "最新ランキング公式サイト", "Official ranking sites"],
    ["어울리는 음식", "合う料理", "Food pairings"], ["다른 음식으로 찾아보기", "他の料理で探す", "Try another dish"],
    ["예시 · 삼겹살 구이", "例 · サムギョプサル", "Example · grilled pork belly"], ["음식을 입력하면 바뀝니다", "料理を入れると変わります", "Changes when you enter a dish"],
    ["점", "点", "pts"], ["더 보기", "もっと見る", "More"], ["구글 추천 검색어", "Googleのおすすめ検索", "Google suggestions"],
  ];
  const map = { ja: new Map(), en: new Map(), fr: new Map(), it: new Map(), zh: new Map() };
  const ML = ["fr", "it", "zh"];   // 이 언어들은 없는 문구를 영어로 보여 준다
  let lang = "ko";
  try { lang = JSON.parse(localStorage.getItem("sulsajeon.lang") || '"ko"') || "ko"; } catch {}
  // 사전은 i18n-dict.js가 나중에 로드되므로 처음 쓸 때 만든다
  let built = false, PAT = [], W = {};
  function build() {
    if (built) return; built = true;
    const X = window.I18N_X || { ui: [], pat: [], wja: {}, wen: {} };
    for (const [ko, ja, en] of [...D, ...X.ui]) { if (!ko) continue; if (ja) map.ja.set(ko, ja); if (en) map.en.set(ko, en); }
    PAT = X.pat; W = lang === "ja" ? X.wja : X.wen;
    if (ML.includes(lang)) {
      for (const [ko, v] of Object.entries(X.ml?.[lang] || {})) map[lang].set(ko, v);
      for (const [ko, v] of map.en) if (!map[lang].has(ko)) map[lang].set(ko, v);   // 번역이 없으면 영어
      const PL = X.pml?.[lang] || {};
      PAT = X.pat.map(([re, ja, en]) => [re, ja, PL[re.source] ?? en]);
      // 단어: 그 언어 사전 → (중국어는 한자로만 된 일본어 표기) → 영어
      const kanjiOnly = (x) => x && !/[\u3040-\u30ff]/.test(x);
      W = { ...X.wen, ...(lang === "zh" ? Object.fromEntries(Object.entries(X.wja).filter(([, v]) => kanjiOnly(v))) : {}), ...(X.wml?.[lang] || {}) };
    }
  }
  const H = /[가-힣]/;
  const UNIT = { ja: { 종: "種", 병: "本", 건: "件", 점: "点", 개: "件", 회: "回", 곳: "か所", 년: "年" }, en: { 종: "", 병: " btl", 건: "", 점: " pt", 개: "", 회: "×", 곳: "", 년: " yr" } };
  // 한글 → 가타카나 (외래어 산지·이름용 마지막 수단)
  const KC = ["g", "kk", "n", "d", "tt", "r", "m", "b", "pp", "s", "ss", "", "j", "jj", "ch", "k", "t", "p", "h"];
  const KV = ["a", "e", "ya", "e", "o", "e", "yo", "ye", "o", "wa", "we", "we", "yo", "u", "wo", "we", "wi", "yu", "u", "ui", "i"];
  const KF = ["", "ク", "ク", "ク", "ン", "ン", "ン", "ト", "ル", "ル", "ル", "ル", "ル", "ル", "ル", "ル", "ム", "プ", "プ", "ス", "ッ", "ン", "ジ", "チ", "ク", "ト", "プ", ""];
  const R = (x) => x.split(" ");
  const ROW = { "": R("ア イ ウ エ オ"), g: R("ガ ギ グ ゲ ゴ"), k: R("カ キ ク ケ コ"), n: R("ナ ニ ヌ ネ ノ"), d: R("ダ ディ ドゥ デ ド"), t: R("タ ティ トゥ テ ト"),
    r: R("ラ リ ル レ ロ"), m: R("マ ミ ム メ モ"), b: R("バ ビ ブ ベ ボ"), p: R("パ ピ プ ペ ポ"), s: R("サ シ ス セ ソ"), j: R("ジャ ジ ジュ ジェ ジョ"), ch: R("チャ チ チュ チェ チョ"), h: R("ハ ヒ フ ヘ ホ") };
  const ALIAS = { kk: "k", tt: "t", pp: "p", ss: "s", jj: "ch" };
  const VI = { a: 0, i: 1, u: 2, e: 3, o: 4 };
  const kana = (c, v) => {
    c = ALIAS[c] ?? c; const r = ROW[c];
    if (VI[v] != null) return r[VI[v]];
    if (v === "ui") return r[2] + "イ";
    const base = v.slice(1);
    if (v[0] === "y") {
      if (!c) return { a: "ヤ", u: "ユ", o: "ヨ", e: "イェ" }[base];
      if (c === "s") return { a: "シャ", u: "シュ", o: "ショ", e: "シェ" }[base];
      if (c === "j" || c === "ch") return r[VI[base]];
      return r[1] + { a: "ャ", u: "ュ", o: "ョ", e: "ェ" }[base];
    }
    if (!c) return { a: "ワ", i: "ウィ", e: "ウェ", o: "ウォ" }[base];
    return r[2] + { a: "ァ", i: "ィ", e: "ェ", o: "ォ" }[base];
  };
  function translit(s) {
    let out = "";
    for (const ch of s) {
      const c = ch.charCodeAt(0) - 0xac00;
      if (c < 0 || c > 11171) { out += ch; continue; }
      const i = Math.floor(c / 588), v = Math.floor((c % 588) / 28), f = c % 28;
      out += kana(KC[i], KV[v]) + KF[f];
    }
    return out;
  }
  const isSentence = (s) => /(니다|어요|에요|예요|해요|돼요|이다|한다|된다|있다|[다요음함]\.?)$/.test(s) || s.split(/\s+/).length > 5;
  function core(k) {
    let v = map[lang].get(k); if (v != null) return v;
    const u = k.match(/^([\d,]+)\s*(종|병|건|점|개|회|곳|년)$/);
    if (u) { const one = u[1] === "1", n = u[1], w = u[2];   // 언어별 단위 (영어·프랑스어·이탈리아어는 단수·복수)
      if (lang === "ja") return n + UNIT.ja[w];
      if (lang === "zh") return n + { 종: "款", 병: "瓶", 건: "条", 점: "分", 개: "个", 회: "次", 곳: "处", 년: "年" }[w];
      const U = { en: { 종: ["type", "types"], 병: ["bottle", "bottles"], 점: ["pt", "pts"], 곳: ["place", "places"], 년: ["yr", "yrs"] },
        fr: { 종: ["sorte", "sortes"], 병: ["bouteille", "bouteilles"], 점: ["pt", "pts"], 곳: ["lieu", "lieux"], 년: ["an", "ans"] },
        it: { 종: ["tipo", "tipi"], 병: ["bottiglia", "bottiglie"], 점: ["pt", "pt"], 곳: ["luogo", "luoghi"], 년: ["anno", "anni"] } }[lang];
      if (w === "회") return n + "×"; const pair = U?.[w]; return pair ? n + " " + pair[one ? 0 : 1] : n; }
    const PL = window.I18N_X?.patl?.[lang]; if (PL) for (const [re, f] of PL) { const r = k.match(re); if (r) return f.replace(/\$(\d)/g, (_, i) => r[+i] || ""); }   // v314: 언어별 숫자 문장 패턴
    for (const [re, ja, en] of PAT) { const r = k.match(re); const f = lang === "ja" ? ja : en; if (r && f) return f.replace(/\$(\d)/g, (_, i) => tr(r[+i] || "", false)); }
    return null;
  }
  // 한 문구 번역: 통째 → 앞뒤 기호 떼고 → 패턴 → ' · ' 조각 → 단어 단위(데이터 문맥이면 가타카나)
  function tr(s, data) {
    if (!s || !H.test(s)) return s;
    const pre = s.match(/^[^\p{L}\p{N}$’‘(]*/u)[0], suf = s.slice(pre.length).match(/[\s›↗:·]*$/)[0];
    const k = s.slice(pre.length, s.length - suf.length);
    let v = core(s) ?? (k !== s ? core(k) : null);
    if (v != null) return core(s) != null ? v : pre + v + suf;
    if (k.includes(" · ")) return pre + k.split(" · ").map((x) => tr(x, data)).join(" · ") + suf;
    const all = (parts, j) => { const o = parts.map((x) => tr(x, data)); return o.some((x) => H.test(x)) ? s : pre + o.join(j) + suf; };
    if (k.includes(", ") && !isSentence(k)) return all(k.split(", "), lang === "ja" ? "、" : ", ");
    if (/[^\s]·[^\s]/.test(k) && !isSentence(k)) return all(k.split("·"), lang === "ja" ? "・" : " · ");
    if (isSentence(k)) {   // 문장 여러 개: 문장마다 번역이 있으면 이어 붙인다
      const ps = k.split(/(?<=\.)\s+/);
      if (ps.length > 1) { const o = ps.map((x) => core(x) ?? (H.test(x) ? null : x)); if (o.every((x) => x != null)) return pre + o.join(" ") + suf; }
      return s;
    }
    // (괄호) 안쪽도 따로
    const pm = k.match(/^(.+?)\s*\((.+)\)$/); if (pm) { const a = tr(pm[1], data), b = tr(pm[2], data); if (a !== pm[1] || b !== pm[2]) return pre + a + (lang === "ja" ? "(" + b + ")" : ` (${b})`) + suf; }
    const words = k.split(/\s+/); let hit = 0;
    const one = (w) => { if (!H.test(w)) return w; const t = W[w] ?? map[lang].get(w) ?? (() => { const q = w.match(/^(\(?)([\d,]+(?:종|병|건|점|개|회|곳|년))(\)?)$/); const c = q ? core(q[2]) : null; return c == null ? null : q[1] + c + q[3]; })(); if (t != null) return t; const m = w.match(/^(.+?)\((.+)\)$/); if (m) { const x = one(m[1]); if (x != null) return x + "(" + (H.test(m[2]) ? one(m[2]) ?? m[2] : m[2]) + ")"; } return null; };
    const out = words.map((w) => { const t = one(w); if (t != null && H.test(w)) hit++; return t; });
    if (out.some((x) => x == null) && !(lang === "ja" && data === "name")) return s;
    const res = words.map((w, i) => out[i] ?? translit(w));
    return pre + (lang === "ja" ? res.join(res.every((x) => /^[゠-ヿ・ー]+$/.test(x)) ? "・" : " ") : res.join(" ")) + suf;
  }
  const t = (s) => { if (lang === "ko") return s; build(); return core(s) ?? s; };
  const NAME = ".name,.names,.d-title,h2,#title";
  // 화면에 그려진 문구를 바꾼다 (텍스트·placeholder·aria-label)
  function translate(root) {
    if (lang === "ko" || !root) return;
    build();
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n; (n = tw.nextNode());) {
      const raw = n.nodeValue; if (!H.test(raw)) continue;
      const el = n.parentElement; if (!el || el.closest("script,style,input,textarea,[data-no-tr]")) continue;
      const k = raw.trim();
      // 영어: 숫자 바로 뒤에 따로 붙은 단위(예: <b>1</b>병)는 단수·복수를 맞춘다
      if ((k === "병" || k === "종") && ["en", "fr", "it"].includes(lang) && n.previousSibling?.textContent?.trim() === "1") { n.nodeValue = raw.replace(k, { en: { 병: "bottle", 종: "type" }, fr: { 병: "bouteille", 종: "sorte" }, it: { 병: "bottiglia", 종: "tipo" } }[lang][k]); continue; }
      const v = tr(k, el.closest(NAME) ? "name" : "");
      if (v !== k) n.nodeValue = raw.replace(k, v);
    }
    root.querySelectorAll?.("[placeholder],[aria-label],[title]").forEach((el) => {
      for (const a of ["placeholder", "aria-label", "title"]) { const v = el.getAttribute(a); if (v && H.test(v)) { const x = tr(v, false); if (x !== v) el.setAttribute(a, x); } }
    });
  }
  const add = (ko, v) => { build(); if (ko && v && !map[lang].has(ko)) map[lang].set(ko, v); };
  window.I18N = { lang, t, translate, add, langs: [["ko", "한국어"], ["ja", "日本語"], ["en", "English"], ["fr", "Français"], ["zh", "中文"], ["it", "Italiano"]] };
})();
