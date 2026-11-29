/* 화면 고정 문구 [한국어, 日本語, English] */
(window.I18N_X = window.I18N_X || { ui: [], pat: [], wja: {}, wen: {} }).ui.push(
  ["오늘술상", "今日の酒膳", "Today's Pairing"], ["Food First · 오늘술상", "Food First · 今日の酒膳", "Food First · Today's Pairing"],
  ["오늘의 추천", "今日のおすすめ", "Today's picks"],
  ["🍽 오늘의 페어링 추천", "🍽 今日のおすすめペアリング", "🍽 Today's pairing pick"],
  ["🍷 오늘의 한 병 추천", "🍷 今日のおすすめの一本", "🍷 Today's bottle pick"],
  ["🥂 오늘 열기 좋은 내 병 추천", "🥂 今日開けたいマイボトル", "🥂 A bottle of yours to open today"],
  ["🗺 오늘의 산지 이야기 추천", "🗺 今日の産地ストーリー", "🗺 Today's region story"],
  ["전체 순위 보기", "全ランキングを見る", "See full ranking"], ["이 산지의 술 찾아보기", "この産地のお酒を探す", "Find drinks from here"],
  ["함께 먹으면 좋은 음식", "一緒に楽しみたい料理", "Great with"],
  ["페어링 원칙", "ペアリングの原則", "Pairing guide"], ["페어링", "ペアリング", "Pairing"],
  ["한식 음식", "韓国料理", "Korean dishes"], ["중식 음식", "中華料理", "Chinese dishes"], ["일식 음식", "和食", "Japanese dishes"],
  ["양식 음식", "洋食", "Western dishes"], ["아시아 음식", "アジア料理", "Asian dishes"], ["안주·디저트 음식", "おつまみ・デザート", "Snacks & desserts"],
  ["전통주", "韓国の伝統酒", "Korean traditional"],
  ["와인 · 레드", "ワイン · 赤", "Wine · Red"], ["와인 · 화이트", "ワイン · 白", "Wine · White"],
  // 셀러
  ["현지 참고가 합계", "現地参考価格の合計", "Total local ref. price"], ["＋ 셀러에 추가", "＋ セラーに追加", "＋ Add to cellar"], ["＋ 내 셀러에 추가", "＋ マイセラーに追加", "＋ Add to my cellar"],
  ["📊 셀러 분석", "📊 セラー分析", "📊 Cellar analysis"], ["시음 기록", "テイスティング記録", "Tasting log"],
  ["음식을 고르면 내 셀러에 있는 술 중에서만 어울리는 병을 점수 순으로 골라 드려요", "料理を選ぶと、マイセラーのお酒の中から合うボトルをスコア順に選びます", "Pick a dish and we rank matching bottles from your cellar"],
  ["묶어 보기", "まとめて表示", "Group"], ["묶지 않기", "まとめない", "Ungroup"], ["술 종류", "お酒の種類", "Type"], ["국가", "国", "Country"],
  ["지남", "ピーク過ぎ", "Past"], ["언제든", "いつでも", "Anytime"], ["적기순", "飲み頃順", "By window"], ["최근 구매", "最近購入", "Recent buys"],
  ["시세", "相場", "Market price"], ["이름", "名前", "Name"],
  ["셀러 기록은 이 휴대폰에만 저장돼요. 폰을 바꾸거나 앱 데이터를 지우기 전에 백업 파일을 저장해 두세요.", "セラーの記録はこのスマホにだけ保存されます。機種変更やアプリデータ消去の前にバックアップを保存してください。", "Your cellar is stored only on this phone. Save a backup before switching phones or clearing app data."],
  ["백업 파일 저장", "バックアップを保存", "Save backup"], ["백업 불러오기", "バックアップを読み込む", "Load backup"], ["엑셀(CSV) 저장", "Excel(CSV)で保存", "Save as Excel (CSV)"],
  ["시세 합계", "相場の合計", "Total value"], ["병당 평균", "1本あたり平均", "Avg per bottle"],
  ["시세는 앱 내장 현지 참고가 기준이에요. 셀러 화면의 ‘와인서쳐 시세 모두 불러오기’를 쓰면 와인은 더 정확해져요. 막대·칸을 누르면 어떤 술인지 보여요.", "相場はアプリ内蔵の現地参考価格に基づきます。セラー画面の「Wine-Searcher相場をすべて取得」を使うとワインはより正確になります。グラフをタップすると該当するお酒が表示されます。", "Values use the built-in local reference prices. Use 'Load all Wine-Searcher prices' on the cellar screen for more accurate wine prices. Tap a bar or cell to see which bottles."],
  ["살펴볼 점", "チェックポイント", "Things to check"], ["지금 상태", "現在の状態", "Current status"], ["연도별 마실 수 있는 병", "年ごとの飲み頃ボトル", "Drinkable bottles by year"],
  ["시음 적기 사다리", "飲み頃ラダー", "Drinking-window ladder"], ["와인 종류", "ワインの種類", "Wine types"], ["와인만", "ワインのみ", "Wine only"],
  ["국가 × 와인 종류", "国 × ワインの種類", "Country × wine type"], ["합계", "合計", "Total"], ["가격대", "価格帯", "Price range"], ["병당 시세", "1本あたりの相場", "Value per bottle"],
  ["$30 미만", "$30未満", "Under $30"], ["$200 이상", "$200以上", "$200+"], ["빈티지 분포", "ヴィンテージ分布", "Vintages"], ["마시는 속도", "消費ペース", "Drinking pace"],
  ["최근 12개월", "直近12か月", "Last 12 months"], ["재고 소진", "在庫がなくなるまで", "Stock lasts"], ["내 평균 점수", "自分の平均スコア", "My avg rating"], ["상태 분포", "状態の分布", "Status"],
  ["곧 적기에 들어오는 병", "まもなく飲み頃になるボトル", "Entering the window soon"],
  ["보유", "保有", "Owned"], ["보유 정보", "保有情報", "Bottle info"], ["셀러에서 삭제", "セラーから削除", "Remove from cellar"], ["🍷 한 병 마셨어요", "🍷 1本飲みました", "🍷 I drank one"],
  ["상태", "状態", "Status"], ["수정", "編集", "Edit"], ["정보 수정", "情報を編集", "Edit info"], ["확인", "確認", "Check"],
  ["올해", "今年", "This year"], ["디캔팅", "デキャンタ", "Decanting"], ["불필요", "不要", "Not needed"],
  ["자동 추정 — 장기 숙성형 산지·생산자. 실제 적기는 빈티지 작황·보관 상태에 따라 달라요.", "自動推定 — 長期熟成型の産地・生産者。実際の飲み頃はヴィンテージの出来や保管状態で変わります。", "Auto-estimate — long-aging region/producer. The real window depends on vintage and storage."],
  ["자동 추정 — 사케는 신선할 때 — 냉장 보관 기준 구매 후 1~2년 이내. 실제 적기는 빈티지 작황·보관 상태에 따라 달라요.", "自動推定 — 日本酒は新鮮なうちに。冷蔵保存で購入後1〜2年以内。実際の飲み頃は保管状態で変わります。", "Auto-estimate — sake is best fresh: within 1–2 years of purchase, refrigerated."],
  ["자동 추정 — 증류주는 병 숙성이 거의 없어 언제든 (개봉 후 1~2년 내 권장). 실제 적기는 빈티지 작황·보관 상태에 따라 달라요.", "自動推定 — 蒸留酒は瓶内熟成がほぼないのでいつでもOK(開栓後1〜2年以内推奨)。", "Auto-estimate — spirits barely age in bottle, so anytime (finish within 1–2 years of opening)."],
  // 검색·상세
  ["📚 수록된 술", "📚 収録されたお酒", "📚 In our database"], ["🌐 웹에서 찾기", "🌐 ウェブで探す", "🌐 Search the web"],
  ["술 정보 보기 (설명·가격·평가)", "お酒の情報を見る(説明・価格・評価)", "View details (notes, price, ratings)"],
  ["테이스팅 노트", "テイスティングノート", "Tasting notes"], ["NOSE 향", "NOSE 香り", "NOSE"], ["PALATE 맛", "PALATE 味わい", "PALATE"], ["FINISH 여운", "FINISH 余韻", "FINISH"],
  ["맛 프로파일", "味わいプロファイル", "Taste profile"], ["산도", "酸味", "Acidity"], ["당도", "甘さ", "Sweetness"], ["탄닌", "タンニン", "Tannin"], ["바디", "ボディ", "Body"],
  ["알코올", "アルコール", "Alcohol"], ["감칠맛", "旨味", "Umami"], ["향 강도", "香りの強さ", "Aroma intensity"], ["오크", "オーク", "Oak"],
  ["마시는 법", "飲み方", "How to drink"], ["서빙 온도", "提供温度", "Serving temp"], ["잔", "グラス", "Glass"], ["상온", "常温", "Room temp"],
  ["잘 어울려요", "よく合う", "Pairs well"], ["피하세요", "避けたい", "Avoid"], ["대표 산지", "代表的な産地", "Key regions"], ["대표 라인업", "代表的なラインナップ", "Line-up"],
  ["원료", "原料", "Ingredients"], ["원료·스타일", "原料・スタイル", "Ingredients & style"], ["원료·캐스크", "原料・樽", "Grain & cask"], ["원료·향형", "原料・香型", "Grain & aroma type"],
  ["포도·크뤼", "ブドウ・クリュ", "Grapes & cru"], ["쌀·정미", "米・精米", "Rice & polishing"],
  ["공신력 있는 평가", "信頼できる評価", "Trusted ratings"], ["수상", "受賞", "Awards"], ["수상 이력 — 연도별 확인", "受賞歴 — 年ごとに確認", "Awards — check by year"],
  ["연도별 결과 확인", "年ごとの結果を確認", "See results by year"], ["최근 빈티지 통상 범위", "最近のヴィンテージの通常範囲", "Typical recent range"], ["최상위권", "最上位", "Top tier"],
  ["이 술의 최신 점수·수상 이력은 출처에서 확인", "このお酒の最新スコア・受賞歴は出典で確認", "Check the source for latest scores and awards"],
  ["출처 확인 ↗", "出典を確認 ↗", "Check source ↗"], ["사용자 평균 근사치", "ユーザー平均の近似値", "Approx. user average"],
  ["와인서쳐 시세", "Wine-Searcher相場", "Wine-Searcher price"], ["와인서쳐에서 보기 ↗", "Wine-Searcherで見る ↗", "View on Wine-Searcher ↗"], ["최신 시세 확인", "最新相場を確認", "Check latest price"],
  ["생산국 소매가 → 달러", "生産国の小売価格 → ドル", "Local retail → USD"],
  ["현지 참고가는 추정치이며 환율은 열 때마다 최신으로 갱신됩니다. 조회 시점 실제 판매가는 위 사이트에서 확인하세요.", "現地参考価格は推定値で、為替レートは開くたびに最新に更新されます。実際の販売価格は上のサイトで確認してください。", "Local prices are estimates; FX rates refresh each time you open. Check the sites above for actual prices."],
  ["설정에서 Google 검색 키를 넣으면 와인서쳐 평균가를 불러와 표시해요. 지금은 링크로 확인하세요.", "設定でGoogle検索キーを入れるとWine-Searcherの平均価格を表示します。今はリンクで確認してください。", "Add a Google search key in Settings to show Wine-Searcher averages. For now, use the link."],
  ["설정에서 Google 검색 키를 넣으면 평점·평론가 점수·수상 이력을 실시간으로 불러올 수 있어요.", "設定でGoogle検索キーを入れると評価・評論家スコア・受賞歴をリアルタイムで取得できます。", "Add a Google search key in Settings to fetch ratings and awards live."],
  ["살 수 있는 곳", "購入できる場所", "Where to buy"], ["내 주변 와인샵", "近くのワインショップ", "Wine shops nearby"], ["내 주변 바틀샵", "近くのボトルショップ", "Bottle shops nearby"],
  ["내 주변 주류 판매점", "近くの酒販店", "Liquor stores nearby"], ["온라인으로 주문하고 가까운 매장에서 픽업", "オンラインで注文して近くの店舗で受け取り", "Order online, pick up nearby"],
  ["지도는 휴대폰 위치로 가까운 매장을 보여줘요. 오늘술상은 위치를 받거나 저장하지 않아요.", "地図はスマホの位置情報で近くの店舗を表示します。本アプリは位置情報を受け取ったり保存したりしません。", "Maps use your phone's location; this app never receives or stores it."],
  ["네이버 쇼핑 ↗", "Naverショッピング ↗", "Naver Shopping ↗"], ["네이버 지도 ↗", "Naverマップ ↗", "Naver Map ↗"], ["카카오맵 ↗", "カカオマップ ↗", "Kakao Map ↗"],
  ["Google 쇼핑 ↗", "Googleショッピング ↗", "Google Shopping ↗"], ["楽天 (일본) ↗", "楽天 ↗", "Rakuten (Japan) ↗"], ["京东 (중국) ↗", "京東 (中国) ↗", "JD.com (China) ↗"],
  ["구글에서 ‘", "Googleで「", "More on Google: ‘"], ["’ 더 보기", "」をもっと見る", "’"], ["’ 검색", "」を検索", "’ search"],
  ["수록 제품", "収録製品", "Products"], ["이 스타일의 술", "このスタイルのお酒", "Drinks in this style"], ["궁합", "相性", "Match"],
  ["페어링 7원칙 점수", "ペアリング7原則のスコア", "Score by the 7 principles"], ["원칙별 배점 합계 100", "原則ごとの配点 合計100", "Points per principle (total 100)"],
  ["NV / 미입력", "NV / 未入力", "NV / not set"], ["명주", "名酒", "Famous liquor"], ["BNIC 등급", "BNIC等級", "BNIC grade"],
  ["인기 최상위권 브랜드 — 실시간 순위는 랭킹 탭", "人気最上位ブランド — 最新順位はランキングタブへ", "Top-ranked brand — see Ranking tab for live ranks"],
  ["샤또", "シャトー", "Château"],
  // 랭킹
  ["사케 랭킹", "日本酒ランキング", "Sake ranking"], ["와인 랭킹", "ワインランキング", "Wine ranking"], ["위스키 랭킹", "ウイスキーランキング", "Whisky ranking"],
  ["꼬냑 랭킹", "コニャックランキング", "Cognac ranking"], ["중국술 랭킹", "中国酒ランキング", "Baijiu ranking"], ["맥주 랭킹", "ビールランキング", "Beer ranking"],
  ["さけのわ 인기 랭킹 (일본 최대 사케 유저 평점)", "さけのわ 人気ランキング(日本最大の日本酒ユーザー評価)", "Sakenowa popularity ranking (Japan's largest sake user ratings)"],
  ["평가 기준: さけのわ (Sakenowa)", "評価基準: さけのわ", "Rated by: Sakenowa"], ["가격 높은순", "価格の高い順", "Price: high to low"], ["가격 낮은순", "価格の安い順", "Price: low to high"],
  ["일본 최대 사케 체크인 앱 인기 랭킹", "日本最大の日本酒チェックインアプリの人気ランキング", "Popularity ranking from Japan's largest sake app"],
  ["전 세계 사용자 평점 평균(5점 만점)", "世界のユーザー評価の平均(5点満点)", "Global user average (out of 5)"], ["미국 와인 전문지(100점 만점)", "米国のワイン専門誌(100点満点)", "US wine magazine (out of 100)"],
  ["로버트 파커 와인 애드버킷(100점 만점)", "ロバート・パーカー ワイン・アドヴォケイト(100点満点)", "Robert Parker Wine Advocate (out of 100)"], ["제임스 서클링(100점 만점)", "ジェームス・サックリング(100点満点)", "James Suckling (out of 100)"],
  ["세계 최대 맥주 체크인 앱 평점(5점 만점)", "世界最大のビールチェックインアプリの評価(5点満点)", "World's largest beer app rating (out of 5)"], ["맥주 평점 커뮤니티(100점 환산)", "ビール評価コミュニティ(100点換算)", "Beer rating community (out of 100)"],
  ["미국 양조협회 주최 세계 맥주 대회", "米国醸造者協会主催の世界ビール大会", "World Beer Cup by the US Brewers Association"], ["Whisky Magazine 주관 세계 위스키 어워드", "Whisky Magazine主催のワールド・ウイスキー・アワード", "World Whiskies Awards by Whisky Magazine"],
  ["International Spirits Challenge (영국)", "International Spirits Challenge (英国)", "International Spirits Challenge (UK)"], ["International Wine & Spirit Competition (영국)", "International Wine & Spirit Competition (英国)", "International Wine & Spirit Competition (UK)"],
  ["꼬냑 사무국(BNIC) 숙성 등급 규정", "コニャック事務局(BNIC)の熟成等級規定", "BNIC cognac age grades"], ["중국 전국평주회(1952~1989) 선정 '명주'", "中国全国評酒会(1952〜1989)選定の「名酒」", "China National Liquor Competition 'famous liquors' (1952–89)"],
  ["대한민국 우리술 품평회", "韓国 伝統酒品評会", "Korea Traditional Liquor Competition"], ["농림축산식품부 주최 전통주 품평회", "韓国農林畜産食品部主催の伝統酒品評会", "Traditional liquor competition by Korea's agriculture ministry"],
  ["대한민국주류대상", "韓国酒類大賞", "Korea Liquor Awards"], ["국내 주류 시장 소비자·전문가 평가 시상", "韓国の消費者・専門家による酒類アワード", "Korean consumer & expert awards"],
  ["우리술 대축제", "韓国伝統酒フェスティバル", "Korean Sool Festival"], ["한국 전통주 박람회·품평", "韓国伝統酒の博覧会・品評", "Korean traditional liquor fair"],
  ["브뤼셀 국제 품평회 Spirits Selection", "ブリュッセル国際コンクール Spirits Selection", "Concours Mondial de Bruxelles Spirits Selection"],
  ["점수는 최근 빈티지/출품 기준 통상 범위이며 '확인'은 출처에서 최신 점수를 보세요. 출처 링크는 해당 사이트로 한정한 구글 검색을 엽니다 — 맨 위 결과를 누르면 됩니다.", "スコアは最近のヴィンテージ・出品の通常範囲です。「確認」で出典の最新スコアを見てください。出典リンクはそのサイトに限定したGoogle検索を開きます。", "Scores are typical recent ranges; tap 'Check' for the latest at the source."],
  // 설정
  ["한국어", "한국어", "한국어"], ["와인 레드", "ワインレッド", "Wine red"], ["미드나잇 네이비", "ミッドナイトネイビー", "Midnight navy"], ["포레스트 그린", "フォレストグリーン", "Forest green"],
  ["샴페인 골드", "シャンパンゴールド", "Champagne gold"], ["모노 미니멀", "モノ・ミニマル", "Mono minimal"], ["그린 포털 (네이버풍)", "グリーンポータル(Naver風)", "Green portal (Naver-style)"],
  ["클린 화이트 (구글풍)", "クリーンホワイト(Google風)", "Clean white (Google-style)"],
  ["고딕", "ゴシック", "Sans"], ["산뜻한 기본", "すっきり標準", "Clean default"], ["둥글고 경쾌하게", "丸くて軽やか", "Round & light"], ["본고딕", "源ノ角ゴシック", "Noto Sans"],
  ["단정하고 반듯하게", "端正できちんと", "Neat & tidy"], ["또렷한 테크 감성", "くっきりテック風", "Crisp tech"], ["나눔고딕", "ナヌムゴシック", "Nanum Gothic"], ["친숙한 고딕", "親しみやすいゴシック", "Familiar sans"],
  ["고운돋움", "ゴウンドドゥム", "Gowun Dodum"], ["부드러운 손맛", "やわらかな手書き感", "Soft hand feel"], ["명조", "明朝", "Serif"], ["명조 제목", "明朝の見出し", "Serif headings"],
  ["본문은 고딕", "本文はゴシック", "Sans body"], ["함렛", "ハムレット", "Hahmlet"], ["모던 세리프", "モダンセリフ", "Modern serif"], ["고운바탕", "ゴウンバタン", "Gowun Batang"],
  ["책처럼 차분하게", "本のように落ち着いて", "Calm, book-like"], ["나눔명조", "ナヌム明朝", "Nanum Myeongjo"], ["클래식 와인 노트", "クラシックなワインノート", "Classic wine notes"],
  ["개성 (제목·손글씨)", "個性派(見出し・手書き)", "Display & handwriting"], ["도현 제목", "ドヒョン見出し", "Do Hyeon headings"], ["굵은 간판체", "太い看板風", "Bold signboard"],
  ["검은고딕 제목", "黒ゴシック見出し", "Black Han Sans headings"], ["강렬한 헤드라인", "インパクトのある見出し", "Strong headline"], ["주아 제목", "ジュア見出し", "Jua headings"],
  ["동글동글 귀엽게", "まるくてかわいく", "Round & cute"], ["싱글데이", "シングルデイ", "Single Day"], ["말랑말랑 장난스럽게", "ふわふわ遊び心", "Soft & playful"],
  ["하이멜로디 손글씨", "ハイメロディ手書き", "Hi Melody handwriting"], ["통통 튀는 메모 느낌", "弾むメモ風", "Bouncy memo"], ["개구 손글씨", "ゲグ手書き", "Gaegu handwriting"],
  ["손으로 쓴 시음 노트", "手書きのテイスティングノート", "Handwritten tasting notes"], ["가나Aa", "あアAa", "AaBb"],
  ["· 초성만:", "· 韓国語の子音だけ:", "· Initials only:"], ["· 일부 글자:", "· 一部の文字:", "· Partial:"], ["· 섞어서:", "· 混ぜて:", "· Mixed:"],
  ["· 영어·일본어·중국어:", "· 英語・日本語・中国語:", "· English/Japanese/Chinese:"],
  ["· 없는 술은 Enter 또는 구글 추천어를 누르면 웹에서 정보를 모아 같은 형식으로 보여줍니다", "· 収録外のお酒はEnterかGoogleの候補を押すと、ウェブから情報を集めて同じ形式で表示します", "· For drinks not in the DB, press Enter or a Google suggestion to collect info from the web"],
  ["API 키", "APIキー", "API key"], ["검색 엔진 ID (cx)", "検索エンジンID (cx)", "Search engine ID (cx)"],
  // 페어링 결과
  ["🍷 내 셀러에서 고르기", "🍷 マイセラーから選ぶ", "🍷 From my cellar"], ["📋 목록에서 고르기", "📋 リストから選ぶ", "📋 From the list"],
  ["고구마 요리", "さつまいも料理", "Sweet potato dishes"], ["단 디저트", "甘いデザート", "Sweet desserts"], ["숙성 치즈", "熟成チーズ", "Aged cheese"], ["매운 요리", "辛い料理", "Spicy dishes"],
  ["회", "刺身", "Sashimi"], ["회·초밥", "刺身・寿司", "Sashimi & sushi"], ["야키토리", "焼き鳥", "Yakitori"],
  ["단 디저트(와인이 시게 느껴짐)", "甘いデザート(ワインが酸っぱく感じる)", "Sweet desserts (wine tastes sour)"],
  ["매운 양념(탄닌·알코올 증폭)", "辛い味付け(タンニン・アルコールが強調)", "Spicy sauces (amplify tannin & alcohol)"],
  ["회·굴 등 날 해산물(금속성 비린맛)", "刺身・牡蠣などの生の魚介(金属的な生臭さ)", "Raw seafood like sashimi & oysters (metallic taste)"],
  ["회·초밥(향이 압도)", "刺身・寿司(香りが勝ちすぎる)", "Sashimi & sushi (aroma overpowers)"],
  ["탄산·맥주 섞기(빠른 취기)", "炭酸・ビールで割る(酔いが早い)", "Mixing with soda/beer (gets you drunk fast)"], ["공복 음용", "空腹時に飲む", "Drinking on an empty stomach"],
  ["차게(8~10℃)", "冷やして(8〜10℃)", "Chilled (8–10℃)"], ["상온, 작은 잔으로 조금씩", "常温で、小さな杯で少しずつ", "Room temp, small sips"],
  ["소형 백주잔(10~15ml)", "小さな白酒杯(10〜15ml)", "Small baijiu cup (10–15 ml)"], ["보르도 글라스", "ボルドーグラス", "Bordeaux glass"], ["록 글라스", "ロックグラス", "Rocks glass"],
  ["물 몇 방울", "水を数滴", "A few drops of water"], ["온더락 · 미즈와리 · 오유와리(따뜻한 물)", "ロック · 水割り · お湯割り", "On the rocks · with water · with hot water"],
  ["어린 빈티지 1~2시간", "若いヴィンテージは1〜2時間", "Young vintages 1–2 hours"],
);
/* 동적 문구 패턴: [정규식, 日本語, English] — $1..$9는 다시 번역된다 */
window.I18N_X.pat.push(
  [/^수록 ([\d,]+)종$/, "収録$1種", "$1 in DB"], [/^보유 ([\d,]+)종 중$/, "保有$1種から", "from $1 you own"], [/^음식 ([\d,]+)종$/, "料理$1種", "$1 dishes"],
  [/^([\d,]+)종 · ([\d,]+)병$/, "$1種 · $2本", "$1 kinds · $2 bottles"],
  [/^(\d+)위 (.+) (\d+)점 ·$/, "$1位 $2 $3点 ·", "#$1 $2 $3 pts ·"],
  [/^더 보기 \(([\d,]+)개 남음\)$/, "もっと見る(残り$1件)", "More ($1 left)"],
  [/^검증된 조합: (.+)$/, "定番の組み合わせ: $1", "Proven match: $1"],
  [/^(.+)[와과]의 궁합$/, "$1との相性", "Match with $1"],
  [/^(.+)에 어울리는 술$/, "$1に合うお酒", "Drinks for $1"],
  [/^예시 · (.+)$/, "例 · $1", "Example · $1"],
  [/^데일리샷에서 ‘(.+)’ 찾기$/, "デイリーショットで「$1」を探す", "Find ‘$1’ on Dailyshot"],
  [/^(.+?)의 (.+?)산 (.+) \(([\d.~%]+)\)\.$/, "$1による$2産の$3($4)。", "$3 from $2 by $1 ($4)."],
  [/^(시음 적기|숙성 중|정점 지남|언제든) (\d{4}[–-]\d{4})$/, "$1 $2", "$1 $2"],
  [/^(\d+)회$/, "$1回", "$1×"], [/^(\d+)년치$/, "$1年分", "$1 yrs"], [/^기타 (\d+)곳$/, "その他$1か所", "$1 others"],
  [/^총 (\d+)병을 마셨어요\. 최근 12개월 속도라면 지금 재고는 약 (\d+)년치예요\.$/, "これまでに$1本飲みました。直近12か月のペースなら、今の在庫は約$2年分です。", "You've drunk $1 bottles. At the last 12 months' pace, your stock lasts about $2 years."],
  [/^정점이 지났을 수 있는 병 (\d+)병: (.+)$/, "ピークを過ぎたかもしれないボトル($1本): $2", "Possibly past peak ($1): $2"],
  [/^각 해에 시음 적기 안에 있는 병 수예요\. 언제 마셔도 되는 술\(증류주 등\) (\d+)병은 빠져 있어요\.$/, "各年に飲み頃を迎えているボトル数です。いつ飲んでもよいお酒(蒸留酒など)$1本は除いています。", "Bottles inside their window each year. $1 anytime bottles (spirits etc.) are excluded."],
  [/^앱 버전 (\S+) · 수록 ([\d,]+)종 · 내가 수정한 술 (\d+)건 · 내가 저장한 술 (\d+)건$/, "アプリ版 $1 · 収録$2種 · 編集したお酒$3件 · 保存したお酒$4件", "App $1 · $2 drinks · $3 edited · $4 saved"],
  [/^(\d+)월의 제철 술 추천$/, "$1月の旬のおすすめ", "In season for month $1"], [/^📅 (\d+)월의 제철 술 추천$/, "📅 $1月の旬のおすすめ", "📅 In season this month"],
  [/^📋 수록된 (.+) \((.+)\)$/, "📋 収録された$1($2)", "📋 $1 in our DB ($2)"],
  [/^(.+) 평가 기관$/, "$1の評価機関", "$1 rating bodies"],
  [/^올해 (\d+)$/, "今年 $1", "This year $1"],
  [/^참고: 앱 내장 현지 참고가 (.+) \(빈티지 무관 추정\)$/, "参考: アプリ内蔵の現地参考価格 $1(ヴィンテージ不問の推定)", "Ref: built-in local price $1 (any vintage, estimate)"],
  [/^(.+) · ([\d,]+)종$/, "$1 · $2種", "$1 · $2"],
  [/^(\d+)점$/, "$1点", "$1 pts"],
  [/^(\d+)년부터 · (\d+)년 뒤$/, "$1年から · $2年後", "from $1 · in $2 yrs"],
  [/^(.+) 외 (\d+)종$/, "$1 ほか$2種", "$1 and $2 more"],
);
/* 음식 이름 — 한국어|日本語|English */
window.I18N_X.ui.push(...`삼겹살 구이|サムギョプサル(豚バラ焼き)|Grilled pork belly
삼겹살|サムギョプサル|Pork belly
스테이크|ステーキ|Steak
광어회|ヒラメの刺身|Flatfish sashimi
해물파전|海鮮チヂミ|Seafood pancake
소갈비 구이 (양념)|牛カルビ焼き(タレ)|Marinated beef short ribs
불고기|プルコギ|Bulgogi
돼지갈비 (양념)|豚カルビ(タレ)|Marinated pork ribs
제육볶음|豚肉の辛炒め(チェユクポックム)|Spicy stir-fried pork
닭갈비|タッカルビ|Dakgalbi (spicy chicken)
후라이드 치킨|フライドチキン|Fried chicken
양념치킨|ヤンニョムチキン|Korean sweet-spicy chicken
떡볶이|トッポッキ|Tteokbokki
김치찌개|キムチチゲ|Kimchi stew
된장찌개|テンジャンチゲ(味噌チゲ)|Doenjang stew
보쌈 / 수육|ポッサム / スユク(茹で豚)|Bossam / boiled pork
족발|チョッパル(豚足)|Jokbal (pork trotters)
소갈비찜|牛カルビの蒸し煮(カルビチム)|Braised beef short ribs
잡채|チャプチェ|Japchae
비빔밥|ビビンバ|Bibimbap
광어회 / 흰살 생선회|ヒラメ・白身魚の刺身|Flatfish / white-fish sashimi
간장게장|カンジャンケジャン|Soy-marinated crab
고등어구이|サバの塩焼き|Grilled mackerel
장어구이 (양념)|うなぎのタレ焼き|Grilled eel (glazed)
물냉면|水冷麺|Cold buckwheat noodles
순두부찌개|スンドゥブチゲ|Soft tofu stew
낙지볶음 / 쭈꾸미볶음|テナガダコ・イイダコの辛炒め|Spicy stir-fried octopus
초밥 (스시)|寿司|Sushi
참치회 (도로)|マグロの刺身(トロ)|Tuna sashimi (toro)
연어회|サーモンの刺身|Salmon sashimi
덴푸라 (튀김)|天ぷら|Tempura
야키토리 (타레)|焼き鳥(タレ)|Yakitori (tare)
돈카츠|とんかつ|Tonkatsu
돈코츠 라멘|豚骨ラーメン|Tonkotsu ramen
오뎅탕 / 어묵탕|おでん|Oden (fish cake soup)
스키야키|すき焼き|Sukiyaki
아게다시 도후 / 두부 요리|揚げ出し豆腐・豆腐料理|Agedashi tofu
사바 시오야키|サバの塩焼き|Saba shioyaki
립아이 스테이크|リブアイステーキ|Ribeye steak
안심 스테이크|ヒレステーキ|Tenderloin steak
양갈비 구이|ラムチョップのグリル|Grilled lamb chops
바비큐 립|バーベキューリブ|BBQ ribs
로스트 치킨|ローストチキン|Roast chicken
오리 가슴살 구이|鴨胸肉のロースト|Seared duck breast
토마토 파스타|トマトパスタ|Tomato pasta
까르보나라 / 크림 파스타|カルボナーラ・クリームパスタ|Carbonara / cream pasta
마르게리타 피자|マルゲリータピザ|Pizza Margherita
페퍼로니 피자|ペパロニピザ|Pepperoni pizza
버섯 리조또|きのこのリゾット|Mushroom risotto
버섯 리조토|きのこのリゾット|Mushroom risotto
생굴|生牡蠣|Raw oysters
랍스터 버터구이|オマール海老のバター焼き|Butter-grilled lobster
흰살생선 구이 (레몬)|白身魚のグリル(レモン)|Grilled white fish (lemon)
연어 스테이크|サーモンステーキ|Salmon steak
샐러드|サラダ|Salad
샤퀴테리 (하몽·살라미)|シャルキュトリー(生ハム・サラミ)|Charcuterie (jamón, salami)
염소치즈 샐러드|シェーヴルチーズのサラダ|Goat cheese salad
숙성 하드치즈 (파르미지아노·콩테)|熟成ハードチーズ(パルミジャーノ・コンテ)|Aged hard cheese (Parmigiano, Comté)
블루치즈|ブルーチーズ|Blue cheese
푸아그라|フォアグラ|Foie gras
태국 그린커리|タイのグリーンカレー|Thai green curry
마파두부|麻婆豆腐|Mapo tofu
북경오리|北京ダック|Peking duck
탕수육|酢豚(タンスユク)|Sweet & sour pork
딤섬 / 만두|点心・餃子|Dim sum / dumplings
초콜릿 케이크|チョコレートケーキ|Chocolate cake
과일 타르트|フルーツタルト|Fruit tart
치즈케이크|チーズケーキ|Cheesecake
동파육|東坡肉(トンポーロー)|Dongpo pork
깐풍기|カンプンギ(鶏の甘辛揚げ)|Kkanpunggi (spicy garlic chicken)
짬뽕|チャンポン(韓国式辛い麺)|Jjamppong (spicy seafood noodles)
대게찜 / 꽃게찜|ズワイガニ・ワタリガニの蒸し|Steamed snow crab / blue crab
훈제연어|スモークサーモン|Smoked salmon
홍어삼합|ホンオ三合(発酵エイ・豚・キムチ)|Hongeo samhap (fermented skate)
육회|ユッケ|Yukhoe (beef tartare)
견과·건과일 안주|ナッツ・ドライフルーツ|Nuts & dried fruit
삼계탕|サムゲタン|Samgyetang
감자탕|カムジャタン|Pork bone stew
순대국밥|スンデクッパ|Sundae gukbap
순대|スンデ(韓国の腸詰め)|Sundae (Korean blood sausage)
곱창구이|コプチャン焼き(ホルモン焼き)|Grilled beef intestines
닭볶음탕|タッポックムタン(鶏の辛煮)|Spicy braised chicken
찜닭|チムタク|Jjimdak (braised chicken)
아구찜|アンコウの辛い蒸し煮|Spicy braised monkfish
갈치조림|タチウオの辛い煮付け|Braised cutlassfish
갈치구이|タチウオの塩焼き|Grilled cutlassfish
골뱅이무침|ツブ貝の和え物|Spicy sea snail salad
꼬막무침|ハイガイの和え物|Seasoned cockles
홍합탕|ムール貝のスープ|Mussel soup
육전|牛肉のジョン|Beef jeon
김치전|キムチチヂミ|Kimchi pancake
부대찌개|プデチゲ|Budae jjigae (army stew)
설렁탕|ソルロンタン|Seolleongtang (ox bone soup)
갈비탕|カルビタン|Galbitang (short rib soup)
물회|ムルフェ(冷たい刺身スープ)|Mulhoe (cold raw fish soup)
산낙지|サンナクチ(生ダコ)|Live octopus
닭발|鶏の足の辛炒め|Spicy chicken feet
오징어숙회|茹でイカ|Blanched squid
간장치킨|醤油チキン|Soy garlic chicken
곰장어구이|ヌタウナギ焼き|Grilled hagfish
떡갈비|トッカルビ|Tteokgalbi (grilled short-rib patty)
라면|ラーメン(韓国インスタント麺)|Ramyeon
김밥|キンパ|Gimbap
차돌박이|チャドルバギ(牛バラ薄切り焼き)|Thin-sliced brisket
한우 구이|韓牛の焼肉|Grilled Hanwoo beef
목살 구이|豚肩ロース焼き|Grilled pork neck
해물탕|ヘムルタン(海鮮鍋)|Spicy seafood stew
두부김치|豆腐キムチ|Tofu with stir-fried kimchi
어묵꼬치|おでん串|Fish cake skewers
불도장|仏跳牆|Buddha jumps over the wall
유산슬|三絲(ユサンスル)|Yusanseul (seafood stir-fry)
팔보채|八宝菜|Palbochae (eight-treasure stir-fry)
깐쇼새우|エビチリ(韓国式)|Kkanso shrimp
깐풍새우|エビの甘辛揚げ|Kkanpung shrimp
칠리새우|エビチリ|Chili shrimp
크림새우|エビマヨ|Cream shrimp
고추잡채|チンジャオロースー風炒め|Pepper japchae
양장피|ヤンジャンピ(冷菜盛り合わせ)|Yangjangpi (cold platter)
짜장면|ジャージャー麺|Jjajangmyeon
볶음밥|チャーハン|Fried rice
꿔바로우|鍋包肉(グオバオロウ)|Guobaorou
유린기|油淋鶏(ユーリンチー)|Youlin chicken
라조기|辣子鶏(ラーズーチー)|Lajogi (chili chicken)
라즈지|辣子鶏(ラーズーチー)|Laziji (chili chicken)
마라탕|麻辣湯|Malatang
마라샹궈|麻辣香鍋|Mala xiang guo
훠궈|火鍋|Hot pot
양꼬치|羊肉串|Lamb skewers
양고기 꼬치|羊肉串|Lamb skewers
멘보샤|メンボシャ(エビパン)|Shrimp toast
샤오롱바오|小籠包|Xiaolongbao
군만두|焼き餃子|Pan-fried dumplings
슈마이|焼売|Shumai
춘권|春巻き|Spring rolls
탄탄면|担々麺|Dan dan noodles
우육면|牛肉麺|Beef noodle soup
어향가지|魚香茄子|Fish-fragrant eggplant
토마토 달걀볶음|トマトと卵の炒め物|Tomato & egg stir-fry
오향장육|五香醤肉|Five-spice braised beef
해파리냉채|クラゲの冷菜|Jellyfish salad
궁보계정|宮保鶏丁|Kung pao chicken
회과육|回鍋肉|Twice-cooked pork
산라탕|酸辣湯|Hot & sour soup
탕추위|糖醋魚|Sweet & sour fish
광둥식 생선찜|広東風蒸し魚|Cantonese steamed fish
차샤오|叉焼(チャーシュー)|Char siu
해삼 요리|ナマコ料理|Sea cucumber
전복 굴소스볶음|アワビのオイスターソース炒め|Abalone in oyster sauce
소고기 굴소스볶음|牛肉のオイスターソース炒め|Beef in oyster sauce
차우멘|焼きそば(炒麺)|Chow mein
수자육|水煮肉|Shuizhu beef
량피|涼皮|Liangpi
피단두부|ピータン豆腐|Century egg tofu
계란탕|卵スープ|Egg drop soup
마늘 깐풍두부|豆腐のにんにく甘辛揚げ|Garlic kkanpung tofu
규동|牛丼|Gyudon
오야코동|親子丼|Oyakodon
가츠동|カツ丼|Katsudon
카이센동|海鮮丼|Kaisendon
우나동|うな丼|Unadon
가라아게|唐揚げ|Karaage
오코노미야키|お好み焼き|Okonomiyaki
타코야키|たこ焼き|Takoyaki
샤브샤브|しゃぶしゃぶ|Shabu-shabu
우동|うどん|Udon
소바|そば|Soba
야키소바|焼きそば|Yakisoba
야키토리 (소금)|焼き鳥(塩)|Yakitori (salt)
츠쿠네|つくね|Tsukune
쿠시카츠|串カツ|Kushikatsu
에다마메|枝豆|Edamame
히야얏코|冷奴|Hiyayakko
자완무시|茶碗蒸し|Chawanmushi
고등어 미소니|サバの味噌煮|Mackerel simmered in miso
방어 데리야키|ブリの照り焼き|Yellowtail teriyaki
은대구 미소구이|銀ダラの西京焼き|Miso black cod
니쿠자가|肉じゃが|Nikujaga
카레라이스|カレーライス|Curry rice
카츠카레|カツカレー|Katsu curry
오므라이스|オムライス|Omurice
쇼유 라멘|醤油ラーメン|Shoyu ramen
미소 라멘|味噌ラーメン|Miso ramen
방어회|ブリの刺身|Yellowtail sashimi
성게알 (우니)|ウニ|Sea urchin (uni)
연어알 (이쿠라)|イクラ|Salmon roe (ikura)
다마고야키|卵焼き|Tamagoyaki
유부초밥|いなり寿司|Inari sushi
아부리 초밥|炙り寿司|Aburi sushi
함박스테이크|ハンバーグ|Hamburg steak
고로케|コロッケ|Croquettes
에비후라이|エビフライ|Fried shrimp
야키니쿠|焼肉|Yakiniku
명란구이|焼き明太子|Grilled pollock roe
시샤모구이|ししゃも焼き|Grilled shishamo
이카야키|イカ焼き|Grilled squid
요세나베|寄せ鍋|Yosenabe
감바스 알 아히요|ガンバス・アル・アヒージョ|Gambas al ajillo
봉골레 파스타|ボンゴレ|Vongole pasta
알리오 올리오|ペペロンチーノ|Aglio e olio
라자냐|ラザニア|Lasagna
뇨끼|ニョッキ|Gnocchi
파에야|パエリア|Paella
비프 부르기뇽|ブフ・ブルギニョン|Boeuf bourguignon
수제 햄버거|手作りハンバーガー|Gourmet burger
피시 앤 칩스|フィッシュ&チップス|Fish & chips
슈니첼|シュニッツェル|Schnitzel
홍합 화이트와인찜|ムール貝の白ワイン蒸し|Mussels in white wine
카프레제|カプレーゼ|Caprese
부라타 샐러드|ブッラータのサラダ|Burrata salad
치즈 플래터|チーズの盛り合わせ|Cheese platter
치즈 퐁듀|チーズフォンデュ|Cheese fondue
키슈|キッシュ|Quiche
스테이크 타르타르|ステーキタルタル|Steak tartare
코코뱅|コック・オ・ヴァン|Coq au vin
오소부코|オッソブーコ|Osso buco
포크 벨리 로스트|ローストポークベリー|Roast pork belly
로스트비프|ローストビーフ|Roast beef
양송이 수프|マッシュルームスープ|Mushroom soup
클램 차우더|クラムチャウダー|Clam chowder
세비체|セビーチェ|Ceviche
타코|タコス|Tacos
클럽 샌드위치|クラブサンドイッチ|Club sandwich
에그 베네딕트|エッグベネディクト|Eggs Benedict
부야베스|ブイヤベース|Bouillabaisse
양고기 스튜|ラムシチュー|Lamb stew
포르케타|ポルケッタ|Porchetta
버팔로 윙|バッファローウィング|Buffalo wings
콰트로 포르마지 피자|クアトロフォルマッジ|Quattro formaggi pizza
참치 스테이크|マグロステーキ|Tuna steak
오리 콩피|鴨のコンフィ|Duck confit
라타투이|ラタトゥイユ|Ratatouille
쌀국수|フォー|Pho
팟타이|パッタイ|Pad thai
똠얌꿍|トムヤムクン|Tom yum goong
분짜|ブンチャー|Bun cha
나시고렝|ナシゴレン|Nasi goreng
탄두리 치킨|タンドリーチキン|Tandoori chicken
버터치킨 커리|バターチキンカレー|Butter chicken curry
반미|バインミー|Banh mi
월남쌈|生春巻き|Vietnamese spring rolls
쏨땀|ソムタム|Som tam
마싸만 커리|マッサマンカレー|Massaman curry
레드커리|レッドカレー|Red curry
사테|サテ|Satay
미고렝|ミーゴレン|Mie goreng
락사|ラクサ|Laksa
른당|ルンダン|Rendang
카오팟|カオパット|Khao pad
팟카파오|ガパオ|Pad kra pao
무삥|ムーピン|Moo ping
랍|ラープ|Larb
분보후에|ブンボーフエ|Bun bo Hue
반쎄오|バインセオ|Banh xeo
짜조|揚げ春巻き(チャーゾー)|Cha gio
껌땀|コムタム|Com tam
비리야니|ビリヤニ|Biryani
치킨 티카 마살라|チキンティッカマサラ|Chicken tikka masala
팔락 파니르|パラックパニール|Palak paneer
달 커리|ダルカレー|Dal curry
사모사|サモサ|Samosa
키마 커리|キーマカレー|Keema curry
로건 조시|ローガンジョシュ|Rogan josh
하이난 치킨라이스|海南チキンライス|Hainanese chicken rice
칠리크랩|チリクラブ|Chili crab
바쿠테|バクテー|Bak kut teh
나시르막|ナシレマ|Nasi lemak
차퀘이테우|チャークイティオ|Char kway teow
케밥|ケバブ|Kebab
샤와르마|シャワルマ|Shawarma
팔라펠|ファラフェル|Falafel
후무스|フムス|Hummus
루러우판|魯肉飯(ルーローハン)|Lu rou fan
과바오|割包(グアバオ)|Gua bao
지파이|鶏排(ジーパイ)|Taiwanese fried chicken
까코|カーコー(魚のスープ)|Ca kho
똠카까이|トムカーガイ|Tom kha gai
팟씨유|パッシーイウ|Pad see ew
룸피아|ルンピア|Lumpia
아도보|アドボ|Adobo
시니강|シニガン|Sinigang
레촌|レチョン|Lechon
마른오징어|するめ|Dried squid
노가리|干しスケトウダラ(ノガリ)|Dried pollock (nogari)
감자튀김|フライドポテト|French fries
나초|ナチョス|Nachos
소시지 구이|焼きソーセージ|Grilled sausages
육포|ビーフジャーキー|Beef jerky
버터 팝콘|バターポップコーン|Butter popcorn
땅콩|ピーナッツ|Peanuts
올리브|オリーブ|Olives
과일 플레이트|フルーツ盛り合わせ|Fruit plate
콘치즈|コーンチーズ|Corn cheese
계란말이|卵焼き(韓国式)|Rolled omelette
치즈스틱|チーズスティック|Cheese sticks
어니언링|オニオンリング|Onion rings
김부각|海苔の天ぷら(キムブガク)|Seaweed chips
프레첼|プレッツェル|Pretzels
감자칩|ポテトチップス|Potato chips
건과일|ドライフルーツ|Dried fruit
버섯구이|きのこのグリル|Grilled mushrooms
티라미수|ティラミス|Tiramisu
마카롱|マカロン|Macarons
크렘 브륄레|クレームブリュレ|Crème brûlée
판나코타|パンナコッタ|Panna cotta
바닐라 아이스크림|バニラアイス|Vanilla ice cream
다크초콜릿|ダークチョコレート|Dark chocolate
애플파이|アップルパイ|Apple pie
피칸 파이|ピーカンパイ|Pecan pie
까눌레|カヌレ|Canelé
크루아상|クロワッサン|Croissant
피낭시에|フィナンシェ|Financier
약과|薬菓(ヤックァ)|Yakgwa (honey cookie)
인절미|インジョルミ(きな粉餅)|Injeolmi (rice cake)
호떡|ホットク|Hotteok
팥빙수|パッピンス|Patbingsu
다이후쿠|大福|Daifuku
도라야키|どら焼き|Dorayaki
말차 디저트|抹茶スイーツ|Matcha dessert
망고 찹쌀밥|マンゴーもち米|Mango sticky rice
에그타르트|エッグタルト|Egg tart
츄러스|チュロス|Churros
와플|ワッフル|Waffles
크레페|クレープ|Crêpes
딸기 생크림 케이크|いちごのショートケーキ|Strawberry cream cake
레몬 타르트|レモンタルト|Lemon tart
초콜릿 무스|チョコレートムース|Chocolate mousse
브라우니|ブラウニー|Brownies
당근 케이크|キャロットケーキ|Carrot cake
드라이 에이징 립아이 스테이크|ドライエイジング・リブアイステーキ|Dry-aged ribeye
양갈비 로즈메리 구이|ラムチョップのローズマリー焼き|Rosemary lamb chops
베이징 카오야(북경오리)|北京ダック|Peking duck
홍소육(동파육)|紅焼肉(東坡肉)|Red-braised pork
돈코츠·사쓰마아게|豚骨・さつま揚げ|Tonkotsu & satsuma-age
땅콩·짭짤한 냉채|ピーナッツ・塩味の冷菜|Peanuts & salty cold dishes
말린 과일·견과|ドライフルーツ・ナッツ|Dried fruit & nuts
숙성 체다·콩테|熟成チェダー・コンテ|Aged cheddar & Comté`.split("\n").map((l) => l.split("|")));
/* 술 스타일·페어링 이유·원칙 — 한국어|日本語|English */
window.I18N_X.ui.push(...`카베르네 소비뇽|カベルネ・ソーヴィニヨン|Cabernet Sauvignon
까베르네 소비뇽|カベルネ・ソーヴィニヨン|Cabernet Sauvignon
메를로|メルロー|Merlot
피노 누아|ピノ・ノワール|Pinot Noir
시라 / 쉬라즈|シラー / シラーズ|Syrah / Shiraz
시라·쉬라즈|シラー・シラーズ|Syrah / Shiraz
시라|シラー|Syrah
쉬라즈|シラーズ|Shiraz
그르나슈|グルナッシュ|Grenache
말벡|マルベック|Malbec
산지오베제|サンジョヴェーゼ|Sangiovese
네비올로|ネッビオーロ|Nebbiolo
템프라니요|テンプラニーリョ|Tempranillo
진판델|ジンファンデル|Zinfandel
가메|ガメイ|Gamay
바르베라|バルベーラ|Barbera
샤르도네 (오크 숙성)|シャルドネ(樽熟成)|Chardonnay (oaked)
샤르도네|シャルドネ|Chardonnay
샤블리 (언오크 샤르도네)|シャブリ(樽なしシャルドネ)|Chablis (unoaked Chardonnay)
소비뇽 블랑|ソーヴィニヨン・ブラン|Sauvignon Blanc
리슬링 (드라이)|リースリング(辛口)|Riesling (dry)
리슬링 (오프드라이·카비넷)|リースリング(やや甘口・カビネット)|Riesling (off-dry / Kabinett)
리슬링|リースリング|Riesling
게뷔르츠트라미너|ゲヴュルツトラミネール|Gewürztraminer
슈냉 블랑|シュナン・ブラン|Chenin Blanc
알바리뇨|アルバリーニョ|Albariño
피노 그리지오 / 피노 그리|ピノ・グリージョ / ピノ・グリ|Pinot Grigio / Pinot Gris
비오니에|ヴィオニエ|Viognier
그뤼너 펠트리너|グリューナー・ヴェルトリーナー|Grüner Veltliner
드라이 로제|辛口ロゼ|Dry rosé
샴페인 / 전통방식 스파클링|シャンパーニュ / 伝統製法スパークリング|Champagne / traditional-method sparkling
샴페인·스파클링|シャンパーニュ・スパークリング|Champagne & sparkling
샴페인|シャンパーニュ|Champagne
포트|ポート|Port
소테른 (귀부 스위트)|ソーテルヌ(貴腐甘口)|Sauternes (noble sweet)
소테른|ソーテルヌ|Sauternes
피노 셰리|フィノ・シェリー|Fino sherry
준마이 (순미주)|純米酒|Junmai
준마이 긴조|純米吟醸|Junmai Ginjo
준마이 다이긴조|純米大吟醸|Junmai Daiginjo
혼조조|本醸造|Honjozo
긴조|吟醸|Ginjo
다이긴조|大吟醸|Daiginjo
기모토 / 야마하이|生酛 / 山廃|Kimoto / Yamahai
기모토·야마하이|生酛・山廃|Kimoto / Yamahai
나마자케 (생주)|生酒|Namazake (unpasteurized)
나마자케|生酒|Namazake
니고리 (탁주형)|にごり酒|Nigori (cloudy)
니고리|にごり酒|Nigori
고슈 (숙성 사케)|古酒(熟成酒)|Koshu (aged sake)
고슈|古酒|Koshu
스파클링 사케|スパークリング日本酒|Sparkling sake
셰리 캐스크 싱글몰트|シェリー樽シングルモルト|Sherry-cask single malt
싱글몰트 (셰리 캐스크)|シングルモルト(シェリー樽)|Single malt (sherry cask)
아일라 피티드 위스키|アイラ・ピーテッドウイスキー|Islay peated whisky
아일라 (피트)|アイラ(ピート)|Islay (peated)
피트 위스키|ピートウイスキー|Peated whisky
버번 위스키|バーボンウイスキー|Bourbon
버번|バーボン|Bourbon
재패니즈 위스키 하이볼|ジャパニーズウイスキーのハイボール|Japanese whisky highball
일본 위스키|ジャパニーズウイスキー|Japanese whisky
하이볼|ハイボール|Highball
꼬냑 VS·VSOP|コニャック VS・VSOP|Cognac VS / VSOP
꼬냑 XO|コニャック XO|Cognac XO
장향형 백주 (마오타이)|醤香型白酒(茅台)|Sauce-aroma baijiu (Moutai)
농향형 백주 (오량액)|濃香型白酒(五粮液)|Strong-aroma baijiu (Wuliangye)
청향형 백주 (분주·이과두주)|清香型白酒(汾酒・二鍋頭)|Light-aroma baijiu (Fenjiu, Erguotou)
백주 (장향형)|白酒(醤香型)|Baijiu (sauce aroma)
백주 (농향형)|白酒(濃香型)|Baijiu (strong aroma)
백주 (청향형)|白酒(清香型)|Baijiu (light aroma)
소흥주 (황주)|紹興酒(黄酒)|Shaoxing huangjiu
황주 (소흥주)|黄酒(紹興酒)|Huangjiu (Shaoxing)
막걸리|マッコリ|Makgeolli
약주·전통 청주|薬酒・韓国清酒|Yakju / cheongju
약주·청주|薬酒・清酒|Yakju / cheongju
증류식 소주 (화요·안동소주)|蒸留式焼酎(火堯・安東焼酎)|Distilled soju (Hwayo, Andong)
증류식 소주|蒸留式焼酎|Distilled soju
복분자주|覆盆子酒(ポップンジャ)|Bokbunja (black raspberry wine)
과실주|果実酒|Fruit wine
스카치 위스키 (논피트)|スコッチウイスキー(ノンピート)|Scotch (unpeated)
스카치 (논피트·블렌디드)|スコッチ(ノンピート・ブレンデッド)|Scotch (unpeated, blended)
희석식 소주 (초록병)|希釈式焼酎(緑の瓶)|Diluted soju (green bottle)
희석식 소주|希釈式焼酎|Diluted soju
레드|赤|Red
화이트|白|White
로제|ロゼ|Rosé
스파클링|スパークリング|Sparkling
주정강화|酒精強化|Fortified
스위트|甘口|Sweet
16~18℃|16〜18℃|16–18℃
14~16℃|14〜16℃|14–16℃
15~17℃|15〜17℃|15–17℃
12~14℃|12〜14℃|12–14℃
10~13℃|10〜13℃|10–13℃
8~10℃|8〜10℃|8–10℃
7~10℃|7〜10℃|7–10℃
8~11℃|8〜11℃|8–11℃
10~12℃|10〜12℃|10–12℃
6~9℃|6〜9℃|6–9℃
14~18℃|14〜18℃|14–18℃
7~9℃|7〜9℃|7–9℃
상온 또는 누루칸(40℃)|常温またはぬる燗(40℃)|Room temp or warm (40℃)
차게(8~12℃)|冷やして(8〜12℃)|Chilled (8–12℃)
차게 또는 아츠칸(50℃)|冷やして、または熱燗(50℃)|Chilled or hot (50℃)
상온 또는 칸자케(45~50℃)|常温または燗酒(45〜50℃)|Room temp or warmed (45–50℃)
차게(5~8℃)|冷やして(5〜8℃)|Chilled (5–8℃)
차게(5~10℃)|冷やして(5〜10℃)|Chilled (5–10℃)
상온 또는 누루칸|常温またはぬる燗|Room temp or lukewarm
차게(5℃)|冷やして(5℃)|Chilled (5℃)
니트 또는 물 몇 방울 (상온)|ストレートまたは加水数滴(常温)|Neat or a few drops of water
니트, 온더록 (상온~차게)|ストレート、ロック(常温〜冷やして)|Neat or on the rocks
얼음 + 탄산수 1:3~4 (차게)|氷+炭酸水 1:3〜4(冷やして)|Ice + soda 1:3–4
니트 (상온), 튤립 잔|ストレート(常温)、チューリップグラス|Neat, tulip glass
상온 또는 차게|常温または冷やして|Room temp or chilled
따뜻하게 (40~50℃), 말린 매실이나 생강을 곁들여|温めて(40〜50℃)、干し梅や生姜を添えて|Warm (40–50℃) with dried plum or ginger
차게 (5~8℃), 마시기 전에 살살 섞어서|冷やして(5〜8℃)、飲む前にやさしく混ぜて|Chilled (5–8℃), gently mixed
차게 또는 상온|冷やして、または常温|Chilled or room temp
차게 또는 온더록|冷やして、またはロック|Chilled or on the rocks
차게 (8~10℃)|冷やして(8〜10℃)|Chilled (8–10℃)
니트, 온더록 또는 하이볼|ストレート、ロック、ハイボール|Neat, rocks or highball
차게 (5~8℃), 소주잔|冷やして(5〜8℃)、焼酎グラス|Chilled (5–8℃), soju glass
보르도 좌안, 나파 밸리, 쿠나와라, 칠레 마이포|ボルドー左岸、ナパ・ヴァレー、クナワラ、チリ・マイポ|Left Bank Bordeaux, Napa Valley, Coonawarra, Maipo
알자스, 클레어 밸리, 독일(GG)|アルザス、クレア・ヴァレー、ドイツ(GG)|Alsace, Clare Valley, Germany (GG)
야마구치, 니가타, 효고|山口、新潟、兵庫|Yamaguchi, Niigata, Hyogo
쓰촨 (이빈·루저우)|四川(宜賓・瀘州)|Sichuan (Yibin, Luzhou)
구이|焼き物|Grilled
돼지고기|豚肉|Pork
양고기|ラム肉|Lamb
로스트|ロースト|Roast
버섯|きのこ|Mushroom
토마토 소스|トマトソース|Tomato sauce
오리|鴨|Duck
연어|サーモン|Salmon
가금류|鶏肉|Poultry
간장|醤油|Soy sauce
바비큐|バーベキュー|BBQ
스튜|シチュー|Stew
피자|ピザ|Pizza
파스타|パスタ|Pasta
트러플|トリュフ|Truffle
조림·찜|煮込み・蒸し物|Braised
햄·살라미|ハム・サラミ|Ham & salami
달콤한 간장 양념|甘い醤油ダレ|Sweet soy glaze
튀김|揚げ物|Fried
크림 소스|クリームソース|Cream sauce
랍스터|オマール海老|Lobster
버터|バター|Butter
굴|牡蠣|Oysters
조개·갑각류|貝・甲殻類|Shellfish
생선|魚|Fish
허브|ハーブ|Herbs
염소치즈|シェーヴル|Goat cheese
아시아 요리|アジア料理|Asian dishes
새콤한 요리|酸味のある料理|Tangy dishes
커리|カレー|Curry
워시 치즈|ウォッシュチーズ|Washed-rind cheese
생선구이|焼き魚|Grilled fish
채소|野菜|Vegetables
짭짤한 안주|塩気のあるおつまみ|Salty snacks
캐비아|キャビア|Caviar
초콜릿|チョコレート|Chocolate
디저트|デザート|Dessert
견과류|ナッツ|Nuts
과일|果物|Fruit
된장|味噌|Miso
초밥|寿司|Sushi
두부|豆腐|Tofu
치즈|チーズ|Cheese
발효 음식|発酵食品|Fermented food
훈제 요리|燻製料理|Smoked dishes
전·부침개|ジョン・チヂミ|Korean pancakes
게 요리|カニ料理|Crab dishes
① 무게감과 강도|① 重さと強さ|① Weight & intensity
② 산도와 지방|② 酸味と脂|② Acidity & fat
③ 타닌과 단백질·지방|③ タンニンとたんぱく質・脂|③ Tannin & protein/fat
④ 당도|④ 甘さ|④ Sweetness
⑤ 매운맛|⑤ 辛味|⑤ Spice
⑥ 향의 연결|⑥ 香りのつながり|⑥ Aroma bridge
⑦ 탄산과 청량감|⑦ 炭酸と爽快感|⑦ Bubbles & freshness
무난(0.7)|可もなく不可もなく(0.7)|Neutral (0.7)
강한 감칠맛이 타닌을 더 쓰게 만듭니다|強い旨味がタンニンをより苦く感じさせます|Strong umami makes the tannin taste more bitter
강한 타닌이 매운맛과 만나 거칠어집니다|強いタンニンが辛味とぶつかって荒く感じます|Firm tannin turns harsh with chili heat
건과일·견과·캐러멜 향이 초콜릿·견과·숙성 치즈와 이어집니다|ドライフルーツ・ナッツ・キャラメルの香りがチョコ・ナッツ・熟成チーズとつながります|Dried fruit, nut and caramel notes echo chocolate, nuts and aged cheese
기름진 뒤 입안을 정리해 줄 탄산·산미가 부족합니다|脂っこさを流す炭酸や酸味が足りません|Lacks the bubbles or acidity to cut through the fat
높은 알코올의 열감이 매운 자극을 키웁니다|高いアルコールの熱さが辛さを強めます|High alcohol amplifies the heat
단맛이 짭짤한 치즈·푸아그라와 대비를 이룹니다|甘さが塩気のあるチーズやフォアグラと好対照になります|Sweetness contrasts nicely with salty cheese or foie gras
당도가 부족해 매운맛이 그대로 느껴집니다|甘さが足りず、辛さがそのまま伝わります|Not enough sweetness to tame the heat
매운 음식 + 고도수 술은 알코올 열감이 매운 자극을 키웁니다|辛い料理×高アルコールは、アルコールの熱さが辛さを強めます|Spicy food + strong spirits: the alcohol amplifies the heat
산도가 기름지고 느끼한 맛을 상쾌하게 정리합니다|酸味が脂っこさをさっぱりと流してくれます|Acidity refreshes the palate after rich, fatty bites
산도가 낮아 느끼함이 입에 오래 남을 수 있습니다|酸味が弱く、脂っこさが口に残りやすいです|Low acidity lets the richness linger
술과 음식의 무게감·강도가 비슷해 서로를 덮지 않습니다|お酒と料理の重さ・強さが近く、互いを打ち消しません|Drink and dish are similar in weight, so neither overwhelms the other
술의 강한 향에 섬세한 음식의 향이 묻힙니다|お酒の強い香りに繊細な料理の香りが負けてしまいます|The drink's strong aroma buries the delicate dish
술의 산도가 음식의 신맛을 받쳐줍니다|お酒の酸味が料理の酸味を支えます|The drink's acidity matches the dish's tang
술이 너무 달아 식사 요리와 겉돕니다|お酒が甘すぎて食事と合いません|Too sweet for a savory meal
술이 음식만큼 달아 디저트와 조화를 이룹니다|お酒が料理と同じくらい甘く、デザートと調和します|As sweet as the dessert, so they harmonize
술이 음식보다 무거워 음식 맛을 덮을 수 있습니다|お酒が料理より重く、料理の味を覆ってしまうことがあります|The drink is heavier and may mask the dish
쌀의 감칠맛이 음식의 감칠맛과 이어집니다|米の旨味が料理の旨味とつながります|Rice umami links with the dish's umami
약간의 당도와 낮은 도수가 매운 자극을 진정시킵니다|ほのかな甘さと低めの度数が辛さを和らげます|A touch of sweetness and low alcohol calm the heat
오크의 버터·토스트·훈연 향이 조리 향과 이어집니다|樽由来のバター・トースト・燻香が調理の香りとつながります|Oak's butter, toast and smoke echo the cooking
음식 맛이 강해 술이 묻힐 수 있습니다|料理の味が強く、お酒が負けてしまうことがあります|The dish is bold and may overpower the drink
음식의 신맛이 술보다 강해 술이 밋밋하게 느껴집니다|料理の酸味がお酒より強く、お酒が平板に感じます|The dish is more acidic, so the drink tastes flat
음식이 술보다 달아 술이 시고 밋밋하게 느껴집니다|料理がお酒より甘く、お酒が酸っぱく平板に感じます|The dish is sweeter, so the drink tastes sour and flat
짠맛이 술의 산도·과실 풍미를 돋웁니다|塩気がお酒の酸味と果実味を引き立てます|Saltiness lifts the drink's acidity and fruit
타닌이 낮아 기름진 생선과도 잘 어울립니다|タンニンが低く、脂ののった魚とも合います|Low tannin, so it works even with oily fish
타닌이 돼지고기의 단백질·지방과 어울립니다|タンニンが豚肉のたんぱく質・脂と合います|Tannin suits pork's protein and fat
타닌이 생선과 만나 금속성·비린 맛이 두드러질 수 있습니다|タンニンが魚と合わさると金属的な生臭さが出ることがあります|Tannin with fish can bring out a metallic, fishy taste
타닌이 육류의 단백질·지방과 만나 부드러워집니다|タンニンが肉のたんぱく質・脂と合わさってまろやかになります|Tannin softens against meat's protein and fat
타닌이 적어 육류의 단백질·지방을 받쳐 주기엔 약합니다|タンニンが少なく、肉のたんぱく質・脂を支えるには弱いです|Too little tannin to stand up to rich meat
타닌이 크림소스와 부딪혀 떫게 느껴집니다|タンニンがクリームソースとぶつかり渋く感じます|Tannin clashes with cream and tastes astringent
탄산은 없지만 높은 산미가 입안을 정돈합니다|炭酸はなくても高い酸味が口をリセットします|No bubbles, but high acidity resets the palate
탄산이 기름진 맛을 씻어 다음 한입을 돕습니다|炭酸が脂を洗い流し、次の一口を進ませます|Bubbles wash away the fat and ready you for the next bite
특별히 부딪히거나 돋보이는 점이 없어 무난합니다|特にぶつかる点も際立つ点もなく、無難です|No clash, no standout — a safe match
향신료 향이 음식의 향신료와 이어집니다|スパイスの香りが料理のスパイスとつながります|Spice notes echo the dish's spices
훈연·스파이스 향이 불향과 이어집니다|燻香とスパイスが炭火の香りとつながります|Smoke and spice echo the char
흙내음과 감칠맛이 버섯 풍미와 이어집니다|土の香りと旨味がきのこの風味とつながります|Earthy, savory notes echo the mushrooms`.split("\n").map((l) => l.split("|")),
...`카베르네 소비뇽||ブラックカラント、杉、黒鉛の香りのフルボディの赤。しっかりしたタンニンが脂ののった赤身肉によく合います。|Full-bodied red with blackcurrant, cedar and graphite. Firm tannin suits rich red meat.
메를로||プラム、ブラックチェリーの香りでタンニンがやわらかいミディアム〜フルボディの赤。幅広い肉料理に合わせやすいです。|Plum and black cherry with soft tannin. An easy match for most meat dishes.
피노 누아||チェリー、ラズベリー、きのこや土の香りの軽やかな赤。酸味が高くタンニンが少ないので、サーモン・鴨・きのこ料理に強いです。|Light red with cherry, raspberry, mushroom and earth. High acid, low tannin — great with salmon, duck and mushrooms.
시라 / 쉬라즈||ブラックベリー、胡椒、燻香のフルボディの赤。スパイシーさがあり、バーベキューやタレの肉料理によく合います。|Full-bodied red with blackberry, pepper and smoke. Its spice suits BBQ and marinated meat.
그르나슈||いちごジャム、甘草、ハーブの香りの温かみのある赤。タンニンがやわらかく果実味豊かで、焼いた肉やシチューに好相性。|Warm red with strawberry jam, licorice and herbs. Soft tannin, generous fruit — good with grilled meat and stews.
말벡||プラム、ブルーベリー、スミレの香りの濃い赤。アルゼンチン式の炭火焼き牛肉との相性が代表的です。|Deep red with plum, blueberry and violet. Classic with Argentine-style grilled beef.
산지오베제||チェリー、トマトの葉、ハーブの香りの酸味の高い赤。トマトソースのパスタやピザとは最高の組み合わせです。|High-acid red with cherry, tomato leaf and herbs. The best partner for tomato pasta and pizza.
네비올로||バラ、タール、チェリーの香りでタンニンも酸味も強い赤。トリュフやきのこ、じっくり煮込んだ肉料理に合います。|Rose, tar and cherry with firm tannin and acidity. For truffles, mushrooms and slow-cooked meat.
템프라니요||チェリー、レザー、バニラ(アメリカンオーク)の香りの赤。生ハム、ラム肉、スモークパプリカ料理とよく合います。|Cherry, leather and vanilla (American oak). Great with jamón, lamb and smoked paprika dishes.
진판델||ジャムのようなブラックベリーと胡椒の香りの高アルコールの赤。甘じょっぱいBBQソースやカルビとよく合います。|Jammy blackberry and pepper, high alcohol. Matches sweet-salty BBQ sauce and ribs.
가메||いちご、チェリーの香りの軽快な赤。少し冷やして、チキン・シャルキュトリー・軽い韓国料理と気軽に合わせられます。|Light, lively red with strawberry and cherry. Serve slightly chilled with chicken, charcuterie or light Korean food.
바르베라||チェリー、プラムの香りで酸味が高くタンニンの低い赤。脂っこい料理やトマトソースに軽く合わせやすいです。|Cherry and plum, high acid, low tannin. Easy with rich dishes and tomato sauce.
샤르도네 (오크 숙성)||バター、バニラ、ローストナッツ、トロピカルフルーツの香りのフルボディの白。クリームソース・オマール海老・ローストチキンに。|Full-bodied white with butter, vanilla, toasted nuts and tropical fruit. For cream sauce, lobster and roast chicken.
샤블리 (언오크 샤르도네)||青りんご、レモン、ミネラル(牡蠣殻)の香りのシャープな白。牡蠣・貝・刺身との定番の組み合わせです。|Sharp white with green apple, lemon and oyster-shell minerality. A classic with oysters, clams and sashimi.
소비뇽 블랑||グレープフルーツ、パッションフルーツ、草やハーブの香りの爽やかな白。シェーヴル、サラダ、ハーブ料理、揚げ物に。|Zesty white with grapefruit, passion fruit and herbs. Good with goat cheese, salads, herbs and fried food.
리슬링 (드라이)||ライム、青りんご、ペトロールの香りの酸味の高い白。魚介、豚肉、酸味のある料理に幅広く合います。|High-acid white with lime, green apple and petrol. Versatile with seafood, pork and tangy dishes.
리슬링 (오프드라이·카비넷)||アプリコット、蜂蜜、ライムの香りにほのかな甘さと低いアルコール。辛い韓国・中華・タイ料理を和らげるのに最適です。|Apricot, honey and lime with a touch of sweetness and low alcohol. Excellent at calming spicy Korean, Chinese and Thai food.
게뷔르츠트라미너||ライチ、バラ、生姜の香りが華やかな白。スパイスの多い料理、カレー、熟成チーズ(マンステール)に合います。|Aromatic white with lychee, rose and ginger. For spiced dishes, curry and Munster.
슈냉 블랑||りんご、マルメロ、蜂蜜の香りの万能な白。辛口から甘口まで幅広く、豚肉・鶏肉・甘じょっぱい料理に好相性。|Versatile white with apple, quince and honey, dry to sweet. Good with pork, chicken and sweet-salty dishes.
알바리뇨||レモン、桃、潮の香りがする白。魚介のグリル・貝の酒蒸し・魚料理全般によく合います。|White with lemon, peach and a salty sea breeze. Great with grilled seafood, steamed clams and fish.
피노 그리지오 / 피노 그리||洋梨、レモン、アーモンドの香りの軽くすっきりした白。淡白な魚・サラダ・軽い前菜と無難に合います。|Light, clean white with pear, lemon and almond. An easy match for lean fish, salads and starters.
비오니에||アプリコット、桃、花の香りが濃いフルボディの白。クリームカレー、鶏肉、ナッツソースの料理に合います。|Full-bodied white with apricot, peach and flowers. For creamy curries, poultry and nut sauces.
그뤼너 펠트리너||白胡椒、青りんご、野菜の香りの白。野菜料理、シュニッツェル、アスパラガスなどワインが難しい食材にも合います。|White pepper, green apple and veg notes. Works even with wine-tricky foods like asparagus and schnitzel.
드라이 로제||いちご、グレープフルーツ、ハーブの香りの辛口ロゼ。地中海料理、サラダ、魚介、軽い韓国のおかずと気軽に合います。|Dry rosé with strawberry, grapefruit and herbs. Easy with Mediterranean food, salads, seafood and light Korean dishes.
샴페인 / 전통방식 스파클링||レモン、ブリオッシュ、酵母の香りに泡と高い酸味。揚げ物・牡蠣・塩気のあるおつまみと万能に合います。|Lemon, brioche and yeast with bubbles and high acidity. An all-rounder with fried food, oysters and salty snacks.
포트||レーズン、イチジク、チョコレートの香りの甘く濃厚な酒精強化ワイン。チョコレートのデザートやブルーチーズと定番の組み合わせ。|Sweet, rich fortified wine with raisin, fig and chocolate. Classic with chocolate desserts and blue cheese.
소테른 (귀부 스위트)||蜂蜜、アプリコット、サフランの香りの貴腐甘口ワイン。フォアグラ、ブルーチーズ、フルーツのデザートによく合います。|Noble-rot sweet wine with honey, apricot and saffron. For foie gras, blue cheese and fruit desserts.
피노 셰리||アーモンド、酵母(フロール)、塩気のある香りの辛口シェリー。生ハム、オリーブ、旨味の強い魚介や醤油料理に合います。|Dry sherry with almond, flor and a saline tang. For jamón, olives and umami-rich seafood or soy dishes.
준마이 (순미주)||米・麹・水だけで造る日本酒。米の旨味と酸がはっきりしていて、焼き物、煮物、醤油・味噌料理に幅広く合います。|Sake from rice, koji and water only. Clear rice umami and acidity — broad match for grilled, simmered, soy and miso dishes.
준마이 긴조||精米歩合60%以下。りんごや洋梨のような果実香(吟醸香)と米の旨味がバランスよく、刺身・寿司・淡白な焼き物に。|Polished to 60% or less. Apple-pear ginjo aroma balanced with rice umami. For sashimi, sushi and light grills.
준마이 다이긴조||精米歩合50%以下の最上位。メロンや白桃のような華やかな香りと繊細な味わいで、白身魚の刺身や軽い前菜に合います。|Top grade, polished to 50% or less. Melon and white-peach aroma with a delicate taste. For white-fish sashimi and light starters.
혼조조||少量の醸造アルコールを加えた軽快で辛口の日本酒。天ぷら、串焼き、普段のおつまみにすっきり合います。|Light, dry sake with a little added alcohol. Clean with tempura, skewers and everyday snacks.
긴조||精米歩合60%以下に醸造アルコールを少量加えた、香り華やかで軽い日本酒。刺身、サラダ、軽い魚介に。|Polished to 60% with a little added alcohol — fragrant and light. For sashimi, salads and light seafood.
기모토 / 야마하이||伝統的な酒母造りで、酸と旨味が強く骨太な日本酒。燗にすると肉の焼き物・鍋・発酵食品とよく合います。|Traditional yeast starter gives bold acidity and umami. Warmed, it suits grilled meat, hot pots and fermented food.
나마자케 (생주)||火入れをしていない、フレッシュで生き生きとした日本酒。果実香と酸が生きていて刺身・揚げ物・酸味のある料理に。要冷蔵。|Unpasteurized, fresh and lively. Bright fruit and acidity for sashimi, fried food and tangy dishes. Keep refrigerated.
니고리 (탁주형)||もろみが残る白く濁ったクリーミーな日本酒。甘みがあり辛い料理をやさしく包み、デザートにも合います。|Cloudy, creamy sake with lees. Its sweetness softens spicy food and suits desserts.
고슈 (숙성 사케)||数年熟成して琥珀色になった日本酒。キャラメル、醤油、ナッツの香りで、うなぎの蒲焼・熟成チーズ・チョコなど濃い味に合います。|Aged several years to amber. Caramel, soy and nut notes for eel, aged cheese and chocolate.
스파클링 사케||泡のある低アルコール(5〜8%)の日本酒。甘く軽いので食前酒、果物、ほどよく辛い料理に。|Low-alcohol (5–8%) bubbly sake. Sweet and light — for aperitifs, fruit and mildly spicy food.
셰리 캐스크 싱글몰트||シェリー樽で熟成し、レーズン、干しイチジク、ダークチョコ、ナッツの香りが濃いウイスキー。チョコ・ナッツ・熟成チーズに。|Aged in sherry casks: raisin, dried fig, dark chocolate and nuts. With chocolate, nuts and aged cheese.
아일라 피티드 위스키||ピートで麦芽を乾燥させ、燻香・ヨード・潮の香りが強いウイスキー。牡蠣、燻製、炭火焼き、ブルーチーズなど強い味に。|Peat-dried malt gives smoke, iodine and sea air. For oysters, smoked food, char-grill and blue cheese.
버번 위스키||トウモロコシ主体で新樽熟成、バニラ・キャラメル・焦がした樽の甘い香りのウイスキー。BBQや甘辛いタレの肉に。|Corn-based, new-oak aged: sweet vanilla, caramel and toasted oak. With BBQ and sweet-glazed meat.
재패니즈 위스키 하이볼||軽くやわらかな日本のブレンデッドウイスキーを炭酸で割り、7〜9%程度にしたハイボール。揚げ物、串焼き、塩気のあるおつまみに。|Light Japanese blended whisky with soda, about 7–9%. Everyday match for fried food, skewers and salty snacks.
꼬냑 VS·VSOP||ブドウの蒸留酒を樽で2〜4年以上熟成したコニャック。アプリコット、バニラ、花の香りで、鴨、フルーツのデザート、やわらかいチーズに。|Grape brandy aged 2–4+ years in oak. Apricot, vanilla and floral notes for duck, fruit desserts and soft cheese.
꼬냑 XO||10年以上熟成の原酒をブレンドした最上級コニャック。ドライフルーツ、シガーボックス、ナッツ、ランシオの深い香りで、ダークチョコ・ブルーチーズ・フォアグラに。|Top cognac from 10+ year eaux-de-vie. Dried fruit, cigar box, nuts and rancio for dark chocolate, blue cheese and foie gras.
장향형 백주 (마오타이)||コーリャンを何度も発酵・蒸留し、醤油のように香ばしく深い香りの白酒。脂っこく濃い味付けの中華料理や煮込んだ肉に。|Sorghum fermented and distilled many times for a deep, soy-like aroma. For rich Chinese dishes and braised meat.
농향형 백주 (오량액)||パイナップルや洋梨のような果実香が華やかで、甘い余韻が長い白酒。四川料理のような辛く脂っこい料理と飲まれることが多いです。|Showy pineapple and pear notes with a long sweet finish. Often paired with spicy, oily Sichuan food.
청향형 백주 (분주·이과두주)||すっきり軽い穀物香の白酒。羊肉串、揚げ物、塩気のあるおつまみと軽く合わせやすいです。|Clean, light grain aroma. Easy with lamb skewers, fried food and salty snacks.
소흥주 (황주)||もち米で造り長く熟成した琥珀色の醸造酒(14〜18%)。キャラメル、ナツメ、醤油のような旨味があり、カニ料理・東坡肉・醤油煮込みの定番の相手。|Amber rice wine (14–18%) aged for years. Caramel, jujube and soy-like umami — traditional with crab, dongpo pork and soy braises.
막걸리||米を麹で発酵させて漉した濁り酒(6〜8%)。甘酸っぱくとろりとしていて、チヂミ・揚げ物・辛い炒め物の脂と辛さをやわらげます。|Cloudy rice wine (6–8%). Sweet-tart and thick, it softens the oil and heat of pancakes, fried and spicy dishes.
약주·전통 청주||マッコリを澄ませた伝統醸造酒(13〜18%)。穀物の旨味とほのかな甘みで、刺身、チヂミ、醤油煮、韓定食によく合います。|Clear traditional rice wine (13–18%). Grain umami and gentle sweetness for sashimi, pancakes and soy braises.
증류식 소주 (화요·안동소주)||米を発酵・蒸留した伝統焼酎(25〜45%)。すっきりした穀物香で、サムギョプサル、茹で豚、刺身、ホンオなど脂や香りの強い韓国料理に。|Traditional distilled rice soju (25–45%). Clean grain aroma for pork belly, boiled pork, sashimi and pungent Korean dishes.
복분자주||覆盆子(韓国の木いちご)で造る甘い果実酒(13〜15%)。うなぎの蒲焼のような甘辛い料理やフルーツのデザートに。|Sweet black-raspberry wine (13–15%). With sweet-salty dishes like glazed eel and fruit desserts.
스카치 위스키 (논피트)||バーボン樽中心の熟成で蜂蜜、バニラ、洋梨、りんごの香りのやわらかなスコッチ。焼いた肉、熟成チーズ、ナッツ、燻製に幅広く。|Soft Scotch, mostly bourbon-cask aged: honey, vanilla, pear and apple. Versatile with grilled meat, aged cheese, nuts and smoked food.
희석식 소주 (초록병)||醸造アルコールを水で薄め甘味料で味を整えた大衆焼酎(16〜17%)。すっきり軽く、サムギョプサル、チゲ、刺身、チヂミなど韓国料理全般に。|Mass-market soju (16–17%) of diluted spirit. Clean and light — for pork belly, stews, sashimi and Korean food in general.`.split("\n").map((l) => { const [k, , ja, en] = l.split("|"); return [window.PAIRING_DATA?.beverages.find((b) => b.name_ko === k)?.summary || k, ja, en]; }),
);
/* 술 데이터(국가·산지·스타일) 단어 사전 — 한국어|日本語|English(없으면 비움) */
(() => {
  const X = window.I18N_X;
  for (const l of `미국|アメリカ|USA
프랑스|フランス|France
이탈리아|イタリア|Italy
호주|オーストラリア|Australia
뉴질랜드|ニュージーランド|New Zealand
아르헨티나|アルゼンチン|Argentina
독일|ドイツ|Germany
일본|日本|Japan
스코틀랜드|スコットランド|Scotland
대만|台湾|Taiwan
타이완|台湾|Taiwan
중국|中国|China
칠레|チリ|Chile
스페인|スペイン|Spain
아일랜드|アイルランド|Ireland
남아프리카공화국|南アフリカ|South Africa
남아공|南アフリカ|South Africa
대한민국|韓国|Korea
한국|韓国|Korea
포르투갈|ポルトガル|Portugal
헝가리|ハンガリー|Hungary
캐나다|カナダ|Canada
인도|インド|India
그리스|ギリシャ|Greece
스웨덴|スウェーデン|Sweden
폴란드|ポーランド|Poland
영국|イギリス|UK
네덜란드|オランダ|Netherlands
라트비아|ラトビア|Latvia
러시아|ロシア|Russia
핀란드|フィンランド|Finland
푸에르토리코|プエルトリコ|Puerto Rico
자메이카|ジャマイカ|Jamaica
쿠바|キューバ|Cuba
베네수엘라|ベネズエラ|Venezuela
과테말라|グアテマラ|Guatemala
트리니다드 토바고|トリニダード・トバゴ|Trinidad and Tobago
카리브해|カリブ海|Caribbean
멕시코|メキシコ|Mexico
바베이도스|バルバドス|Barbados
벨기에|ベルギー|Belgium
덴마크|デンマーク|Denmark
체코|チェコ|Czechia
오스트리아|オーストリア|Austria
태국|タイ|Thailand
싱가포르|シンガポール|Singapore
필리핀|フィリピン|Philippines
인도네시아|インドネシア|Indonesia
베트남|ベトナム|Vietnam
튀르키예|トルコ|Türkiye
레바논|レバノン|Lebanon
이스라엘|イスラエル|Israel
조지아|ジョージア|Georgia
슬로베니아|スロベニア|Slovenia
크로아티아|クロアチア|Croatia
우루과이|ウルグアイ|Uruguay
아르메니아|アルメニア|Armenia
페루|ペルー|Peru
스위스|スイス|Switzerland
잉글랜드|イングランド|England
웨일스|ウェールズ|Wales
브라질|ブラジル|Brazil
북아일랜드|北アイルランド|Northern Ireland
레드|赤|Red
화이트|白|White
로제|ロゼ|Rosé
스파클링|スパークリング|Sparkling
스위트|甘口|Sweet
드라이|辛口|Dry
주정강화|酒精強化|Fortified
오렌지|オレンジ|Orange
와인|ワイン|Wine
사케|日本酒|Sake
위스키|ウイスキー|Whisky
꼬냑|コニャック|Cognac
중국술|中国酒|Baijiu
맥주|ビール|Beer
백주|白酒|Baijiu
황주|黄酒|Huangjiu
고량주|高粱酒|Gaoliang
소주|焼酎|Soju
쇼추|焼酎|Shochu
막걸리|マッコリ|Makgeolli
생막걸리|生マッコリ|Fresh makgeolli
약주|薬酒|Yakju
청주|清酒|Cheongju
리큐어|リキュール|Liqueur
브랜디|ブランデー|Brandy
보드카|ウォッカ|Vodka
진|ジン|Gin
럼|ラム|Rum
데킬라|テキーラ|Tequila
칵테일|カクテル|Cocktail
라거|ラガー|Lager
에일|エール|Ale
필스너|ピルスナー|Pilsner
헤페바이젠|ヘーフェヴァイツェン|Hefeweizen
바이젠|ヴァイツェン|Weizen
스타우트|スタウト|Stout
아이피에이|IPA|IPA
매실주|梅酒|Plum wine
그라파|グラッパ|Grappa
칼바도스|カルヴァドス|Calvados
아르마냑|アルマニャック|Armagnac
피스코|ピスコ|Pisco
셰리|シェリー|Sherry
포트|ポート|Port
마데이라|マデイラ|Madeira
프로세코|プロセッコ|Prosecco
까바|カヴァ|Cava
크레망|クレマン|Crémant
샴페인|シャンパーニュ|Champagne
아이스와인|アイスワイン|Icewine
준마이|純米|Junmai
긴죠|吟醸|Ginjo
긴조|吟醸|Ginjo
다이긴죠|大吟醸|Daiginjo
다이긴조|大吟醸|Daiginjo
혼죠조|本醸造|Honjozo
혼조조|本醸造|Honjozo
토쿠베츠|特別|Tokubetsu
도쿠베츠|特別|Tokubetsu
키모토|生酛|Kimoto
기모토|生酛|Kimoto
야마하이|山廃|Yamahai
나마겐슈|生原酒|Nama genshu
생원주|生原酒|Nama genshu
겐슈|原酒|Genshu
나마|生|Nama
생주|生酒|Namazake
생쓰메|生詰|Namazume
신주|新酒|New sake
니고리|にごり|Nigori
무로카|無濾過|Muroka
무여과|無濾過|Unfiltered
보통주|普通酒|Futsushu
초가라쿠치|超辛口|Super dry
가라쿠치|辛口|Karakuchi
쵸카라구치|超辛口|Super dry
시보리타테|しぼりたて|Shiboritate
히야오로시|ひやおろし|Hiyaoroshi
가을|秋|Autumn
겨울|冬|Winter
봄|春|Spring
여름|夏|Summer
한정|限定|limited
숙성|熟成|Aged
약발포|微発泡|Lightly sparkling
싱글|シングル|Single
몰트|モルト|Malt
싱글몰트|シングルモルト|Single malt
올몰트|オールモルト|All malt
블렌디드|ブレンデッド|Blended
블렌드|ブレンド|Blend
그레인|グレーン|Grain
스카치|スコッチ|Scotch
버번|バーボン|Bourbon
라이|ライ|Rye
스트레이트|ストレート|Straight
재패니즈|ジャパニーズ|Japanese
아이리시|アイリッシュ|Irish
캐나디안|カナディアン|Canadian
아메리칸|アメリカン|American
피티드|ピーテッド|Peated
피트|ピート|Peat
캐스크|カスク|Cask
스트렝스|ストレングス|Strength
배럴|バレル|Barrel
피니시|フィニッシュ|Finish
팟|ポット|Pot
스틸|スチル|Still
증류소|蒸溜所|Distillery
증류식|蒸留式|Distilled
희석식|希釈式|Diluted
농향형|濃香型|Strong aroma
장향형|醤香型|Sauce aroma
청향형|清香型|Light aroma
겸향형|兼香型|Mixed aroma
봉향형|鳳香型|Feng aroma
면유형|綿柔型|Mianrou
지마향형|芝麻香型|Sesame aroma
동향형|董香型|Dong aroma
노백간향형|老白干香型|Laobaigan aroma
복욱향형|馥郁香型|Fuyu aroma
농향|濃香|Strong aroma
리큐어형|リキュールタイプ|Liqueur style
보건주|保健酒|Health liquor
노주|露酒|Lujiu
약미주|薬味酒|Herbal liquor
저도수|低アルコール|Low ABV
계열|系|style
크뤼|クリュ|Cru
그랑|グラン|Grand
그랑드|グランド|Grande
프르미에|プルミエ|Premier
클라세|クラッセ|Classé
클라쎄|クラッセ|Classé
1등급|第1級|1st growth
2등급|第2級|2nd growth
3등급|第3級|3rd growth
4등급|第4級|4th growth
5등급|第5級|5th growth
빌라주|ヴィラージュ|Villages
레세르바|レセルバ|Reserva
리제르바|リゼルヴァ|Riserva
크리안자|クリアンサ|Crianza
클라시코|クラシコ|Classico
수페리오레|スペリオーレ|Superiore
세컨드|セカンド|Second
프레스티지|プレステージ|Prestige
퀴베|キュヴェ|Cuvée
브뤼|ブリュット|Brut
빈티지|ヴィンテージ|Vintage
토니|トウニー|Tawny
루비|ルビー|Ruby
그로세스|グローセス|Grosses
게베흐스|ゲヴェックス|Gewächs
트로켄|トロッケン|Trocken
카비넷|カビネット|Kabinett
슈페트레제|シュペトレーゼ|Spätlese
귀부|貴腐|Noble rot
슈퍼|スーパー|Super
투스칸|タスカン|Tuscan
보르도|ボルドー|Bordeaux
부르고뉴|ブルゴーニュ|Burgundy
샹파뉴|シャンパーニュ|Champagne
론|ローヌ|Rhône
루아르|ロワール|Loire
알자스|アルザス|Alsace
프로방스|プロヴァンス|Provence
랑그독|ラングドック|Languedoc
랑그도크|ラングドック|Languedoc
루시용|ルーション|Roussillon
보졸레|ボージョレ|Beaujolais
샤블리|シャブリ|Chablis
메독|メドック|Médoc
오메독|オー・メドック|Haut-Médoc
마고|マルゴー|Margaux
포이약|ポイヤック|Pauillac
생쥘리앙|サン・ジュリアン|Saint-Julien
생테스테프|サン・テステフ|Saint-Estèphe
생테밀리옹|サン・テミリオン|Saint-Émilion
포므롤|ポムロール|Pomerol
그라브|グラーヴ|Graves
페삭|ペサック|Pessac
레오냥|レオニャン|Léognan
소테른|ソーテルヌ|Sauternes
바르삭|バルサック|Barsac
프롱삭|フロンサック|Fronsac
카오르|カオール|Cahors
코트|コート|Côte
꼬뜨|コート|Côte
뉘|ニュイ|Nuits
본|ボーヌ|Beaune
샤토뇌프|シャトーヌフ|Châteauneuf
샤또네프|シャトーヌフ|Châteauneuf
파프|デュ・パプ|du-Pape
에르미타주|エルミタージュ|Hermitage
로티|ロティ|Rôtie
콩드리외|コンドリュー|Condrieu
지공다스|ジゴンダス|Gigondas
상세르|サンセール|Sancerre
푸이|プイィ|Pouilly
퓌메|フュメ|Fumé
부브레|ヴーヴレ|Vouvray
시농|シノン|Chinon
소뮈르|ソミュール|Saumur
뫼르소|ムルソー|Meursault
몽라셰|モンラッシェ|Montrachet
퓔리니|ピュリニー|Puligny
샤샤뉴|シャサーニュ|Chassagne
쥐브레|ジュヴレ|Gevrey
샹베르탱|シャンベルタン|Chambertin
샹볼|シャンボール|Chambolle
뮈지니|ミュジニー|Musigny
볼네|ヴォルネイ|Volnay
포마르|ポマール|Pommard
코르통|コルトン|Corton
로마네|ロマネ|Romanée
모레|モレ|Morey
생드니|サン・ドニ|Saint-Denis
마꼬네|マコネ|Mâconnais
마코네|マコネ|Mâconnais
랭스|ランス|Reims
에페르네|エペルネ|Épernay
코냑|コニャック|Cognac
보르드리|ボルドリ|Borderies
핀|ファン|Fins
부아|ボワ|Bois
바|バ|Bas
노르망디|ノルマンディー|Normandy
토스카나|トスカーナ|Tuscany
피에몬테|ピエモンテ|Piedmont
베네토|ヴェネト|Veneto
시칠리아|シチリア|Sicily
키안티|キャンティ|Chianti
몬탈치노|モンタルチーノ|Montalcino
브루넬로|ブルネッロ|Brunello
바롤로|バローロ|Barolo
바르바레스코|バルバレスコ|Barbaresco
볼게리|ボルゲリ|Bolgheri
아마로네|アマローネ|Amarone
발폴리첼라|ヴァルポリチェッラ|Valpolicella
랑게|ランゲ|Langhe
로쏘|ロッソ|Rosso
프리울리|フリウリ|Friuli
알토|アルト|Alto
아디제|アディジェ|Adige
아브루초|アブルッツォ|Abruzzo
풀리아|プーリア|Puglia
캄파니아|カンパーニア|Campania
에트나|エトナ|Etna
프란차코르타|フランチャコルタ|Franciacorta
몬테풀치아노|モンテプルチアーノ|Montepulciano
리오하|リオハ|Rioja
리베라|リベラ|Ribera
두에로|ドゥエロ|Duero
프리오랏|プリオラート|Priorat
페네데스|ペネデス|Penedès
카탈루냐|カタルーニャ|Catalonia
헤레스|ヘレス|Jerez
안달루시아|アンダルシア|Andalusia
리아스|リアス|Rías
바이샤스|バイシャス|Baixas
토로|トロ|Toro
도우루|ドウロ|Douro
알렌테주|アレンテージョ|Alentejo
비뉴|ヴィーニョ|Vinho
베르드|ヴェルデ|Verde
모젤|モーゼル|Mosel
라인가우|ラインガウ|Rheingau
라인헤센|ラインヘッセン|Rheinhessen
팔츠|ファルツ|Pfalz
바하우|ヴァッハウ|Wachau
캄프탈|カンプタール|Kamptal
토카이|トカイ|Tokaji
캘리포니아|カリフォルニア|California
나파|ナパ|Napa
소노마|ソノマ|Sonoma
밸리|ヴァレー|Valley
오크빌|オークヴィル|Oakville
러더포드|ラザフォード|Rutherford
오리건|オレゴン|Oregon
워싱턴|ワシントン|Washington
켄터키|ケンタッキー|Kentucky
테네시|テネシー|Tennessee
바로사|バロッサ|Barossa
맥라렌|マクラーレン|McLaren
베일|ヴェイル|Vale
쿠나와라|クナワラ|Coonawarra
마거릿|マーガレット|Margaret
리버|リヴァー|River
멘도사|メンドーサ|Mendoza
마이포|マイポ|Maipo
콜차구아|コルチャグア|Colchagua
아팔타|アパルタ|Apalta
카사블랑카|カサブランカ|Casablanca
아콩카구아|アコンカグア|Aconcagua
말보로|マールボロ|Marlborough
센트럴|セントラル|Central
오타고|オタゴ|Otago
스텔렌보스|ステレンボッシュ|Stellenbosch
스페이사이드|スペイサイド|Speyside
하이랜드|ハイランド|Highland
로우랜드|ローランド|Lowland
아일라|アイラ|Islay
아일랜즈|アイランズ|Islands
캠벨타운|キャンベルタウン|Campbeltown
북부|北部|Northern
남부|南部|Southern
남서부|南西部|South-West
지역|地域|region
중심|主体|-based
기타|その他|Other
상온|常温|Room temp
니가타현|新潟県|Niigata
니가타|新潟|Niigata
효고현|兵庫県|Hyogo
효고|兵庫|Hyogo
야마가타현|山形県|Yamagata
야마가타|山形|Yamagata
아키타현|秋田県|Akita
아키타|秋田|Akita
미야기현|宮城県|Miyagi
미야기|宮城|Miyagi
후쿠시마현|福島県|Fukushima
후쿠시마|福島|Fukushima
나가노현|長野県|Nagano
나가노|長野|Nagano
홋카이도|北海道|Hokkaido
시즈오카현|静岡県|Shizuoka
시즈오카|静岡|Shizuoka
교토부|京都府|Kyoto
교토|京都|Kyoto
후시미|伏見|Fushimi
나다|灘|Nada
히로시마현|広島県|Hiroshima
히로시마|広島|Hiroshima
이시카와현|石川県|Ishikawa
이시카와|石川|Ishikawa
도치기현|栃木県|Tochigi
도치기|栃木|Tochigi
야마구치현|山口県|Yamaguchi
야마구치|山口|Yamaguchi
나라현|奈良県|Nara
나라|奈良|Nara
아이치현|愛知県|Aichi
아이치|愛知|Aichi
시가현|滋賀県|Shiga
시가|滋賀|Shiga
고치현|高知県|Kochi
고치|高知|Kochi
후쿠이현|福井県|Fukui
후쿠이|福井|Fukui
야마나시현|山梨県|Yamanashi
야마나시|山梨|Yamanashi
사이타마현|埼玉県|Saitama
사이타마|埼玉|Saitama
미에현|三重県|Mie
미에|三重|Mie
도야마현|富山県|Toyama
도야마|富山|Toyama
사가현|佐賀県|Saga
사가|佐賀|Saga
이와테현|岩手県|Iwate
이와테|岩手|Iwate
아오모리현|青森県|Aomori
아오모리|青森|Aomori
오사카부|大阪府|Osaka
오사카|大阪|Osaka
후쿠오카현|福岡県|Fukuoka
후쿠오카|福岡|Fukuoka
기후현|岐阜県|Gifu
기후|岐阜|Gifu
구마모토현|熊本県|Kumamoto
구마모토|熊本|Kumamoto
시마네현|島根県|Shimane
시마네|島根|Shimane
지바현|千葉県|Chiba
지바|千葉|Chiba
와카야마현|和歌山県|Wakayama
와카야마|和歌山|Wakayama
에히메현|愛媛県|Ehime
에히메|愛媛|Ehime
이바라키현|茨城県|Ibaraki
이바라키|茨城|Ibaraki
오카야마현|岡山県|Okayama
오카야마|岡山|Okayama
가고시마현|鹿児島県|Kagoshima
가고시마|鹿児島|Kagoshima
군마현|群馬県|Gunma
군마|群馬|Gunma
도쿄도|東京都|Tokyo
도쿄|東京|Tokyo
가나가와현|神奈川県|Kanagawa
가나가와|神奈川|Kanagawa
돗토리현|鳥取県|Tottori
돗토리|鳥取|Tottori
오이타현|大分県|Oita
오이타|大分|Oita
미야자키현|宮崎県|Miyazaki
미야자키|宮崎|Miyazaki
도쿠시마현|徳島県|Tokushima
도쿠시마|徳島|Tokushima
가가와현|香川県|Kagawa
가가와|香川|Kagawa
나가사키현|長崎県|Nagasaki
나가사키|長崎|Nagasaki
오키나와현|沖縄県|Okinawa
오키나와|沖縄|Okinawa
센다이|仙台|Sendai
야마자키|山崎|Yamazaki
하쿠슈|白州|Hakushu
요이치|余市|Yoichi
지치부|秩父|Chichibu
이와쿠니|岩国|Iwakuni
사쿠라이|桜井|Sakurai
시마모토|島本|Shimamoto
구이저우|貴州|Guizhou
구이저우성|貴州省|Guizhou
쓰촨|四川|Sichuan
쓰촨성|四川省|Sichuan
산시|山西|Shanxi
장쑤|江蘇|Jiangsu
저장|浙江|Zhejiang
저장성|浙江省|Zhejiang
사오싱|紹興|Shaoxing
산둥|山東|Shandong
안후이|安徽|Anhui
후난|湖南|Hunan
후베이|湖北|Hubei
허난|河南|Henan
허베이|河北|Hebei
헤이룽장|黒竜江|Heilongjiang
광둥|広東|Guangdong
장시|江西|Jiangxi
베이징|北京|Beijing
런화이|仁懐|Renhuai
마오타이진|茅台鎮|Maotai
이빈|宜賓|Yibin
루저우|瀘州|Luzhou
펀양|汾陽|Fenyang
싱화춘|杏花村|Xinghuacun
쑤첸|宿遷|Suqian
구린|古藺|Gulin
쭌이|遵義|Zunyi
진사|金沙|Jinsha
보저우|亳州|Bozhou
펑샹|鳳翔|Fengxiang
헝수이|衡水|Hengshui
청두|成都|Chengdu
옌타이|煙台|Yantai
쑤이닝|遂寧|Suining
서훙|射洪|Shehong
양허|洋河|Yanghe
화이안|淮安|Huai'an
얼궈터우|二鍋頭|Erguotou
진먼|金門|Kinmen
이란현|宜蘭県|Yilan
난터우|南投|Nantou
경기|京畿|Gyeonggi
강원|江原|Gangwon
충북|忠北|Chungbuk
충남|忠南|Chungnam
전북|全北|Jeonbuk
전남|全南|Jeonnam
경북|慶北|Gyeongbuk
경남|慶南|Gyeongnam
제주|済州|Jeju
서울|ソウル|Seoul
안동|安東|Andong
여주|驪州|Yeoju
양평|楊平|Yangpyeong
충주|忠州|Chungju
용인|龍仁|Yongin
해남|海南|Haenam
고창|高敞|Gochang
서천|舒川|Seocheon
한산|韓山|Hansan
경주|慶州|Gyeongju
과일|フルーツ|Fruit
사과|りんご|Apple
보리|麦|Barley
고구마|さつまいも|Sweet potato
쌀|米|Rice
허브|ハーブ|Herb
단맛|甘口|Sweet
베이스|ベース|base
전용|専用|only
최고급|最高級|Top grade
클래식|クラシック|Classic
엑스트라|エクストラ|Extra
나폴레옹|ナポレオン|Napoléon
라이트|ライト|Light
다크|ダーク|Dark
벨지안|ベルジャン|Belgian
잉글리시|イングリッシュ|English
위트|ウィート|Wheat
라들러|ラドラー|Radler
자몽|グレープフルーツ|Grapefruit
과실주|果実酒|Fruit wine
카베르네|カベルネ|Cabernet
까베르네|カベルネ|Cabernet
소비뇽|ソーヴィニヨン|Sauvignon
블랑|ブラン|Blanc
피노|ピノ|Pinot
누아|ノワール|Noir
그리|グリ|Gris
그리지오|グリージョ|Grigio
프랑|フラン|Franc
메를로|メルロー|Merlot
샤르도네|シャルドネ|Chardonnay
리슬링|リースリング|Riesling
시라|シラー|Syrah
쉬라즈|シラーズ|Shiraz
시라즈|シラーズ|Shiraz
말벡|マルベック|Malbec
까르메네르|カルメネール|Carmenère
카르메네르|カルメネール|Carmenère
진판델|ジンファンデル|Zinfandel
네비올로|ネッビオーロ|Nebbiolo
산지오베제|サンジョヴェーゼ|Sangiovese
템프라니요|テンプラニーリョ|Tempranillo
가르나차|ガルナッチャ|Garnacha
그르나슈|グルナッシュ|Grenache
바르베라|バルベーラ|Barbera
모스카토|モスカート|Moscato
다스티|ダスティ|d'Asti
피노타지|ピノタージュ|Pinotage
비오니에|ヴィオニエ|Viognier
슈냉|シュナン|Chenin
그뤼너|グリューナー|Grüner
펠트리너|ヴェルトリーナー|Veltliner
펠틀리너|ヴェルトリーナー|Veltliner
아시르티코|アシルティコ|Assyrtiko
가메|ガメイ|Gamay
네메아|ネメア|Nemea
산토리니|サントリーニ|Santorini
잉글리시 스파클링|イングリッシュ・スパークリング|English sparkling
블랑 드 블랑|ブラン・ド・ブラン|Blanc de Blancs
드|ド|de
뒤|デュ|du
델|デル|del
데|デ|de
디|ディ|di
르|ル|le
레|レ|les
라|ラ|la
생|サン|Saint
생|サン|Saint`.split("\n")) {
    const [ko, ja, en] = l.split("|");
    X.wja[ko] = ja; if (en) X.wen[ko] = en;
  }
})();
/* 페어링 원칙 탭 · 오늘의 카드 문구 — 한국어|日本語|English */
window.I18N_X.ui.push(...`술과 음식의 페어링 원칙|お酒と料理のペアリングの原則|Principles of food & drink pairing
와인 · 사케 · 위스키 · 맥주를 위한 실전 가이드|ワイン・日本酒・ウイスキー・ビールの実践ガイド|A practical guide for wine, sake, whisky and beer
핵심 개념|基本の考え方|Key idea
좋은 페어링은 술과 음식이|良いペアリングとは、お酒と料理が|Good pairing means combining drink and food so they
서로의 장점을 살리고 단점을 보완|互いの長所を活かし、短所を補い合う|bring out each other's strengths and offset weaknesses
하도록 조합하는 것이다. 술의 산도·당도·타닌·알코올·바디감·향과 음식의 지방·염도·산미·단맛·매운맛·감칠맛이 어떻게 상호작용하는지 이해하면 훨씬 쉽게 선택할 수 있다.|ように組み合わせることです。お酒の酸味・甘さ・タンニン・アルコール・ボディ・香りと、料理の脂・塩気・酸味・甘み・辛味・旨味がどう作用し合うかを知れば、ずっと選びやすくなります。|. Once you understand how acidity, sweetness, tannin, alcohol, body and aroma interact with fat, salt, acid, sweetness, heat and umami, choosing gets much easier.
🎯 술을 마셨을 때 음식이 더 맛있어지고, 음식을 먹었을 때 술이 더 맛있어지는 것.|🎯 お酒を飲むと料理がもっとおいしく、料理を食べるとお酒がもっとおいしくなること。|🎯 The drink makes the food taste better, and the food makes the drink taste better.
1. 페어링 7가지 핵심 원칙|1. ペアリング7つの基本原則|1. The 7 core principles
점수 배점 포함|配点つき|with scoring
오늘술상의|本アプリの|Our
매칭 점수|マッチングスコア|match score
는 이 7원칙에 아래 배점을 두어 계산해요 (합계 100점). 해당 없는 원칙은 ‘무난’으로 70%를 주고, 피해야 할 조합은 따로 감점합니다.|は、この7原則に下記の配点をつけて計算しています(合計100点)。当てはまらない原則は「無難」として70%を与え、避けたい組み合わせは別途減点します。|is calculated with the weights below (total 100). Principles that don't apply get a neutral 70%, and combinations to avoid are penalized separately.
가벼운 음식에는 섬세한 술, 풍미가 강한 음식에는 구조감 있는 술을 선택한다.|軽い料理には繊細なお酒を、風味の強い料理には骨格のあるお酒を選ぶ。|Pick delicate drinks for light food and structured drinks for bold food.
예) 풀바디 레드 + 스테이크 / 라이트 화이트 + 흰살생선|例) フルボディの赤 + ステーキ / 軽い白 + 白身魚|e.g. full-bodied red + steak / light white + white fish
산도는 기름지고 느끼한 음식 뒤에 입안을 상쾌하게 정리한다.|酸味は脂っこい料理の後の口の中をさっぱりさせる。|Acidity refreshes the palate after rich, fatty food.
예) 샴페인 + 튀김·전 / 산도 높은 화이트 + 크림소스|例) シャンパーニュ + 揚げ物・チヂミ / 酸の高い白 + クリームソース|e.g. Champagne + fried food / high-acid white + cream sauce
타닌이 높은 레드와인은 단백질과 지방이 풍부한 육류와 잘 맞을 수 있다.|タンニンの多い赤ワインは、たんぱく質と脂が豊富な肉とよく合う。|High-tannin reds can suit meat rich in protein and fat.
예) 카베르네 소비뇽 + 소고기 / 시라 + 양고기|例) カベルネ・ソーヴィニヨン + 牛肉 / シラー + ラム肉|e.g. Cabernet Sauvignon + beef / Syrah + lamb
디저트와 함께 마실 술은 음식보다 같거나 더 달게 선택한다.|デザートに合わせるお酒は、料理と同じかそれ以上に甘いものを選ぶ。|With dessert, choose a drink at least as sweet as the food.
예) 포트 + 다크초콜릿 / 소테른 + 블루치즈|例) ポート + ダークチョコレート / ソーテルヌ + ブルーチーズ|e.g. Port + dark chocolate / Sauternes + blue cheese
높은 알코올과 강한 타닌은 매운 자극을 키울 수 있다. 낮은 도수와 약간의 당도를 고려한다.|高いアルコールと強いタンニンは辛さを強めることがある。低めの度数とほのかな甘さを考える。|High alcohol and firm tannin can amplify heat. Consider lower alcohol and a touch of sweetness.
예) 오프드라이 리슬링 + 매콤한 아시아 음식|例) やや甘口のリースリング + 辛いアジア料理|e.g. off-dry Riesling + spicy Asian food
음식과 술에 공통으로 나타나는 향을 연결하면 풍미가 입체적으로 느껴진다.|料理とお酒に共通する香りをつなげると、風味が立体的に感じられる。|Linking aromas shared by food and drink adds depth.
예) 피노 누아 + 버섯 / 오크 샤르도네 + 버터구이 관자|例) ピノ・ノワール + きのこ / 樽熟成シャルドネ + ホタテのバター焼き|e.g. Pinot Noir + mushrooms / oaked Chardonnay + buttered scallops
탄산과 산미는 기름진 음식 뒤 입안을 정돈하고 다음 한입을 돕는다.|炭酸と酸味は脂っこい料理の後の口を整え、次の一口を進ませる。|Bubbles and acidity reset the palate after fatty food and ready the next bite.
예) 샴페인 + 튀김 / 라거 + 치킨|例) シャンパーニュ + 揚げ物 / ラガー + チキン|e.g. Champagne + fried food / lager + chicken
2. 술의 종류별 페어링|2. お酒の種類別ペアリング|2. Pairing by drink
🍷 와인|🍷 ワイン|🍷 Wine
🍶 사케|🍶 日本酒|🍶 Sake
🥃 위스키|🥃 ウイスキー|🥃 Whisky
🍺 맥주|🍺 ビール|🍺 Beer
와인 스타일|ワインのスタイル|Wine style
사케 스타일|日本酒のスタイル|Sake style
위스키 스타일|ウイスキーのスタイル|Whisky style
맥주 스타일|ビールのスタイル|Beer style
주요 특성|主な特徴|Key traits
추천 음식|おすすめの料理|Recommended food
높은 타닌, 묵직한 구조|高いタンニン、どっしりした骨格|High tannin, firm structure
스테이크, 양고기, 진한 육류 요리|ステーキ、ラム肉、濃厚な肉料理|Steak, lamb, rich meat dishes
검은 과실, 후추·향신료, 풍부한 바디|黒い果実、胡椒・スパイス、豊かなボディ|Black fruit, pepper and spice, full body
양갈비, 바비큐, 훈연육|ラムチョップ、バーベキュー、燻製肉|Lamb chops, BBQ, smoked meat
섬세한 과실향, 산도, 비교적 낮은 타닌|繊細な果実香、酸味、比較的低いタンニン|Delicate fruit, acidity, fairly low tannin
오리, 버섯, 연어, 닭고기|鴨、きのこ、サーモン、鶏肉|Duck, mushrooms, salmon, chicken
산뜻한 산도, 허브·시트러스|爽やかな酸味、ハーブ・柑橘|Bright acidity, herbs and citrus
굴, 흰살생선, 샐러드|牡蠣、白身魚、サラダ|Oysters, white fish, salads
바디감, 오크 숙성 시 버터·토스트 향|ボディ感、樽熟成ならバター・トーストの香り|Body; butter and toast when oaked
랍스터, 가리비, 크림소스|オマール海老、ホタテ、クリームソース|Lobster, scallops, cream sauce
높은 산도, 드라이부터 스위트까지 다양|高い酸味、辛口から甘口まで多彩|High acidity, dry to sweet
매운 음식, 중식, 향신료 요리|辛い料理、中華、スパイス料理|Spicy food, Chinese, spiced dishes
산도와 탄산, 효모 풍미|酸味と炭酸、酵母の風味|Acidity, bubbles, yeasty notes
튀김, 해산물, 전, 감자칩|揚げ物、魚介、チヂミ、ポテトチップス|Fried food, seafood, pancakes, chips
섬세한 과실향, 깨끗한 질감|繊細な果実香、きれいな口当たり|Delicate fruit, clean texture
흰살생선, 관자, 섬세한 회|白身魚、ホタテ、繊細な刺身|White fish, scallops, delicate sashimi
화사한 향, 가벼운 인상|華やかな香り、軽やかな印象|Bright aroma, light impression
회, 초밥|刺身、寿司|Sashimi, sushi
쌀의 감칠맛과 균형감|米の旨味とバランス|Rice umami and balance
생선구이, 구이, 전골|焼き魚、焼き物、鍋|Grilled fish, grills, hot pot
깔끔하고 드라이한 스타일이 많음|すっきり辛口のものが多い|Mostly clean and dry
생선구이, 튀김, 담백한 안주|焼き魚、揚げ物、淡白なおつまみ|Grilled fish, fried food, light snacks
쌀의 질감과 부드러운 단맛|米の質感とやさしい甘み|Rice texture and gentle sweetness
매콤한 음식, 구이|ピリ辛料理、焼き物|Spicy food, grills
사케는 쌀에서 오는 감칠맛과 음식의 감칠맛을 연결하는 접근이 유용하다. 다시마, 가쓰오부시, 버섯, 해산물 등의 풍미와 조화를 살펴보되, 실제 스타일과 단맛·산도·질감에 따라 선택을 조정한다.|日本酒は、米由来の旨味と料理の旨味をつなげる考え方が役立ちます。昆布、鰹節、きのこ、魚介などの風味との調和を見つつ、実際のスタイルや甘さ・酸味・質感に応じて選びましょう。|With sake, linking rice umami to the dish's umami works well. Look at kombu, bonito, mushrooms and seafood, then adjust for style, sweetness, acidity and texture.
피트 위스키|ピートウイスキー|Peated whisky
훈연, 해풍, 강한 향|燻香、潮風、強い香り|Smoke, sea air, intense aroma
훈제연어, 굴, 훈연 치즈|スモークサーモン、牡蠣、スモークチーズ|Smoked salmon, oysters, smoked cheese
셰리 캐스크|シェリー樽|Sherry cask
건과일, 견과류, 향신료|ドライフルーツ、ナッツ、スパイス|Dried fruit, nuts, spice
다크초콜릿, 숙성치즈, 견과류|ダークチョコレート、熟成チーズ、ナッツ|Dark chocolate, aged cheese, nuts
바닐라, 캐러멜, 단 향신료|バニラ、キャラメル、甘いスパイス|Vanilla, caramel, sweet spice
바비큐, 갈비, 글레이즈드 육류|バーベキュー、カルビ、照り焼きの肉|BBQ, ribs, glazed meat
섬세한 균형감과 다양한 향|繊細なバランスと多彩な香り|Delicate balance, varied aromas
구이, 숙성치즈, 간결한 요리|焼き物、熟成チーズ、シンプルな料理|Grills, aged cheese, simple dishes
탄산과 청량감|炭酸と爽快感|Bubbles and freshness
튀김, 닭꼬치, 짭짤한 안주|揚げ物、焼き鳥、塩気のあるおつまみ|Fried food, chicken skewers, salty snacks
라거|ラガー|Lager
치킨, 삼겹살, 튀김|チキン、サムギョプサル、揚げ物|Chicken, pork belly, fried food
매콤한 음식, 향신료가 강한 요리|ピリ辛料理、スパイスの強い料理|Spicy food, heavily spiced dishes
스타우트|スタウト|Stout
초콜릿, 바비큐, 구운 고기|チョコレート、バーベキュー、焼いた肉|Chocolate, BBQ, roast meat
바이젠|ヴァイツェン|Weizen
해산물, 샐러드, 소시지|魚介、サラダ、ソーセージ|Seafood, salads, sausages
필스너|ピルスナー|Pilsner
생선튀김, 전, 해산물|魚のフライ、チヂミ、魚介|Fried fish, pancakes, seafood
3. 음식의 특성으로 술 선택하기|3. 料理の特徴からお酒を選ぶ|3. Choosing by the food
음식의 특성|料理の特徴|Food trait
추천 술|おすすめのお酒|Recommended drink
선택 이유|理由|Why
지방이 많은 음식|脂の多い料理|Fatty food
샴페인, 산도 높은 화이트|シャンパーニュ、酸の高い白|Champagne, high-acid whites
산도와 탄산이 기름진 느낌을 정리|酸味と炭酸が脂っこさを流す|Acidity and bubbles cut the fat
붉은 육류|赤身肉|Red meat
구조감 있는 레드와인|骨格のある赤ワイン|Structured red wine
단백질·지방과 타닌의 조화|たんぱく質・脂とタンニンの調和|Protein/fat in harmony with tannin
흰살생선|白身魚|White fish
소비뇽 블랑, 섬세한 사케|ソーヴィニヨン・ブラン、繊細な日本酒|Sauvignon Blanc, delicate sake
음식의 섬세한 풍미를 보존|料理の繊細な風味を活かす|Preserves the delicate flavor
기름진 생선|脂ののった魚|Oily fish
산도 높은 화이트, 균형 잡힌 사케|酸の高い白、バランスのよい日本酒|High-acid whites, balanced sake
지방감과 풍미의 균형|脂と風味のバランス|Balances fat and flavor
매운 음식|辛い料理|Spicy food
약간 단 리슬링, 낮은 도수의 술|やや甘口のリースリング、低アルコールのお酒|Off-dry Riesling, low-alcohol drinks
당도와 낮은 알코올로 자극 조절|甘さと低いアルコールで辛さを調整|Sweetness and low alcohol tame the heat
짠 음식|塩気の強い料理|Salty food
과실향 있는 와인, 산도 있는 술|果実味のあるワイン、酸のあるお酒|Fruity wines, drinks with acidity
염도가 과실 풍미를 돋울 수 있음|塩気が果実味を引き立てる|Salt can lift fruit flavors
단 음식|甘い料理|Sweet food
디저트 와인, 포트|デザートワイン、ポート|Dessert wine, Port
음식보다 술의 당도를 같거나 높게|お酒の甘さを料理と同じかそれ以上に|Drink at least as sweet as the food
훈연 음식|燻製料理|Smoked food
피트 위스키, 쉬라즈|ピートウイスキー、シラーズ|Peated whisky, Shiraz
훈연·스파이스 향을 연결|燻香・スパイスの香りをつなぐ|Links smoke and spice
버섯 요리|きのこ料理|Mushroom dishes
피노 누아, 준마이|ピノ・ノワール、純米酒|Pinot Noir, Junmai
흙내음과 감칠맛의 연결|土の香りと旨味をつなぐ|Links earthiness and umami
4. 피해야 할 조합과 주의점|4. 避けたい組み合わせと注意点|4. Combinations to avoid
조합|組み合わせ|Combination
나타날 수 있는 현상|起こりうること|What can happen
대안|代わりに|Instead
매우 단 음식 + 드라이 와인|とても甘い料理 + 辛口ワイン|Very sweet food + dry wine
와인이 시고 밋밋하게 느껴짐|ワインが酸っぱく平板に感じる|Wine tastes sour and flat
음식보다 달거나 비슷한 당도의 술|料理より甘いか同程度の甘さのお酒|A drink as sweet or sweeter
매운 음식 + 고도수 술|辛い料理 + 高アルコールのお酒|Spicy food + strong spirits
알코올의 열감이 매운 자극을 키움|アルコールの熱さが辛さを強める|Alcohol heat amplifies the spice
낮은 도수, 약간의 당도|低めの度数、ほのかな甘さ|Lower alcohol, a touch of sweetness
기름진 생선 + 타닌 강한 레드|脂ののった魚 + タンニンの強い赤|Oily fish + tannic red
금속성·비린 풍미가 두드러질 수 있음|金属的な生臭さが目立つことがある|Metallic, fishy notes may stand out
산도 높고 타닌 낮은 술|酸が高くタンニンの低いお酒|High-acid, low-tannin drinks
섬세한 음식 + 강한 피트 위스키|繊細な料理 + ピートの強いウイスキー|Delicate food + heavily peated whisky
음식의 향이 술에 묻힘|料理の香りがお酒に負ける|The food's aroma gets buried
섬세한 화이트와인·사케|繊細な白ワイン・日本酒|Delicate whites or sake
기름진 음식 + 산도 낮은 술|脂っこい料理 + 酸の低いお酒|Fatty food + low-acid drink
느끼함이 오래 남을 수 있음|脂っこさが長く残ることがある|Richness may linger
산도와 탄산이 있는 술|酸味と炭酸のあるお酒|Drinks with acidity and bubbles
참고: 생선에는 레드와인이 절대 안 된다는 식의 규칙은 지나친 일반화다. 타닌이 낮고 산도가 적절한 피노 누아 등은 연어·참치·참치 타다키와 좋은 조합이 될 수 있다. 생선의 지방, 소스, 조리법까지 함께 고려한다.|参考: 「魚に赤ワインは絶対NG」というルールは行き過ぎた一般化です。タンニンが低く酸味がほどよいピノ・ノワールなどは、サーモンやマグロ、マグロのたたきとよく合います。魚の脂、ソース、調理法まで合わせて考えましょう。|Note: "never red wine with fish" is an overgeneralization. Low-tannin, fresh reds like Pinot Noir can be great with salmon or tuna tataki. Consider the fish's fat, sauce and cooking method.
5. 한 단계 높은 페어링: 유사성과 대조성|5. 一歩進んだペアリング: 同調と対比|5. Next level: congruent vs. contrasting
접근법|アプローチ|Approach
개념|考え方|Concept
예시|例|Examples
유사성 페어링 (Congruent)|同調のペアリング(Congruent)|Congruent pairing
비슷한 풍미·질감·강도를 연결해 조화와 깊이를 만든다.|似た風味・質感・強さをつなげて、調和と深みを生む。|Link similar flavors, textures and intensity for harmony and depth.
버터향 샤르도네 + 버터구이 가리비 / 피노 누아 + 버섯|バターの香りのシャルドネ + ホタテのバター焼き / ピノ・ノワール + きのこ|Buttery Chardonnay + buttered scallops / Pinot Noir + mushrooms
대조성 페어링 (Contrasting)|対比のペアリング(Contrasting)|Contrasting pairing
서로 다른 특성으로 균형을 잡거나 입안을 정리한다.|異なる特徴でバランスをとったり、口の中をリセットしたりする。|Use opposite traits to balance or refresh the palate.
샴페인 + 튀김 / 산도 높은 화이트 + 기름진 생선 / 달콤한 리슬링 + 매운 음식|シャンパーニュ + 揚げ物 / 酸の高い白 + 脂ののった魚 / 甘口リースリング + 辛い料理|Champagne + fried food / high-acid white + oily fish / sweet Riesling + spicy food
6. 실전 페어링 5단계 체크리스트|6. 実践ペアリング5ステップ・チェックリスト|6. A 5-step pairing checklist
음식의 주재료: 소고기·돼지고기·생선·해산물·채소 중 무엇인가?|料理の主材料: 牛肉・豚肉・魚・魚介・野菜のどれか?|Main ingredient: beef, pork, fish, seafood or vegetables?
조리 방식: 생식·구이·튀김·찜·훈연 중 무엇인가?|調理法: 生・焼き・揚げ・蒸し・燻製のどれか?|Cooking method: raw, grilled, fried, steamed or smoked?
맛의 강도: 담백한가, 짠가, 맵거나 달콤한가?|味の強さ: 淡白か、塩辛いか、辛いか甘いか?|Intensity: light, salty, spicy or sweet?
소스와 양념: 버터·크림·간장·고추장·레몬 중 무엇이 중심인가?|ソースと味付け: バター・クリーム・醤油・コチュジャン・レモンのどれが中心か?|Sauce: butter, cream, soy, gochujang or lemon?
술의 구조: 산도·당도·타닌·알코올·바디·향이 음식과 어떻게 작용하는가?|お酒の構成: 酸味・甘さ・タンニン・アルコール・ボディ・香りが料理とどう作用するか?|Drink structure: how do acidity, sweetness, tannin, alcohol, body and aroma interact with the food?
7. 핵심 요약|7. まとめ|7. Summary
무게감은 비슷하게 맞춘다.|重さは同じくらいにそろえる。|Match the weight.
산도는 지방을 정리하고 입안을 상쾌하게 한다.|酸味は脂を流し、口の中を爽やかにする。|Acidity cuts fat and refreshes.
타닌은 단백질·지방이 풍부한 육류와 조화를 이룰 수 있다.|タンニンはたんぱく質・脂の豊富な肉と調和しうる。|Tannin can harmonize with protein- and fat-rich meat.
디저트와 함께할 술은 음식보다 같거나 더 달게 선택한다.|デザートに合わせるお酒は料理と同じかそれ以上に甘く。|With dessert, the drink should be at least as sweet.
매운 음식에는 알코올과 타닌을 낮추는 편이 안전하다.|辛い料理にはアルコールとタンニンを控えめにするのが無難。|With spicy food, lower alcohol and tannin are safer.
공통된 향을 연결하거나, 대조되는 요소로 균형을 만든다.|共通する香りをつなぐか、対照的な要素でバランスをとる。|Link shared aromas, or balance with contrasts.
탄산과 산미는 다음 한입을 위한 입안 정리에 도움을 준다.|炭酸と酸味は次の一口のために口を整えてくれる。|Bubbles and acidity reset the palate for the next bite.
참고 자료|参考資料|References
이 문서는 페어링의 일반 원칙을 정리한 참고 가이드입니다. 실제 조화는 제품의 구체적인 스타일, 음식의 조리법과 소스, 제공 온도, 개인의 취향에 따라 달라질 수 있습니다.|このページはペアリングの一般原則をまとめた参考ガイドです。実際の相性は、商品のスタイル、料理の調理法やソース、提供温度、好みによって変わります。|This is a general reference guide. Actual matches vary with the specific product, cooking, sauce, serving temperature and personal taste.
겨울 신주 ‘시보리타테’ 생사케가 한창이에요|冬の新酒「しぼりたて」の生酒が真っ盛り|Winter's fresh 'shiboritate' sake is in full swing
갓 짠 생주(나마자케)와 따뜻하게 데운 준마이가 좋은 때|搾りたての生酒と、燗をつけた純米酒が楽しい時季|Time for freshly pressed namazake and warm junmai
봄의 시작 — 가벼운 로제와 스파클링으로|春の始まり — 軽やかなロゼとスパークリングで|Spring begins — light rosé and sparkling
벚꽃 철 ‘하나미’ 사케와 프로방스 로제|桜の季節 — 花見酒とプロヴァンスのロゼ|Cherry-blossom season — hanami sake and Provence rosé
초여름 — 산뜻한 소비뇽 블랑·그뤼너 펠틀리너|初夏 — 爽やかなソーヴィニヨン・ブランとグリューナー|Early summer — crisp Sauvignon Blanc and Grüner
장마 전 청량하게 — 하이볼과 라거|梅雨前は爽快に — ハイボールとラガー|Before the rainy season — highballs and lager
여름 사케 ‘나쓰자케’와 차갑게 칠링한 화이트|夏酒と、よく冷やした白ワイン|Summer 'natsuzake' and well-chilled whites
한여름 — 탄산과 청량감이 최고|真夏 — 炭酸と爽快感が一番|Midsummer — bubbles and freshness rule
가을 숙성 사케 ‘히야오로시’ 출하 시작|秋の熟成酒「ひやおろし」の出荷がスタート|Autumn's 'hiyaoroshi' sake hits the shelves
히야오로시 제철 — 버섯·생선구이와 함께|ひやおろしの旬 — きのこや焼き魚と一緒に|Hiyaoroshi season — with mushrooms and grilled fish
햇와인 보졸레 누보(셋째 목요일)와 진한 레드의 계절|ボージョレ・ヌーヴォー(第3木曜日)と濃い赤ワインの季節|Beaujolais Nouveau (third Thursday) and the season for rich reds
연말 — 샴페인으로 축배, 포트·꼬냑으로 마무리|年末 — シャンパーニュで乾杯、ポートやコニャックで締めくくり|Year-end — toast with Champagne, finish with Port or cognac
시보리타테|しぼりたて|Shiboritate
나쓰자케|夏酒|Natsuzake
히야오로시|ひやおろし|Hiyaoroshi
프로세코|プロセッコ|Prosecco
프로방스 로제|プロヴァンス・ロゼ|Provence rosé
카바|カヴァ|Cava
비뉴 베르드|ヴィーニョ・ヴェルデ|Vinho Verde
그뤼너 펠틀리너|グリューナー・ヴェルトリーナー|Grüner Veltliner
아이스와인|アイスワイン|Icewine
준마이 긴죠|純米吟醸|Junmai Ginjo
꼬냑|コニャック|Cognac
보졸레|ボージョレ|Beaujolais
부르고뉴 코트 드 뉘|ブルゴーニュ コート・ド・ニュイ|Burgundy, Côte de Nuits
로마네 콩티가 있는 본 로마네 마을. 한 줄 차이로 등급이 갈리는 ‘클리마’ 밭들이 유네스코 세계유산에 올라 있어요.|ロマネ・コンティのあるヴォーヌ・ロマネ村。わずかな差で格付けが分かれる「クリマ」の畑はユネスコ世界遺産です。|Vosne-Romanée, home of Romanée-Conti. Its 'climats' vineyards are a UNESCO World Heritage site.
보르도 생테밀리옹|ボルドー サン・テミリオン|Bordeaux, Saint-Émilion
중세 석회암 마을과 메를로 포도밭이 어우러진 우안의 중심. 마을 전체가 세계유산이에요.|中世の石灰岩の村とメルローの畑が調和する右岸の中心。村全体が世界遺産です。|The heart of the Right Bank, a medieval limestone village among Merlot vines — the whole village is World Heritage.
샹파뉴 오빌레르|シャンパーニュ オーヴィレール|Champagne, Hautvillers
수도사 동 페리뇽이 샴페인 양조를 다듬었다고 전해지는 언덕 마을이에요.|修道士ドン・ペリニヨンがシャンパーニュ造りを磨いたと伝わる丘の村です。|The hilltop village where monk Dom Pérignon is said to have refined Champagne making.
론 에르미타주|ローヌ エルミタージュ|Rhône, Hermitage
론 강가 가파른 화강암 언덕에서 시라 한 품종으로 장기 숙성형 레드를 만들어요.|ローヌ川沿いの急な花崗岩の丘で、シラー1品種から長期熟成型の赤を造ります。|Steep granite slopes by the Rhône where Syrah alone makes long-lived reds.
피에몬테 바롤로|ピエモンテ バローロ|Piedmont, Barolo
‘와인의 왕’ 바롤로의 고향. 가을이면 랑게 언덕이 안개(네비아)에 잠겨 네비올로라는 이름이 붙었어요.|「ワインの王」バローロの故郷。秋になるとランゲの丘が霧(ネッビア)に包まれ、ネッビオーロの名の由来になりました。|Home of Barolo, 'king of wines'. Autumn fog (nebbia) over the Langhe gave Nebbiolo its name.
토스카나 몬탈치노|トスカーナ モンタルチーノ|Tuscany, Montalcino
산지오베제 100%로 만드는 브루넬로 디 몬탈치노의 언덕 마을이에요.|サンジョヴェーゼ100%のブルネッロ・ディ・モンタルチーノを生む丘の村です。|The hill town of Brunello di Montalcino, 100% Sangiovese.
포르투갈 도우루 밸리|ポルトガル ドウロ・ヴァレー|Portugal, Douro Valley
계단식 편암 포도밭이 강을 따라 이어지는 포트 와인의 고향, 세계유산이에요.|段々畑の片岩のブドウ畑が川沿いに続くポートワインの故郷で、世界遺産です。|Terraced schist vineyards along the river — the World Heritage home of Port.
독일 모젤|ドイツ モーゼル|Germany, Mosel
강변 급경사 점판암 밭에서 가볍고 산뜻한 리슬링이 나와요.|川沿いの急斜面のスレート畑から、軽やかで爽やかなリースリングが生まれます。|Steep riverside slate slopes give light, zesty Riesling.
오스트리아 바하우|オーストリア ヴァッハウ|Austria, Wachau
도나우 강 계곡의 계단식 밭 — 그뤼너 펠틀리너와 리슬링의 명산지예요.|ドナウ川渓谷の段々畑 — グリューナー・ヴェルトリーナーとリースリングの名産地です。|Terraces in the Danube valley — famed for Grüner Veltliner and Riesling.
스페인 리오하|スペイン リオハ|Spain, Rioja
보데가가 모인 아로 마을. 미국·프랑스 오크로 오래 숙성한 템프라니요가 유명해요.|ボデガが集まるアロの町。アメリカン・フレンチオークで長く熟成したテンプラニーリョが有名です。|Haro, a town of bodegas, famed for Tempranillo long aged in American and French oak.
스페인 헤레스|スペイン ヘレス|Spain, Jerez
셰리의 고향. 플로르 효모 아래 숙성하는 피노부터 진한 올로로소까지 만들어요.|シェリーの故郷。フロール酵母の下で熟成させるフィノから濃厚なオロロソまで造ります。|Home of sherry, from flor-aged Fino to rich Oloroso.
헝가리 토카이|ハンガリー トカイ|Hungary, Tokaj
귀부 포도로 만드는 토카이 아수 — 루이 14세가 ‘와인의 왕’이라 불렀다는 스위트 와인이에요.|貴腐ブドウから造るトカイ・アスー — ルイ14世が「ワインの王」と呼んだと伝わる甘口ワインです。|Tokaji Aszú from noble-rot grapes — the sweet wine Louis XIV reportedly called 'king of wines'.
미국 나파 밸리|アメリカ ナパ・ヴァレー|USA, Napa Valley
1976년 ‘파리의 심판’ 이후 세계적 까베르네 소비뇽 산지로 떠올랐어요.|1976年の「パリスの審判」以降、世界的なカベルネ・ソーヴィニヨンの産地になりました。|Rose to world fame for Cabernet Sauvignon after the 1976 'Judgment of Paris'.
호주 바로사 밸리|オーストラリア バロッサ・ヴァレー|Australia, Barossa Valley
100년 넘은 고목 쉬라즈가 남아 있는 진하고 풍성한 레드의 산지예요.|樹齢100年を超えるシラーズの古木が残る、濃厚でふくよかな赤の産地です。|Century-old Shiraz vines make deep, generous reds.
뉴질랜드 말보로|ニュージーランド マールボロ|New Zealand, Marlborough
자몽·패션프루트 향이 터지는 소비뇽 블랑으로 세계를 놀라게 한 곳이에요.|グレープフルーツやパッションフルーツの香りがはじけるソーヴィニヨン・ブランで世界を驚かせた産地です。|Stunned the world with Sauvignon Blanc bursting with grapefruit and passion fruit.
아르헨티나 멘도사|アルゼンチン メンドーサ|Argentina, Mendoza
안데스 고지대의 강한 햇살이 진한 말벡을 만들어요.|アンデスの高地の強い日差しが濃いマルベックを育てます。|Strong Andean high-altitude sun makes deep Malbec.
남아공 스텔렌보스|南アフリカ ステレンボッシュ|South Africa, Stellenbosch
케이프 더치 양식 와이너리와 산이 어우러진 남아공 와인의 중심지예요.|ケープ・ダッチ様式のワイナリーと山々が調和する、南アフリカワインの中心地です。|Cape Dutch wineries and mountains at the heart of South African wine.
스코틀랜드 스페이사이드|スコットランド スペイサイド|Scotland, Speyside
스페이 강을 따라 50곳 넘는 증류소가 모인 싱글 몰트의 심장부예요.|スペイ川沿いに50以上の蒸溜所が集まる、シングルモルトの中心地です。|Over 50 distilleries along the River Spey — the heart of single malt.
스코틀랜드 아일라|スコットランド アイラ|Scotland, Islay
바닷바람과 피트 연기의 섬 — 라프로익·아드벡·라가불린의 고향이에요.|潮風とピートの煙の島 — ラフロイグ・アードベッグ・ラガヴーリンの故郷です。|Island of sea air and peat smoke — home of Laphroaig, Ardbeg and Lagavulin.
미국 켄터키|アメリカ ケンタッキー|USA, Kentucky
‘세계 버번의 수도’ 바즈타운. 석회암 지하수가 버번의 맛을 만든다고 해요.|「世界のバーボンの首都」バーズタウン。石灰岩の地下水がバーボンの味を生むといわれます。|Bardstown, 'Bourbon Capital of the World' — limestone water shapes the flavor.
프랑스 꼬냑|フランス コニャック|France, Cognac
샤랑트 강가 마을. 그랑드 샹파뉴의 백악질 토양 원액이 최고급으로 꼽혀요.|シャラント川沿いの町。グランド・シャンパーニュの白亜質土壌の原酒が最高級とされます。|A town on the Charente; Grande Champagne's chalky soils give the finest eaux-de-vie.
프랑스 아르마냑|フランス アルマニャック|France, Armagnac
꼬냑보다 오래된 프랑스 브랜디의 고향, 단식 증류의 깊은 풍미가 특징이에요.|コニャックより古いフランス・ブランデーの故郷。単式蒸留の深い風味が特徴です。|France's oldest brandy region, known for the depth of single distillation.
일본 니가타|日本 新潟|Japan, Niigata
눈 녹은 물과 고햐쿠만고쿠 쌀 — 깔끔한 ‘탄레이 가라쿠치’ 사케의 본고장이에요.|雪解け水と五百万石 — すっきりした「淡麗辛口」の本場です。|Snowmelt water and Gohyakumangoku rice — the home of crisp 'tanrei karakuchi' sake.
일본 교토 후시미|日本 京都・伏見|Japan, Fushimi (Kyoto)
부드러운 연수가 솟는 사케 양조 마을. 겟케이칸 등 오래된 양조장이 모여 있어요.|やわらかな軟水が湧く酒どころ。月桂冠など老舗の酒蔵が集まっています。|A sake town with soft spring water, home to old breweries like Gekkeikan.
일본 고베 나다|日本 神戸・灘|Japan, Nada (Kobe)
‘미야미즈’라는 경수로 힘 있는 사케를 빚는 일본 최대 양조 지역이에요.|「宮水」という硬水で力強い酒を醸す、日本最大の酒どころです。|Japan's largest sake district, brewing bold sake with hard 'miyamizu' water.
중국 마오타이진|中国 茅台鎮|China, Maotai
적수하 강가의 작은 마을에서 장향형 백주 마오타이가 탄생했어요.|赤水河沿いの小さな町で、醤香型白酒・茅台が生まれました。|Moutai, the sauce-aroma baijiu, was born in this small town on the Chishui River.
중국 사오싱|中国 紹興|China, Shaoxing
운하의 도시 — 찹쌀로 빚어 오래 숙성한 황주(소흥주)의 고향이에요.|運河の町 — もち米で造り長く熟成させる黄酒(紹興酒)の故郷です。|City of canals — home of long-aged glutinous-rice huangjiu.
한국 안동|韓国 安東|Korea, Andong
500년 내림 가양주 전통의 안동소주와 하회마을의 고장이에요.|500年続く家醸酒の伝統を持つ安東焼酎と河回村の町です。|Home of Andong soju, a 500-year family-brewing tradition, and Hahoe Village.
기본 정보|基本情報|Basic info
페어링 원칙|ペアリングの原則|Pairing guide`.split("\n").map((l) => l.split("|")));
/* 추가 문구 */
window.I18N_X.ui.push(...`미국 소매가에서 수입 마진 제외 추정|米国の小売価格から輸入マージンを除いた推定|Estimated from US retail minus import margin
국내 소매가에서 수입 세금·마진 제외 추정|韓国の小売価格から輸入税・マージンを除いた推定|Estimated from Korean retail minus import tax & margin
내장 기준 환율(근사)|内蔵の基準為替レート(概算)|Built-in reference FX (approx.)
국내 소매가|韓国の小売価格|Korean retail price
ⓘ 브랜드·양조장은 실재하며, 이 항목은 등급별|ⓘ ブランド・酒蔵は実在し、この項目は等級別の|ⓘ The brand/brewery is real; this entry uses typical values by grade
기준이에요. 실제 상품명·도수·가격은 양조장 정보로 확인하고, 다르면 ‘정보 수정’으로 고쳐 주세요.|標準的な値です。実際の商品名・度数・価格は酒蔵の情報で確認し、違えば「情報を編集」で直してください。|. Check the brewery for the actual name, ABV and price, and fix it with 'Edit info' if different.
1952 최초 4대 명주|1952年 最初の四大名酒|One of the first Four Great Liquors (1952)
→ 참이슬,|→ チャミスル、|→ Chamisul,
→ 발베니|→ バルヴェニー|→ Balvenie
내장 DB·위키백과·위키데이터에 없는 술은 Google Custom Search 결과 요약에서 도수·국가·생산자를 뽑아 채우고 출처를 표시합니다. 사진도 Google 이미지에서 찾습니다. (무료 하루 100회)|内蔵DB・ウィキペディア・ウィキデータにないお酒は、Google Custom Searchの結果から度数・国・生産者を抽出して出典とともに表示します。写真もGoogle画像から探します。(無料で1日100回)|For drinks not in the DB, Wikipedia or Wikidata, ABV, country and producer are extracted from Google Custom Search results with sources. Photos come from Google Images (100 free/day).
함께 먹으면 좋은 음식|一緒に楽しみたい料理|Great with
보유 목록|保有リスト|My bottles
전체|すべて|All
품종|品種|Grape
없음|なし|None`.split("\n").map((l) => l.split("|")));
window.I18N_X.pat.push(
  [/^(.+) 현지 (\S+) 기준$/, "$1 現地価格($2あたり)", "$1 local, per $2"],
  [/^(\S+) (\S+) 소매 통상가\(등급 기준\)$/, "$1 $2 小売の通常価格(等級基準)", "$1 $2 typical retail (by grade)"],
  [/^평가 기준: (.+)$/, "評価基準: $1", "Rated by: $1"],
  [/^(\d{4}) 빈티지 (.+)$/, "$1年ヴィンテージ $2", "$1 vintage $2"],
  [/^([A-Z]+)급$/, "$1クラス", "$1 grade"],
);
