/* 오늘술상 화면 언어 — 한국어(기본) · 日本語 · English
 * 화면에 나오는 고정 문구를 사전으로 바꾼다. 술 이름은 언어별 이름(en/ja)을 우선해 보여 준다.
 * 사전에 없는 문구는 한국어 그대로 둔다. */
(() => {
  // [한국어, 日本語, English]
  const D = [
    ["페어링", "ペアリング", "Pairing"], ["술검색", "お酒検索", "Search"], ["셀러", "セラー", "Cellar"], ["랭킹", "ランキング", "Ranking"],
    ["설정", "設定", "Settings"], ["나의 와인셀러", "マイセラー", "My Cellar"], ["뒤로", "戻る", "Back"],
    ["오늘 뭐 드세요?", "今日は何を食べますか?", "What are you eating today?"],
    ["음식을 입력하면 어울리는 와인·사케·위스키·꼬냑·중국술·전통주를 점수 순으로 골라 드려요", "料理を入れると合うワイン・日本酒・ウイスキー・コニャック・中国酒・韓国酒をスコア順に選びます", "Enter a dish and we rank the wines, sake, whisky, cognac, baijiu and Korean drinks that pair best"],
    ["오늘의 한 잔을", "今日の一杯を", "Find today's"], ["찾아보세요", "探しましょう", "perfect glass"],
    ["초성(ㅂㅂㄴ) · 한국어 · English · 日本語 · 中文", "韓国語 · English · 日本語 · 中文 で検索", "Search in Korean · English · 日本語 · 中文"],
    ["단어로 검색 (발베, 獺祭)", "キーワード検索 (獺祭)", "Search by word"],
    ["단어로 검색 (양념갈비, 연어)", "キーワード検索 (焼肉)", "Search by word"],
    ["단어로 검색 (광어회, 마라탕)", "キーワード検索 (刺身)", "Search by word"],
    ["음성으로 검색", "音声で検索", "Search by voice"], ["술 이름을 말해 보세요", "お酒の名前を話してください", "Say the name of a drink"],
    ["음식 이름을 말해 보세요", "料理名を話してください", "Say the name of a dish"],
    ["사진으로 검색", "写真で検索", "Search by photo"], ["라벨을 찍으면 이름을 읽어 찾아요", "ラベルを撮ると名前を読み取ります", "Snap a label and we read the name"],
    ["분류로 검색", "カテゴリで検索", "Browse by category"], ["한식·중식·일식 등 분류에서 음식을 골라요", "韓国料理・中華・和食などから選ぶ", "Pick a dish from Korean, Chinese, Japanese…"],
    ["분류에서 음식을 고르면 내 셀러에서 찾아요", "カテゴリから料理を選ぶとセラーから探します", "Pick a dish and we search your cellar"],
    ["지우기", "クリア", "Clear"], ["듣고 있어요… 말씀해 주세요", "聞いています…話してください", "Listening… please speak"],
    ["음성을 알아듣지 못했어요. 다시 말씀해 주세요", "聞き取れませんでした。もう一度どうぞ", "Didn't catch that. Please try again"],
    ["마이크 권한을 허용해 주세요", "マイクの許可をオンにしてください", "Please allow microphone access"],
    ["이 브라우저는 음성 검색을 지원하지 않아요. Chrome·Safari 최신 버전에서 써 주세요.", "このブラウザは音声検索に対応していません。最新のChrome・Safariをご利用ください。", "This browser doesn't support voice search. Please use the latest Chrome or Safari."],
    ["총", "全", "Total"], ["종 수록", "種収録", " drinks"], ["내 셀러", "マイセラー", "My cellar"], ["병", "本", " btl"], ["지금 시음 적기", "今が飲み頃", "Ready to drink now"],
    ["최근 본 술", "最近見たお酒", "Recently viewed"], ["수록된 술", "収録されたお酒", "In our database"], ["일치 없음", "該当なし", "No match"],
    ["최근 검색한 음식", "最近検索した料理", "Recent dishes"], ["이런 음식은 어때요?", "こんな料理はいかが?", "Try one of these"],
    ["분류로 고르기", "カテゴリから選ぶ", "Pick by category"], ["내 셀러에서 고르기", "マイセラーから選ぶ", "From my cellar"], ["목록에서 고르기", "リストから選ぶ", "From the list"],
    ["한식", "韓国料理", "Korean"], ["중식", "中華", "Chinese"], ["일식", "和食", "Japanese"], ["양식", "洋食", "Western"], ["아시아", "アジア", "Asian"], ["안주·디저트", "おつまみ・デザート", "Snacks & dessert"],
    ["전체", "すべて", "All"], ["와인", "ワイン", "Wine"], ["사케", "日本酒", "Sake"], ["위스키", "ウイスキー", "Whisky"], ["꼬냑", "コニャック", "Cognac"],
    ["중국술", "中国酒", "Baijiu"], ["한국술", "韓国酒", "Korean"], ["맥주", "ビール", "Beer"], ["칵테일·보드카 등", "カクテル・ウォッカ等", "Cocktails & spirits"],
    ["개요", "概要", "Overview"], ["가격", "価格", "Price"], ["품종", "品種", "Grapes"], ["평가", "評価", "Ratings"],
    ["기본 정보", "基本情報", "Basic info"], ["생산자", "生産者", "Producer"], ["국가 · 산지", "国 · 産地", "Country · region"], ["스타일", "スタイル", "Style"],
    ["도수", "度数", "ABV"], ["산지", "産地", "Region"], ["현지가", "現地価格", "Local price"], ["현지 참고가", "現地参考価格", "Local ref. price"],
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
    ["점", "点", "pt"], ["더 보기", "もっと見る", "More"], ["구글 추천 검색어", "Googleのおすすめ検索", "Google suggestions"],
  ];
  const map = { ja: new Map(), en: new Map() };
  for (const [ko, ja, en] of D) { map.ja.set(ko, ja); map.en.set(ko, en); }
  let lang = "ko";
  try { lang = JSON.parse(localStorage.getItem("sulsajeon.lang") || '"ko"') || "ko"; } catch {}
  const t = (s) => (lang === "ko" ? s : map[lang]?.get(s) ?? s);
  // 화면에 그려진 고정 문구를 통째로 바꾼다 (텍스트·placeholder·aria-label)
  function translate(root) {
    if (lang === "ko" || !root) return;
    const m = map[lang];
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n; (n = tw.nextNode());) {
      const raw = n.nodeValue, k = raw.trim();
      if (!k || !/[가-힣]/.test(k)) continue;
      const v = m.get(k);
      if (v != null) n.nodeValue = raw.replace(k, v);
      else { const r = k.match(/^(\d[\d,]*)\s*(종|병|건|점)$/); if (r) n.nodeValue = raw.replace(k, r[1] + (lang === "ja" ? { 종: "種", 병: "本", 건: "件", 점: "点" }[r[2]] : { 종: "", 병: " btl", 건: "", 점: " pt" }[r[2]])); }
    }
    root.querySelectorAll?.("[placeholder],[aria-label]").forEach((el) => {
      for (const a of ["placeholder", "aria-label"]) { const v = el.getAttribute(a); if (v && m.has(v)) el.setAttribute(a, m.get(v)); }
    });
  }
  window.I18N = { lang, t, translate, langs: [["ko", "한국어"], ["ja", "日本語"], ["en", "English"]] };
})();
