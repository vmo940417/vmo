/* 화면 고정 문구 [한국어, 日本語, English] */
(window.I18N_X = window.I18N_X || { ui: [], pat: [], wja: {}, wen: {} }).ui.push(
  ["오늘술상", "今宵の酒肴", "Drinking Table"], ["Food First · 오늘술상", "Food First · 今宵の酒肴", "Food First · Drinking Table"],
  ["오늘의 추천", "今日のおすすめ", "Today's picks"],
  ["🍽 오늘의 페어링 추천", "🍽 今日のおすすめペアリング", "🍽 Today's pairing pick"],
  ["🍷 오늘의 한 병 추천", "🍷 今日のおすすめの一本", "🍷 Today's bottle pick"],
  ["🥂 오늘 추천 나의 술", "🥂 今日のおすすめマイボトル", "🥂 Today's pick from your cellar"],
  ["🗺 오늘의 산지 이야기 추천", "🗺 今日の産地ストーリー", "🗺 Today's region story"],
  ["전체 순위 보기", "全ランキングを見る", "See full ranking"], ["이 산지의 술 찾아보기", "この産地のお酒を探す", "Find drinks from here"],
  ["함께 먹으면 좋은 음식", "一緒に楽しみたい料理", "Great with"],
  ["페어링 원칙", "ペアリングの原則", "Pairing guide"], ["페어링", "ペアリング", "Pairing"],
  ["한식 음식", "韓国料理", "Korean dishes"], ["중식 음식", "中華料理", "Chinese dishes"], ["일식 음식", "和食", "Japanese dishes"],
  ["양식 음식", "洋食", "Western dishes"], ["아시아 음식", "アジア料理", "Asian dishes"], ["안주·디저트 음식", "おつまみ・デザート", "Snacks & desserts"],
  ["전통주", "韓国の伝統酒", "Korean traditional"],
  ["와인 · 레드", "ワイン · 赤", "Wine · Red"], ["와인 · 화이트", "ワイン · 白", "Wine · White"],
  // 셀러
  ["현지 참고가 합계", "現地参考価格の合計", "Total local reference price"], ["＋ 셀러에 추가", "＋ セラーに追加", "＋ Add to cellar"], ["＋ 내 셀러에 추가", "＋ マイセラーに追加", "＋ Add to my cellar"],
  ["📊 셀러 분석", "📊 セラー分析", "📊 Cellar analysis"], ["시음 기록", "テイスティング記録", "Tasting log"],
  ["음식을 고르면 내 셀러에 있는 술 중에서만 어울리는 병을 점수 순으로 골라 드려요", "料理を選ぶと、マイセラーのお酒の中から合うボトルをスコア順に選びます", "Pick a dish and we'll rank the best matches from your cellar"],
  ["묶어 보기", "まとめて表示", "Group"], ["묶지 않기", "まとめない", "Ungroup"], ["술 종류", "お酒の種類", "Type"], ["국가", "国", "Country"],
  ["지남", "ピーク過ぎ", "Past peak"], ["언제든", "いつでも", "Anytime"], ["적기순", "飲み頃順", "Drinking window"], ["최근 구매", "最近購入", "Recently bought"],
  ["시세", "相場", "Market price"], ["이름", "名前", "Name"],
  ["셀러 기록은 이 휴대폰에만 저장돼요. 폰을 바꾸거나 앱 데이터를 지우기 전에 백업 파일을 저장해 두세요.", "セラーの記録はこのスマホにだけ保存されます。機種変更やアプリデータ消去の前にバックアップを保存してください。", "Your cellar is stored only on this phone. Save a backup before switching phones or clearing app data."],
  ["백업 파일 저장", "バックアップを保存", "Save backup"], ["백업 불러오기", "バックアップを読み込む", "Load backup"], ["엑셀(CSV) 저장", "Excel(CSV)で保存", "Save as Excel (CSV)"],
  ["시세 합계", "相場の合計", "Total value"], ["병당 평균", "1本あたり平均", "Average per bottle"],
  ["시세는 앱 내장 현지 참고가 기준이에요. 셀러 화면의 ‘와인서쳐 시세 모두 불러오기’를 쓰면 와인은 더 정확해져요. 막대·칸을 누르면 어떤 술인지 보여요.", "相場はアプリ内蔵の現地参考価格に基づきます。セラー画面の「Wine-Searcher相場をすべて取得」を使うとワインはより正確になります。グラフをタップすると該当するお酒が表示されます。", "Values use the built-in local reference prices. Use 'Load all Wine-Searcher prices' on the cellar screen for more accurate wine prices. Tap a bar or cell to see which bottles."],
  ["살펴볼 점", "チェックポイント", "Things to check"], ["지금 상태", "現在の状態", "Current status"], ["연도별 마실 수 있는 병", "年ごとの飲み頃ボトル", "Drinkable bottles by year"],
  ["시음 적기 사다리", "飲み頃ラダー", "Drinking-window ladder"], ["와인 종류", "ワインの種類", "Wine types"], ["와인만", "ワインのみ", "Wine only"],
  ["국가 × 와인 종류", "国 × ワインの種類", "Country × wine type"], ["합계", "合計", "Total"], ["가격대", "価格帯", "Price range"], ["병당 시세", "1本あたりの相場", "Value per bottle"],
  ["$30 미만", "$30未満", "Under $30"], ["$200 이상", "$200以上", "$200+"], ["빈티지 분포", "ヴィンテージ分布", "Vintages"], ["마시는 속도", "消費ペース", "Drinking pace"],
  ["최근 12개월", "直近12か月", "Last 12 months"], ["재고 소진", "在庫がなくなるまで", "Supply lasts"], ["내 평균 점수", "自分の平均スコア", "My average rating"], ["상태 분포", "状態の分布", "Status"],
  ["곧 적기에 들어오는 병", "まもなく飲み頃になるボトル", "Entering the window soon"],
  ["보유", "保有", "Owned"], ["보유 정보", "保有情報", "Bottle info"], ["셀러에서 삭제", "セラーから削除", "Remove from cellar"], ["🍷 한 병 마셨어요", "🍷 1本飲みました", "🍷 I opened one"],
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
  ["잘 어울려요", "よく合う", "Pairs well"], ["피하세요", "避けたい", "Avoid"], ["대표 산지", "代表的な産地", "Key regions"], ["대표 라인업", "代表的なラインナップ", "Lineup"],
  ["원료", "原料", "Ingredients"], ["원료·스타일", "原料・スタイル", "Ingredients & style"], ["원료·캐스크", "原料・樽", "Grain & cask"], ["원료·향형", "原料・香型", "Grain & aroma type"],
  ["포도·크뤼", "ブドウ・クリュ", "Grapes & cru"], ["쌀·정미", "米・精米", "Rice & polishing"],
  ["공신력 있는 평가", "信頼できる評価", "Trusted ratings"], ["수상", "受賞", "Awards"], ["수상 이력 — 연도별 확인", "受賞歴 — 年ごとに確認", "Awards — check by year"],
  ["연도별 결과 확인", "年ごとの結果を確認", "See results by year"], ["최근 빈티지 통상 범위", "最近のヴィンテージの通常範囲", "Typical recent range"], ["최상위권", "最上位", "Top tier"],
  ["이 술의 최신 점수·수상 이력은 출처에서 확인", "このお酒の最新スコア・受賞歴は出典で確認", "Check the source for latest scores and awards"],
  ["출처 확인 ↗", "出典を確認 ↗", "Check source ↗"], ["사용자 평균 근사치", "ユーザー平均の近似値", "Approx. user average"],
  ["와인서쳐 시세", "Wine-Searcher相場", "Wine-Searcher price"], ["와인서쳐에서 보기 ↗", "Wine-Searcherで見る ↗", "View on Wine-Searcher ↗"], ["최신 시세 확인", "最新相場を確認", "Check latest price"],
  ["생산국 소매가 → 달러", "生産国の小売価格 → ドル", "Local retail → USD"],
  ["현지 참고가는 추정치이며 환율은 열 때마다 최신으로 갱신됩니다. 조회 시점 실제 판매가는 위 사이트에서 확인하세요.", "現地参考価格は推定値で、為替レートは開くたびに最新に更新されます。実際の販売価格は上のサイトで確認してください。", "Local prices are estimates, and exchange rates update each time you open the app. Check the sites above for current prices."],
  ["설정에서 Google 검색 키를 넣으면 와인서쳐 평균가를 불러와 표시해요. 지금은 링크로 확인하세요.", "設定でGoogle検索キーを入れるとWine-Searcherの平均価格を表示します。今はリンクで確認してください。", "Add a Google search key in Settings to show Wine-Searcher averages. For now, use the link."],
  ["설정에서 Google 검색 키를 넣으면 평점·평론가 점수·수상 이력을 실시간으로 불러올 수 있어요.", "設定でGoogle検索キーを入れると評価・評論家スコア・受賞歴をリアルタイムで取得できます。", "Add a Google search key in Settings to fetch ratings and awards live."],
  ["살 수 있는 곳", "購入できる場所", "Where to buy"], ["내 주변 와인샵", "近くのワインショップ", "Wine shops nearby"], ["내 주변 바틀샵", "近くのボトルショップ", "Bottle shops nearby"],
  ["내 주변 주류 판매점", "近くの酒販店", "Liquor stores nearby"], ["온라인으로 주문하고 가까운 매장에서 픽업", "オンラインで注文して近くの店舗で受け取り", "Order online, pick up nearby"],
  ["지도는 휴대폰 위치로 가까운 매장을 보여줘요. 오늘술상은 위치를 받거나 저장하지 않아요.", "地図はスマホの位置情報で近くの店舗を表示します。本アプリは位置情報を受け取ったり保存したりしません。", "Maps use your phone's location; this app never receives or stores it."],
  ["네이버 쇼핑 ↗", "Naverショッピング ↗", "Naver Shopping ↗"], ["네이버 지도 ↗", "Naverマップ ↗", "Naver Map ↗"], ["카카오맵 ↗", "カカオマップ ↗", "Kakao Map ↗"],
  ["Google 쇼핑 ↗", "Googleショッピング ↗", "Google Shopping ↗"], ["楽天 (일본) ↗", "楽天 ↗", "Rakuten (Japan) ↗"], ["京东 (중국) ↗", "京東 (中国) ↗", "JD.com (China) ↗"],
  ["구글에서 ‘", "Googleで「", "Search Google for ‘"], ["’ 더 보기", "」をもっと見る", "’"], ["’ 검색", "」を検索", "’"],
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
  [/^([\d,]+)종 · ([\d,]+)병$/, "$1種 · $2本", "$1 labels · $2 bottles"],
  [/^(\d+)위 (.+) (\d+)점 ·$/, "$1位 $2 $3点 ·", "#$1 $2 · $3 pts ·"],
  [/^더 보기 \(([\d,]+)개 남음\)$/, "もっと見る(残り$1件)", "More ($1 left)"],
  [/^검증된 조합: (.+)$/, "定番の組み合わせ: $1", "Proven match: $1"],
  [/^(.+)[와과]의 궁합$/, "$1との相性", "Match with $1"],
  [/^💡 예시 · (.+)에 어울리는 술$/, "💡 例 · $1に合うお酒", "💡 Example · Best drinks for “$1”"],
  [/^(.+)에 어울리는 술$/, "$1に合うお酒", "Best drinks for “$1”"],
  [/^예시 · (.+)$/, "例 · $1", "Example · $1"],
  [/^데일리샷에서 ‘(.+)’ 찾기$/, "デイリーショットで「$1」を探す", "Find ‘$1’ on Dailyshot"],
  [/^(.+?)의 (.+?)산 (.+) \(([\d.~%]+)\)\.$/, "$1による$2産の$3($4)。", "$3 from $2 by $1 ($4)."],
  [/^(시음 적기|숙성 중|정점 지남|언제든) (\d{4}[–-]\d{4})$/, "$1 $2", "$1 $2"],
  [/^(\d+)회$/, "$1回", "$1×"], [/^(\d+)년치$/, "$1年分", "$1 years"], [/^기타 (\d+)곳$/, "その他$1か所", "$1 others"],
  [/^총 (\d+)병을 마셨어요\. 최근 12개월 속도라면 지금 재고는 약 (\d+)년치예요\.$/, "これまでに$1本飲みました。直近12か月のペースなら、今の在庫は約$2年分です。", "You've opened $1 bottle(s). At your pace over the last 12 months, your current stock will last about $2 years."],
  [/^정점이 지났을 수 있는 병 (\d+)병: (.+?) — 가능하면 빨리 열어 보세요\.$/, "ピークを過ぎたかもしれないボトル($1本): $2 — できるだけ早く開けましょう。", "Possibly past peak ($1): $2 — try to open these soon."],
  [/^정점이 지났을 수 있는 병 (\d+)병: (.+)$/, "ピークを過ぎたかもしれないボトル($1本): $2", "Possibly past peak ($1): $2"],
  [/^서둘러 마실 병 (\d+)병: (.+)$/, "早めに飲みたいボトル($1本): $2", "Drink soon ($1): $2"],
  [/^화이트·스파클링 비중이 (\d+)%예요\. 식전주·해산물용으로 보강을 고려해 보세요\.$/, "白・スパークリングの比率は$1%です。食前酒や魚介用に買い足しを検討してみましょう。", "Whites and sparkling make up only $1%. Consider adding some for aperitifs and seafood."],
  [/^지금 마시기 좋은 병이 (\d+)%뿐이에요\. 바로 열 수 있는 병을 보강해 보세요\.$/, "今が飲み頃のボトルは$1%だけです。すぐ開けられるボトルを買い足しましょう。", "Only $1% of your bottles are ready to drink now. Consider adding a few you can open right away."],
  [/^(.+)의 (\d+)%가 (.+)산이에요\.$/, "$1の$2%が$3産です。", "$2% of $1 comes from $3."],
  [/^(.+) 외 (\d+)종$/, "$1 ほか$2種", "$1 and $2 more"],
  [/^각 해에 시음 적기 안에 있는 병 수예요\. 언제 마셔도 되는 술\(증류주 등\) (\d+)병은 빠져 있어요\.$/, "各年に飲み頃を迎えているボトル数です。いつ飲んでもよいお酒(蒸留酒など)$1本は除いています。", "Bottles inside their window each year. $1 anytime bottles (spirits etc.) are excluded."],
  [/^앱 버전 (\S+) · 수록 ([\d,]+)종 · 내가 수정한 술 (\d+)건 · 내가 저장한 술 (\d+)건$/, "アプリ版 $1 · 収録$2種 · 編集したお酒$3件 · 保存したお酒$4件", "App $1 · $2 drinks · $3 edited · $4 saved"],
  [/^(\d+)월의 제철 술 추천$/, "$1月の旬のおすすめ", "In season for month $1"], [/^📅 (\d+)월의 제철 술 추천$/, "📅 $1月の旬のおすすめ", "📅 In season this month"],
  [/^📋 수록된 (.+) \((.+)\)$/, "📋 収録された$1($2)", "📋 $1 in our DB ($2)"],
  [/^(.+) 평가 기관$/, "$1の評価機関", "$1 rating sources"],
  [/^올해 (\d+)$/, "今年 $1", "This year $1"],
  [/^참고: 앱 내장 현지 참고가 (.+) \(빈티지 무관 추정\)$/, "参考: アプリ内蔵の現地参考価格 $1(ヴィンテージ不問の推定)", "Ref: built-in local price $1 (any vintage, estimate)"],
  [/^(.+) · ([\d,]+)종$/, "$1 · $2種", "$1 · $2"],
  [/^(\d+)점$/, "$1点", "$1 pts"],
  [/^(\d+)년부터 · (\d+)년 뒤$/, "$1年から · $2年後", "from $1 · in $2 years"],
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
숙성 체다·콩테|熟成チェダー・コンテ|Aged cheddar & Comté
소갈비 구이 (소금)|牛カルビの塩焼き|Salt-grilled beef short ribs
돼지갈비 (소금)|豚カルビの塩焼き|Salt-grilled pork ribs
고추장 삼겹살|コチュジャン・サムギョプサル|Gochujang pork belly
된장 삼겹살|味噌漬けサムギョプサル|Doenjang-marinated pork belly
소불고기 (고추장)|コチュジャン牛プルコギ|Spicy gochujang bulgogi
간장 제육볶음|醤油味の豚肉炒め|Soy-glazed stir-fried pork
닭갈비 (간장)|醤油タッカルビ|Soy dakgalbi
닭갈비 (소금구이)|鶏の塩焼き(タッカルビ)|Salt-grilled dakgalbi
장어구이 (소금)|うなぎの白焼き|Salt-grilled eel
장어구이 (고추장)|うなぎのコチュジャン焼き|Gochujang-glazed eel
오징어볶음 (고추장)|イカの辛炒め|Spicy stir-fried squid
오징어 버터구이 (간장버터)|イカのバター醤油焼き|Butter-soy grilled squid
낙지 연포탕 (맑은탕)|テナガダコの澄ましスープ(ヨンポタン)|Clear octopus soup
닭백숙 (맑은 국물)|鶏の水炊き(ペクスク)|Whole chicken in clear broth
돼지고기 김치찜|豚肉のキムチ蒸し煮|Braised pork with aged kimchi
고추장찌개 (돼지고기)|豚肉のコチュジャンチゲ|Gochujang pork stew
고등어조림 (무·간장)|サバと大根の醤油煮|Mackerel braised with radish & soy
고등어 김치조림|サバのキムチ煮|Mackerel braised with kimchi
양념게장|ヤンニョムケジャン(カニの辛味漬け)|Spicy marinated raw crab
간장 새우장|エビの醤油漬け|Soy-marinated raw shrimp
마늘치킨 (간장마늘)|ガーリック醤油チキン|Soy-garlic fried chicken
파닭 (파채·겨자소스)|ネギたっぷりチキン(からしソース)|Fried chicken with scallions & mustard sauce
궁중떡볶이 (간장)|宮廷トッポッキ(醤油味)|Royal soy tteokbokki
로제 떡볶이|ロゼトッポッキ|Rosé tteokbokki
소고기 장조림|牛肉の醤油煮(チャンジョリム)|Soy-braised beef
두부조림 (간장)|豆腐の醤油煮|Soy-braised tofu
더덕구이 (고추장)|ツルニンジンのコチュジャン焼き|Gochujang-grilled deodeok root
비빔냉면 (고추장·새콤)|ビビン冷麺(甘酸っぱい辛味)|Spicy cold noodles
불족발 (매운 양념)|激辛チョッパル|Fiery spicy pork trotters
황태구이 (고추장)|干しスケトウダラのコチュジャン焼き|Gochujang-grilled dried pollock
시오 라멘|塩ラーメン|Shio ramen
츠케멘|つけ麺|Tsukemen dipping ramen
텐동|天丼|Tendon (tempura rice bowl)
텐자루 소바|天ざるそば|Cold soba with tempura
키츠네 우동|きつねうどん|Kitsune udon
카레 우동|カレーうどん|Curry udon
모츠나베|もつ鍋|Motsunabe (offal hot pot)
창코나베|ちゃんこ鍋|Chanko nabe
가쓰오 다타키|カツオのたたき|Seared bonito tataki
고마사바|ごまさば|Sesame mackerel sashimi
사바즈시 (고등어 봉초밥)|さば寿司|Cured mackerel sushi
데마키 (손말이 초밥)|手巻き寿司|Temaki hand rolls
치라시즈시|ちらし寿司|Chirashi sushi
오니기리 (주먹밥)|おにぎり|Onigiri
오차즈케|お茶漬け|Ochazuke
규탄 구이 (소혀)|牛タン焼き|Grilled beef tongue
와규 철판구이|和牛の鉄板焼き|Wagyu teppanyaki
몬자야키|もんじゃ焼き|Monjayaki
야키교자|焼き餃子|Pan-fried gyoza
아지 후라이 (전갱이튀김)|アジフライ|Fried horse mackerel
가키 후라이 (굴튀김)|カキフライ|Fried oysters
연어 데리야키|鮭の照り焼き|Salmon teriyaki
치킨 난반|チキン南蛮|Chicken nanban
사케카스즈케 (술지게미 생선구이)|粕漬け焼き|Sake-lees marinated grilled fish
호루몬야키|ホルモン焼き|Grilled offal (horumon)
도테니 (소힘줄 된장조림)|どて煮|Beef tendon simmered in miso
부타노 가쿠니|豚の角煮|Braised pork belly (kakuni)
낫토 밥|納豆ご飯|Natto rice
히쓰마부시 (나고야 장어덮밥)|ひつまぶし|Hitsumabushi (Nagoya eel rice)
타이메시 (도미솥밥)|鯛めし|Sea bream rice
간짜장|カンジャージャー麺|Dry-fried jjajang noodles
울면|ウルミョン(あんかけ麺)|Ulmyeon (thick seafood noodle soup)
잡탕밥|五目あんかけご飯|Seafood medley rice
마라룽샤 (매운 가재)|麻辣ザリガニ|Mala crayfish
쯔란 양갈비|クミン羊のスペアリブ|Cumin lamb ribs
쑤이주위 (매운 생선탕)|水煮魚|Sichuan boiled fish in chili oil
하가우 (새우딤섬)|蝦餃(ハーガウ)|Har gow (shrimp dumplings)
차슈바오|叉焼包|Char siu bao
XO장 새우볶음|エビのXO醤炒め|Shrimp in XO sauce
백절계 (바이체지)|白切鶏|White-cut chicken
피단 수육죽|ピータン粥|Century egg & pork congee
꽃게 생강파볶음|カニの生姜ネギ炒め|Crab with ginger & scallion
지삼선|地三鮮|Disanxian (eggplant, potato, pepper)
홍샤오위 (생선 간장조림)|紅焼魚|Red-braised fish
서호초어|西湖酢魚|West Lake fish in vinegar sauce
어향육사|魚香肉絲|Yuxiang shredded pork
장차압 (훈제오리)|樟茶鴨|Tea-smoked duck
탕수 갈비|糖醋スペアリブ|Sweet & sour pork ribs
쏸차이위 (절인배추 생선탕)|酸菜魚|Pickled cabbage fish soup
마장면 (참깨소스면)|胡麻だれ麺|Sesame paste noodles
완탕면|ワンタン麺|Wonton noodle soup
공심채 마늘볶음|空芯菜のニンニク炒め|Garlic water spinach
경장육사|京醤肉絲|Jingjiang shredded pork
사자두 (고기완자찜)|獅子頭|Lion's head meatballs
산니바이러우 (마늘소스 수육)|蒜泥白肉|Pork with spicy garlic sauce
충칭 소면|重慶小麺|Chongqing spicy noodles
궁보 새우|エビの宮保炒め|Kung pao shrimp
게살 두부 (셰펀더우푸)|蟹粉豆腐|Crab roe tofu
샤오러우 (광둥식 바삭 삼겹)|焼肉(広東式ローストポーク)|Cantonese crispy pork belly
파이황과 (오이무침)|拍黄瓜(たたききゅうり)|Smashed cucumber salad
텍사스 바비큐 브리스킷|テキサスBBQブリスケット|Texas BBQ brisket
풀드 포크 샌드위치|プルドポークサンド|Pulled pork sandwich
맥앤치즈|マカロニ&チーズ|Mac and cheese
필리 치즈스테이크|フィリー・チーズステーキ|Philly cheesesteak
핫도그 (미국식)|ホットドッグ|Hot dog
칠리 콘 카르네|チリコンカン|Chili con carne
파히타|ファヒータ|Fajitas
부리토|ブリトー|Burrito
케사디야|ケサディーヤ|Quesadilla
내슈빌 핫치킨|ナッシュビル・ホットチキン|Nashville hot chicken
치킨 앤 와플|チキン&ワッフル|Chicken and waffles
쉬림프 앤 그리츠|シュリンプ&グリッツ|Shrimp and grits
크랩 케이크|クラブケーキ|Crab cakes
랍스터 롤|ロブスターロール|Lobster roll
시카고 딥디쉬 피자|シカゴ・ディープディッシュピザ|Chicago deep-dish pizza
검보|ガンボ|Gumbo
잠발라야|ジャンバラヤ|Jambalaya
케이준 블랙큰드 연어|ケイジャン・ブラッケンドサーモン|Cajun blackened salmon
프라임 립|プライムリブ|Prime rib
티본 스테이크|Tボーンステーキ|T-bone steak
서프 앤 터프|サーフ&ターフ|Surf and turf
로스트 터키 (추수감사절)|ローストターキー|Roast turkey with cranberry
허니 글레이즈드 햄|ハニーグレーズドハム|Honey-glazed ham
미트로프|ミートローフ|Meatloaf
치킨 팟파이|チキンポットパイ|Chicken pot pie
루벤 샌드위치|ルーベンサンド|Reuben sandwich
BLT 샌드위치|BLTサンド|BLT sandwich
콥 샐러드|コブサラダ|Cobb salad
키라임 파이|キーライムパイ|Key lime pie
로디드 베이크드 포테이토|ローデッド・ベイクドポテト|Loaded baked potato`.split("\n").map((l) => l.split("|")));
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
모스카토 다스티|モスカート・ダスティ|Moscato d'Asti
차게 (6~8℃)|冷やして(6〜8℃)|Chilled (6–8℃)
피에몬테 아스티|ピエモンテ アスティ|Asti, Piedmont
카넬리|カネッリ|Canelli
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
모스카토 다스티||桃、オレンジの花、マスカットの香りの甘く軽やかな微発泡ワイン(5〜6%)。フルーツタルト・ティラミス・チーズケーキなどの洋菓子やブランチによく合います。|Sweet, light, gently sparkling wine (5–6%) with peach, orange blossom and muscat. Lovely with fruit tarts, tiramisu, cheesecake and brunch.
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
품종|品種|Grapes
없음|なし|None
보유 술의 시세·시음 적기·구성을 한눈에 봐요.|保有するお酒の相場・飲み頃・構成をひと目で確認できます。|See your cellar's value, drinking windows and mix at a glance.
오늘의 한 잔|今日の一杯|Tonight's Glass
마시고 싶은 술을 찾아보세요.|飲みたいお酒を探しましょう。|Find the drink you're in the mood for.
음식을 입력하면 어울리는 술을 점수 순으로 골라 드려요.|料理を入れると、合うお酒をスコア順に選びます。|Enter a dish and we'll rank the drinks that pair best.
술 이름 검색|お酒の名前で検索|Search drinks
음식 이름 검색|料理名で検索|Search dishes
음성 검색|音声検索|Voice
사진 검색|写真検索|Photo
분류 검색|カテゴリ検索|Categories
오늘 열기 좋은 병을 확인해 보세요.|今日開けたいボトルをチェックしましょう。|See which bottles are ready to open today.
셀러가 비어 있어요|セラーは空です|Your cellar is empty
와인을 추가하면 시음 적기와 페어링을 관리해 드려요|ワインを追加すると、飲み頃とペアリングを管理します|Add wine and we'll track drinking windows and pairings for you
시세는 앱 내장 현지 참고가(추정치) 기준이에요. 최신 시세는 각 병 화면의 와인서쳐 링크에서 확인하세요. 막대·칸을 누르면 어떤 술인지 보여요.|相場はアプリ内蔵の現地参考価格(推定値)基準です。最新相場は各ボトル画面のWine-Searcherリンクで確認してください。グラフをタップすると該当するお酒が表示されます。|Values use built-in local price estimates. Check each bottle's Wine-Searcher link for current prices. Tap a bar or cell to see which bottles.
시세는 앱 내장 현지 참고가 기준이에요. 셀러 화면의 ‘와인서쳐 시세 모두 불러오기’를 쓰면 와인은 더 정확해져요. 막대·칸을 누르면 어떤 술인지 보여요.|相場はアプリ内蔵の現地参考価格に基づきます。セラー画面の「Wine-Searcher相場をすべて取得」を使うとワインはより正確になります。グラフをタップすると該当するお酒が表示されます。|Values use built-in local reference prices. Use 'Load all Wine-Searcher prices' on the cellar screen for more accurate wine prices. Tap a bar or cell to see which bottles.
점수는 최근 빈티지/출품 기준 통상 범위이며 '확인'은 출처에서 최신 점수를 보세요. 출처 링크는 해당 사이트로 한정한 구글 검색을 엽니다 — 맨 위 결과를 누르면 이 술의 페이지입니다. ‘실시간 점수 불러오기’를 한 번 하면 찾은 출처는 그 술의 페이지로 바로 연결됩니다.|スコアは最近のヴィンテージ・出品の通常範囲です。「確認」で出典の最新スコアを見てください。出典リンクはそのサイトに限定したGoogle検索を開きます — 一番上の結果がこのお酒のページです。「リアルタイムスコアを取得」を一度行うと、見つかった出典はそのお酒のページに直接つながります。|Scores show typical ranges for recent vintages or releases — tap 'Check' for the latest at each source. Source links open a Google search limited to that site; the top result is this drink's page. After you load live scores once, links go straight to the drink's page.
글렌캐런|グレンケアン|Glencairn glass
1월의 제철 술 추천|1月の旬のおすすめ|In season for January
📅 1월의 제철 술 추천|📅 1月の旬のおすすめ|📅 In season for January
2월의 제철 술 추천|2月の旬のおすすめ|In season for February
📅 2월의 제철 술 추천|📅 2月の旬のおすすめ|📅 In season for February
3월의 제철 술 추천|3月の旬のおすすめ|In season for March
📅 3월의 제철 술 추천|📅 3月の旬のおすすめ|📅 In season for March
4월의 제철 술 추천|4月の旬のおすすめ|In season for April
📅 4월의 제철 술 추천|📅 4月の旬のおすすめ|📅 In season for April
5월의 제철 술 추천|5月の旬のおすすめ|In season for May
📅 5월의 제철 술 추천|📅 5月の旬のおすすめ|📅 In season for May
6월의 제철 술 추천|6月の旬のおすすめ|In season for June
📅 6월의 제철 술 추천|📅 6月の旬のおすすめ|📅 In season for June
7월의 제철 술 추천|7月の旬のおすすめ|In season for July
📅 7월의 제철 술 추천|📅 7月の旬のおすすめ|📅 In season for July
8월의 제철 술 추천|8月の旬のおすすめ|In season for August
📅 8월의 제철 술 추천|📅 8月の旬のおすすめ|📅 In season for August
9월의 제철 술 추천|9月の旬のおすすめ|In season for September
📅 9월의 제철 술 추천|📅 9月の旬のおすすめ|📅 In season for September
10월의 제철 술 추천|10月の旬のおすすめ|In season for October
📅 10월의 제철 술 추천|📅 10月の旬のおすすめ|📅 In season for October
11월의 제철 술 추천|11月の旬のおすすめ|In season for November
📅 11월의 제철 술 추천|📅 11月の旬のおすすめ|📅 In season for November
12월의 제철 술 추천|12月の旬のおすすめ|In season for December
📅 12월의 제철 술 추천|📅 12月の旬のおすすめ|📅 In season for December
도수가 높아 식사 요리와는 술이 앞서기 쉽습니다|度数が高く、食事の料理ではお酒が勝ちやすいです|High proof can overpower a savory meal
디저트 와인은 매운 식사 요리와 겉돕니다|デザートワインは辛い食事の料理とは合いません|Dessert wines clash with spicy savory dishes
파나마-태평양 만국박람회|パナマ太平洋万国博覧会|Panama–Pacific International Exposition
아주 작게|とても小さく|Extra small
작게|小さく|Small
음식 먼저|料理から|Food first
술 먼저|お酒から|Drink first
라벨 사진 검색과 구글 렌즈는 이 설정과 상관없이 쓸 수 있어요.|ラベル写真検索とGoogleレンズはこの設定に関係なく使えます。|Label photo search and Google Lens work regardless of this setting.
사진 속 글자는 휴대폰 안에서 읽고, 구글 렌즈는 무료 앱이라 키가 필요 없어요.|写真の文字はスマホ内で読み取り、Googleレンズは無料アプリなのでキーは不要です。|Label text is read on your phone, and Google Lens is a free app — no key needed.
고급 기능|高度な機能|Advanced
⚠️ 사용 전에 알아 두세요|⚠️ ご利用前にお読みください|⚠️ Before you turn this on
없어도 앱은 그대로 쓸 수 있어요.|なくてもアプリはそのまま使えます。|The app works fine without it.
수록된 6,600여 종 검색, 페어링 점수, 셀러, 랭킹은 이 기능과 상관없이 작동합니다.|収録された6,600種以上の検索、ペアリングスコア、セラー、ランキングはこの機能と関係なく動作します。|Search across 6,600+ drinks, pairing scores, cellar and rankings all work regardless.
켜면 더해지는 것:|オンにすると追加されるもの:|When on, you also get:
앱에 없는 술을 구글 검색 결과로 채우기 · 술 사진 찾기 · 평점·수상 이력 실시간 불러오기 · 셀러의 와인서쳐 시세 불러오기|アプリにないお酒をGoogle検索結果で補完 · お酒の写真を探す · 評価・受賞歴をリアルタイム取得 · セラーのWine-Searcher相場を取得|Fill in drinks missing from the app via Google · find bottle photos · live ratings & awards · Wine-Searcher prices for your cellar
끄면 달라지는 것:|オフにすると変わること:|When off:
앱에 없는 술은 위키백과·위키데이터 정보만 보여요. 시세는 앱 내장 참고가(추정치)이고, 최신 값은 링크로 직접 확인합니다.|アプリにないお酒はウィキペディア・ウィキデータの情報のみ表示します。相場はアプリ内蔵の参考価格(推定値)で、最新値はリンクで確認します。|Drinks not in the app show Wikipedia/Wikidata info only. Prices are built-in estimates; check links for the latest.
본인 키가 필요해요.|ご自身のキーが必要です。|You need your own key.
Google Cloud에서 직접 발급받아야 하며, 무료 사용량은 하루 100회예요. 넘으면 그날은 결과가 나오지 않고, 결제를 등록한 계정이면 요금이 나올 수 있어요.|Google Cloudで発行する必要があり、無料枠は1日100回です。超えるとその日は結果が出ず、支払いを登録したアカウントでは料金が発生することがあります。|Issue it in Google Cloud; the free quota is 100 queries/day. Beyond that results stop for the day, or you may be billed if billing is enabled.
키는 이 휴대폰에만 저장돼요.|キーはこのスマホにだけ保存されます。|The key stays on this phone.
앱을 받은 다른 사람에게 넘어가지 않으며, 검색어는 Google로 전송됩니다.|アプリを受け取った他の人には渡らず、検索語はGoogleに送信されます。|It isn't shared with anyone else; search terms are sent to Google.
구글 검색 요약에서 뽑은 정보|Google検索の要約から抽出した情報|Info pulled from Google result snippets
라 틀릴 수 있어요. 화면에 출처가 함께 표시됩니다.|なので誤りがあることもあります。出典も一緒に表示されます。| may be wrong; sources are shown alongside.
사용 여부|利用設定|Use
사용|使う|On
사용 안 함|使わない|Off
최신 점수·수상 이력은 각 출처의 ‘확인’ 링크에서 볼 수 있어요.|最新のスコア・受賞歴は各出典の「確認」リンクで見られます。|See each source's 'Check' link for the latest scores and awards.
최신 평균가는 아래 와인서쳐 링크에서 확인하세요.|最新の平均価格は下のWine-Searcherリンクで確認してください。|Check the Wine-Searcher link below for the latest average price.
시세는 앱 내장 현지 참고가(추정치) 기준이에요. 최신 시세는 각 병 화면의 와인서쳐 링크에서 확인하세요.|相場はアプリ内蔵の現地参考価格(推定値)基準です。最新相場は各ボトル画面のWine-Searcherリンクで確認してください。|Values use built-in local estimates. Check each bottle's Wine-Searcher link for current prices.
발급: Google Cloud 콘솔에서 ‘Custom Search API’ 사용 설정 → API 키 생성, programmablesearchengine.google.com 에서 ‘전체 웹 검색’ 엔진을 만들고 ID 복사.|発行: Google Cloudコンソールで「Custom Search API」を有効化 → APIキーを作成、programmablesearchengine.google.com で「ウェブ全体を検索」エンジンを作りIDをコピー。|Setup: enable 'Custom Search API' in Google Cloud Console → create an API key; create a 'Search the entire web' engine at programmablesearchengine.google.com and copy its ID.
웹에서 찾기|ウェブで探す|Search the web
기타·미상|その他・不明|Other / unknown
가격 미상|価格不明|Price unknown`.split("\n").map((l) => l.split("|")));
window.I18N_X.pat.push(
  [/^(.+) 현지 (\S+) 기준$/, "$1 現地価格($2あたり)", "$1 local, per $2"],
  [/^(\S+) (\S+) 소매 통상가\(등급 기준\)$/, "$1 $2 小売の通常価格(等級基準)", "$1 $2 typical retail (by grade)"],
  [/^향 (.+)$/, "香り $1", "Nose: $1"], [/^맛 (.+)$/, "味わい $1", "Palate: $1"],
  [/^(.+) ([A-Z]+)급$/, "$1 $2クラス", "$1 $2 grade"],
  [/^Google 검색 연동 · (사용 중|사용 안 함)$/, "Google検索連携 · $1", "Google search · $1"], [/^사용 중$/, "使用中", "On"],
  [/^(\d+)개 크뤼 블렌드$/, "$1つのクリュのブレンド", "blend of $1 crus"], [/^(\d+)점 등$/, "$1点など", "$1 pts and more"], [/^(.+) 1위\((\d+)\)$/, "$1 1位($2)", "#1 on $1 ($2)"],
  [/^평가 기준: (.+)$/, "評価基準: $1", "Rated by: $1"],
  [/^(\d{4}) 빈티지 (.+)$/, "$1年ヴィンテージ $2", "$1 vintage $2"],
  [/^([A-Z]+)급$/, "$1クラス", "$1 grade"],
);
for (const l of `더프타운|ダフタウン|Dufftown
파리|パリ|Paris
지라르두프|ジラルドゥフ|Żyrardów
나바리|名張|Nabari
산시성|山西省|Shanxi
미들턴|ミドルトン|Midleton
코크|コーク|Cork
금박|金箔|gold leaf
라벨별|ラベル別|varies by label
카스티용|カスティヨン|Castillon
아몬티야도|アモンティリャード|Amontillado
로카몬피나|ロッカモンフィーナ|Roccamonfina
코르피나트|コルピナット|Corpinnat
블렌드|ブレンド|blend
바이젠+자몽|ヴァイツェン+グレープフルーツ|Weizen + grapefruit
하이트진로|ハイトジンロ|HiteJinro
지평주조|砥平酒造|Jipyeong Brewery
오비맥주|OBビール|OB Beer
키야쇼주조|木屋正酒造|Kiyasho Shuzo
등|など|etc.
연분주|年份酒|Nianfen
카베르네-쉬라즈|カベルネ・シラーズ|Cabernet–Shiraz
행화촌|杏花村|Xinghuacun
분주|汾酒|Fenjiu
맥아|麦芽|Malted
옥수수|トウモロコシ|Corn
수수|コーリャン|Sorghum
호밀|ライ麦|Rye
밀|小麦|Wheat
찹쌀|もち米|Glutinous rice
포도|ブドウ|Grapes
글레라|グレーラ|Glera
코르비나|コルヴィーナ|Corvina
네로|ネロ|Nero
다볼라|ダーヴォラ|d'Avola`.split("\n")) { const [k, v, e] = l.split("|"); window.I18N_X.wja[k] = v; if (e) window.I18N_X.wen[k] = e; }
/* 술별 설명·테이스팅 노트 (일본어) */
window.I18N_X.ui.push(...[["블랙커런트, 블랙체리, 삼나무, 바닐라", "ブラックカラント、ブラックチェリー、杉、バニラ"], ["풀바디, 촘촘하고 매끄러운 탄닌", "フルボディ、緻密でなめらかなタンニン"], ["길고 우아한 모카·흑연 여운", "長くエレガントなモカ・黒鉛の余韻"], ["제비꽃, 카시스, 삼나무, 흑연", "スミレ、カシス、杉、黒鉛"], ["실크 같은 탄닌, 정교한 산도", "シルクのようなタンニン、精緻な酸"], ["매우 긴 꽃향·미네랄 여운", "とても長い花とミネラルの余韻"], ["연필심, 삼나무, 카시스, 시가 박스", "鉛筆の芯、杉、カシス、シガーボックス"], ["미디엄~풀바디, 고운 탄닌", "ミディアム〜フルボディ、きめ細かいタンニン"], ["길고 단정한 미네랄 여운", "長く端正なミネラルの余韻"], ["블랙베리, 지중해 허브, 담배, 삼나무", "ブラックベリー、地中海のハーブ、タバコ、杉"], ["미디엄+ 바디, 생생한 산도와 정제된 탄닌", "ミディアム+のボディ、生き生きとした酸と洗練されたタンニン"], ["길고 신선한 허브·과실 여운", "長くフレッシュなハーブと果実の余韻"], ["체리, 자두, 바이올렛, 향신료", "チェリー、プラム、スミレ、スパイス"], ["미디엄+ 바디, 탄탄한 산미", "ミディアム+のボディ、しっかりした酸"], ["다크초콜릿·감초 여운", "ダークチョコレートと甘草の余韻"], ["블랙베리 잼, 모카, 감초, 미국 오크 바닐라", "ブラックベリージャム、モカ、甘草、アメリカンオークのバニラ"], ["매우 농밀한 풀바디", "とても濃密なフルボディ"], ["길고 스파이시한 여운", "長くスパイシーな余韻"], ["장미, 체리, 오리엔탈 향신료, 숲 바닥", "バラ、チェリー、オリエンタルスパイス、森の下草"], ["가볍지만 밀도 높은 실크 질감", "軽やかなのに密度の高いシルクの質感"], ["끝없이 이어지는 향의 여운", "どこまでも続く香りの余韻"], ["살구, 오렌지 마멀레이드, 사프란, 꿀", "アプリコット、オレンジマーマレード、サフラン、蜂蜜"], ["농밀한 단맛과 높은 산도의 균형", "濃密な甘さと高い酸のバランス"], ["매우 긴 캐러멜·시트러스 여운", "とても長いキャラメルと柑橘の余韻"], ["장미, 타르, 체리, 감초", "バラ、タール、チェリー、甘草"], ["높은 산도와 강한 탄닌", "高い酸と強いタンニン"], ["길고 드라이한 여운", "長くドライな余韻"], ["패션프루트, 라임, 풀, 구스베리", "パッションフルーツ、ライム、草、グーズベリー"], ["라이트~미디엄, 상쾌한 산도", "ライト〜ミディアム、爽やかな酸"], ["깔끔한 시트러스", "すっきりした柑橘"], ["브리오슈, 흰 꽃, 시트러스, 토스트", "ブリオッシュ、白い花、柑橘、トースト"], ["섬세한 기포, 크리미한 질감", "繊細な泡、クリーミーな質感"], ["길고 짭조름한 미네랄", "長く塩気のあるミネラル"], ["청사과, 배, 흰 꽃, 브리오슈", "青りんご、洋梨、白い花、ブリオッシュ"], ["생기 있는 산도, 부드러운 기포", "生き生きとした酸、やわらかな泡"], ["깔끔한 과실 여운", "すっきりした果実の余韻"], ["자두, 블랙베리, 바이올렛, 바닐라", "プラム、ブラックベリー、スミレ、バニラ"], ["미디엄+ 바디, 부드러운 탄닌", "ミディアム+のボディ、やわらかなタンニン"], ["모카·향신료", "モカ・スパイス"], ["청사과, 복숭아, 라임, 슬레이트 미네랄", "青りんご、桃、ライム、スレートのミネラル"], ["라이트 바디, 은은한 단맛과 산미", "ライトボディ、ほのかな甘さと酸味"], ["깔끔하고 상쾌함", "すっきり爽快"], ["멜론, 백도, 배, 화사한 긴죠향", "メロン、白桃、洋梨、華やかな吟醸香"], ["부드럽고 맑은 단맛, 실키한 질감", "やわらかく澄んだ甘さ、シルキーな質感"], ["짧고 깨끗하게 사라짐", "短くきれいに消える"], ["잘 익은 배, 멜론, 쌀의 단향", "熟した洋梨、メロン、米の甘い香り"], ["둥글고 풍부한 단맛·감칠맛", "丸く豊かな甘みと旨味"], ["부드럽고 길게", "やわらかく長く"], ["청포도, 사과, 요거트", "青ブドウ、りんご、ヨーグルト"], ["가벼운 바디, 생기 있는 산미, 미세 탄산", "軽いボディ、生き生きとした酸、微発泡"], ["깔끔하고 짧음", "すっきり短い"], ["청사과, 머스캣, 파인애플", "青りんご、マスカット、パイナップル"], ["주시한 단맛과 생생한 산미", "ジューシーな甘さと生き生きとした酸"], ["깔끔한 여운", "すっきりした余韻"], ["화사한 사과·배, 긴죠향", "華やかなりんご・洋梨、吟醸香"], ["부드러운 단맛과 깔끔한 산미", "やわらかな甘みとすっきりした酸"], ["우아한 여운", "エレガントな余韻"], ["은은한 배·바나나, 쌀향", "ほのかな洋梨・バナナ、米の香り"], ["부드럽고 둥근 감칠맛", "やわらかく丸い旨味"], ["드라이하고 깔끔", "辛口ですっきり"], ["멜론, 흰 꽃, 은은한 숙성향", "メロン、白い花、ほのかな熟成香"], ["벨벳 같은 질감, 섬세한 단맛", "ベルベットのような質感、繊細な甘さ"], ["길고 우아함", "長くエレガント"], ["찐쌀, 은은한 과일향", "蒸し米、ほのかな果実香"], ["풍부한 감칠맛, 부드러운 산미", "豊かな旨味、やわらかな酸"], ["깔끔한 쌀 여운", "すっきりした米の余韻"], ["청사과, 라무네, 쌀", "青りんご、ラムネ、米"], ["미세 탄산, 주시한 단맛과 산미", "微発泡、ジューシーな甘みと酸"], ["쌉쌀하고 상쾌함", "ほろ苦く爽快"], ["은은한 쌀향, 배", "ほのかな米の香り、洋梨"], ["가볍고 드라이", "軽く辛口"], ["짧고 깨끗함", "短くきれい"], ["복숭아, 파인애플, 미즈나라 백단향, 바닐라", "桃、パイナップル、ミズナラの白檀香、バニラ"], ["부드러운 과실·꿀", "やわらかな果実・蜂蜜"], ["생강·시나몬·오크", "生姜・シナモン・オーク"], ["건포도, 셰리, 백단향, 꿀", "レーズン、シェリー、白檀、蜂蜜"], ["농밀하고 둥근 단맛", "濃密で丸い甘さ"], ["길고 우아한 미즈나라 여운", "長くエレガントなミズナラの余韻"], ["건포도, 생강, 오렌지필, 셰리", "レーズン、生姜、オレンジピール、シェリー"], ["풍부한 말린과일·나무향", "豊かなドライフルーツと木の香り"], ["따뜻한 스파이스", "温かなスパイス"], ["서양배, 청사과, 몰트", "洋梨、青りんご、モルト"], ["가볍고 달콤한 과실", "軽く甘い果実"], ["부드러운 오크", "やわらかなオーク"], ["피트 스모크, 요오드, 셰리, 해초", "ピートスモーク、ヨード、シェリー、海藻"], ["묵직한 스모크와 단맛", "重厚なスモークと甘さ"], ["매우 긴 훈연 여운", "とても長いスモーキーな余韻"], ["요오드, 소독약, 피트, 해조류", "ヨード、消毒液、ピート、海藻"], ["스모키, 바닐라 단맛", "スモーキー、バニラの甘さ"], ["길고 짭조름", "長く塩気がある"], ["헤이즐넛, 꿀, 장미, 은은한 스모크", "ヘーゼルナッツ、蜂蜜、バラ、ほのかなスモーク"], ["실키하고 부드러운 단맛", "シルキーでやわらかな甘さ"], ["길고 은은한 스모크", "長くほのかなスモーク"], ["바닐라, 캐러멜, 민트, 당밀", "バニラ、キャラメル、ミント、糖蜜"], ["토피, 갈색 설탕, 오크", "トフィー、ブラウンシュガー、オーク"], ["부드럽고 스파이시", "やわらかくスパイシー"], ["블랙베리, 체리, 바닐라, 코코넛", "ブラックベリー、チェリー、バニラ、ココナッツ"], ["농밀하고 진한 과실, 높은 도수", "濃密で濃い果実、高い度数"], ["길고 따뜻한 스파이스", "長く温かなスパイス"], ["말린 과일, 초콜릿, 후추, 시나몬", "ドライフルーツ、チョコレート、胡椒、シナモン"], ["풀바디, 진한 스파이스", "フルボディ、濃いスパイス"], ["길고 따뜻한 오크·커피", "長く温かなオーク・コーヒー"], ["바닐라, 꿀, 토스트, 정향", "バニラ、蜂蜜、トースト、クローブ"], ["부드럽고 둥근 단맛", "やわらかく丸い甘さ"], ["중간 길이 오크", "中程度の長さのオーク"], ["자스민, 무화과, 오렌지 껍질, 시나몬", "ジャスミン、イチジク、オレンジの皮、シナモン"], ["벨벳 질감, 과실 풍미", "ベルベットの質感、果実の風味"], ["길고 부드러운 여운", "長くやわらかな余韻"], ["제비꽃, 말린 과일, 견과", "スミレ、ドライフルーツ、ナッツ"], ["부드럽고 둥근 질감", "やわらかく丸い質感"], ["향신료와 볶은 견과", "スパイスと炒ったナッツ"], ["몰약, 시가 박스, 꿀, 말린 장미", "没薬、シガーボックス、蜂蜜、ドライローズ"], ["매우 복합적이고 실키", "非常に複雑でシルキー"], ["1시간 이상 지속된다고 회자되는 여운", "1時間以上続くと語られる余韻"], ["살구, 오렌지, 바닐라", "アプリコット、オレンジ、バニラ"], ["힘 있는 과실·스파이스", "力強い果実とスパイス"], ["선명한 꼬냑 여운", "くっきりしたコニャックの余韻"], ["간장·된장 같은 장향, 볶은 곡물, 버섯", "醤油・味噌のような醤香、炒った穀物、きのこ"], ["묵직하고 감칠맛, 고소함", "重厚で旨味があり香ばしい"], ["빈 잔에도 남는 길고 그윽한 공배향(空杯香)", "空いた杯にも残る長く奥深い空杯香"], ["파인애플·배 같은 과일향, 곡물향", "パイナップル・洋梨のような果実香、穀物香"], ["풍부하고 매끄러운 단맛", "豊かでなめらかな甘さ"], ["깨끗하고 긴 여운", "きれいで長い余韻"], ["파인애플, 곡물, 은은한 꽃향", "パイナップル、穀物、ほのかな花の香り"], ["부드럽고 달콤한 곡물 풍미", "やわらかく甘い穀物の風味"], ["깔끔하고 긴 단맛", "すっきりと長い甘さ"], ["맑은 곡물, 배, 은은한 꽃향", "澄んだ穀物、洋梨、ほのかな花の香り"], ["깔끔하고 순수한 단맛", "すっきり純粋な甘さ"], ["상쾌하고 깨끗함", "爽快でクリーン"], ["꿀, 과일, 곡물", "蜂蜜、果実、穀物"], ["매우 부드럽고 둥근 단맛", "とてもやわらかく丸い甘さ"], ["자극 적은 깔끔한 여운", "刺激の少ないすっきりした余韻"], ["맑은 수수향, 배", "澄んだコーリャンの香り、洋梨"], ["강렬하지만 깨끗한 단맛", "力強いがきれいな甘さ"], ["드라이하고 뜨거운 여운", "ドライで熱い余韻"], ["블랙커런트, 블랙체리, 바닐라, 민트", "ブラックカラント、ブラックチェリー、バニラ、ミント"], ["풀바디, 부드러운 탄닌", "フルボディ、やわらかなタンニン"], ["카시스, 삼나무, 담배, 다크초콜릿", "カシス、杉、タバコ、ダークチョコレート"], ["농밀한 풀바디, 정제된 탄닌", "濃密なフルボディ、洗練されたタンニン"], ["블랙베리, 후추, 파프리카, 초콜릿", "ブラックベリー、胡椒、パプリカ、チョコレート"], ["농밀하고 부드러움", "濃密でやわらか"], ["스파이시한 여운", "スパイシーな余韻"], ["블랙체리, 자두, 바닐라", "ブラックチェリー、プラム、バニラ"], ["풀바디, 매끄러운 탄닌", "フルボディ、なめらかなタンニン"], ["토스트·초콜릿", "トースト・チョコレート"], ["체리, 블랙커런트, 바닐라", "チェリー、ブラックカラント、バニラ"], ["미디엄 바디, 부드러움", "ミディアムボディ、やわらか"], ["짧고 깔끔", "短くすっきり"], ["카시스, 흑연, 삼나무, 제비꽃", "カシス、黒鉛、杉、スミレ"], ["정교한 탄닌, 우아한 풀바디", "精緻なタンニン、エレガントなフルボディ"], ["매우 길다", "とても長い"], ["블랙커런트, 흑연, 허브, 카카오", "ブラックカラント、黒鉛、ハーブ、カカオ"], ["실키한 풀바디", "シルキーなフルボディ"], ["블랙베리, 후추, 바닐라", "ブラックベリー、胡椒、バニラ"], ["미디엄+ 바디", "ミディアム+のボディ"], ["카시스, 커피, 삼나무, 시가박스", "カシス、コーヒー、杉、シガーボックス"], ["풍성하고 화려한 풀바디", "豊かで華やかなフルボディ"], ["카시스, 흑연, 호두, 시가", "カシス、黒鉛、クルミ、シガー"], ["강건한 구조, 촘촘한 탄닌", "頑強な骨格、緻密なタンニン"], ["블랙베리, 담배, 그을린 흙, 트러플", "ブラックベリー、タバコ、焦げた土、トリュフ"], ["부드럽고 관능적인 질감", "やわらかく官能的な質感"], ["긴 미네랄 여운", "長いミネラルの余韻"], ["블랙체리, 트러플, 모카, 제비꽃", "ブラックチェリー、トリュフ、モカ、スミレ"], ["벨벳 같은 질감, 풍성함", "ベルベットのような質感、豊かさ"], ["라즈베리, 제비꽃, 민트, 향신료", "ラズベリー、スミレ、ミント、スパイス"], ["실키하고 정교함", "シルキーで精緻"], ["길고 향기로움", "長く香り高い"], ["카시스, 삼나무, 가죽", "カシス、杉、レザー"], ["미디엄+ 바디, 단정한 탄닌", "ミディアム+のボディ、端正なタンニン"], ["중간 길이", "中程度の長さ"], ["자두, 블랙체리, 바닐라", "プラム、ブラックチェリー、バニラ"], ["부드러운 미디엄+ 바디", "やわらかなミディアム+のボディ"], ["모카 여운", "モカの余韻"], ["체리, 라즈베리, 흙내음", "チェリー、ラズベリー、土の香り"], ["라이트~미디엄, 상쾌한 산미", "ライト〜ミディアム、爽やかな酸"], ["가볍고 깔끔", "軽くすっきり"], ["패션프루트, 자몽, 풀", "パッションフルーツ、グレープフルーツ、草"], ["상쾌한 산미", "爽やかな酸"], ["시트러스", "柑橘"], ["복숭아, 오렌지 꽃, 머스캣", "桃、オレンジの花、マスカット"], ["달콤하고 가벼움, 은은한 기포", "甘く軽やか、ほのかな泡"], ["산뜻함", "爽やか"], ["사과, 배, 브리오슈, 바닐라", "りんご、洋梨、ブリオッシュ、バニラ"], ["풍성한 과실, 크리미한 기포", "豊かな果実、クリーミーな泡"], ["토스트 여운", "トーストの余韻"], ["구운 견과, 브리오슈, 꿀, 시트러스", "ローストナッツ、ブリオッシュ、蜂蜜、柑橘"], ["풍부하고 복합적", "豊かで複雑"], ["매우 긴 여운", "とても長い余韻"], ["흰 꽃, 복숭아, 브리오슈", "白い花、桃、ブリオッシュ"], ["섬세하고 우아한 기포", "繊細でエレガントな泡"], ["길고 꽃향기", "長く花の香り"], ["블랙체리, 카시스, 바닐라, 코코아", "ブラックチェリー、カシス、バニラ、ココア"], ["풀바디, 부드러움", "フルボディ、やわらか"], ["블랙베리 잼, 코코아, 바닐라", "ブラックベリージャム、ココア、バニラ"], ["농밀하고 매끈함", "濃密でなめらか"], ["달콤한 여운", "甘い余韻"], ["블랙체리, 딜, 바닐라, 코코넛", "ブラックチェリー、ディル、バニラ、ココナッツ"], ["부드러운 풀바디", "やわらかなフルボディ"], ["달콤한 오크", "甘いオーク"], ["잼 같은 붉은 과실, 바닐라", "ジャムのような赤い果実、バニラ"], ["부드럽고 달콤한 미디엄 바디", "やわらかく甘いミディアムボディ"], ["짧음", "短い"], ["자두, 블랙베리, 향신료", "プラム、ブラックベリー、スパイス"], ["부드럽고 과즙 풍부", "やわらかく果汁たっぷり"], ["블랙커런트, 자두, 모카, 민트", "ブラックカラント、プラム、モカ、ミント"], ["풀바디, 탄탄한 구조", "フルボディ、しっかりした骨格"], ["긴 오크·향신료", "長いオークとスパイス"], ["체리, 제비꽃, 허브", "チェリー、スミレ、ハーブ"], ["미디엄 바디, 산뜻한 산미", "ミディアムボディ、爽やかな酸"], ["깔끔함", "すっきり"], ["체리, 가죽, 담배, 허브", "チェリー、レザー、タバコ、ハーブ"], ["탄탄한 산미와 탄닌", "しっかりした酸とタンニン"], ["긴 여운", "長い余韻"], ["블랙커런트, 지중해 허브, 감초, 초콜릿", "ブラックカラント、地中海のハーブ、甘草、チョコレート"], ["풍성하고 정교한 풀바디", "豊かで精緻なフルボディ"], ["건포도, 체리 리큐어, 초콜릿, 향신료", "レーズン、チェリーリキュール、チョコレート、スパイス"], ["농밀한 풀바디", "濃密なフルボディ"], ["길고 따뜻함", "長く温かい"], ["딸기, 자두, 후추", "いちご、プラム、胡椒"], ["부드러운 미디엄 바디", "やわらかなミディアムボディ"], ["스파이시", "スパイシー"], ["블랙체리, 시가, 가죽, 발사믹", "ブラックチェリー、シガー、レザー、バルサミコ"], ["실키하고 복합적", "シルキーで複雑"], ["끝없이 길다", "果てしなく長い"], ["체리, 바닐라, 가죽, 딜", "チェリー、バニラ、レザー、ディル"], ["향신료 여운", "スパイスの余韻"], ["레몬, 청사과, 굴껍질 미네랄", "レモン、青りんご、牡蠣殻のミネラル"], ["상쾌하고 단정함", "爽やかで端正"], ["짭조름한 미네랄", "塩気のあるミネラル"], ["블랙베리, 후추, 라벤더", "ブラックベリー、胡椒、ラベンダー"], ["멜론, 배, 바나나", "メロン、洋梨、バナナ"], ["부드럽고 깨끗한 단맛", "やわらかくきれいな甘さ"], ["산뜻한 마무리", "爽やかな後味"], ["짧고 산뜻", "短く爽やか"], ["청사과, 멜론", "青りんご、メロン"], ["가볍고 산뜻", "軽く爽やか"], ["깨끗함", "きれい"], ["버섯, 요거트, 견과", "きのこ、ヨーグルト、ナッツ"], ["진한 감칠맛과 산미", "濃い旨味と酸"], ["길고 고소함", "長く香ばしい"], ["은은한 사과, 쌀향", "ほのかなりんご、米の香り"], ["부드럽고 균형 잡힘", "やわらかくバランスがよい"], ["청사과, 백도, 라무네", "青りんご、白桃、ラムネ"], ["주시하고 깨끗함", "ジューシーできれい"], ["산뜻한 산미", "爽やかな酸"], ["파인애플, 멜론, 리치", "パイナップル、メロン、ライチ"], ["진한 단맛과 산미", "濃い甘みと酸"], ["화사한 여운", "華やかな余韻"], ["사과, 쌀, 허브", "りんご、米、ハーブ"], ["부드럽고 단정함", "やわらかく端正"], ["은은한 쌀향, 시트러스", "ほのかな米の香り、柑橘"], ["드라이하고 날카로움", "辛口でシャープ"], ["은은한 쌀향", "ほのかな米の香り"], ["맑고 드라이", "澄んだ辛口"], ["잘 익은 과일, 쌀", "熟した果実、米"], ["진하고 달콤함", "濃くて甘い"], ["알코올감 있는 여운", "アルコール感のある余韻"], ["쌀, 견과, 은은한 유산", "米、ナッツ、ほのかな乳酸"], ["깊은 감칠맛, 부드러운 산미", "深い旨味、やわらかな酸"], ["멜론, 바나나, 흰 꽃", "メロン、バナナ、白い花"], ["맑고 섬세한 단맛", "澄んだ繊細な甘さ"], ["깨끗한 여운", "きれいな余韻"], ["캐러멜, 쌀, 은은한 숙성향", "キャラメル、米、ほのかな熟成香"], ["묵직한 감칠맛", "重厚な旨味"], ["길고 쌉쌀함", "長くほろ苦い"], ["파인애플, 배, 꽃", "パイナップル、洋梨、花"], ["부드러운 꿀·바닐라", "やわらかな蜂蜜・バニラ"], ["오렌지, 복숭아, 바닐라", "オレンジ、桃、バニラ"], ["크리미하고 부드러움", "クリーミーでやわらか"], ["꿀, 건포도, 바닐라, 생강", "蜂蜜、レーズン、バニラ、生姜"], ["부드러운 단맛", "やわらかな甘さ"], ["따뜻한 오크", "温かなオーク"], ["말린 과일, 오렌지, 시나몬, 나무", "ドライフルーツ、オレンジ、シナモン、木"], ["풍부하고 진함", "豊かで濃厚"], ["길고 스파이시", "長くスパイシー"], ["꿀, 바닐라, 셰리 과일", "蜂蜜、バニラ、シェリーの果実"], ["부드럽고 달콤함", "やわらかく甘い"], ["따뜻한 시나몬", "温かなシナモン"], ["토피, 바나나, 망고, 바닐라", "トフィー、バナナ、マンゴー、バニラ"], ["달콤하고 부드러움", "甘くやわらか"], ["꿀, 건포도, 시나몬", "蜂蜜、レーズン、シナモン"], ["풍성하고 부드러움", "豊かでやわらか"], ["구운 사과, 시나몬, 오크", "焼きりんご、シナモン、オーク"], ["부드럽고 깊음", "やわらかく深い"], ["바다 소금, 스모크, 후추", "海の塩、スモーク、胡椒"], ["강렬한 스파이스와 단맛", "強烈なスパイスと甘さ"], ["강한 피트 스모크, 레몬, 타르", "強いピートスモーク、レモン、タール"], ["스모키하면서 달콤함", "スモーキーで甘い"], ["매우 긴 훈연", "とても長いスモーク"], ["레몬, 꿀, 은은한 스모크", "レモン、蜂蜜、ほのかなスモーク"], ["부드러운 스모크와 단맛", "やわらかなスモークと甘さ"], ["헤더 꿀, 오렌지, 은은한 스모크", "ヘザーハニー、オレンジ、ほのかなスモーク"], ["균형 잡힌 단맛", "バランスのよい甘さ"], ["드라이한 스모크", "ドライなスモーク"], ["건포도, 무화과, 초콜릿", "レーズン、イチジク、チョコレート"], ["체리, 오렌지, 다크초콜릿", "チェリー、オレンジ、ダークチョコレート"], ["매우 진하고 강렬함", "とても濃く力強い"], ["오렌지 마멀레이드, 초콜릿", "オレンジマーマレード、チョコレート"], ["부드럽고 진함", "やわらかく濃い"], ["커피·향신료", "コーヒー・スパイス"], ["바다 내음, 배, 은은한 스모크", "潮の香り、洋梨、ほのかなスモーク"], ["오일리하고 복합적", "オイリーで複雑"], ["짭조름하고 길다", "塩気があり長い"], ["꿀, 바닐라, 은은한 스모크", "蜂蜜、バニラ、ほのかなスモーク"], ["부드럽고 크리미함", "やわらかくクリーミー"], ["열대과일, 꿀, 오크", "トロピカルフルーツ、蜂蜜、オーク"], ["실키하고 깊음", "シルキーで深い"], ["바닐라, 건포도, 스모크", "バニラ、レーズン、スモーク"], ["풍부하고 부드러움", "豊かでやわらか"], ["은은한 스모크", "ほのかなスモーク"], ["꿀, 사과, 바닐라", "蜂蜜、りんご、バニラ"], ["헤이즐넛", "ヘーゼルナッツ"], ["배, 꿀, 헤이즐넛", "洋梨、蜂蜜、ヘーゼルナッツ"], ["벨벳 같은 질감", "ベルベットのような質感"], ["바닐라, 오렌지, 꿀", "バニラ、オレンジ、蜂蜜"], ["가벼운 스파이스", "軽いスパイス"], ["장미, 리치, 꿀", "バラ、ライチ、蜂蜜"], ["부드럽고 섬세함", "やわらかく繊細"], ["미즈나라 백단향", "ミズナラの白檀香"], ["바닐라, 꿀, 곡물", "バニラ、蜂蜜、穀物"], ["풋사과, 민트, 오이, 은은한 스모크", "青りんご、ミント、きゅうり、ほのかなスモーク"], ["산뜻하고 상쾌함", "爽やかで清涼"], ["피트 스모크, 바다 소금, 구운 사과", "ピートスモーク、海の塩、焼きりんご"], ["묵직하고 오일리", "重厚でオイリー"], ["길고 스모키", "長くスモーキー"], ["바나나, 캐러멜, 숯", "バナナ、キャラメル、炭"], ["약간의 스모크", "わずかなスモーク"], ["바닐라, 옥수수, 오크", "バニラ、トウモロコシ、オーク"], ["가볍고 달콤", "軽く甘い"], ["캐러멜, 바닐라, 빵", "キャラメル、バニラ、パン"], ["캐러멜, 오렌지, 후추", "キャラメル、オレンジ、胡椒"], ["강하고 스파이시", "強くスパイシー"], ["말린 과일, 토피, 코코아", "ドライフルーツ、トフィー、ココア"], ["풍부하고 균형 잡힘", "豊かでバランスがよい"], ["스파이시한 오크", "スパイシーなオーク"], ["오렌지, 캐러멜, 바닐라, 육두구", "オレンジ、キャラメル、バニラ、ナツメグ"], ["부드럽고 풍부", "やわらかく豊か"], ["바닐라, 꽃, 풋사과", "バニラ、花、青りんご"], ["가볍고 부드러움", "軽くやわらか"], ["은은한 스파이스", "ほのかなスパイス"], ["구운 아몬드, 바닐라, 시트러스", "ローストアーモンド、バニラ、柑橘"], ["가볍고 생기 있음", "軽く生き生きとした"], ["짧은 오크", "短いオーク"], ["재스민, 말린 과일, 꿀", "ジャスミン、ドライフルーツ、蜂蜜"], ["실키하고 섬세함", "シルキーで繊細"], ["바닐라, 살구, 감초", "バニラ、アプリコット、甘草"], ["토피, 구운 빵, 자두", "トフィー、トーストしたパン、プラム"], ["자두, 살구, 바닐라", "プラム、アプリコット、バニラ"], ["부드럽고 과실 풍부", "やわらかく果実豊か"], ["무화과, 샌달우드, 향신료", "イチジク、サンダルウッド、スパイス"], ["풍부하고 매끈함", "豊かでなめらか"], ["크렘 브륄레, 오렌지, 꽃", "クレームブリュレ、オレンジ、花"], ["긴 바닐라", "長いバニラ"], ["부드럽고 향기로움", "やわらかく香り高い"], ["곡물, 파인애플", "穀物、パイナップル"], ["배, 파인애플, 곡물", "洋梨、パイナップル、穀物"], ["매끄럽고 풍부함", "なめらかで豊か"], ["길고 달콤함", "長く甘い"], ["과일, 곡물, 꽃", "果実、穀物、花"], ["대나무 잎, 약초, 꿀", "竹の葉、薬草、蜂蜜"], ["허브 여운", "ハーブの余韻"], ["파인애플, 곡물", "パイナップル、穀物"], ["맑은 수수향", "澄んだコーリャンの香り"], ["강렬하고 드라이", "強烈でドライ"], ["뜨겁고 짧음", "熱く短い"], ["과일, 꽃, 곡물", "果実、花、穀物"], ["산뜻하면서 풍부함", "爽やかで豊か"], ["장향, 볶은 곡물, 건과일", "醤香、炒った穀物、ドライフルーツ"], ["묵직하고 감칠맛", "重厚で旨味がある"], ["길고 그윽함", "長く奥深い"], ["블랙체리·자두, 제비꽃, 토스트·삼나무", "ブラックチェリー・プラム、スミレ、トースト・杉"], ["농축된 붉은·검은 과실, 짜임새 있는 탄닌과 산도", "凝縮した赤・黒い果実、骨格のあるタンニンと酸"], ["길고 견고한 여운", "長く堅固な余韻"], ["로버트 몬다비와 샤토 무통 로칠드의 바롱 필립 드 로칠드가 1979년 합작해 만든 나파 밸리의 아이콘 와인. 보르도식 블렌딩에 캘리포니아의 풍부한 과실미를 더한 스타일로, 숙성 잠재력이 20년 이상이다.", "ロバート・モンダヴィとシャトー・ムートン・ロスチャイルドのバロン・フィリップ・ド・ロスチャイルドが1979年に共同で生んだナパ・ヴァレーのアイコンワイン。ボルドー式ブレンドにカリフォルニアの豊かな果実味を加えたスタイルで、20年以上の熟成ポテンシャルを持つ。"], ["1855년 메독 등급 분류의 5대 1등급(Premier Grand Cru Classé) 중 하나. '여왕의 와인'으로 불릴 만큼 섬세함과 향의 복합미로 유명하다.", "1855年メドック格付けの5大第1級(プルミエ・グラン・クリュ・クラッセ)のひとつ。「ワインの女王」と呼ばれるほど繊細で複雑な香りで知られる。"], ["1855 등급 분류의 1등급 중 첫 번째로 이름을 올린 샤또. 절제되고 우아한 스타일, 긴 수명으로 아시아 시장에서 특히 상징성이 높다.", "1855年格付けの第1級で最初に名を連ねたシャトー。抑制の効いたエレガントなスタイルと長い寿命で、アジア市場で特に象徴的な存在。"], ["슈퍼 투스칸의 원조. 이탈리아 최초로 단일 와이너리 이름의 DOC(Bolgheri Sassicaia)를 받은 와인으로, 보르도 품종을 토스카나 해안 테루아에서 키운다.", "スーパータスカンの元祖。イタリアで初めて単一ワイナリー名のDOC(Bolgheri Sassicaia)を得たワインで、ボルドー品種をトスカーナ沿岸のテロワールで育てる。"], ["산지오베제에 보르도 품종을 블렌딩하고 바리크 숙성을 도입해 1970년대 이탈리아 와인 혁신을 이끈 상징적 와인.", "サンジョヴェーゼにボルドー品種をブレンドし、バリック熟成を取り入れて1970年代のイタリアワイン革新を牽引した象徴的なワイン。"], ["호주를 대표하는 아이콘 와인. 여러 포도밭의 쉬라즈를 블렌딩하고 미국 오크에서 숙성해 진하고 오래 가는 스타일. 남호주 문화유산(Heritage Icon)으로 지정되었다.", "オーストラリアを代表するアイコンワイン。複数の畑のシラーズをブレンドし、アメリカンオークで熟成した濃厚で長命なスタイル。南オーストラリア州の文化遺産(Heritage Icon)に指定されている。"], ["약 1.8ha 단일 모노폴 그랑 크뤼에서 연 수천 병만 생산되는 세계 최고가 와인 중 하나. 피노 누아 테루아 표현의 정점으로 평가된다.", "約1.8haの単独所有(モノポール)グラン・クリュから年に数千本しか造られない、世界最高価格のワインのひとつ。ピノ・ノワールのテロワール表現の頂点と評される。"], ["1855 등급에서 유일하게 '프르미에 크뤼 쉬페리외르'를 받은 소테른의 정점. 귀부병(보트리티스) 포도를 한 알씩 선별 수확해 100년 이상 숙성 가능하다.", "1855年格付けで唯一「プルミエ・クリュ・シュペリュール」を得たソーテルヌの頂点。貴腐ブドウを一粒ずつ選んで収穫し、100年以上の熟成が可能。"], ["안젤로 가야가 바르바레스코를 세계적 반열에 올린 대표작. 네비올로 특유의 장미·타르 향과 단단한 구조감을 지녔다.", "アンジェロ・ガヤがバルバレスコを世界的な地位に押し上げた代表作。ネッビオーロらしいバラとタールの香り、しっかりした骨格を持つ。"], ["뉴질랜드 말보로 소비뇽 블랑을 세계에 알린 선구자. 상쾌한 산미와 열대과일·허브 향이 특징.", "ニュージーランド・マールボロのソーヴィニヨン・ブランを世界に広めた先駆者。爽やかな酸とトロピカルフルーツ・ハーブの香りが特徴。"], ["작황이 좋은 해에만 만드는 빈티지 전용 프레스티지 퀴베. 7년 이상 효모 숙성을 거쳐 토스트·브리오슈 풍미가 깊다.", "作柄のよい年だけに造るヴィンテージ専用のプレステージ・キュヴェ。7年以上の澱熟成でトースト・ブリオッシュの風味が深い。"], ["세계에서 가장 많이 팔리는 샴페인 중 하나. 세 품종을 블렌딩해 과실미와 신선함이 균형 잡힌 하우스 스타일.", "世界で最も売れているシャンパーニュのひとつ。3品種をブレンドし、果実味とフレッシュさのバランスがとれたハウススタイル。"], ["고지대 말벡 연구를 선도한 카테나 자파타의 엔트리급 대표 와인. 가성비 높은 진한 과실미로 데일리 레드로 인기.", "高地マルベック研究を牽引するカテナ・サパータのエントリーの代表作。コスパの高い濃い果実味でデイリーレッドとして人気。"], ["모젤의 슬레이트 토양에서 자란 리슬링으로 만든 산뜻한 오프드라이 화이트. 낮은 알코올과 산미·단맛의 균형이 좋다.", "モーゼルのスレート土壌で育ったリースリングによる爽やかなやや甘口の白。低いアルコールと酸・甘みのバランスがよい。"], ["쌀을 23%까지 깎아(77%를 깎아냄) 빚은 닷사이의 플래그십. 화려한 과일 향과 투명하고 깨끗한 맛으로 일본 사케 수출 붐을 이끈 대표 브랜드.", "米を23%まで磨いて(77%を削って)醸した獺祭のフラッグシップ。華やかな果実香と透明感のあるきれいな味わいで、日本酒輸出ブームを牽引した代表ブランド。"], ["'환상의 사케'로 불리는 쥬욘다이의 대표 라벨. 과일 같은 단맛과 감칠맛을 강조한 '방순 감구(芳醇旨口)' 붐을 만든 주역으로, 정가 대비 시중가가 매우 높게 형성된다.", "「幻の酒」と呼ばれる十四代の代表ラベル。果実のような甘みと旨味を強調した「芳醇旨口」ブームの立役者で、定価に比べて市場価格が非常に高い。"], ["현존 가장 오래된 협회 효모인 '6호 효모'의 발상지 아라마사의 대표작. 전통 키모토 방식, 아키타산 쌀, 무첨가 원칙으로 산뜻한 산미와 미세한 탄산감이 특징인 현대 사케의 아이콘.", "現存最古の協会酵母「6号酵母」発祥の蔵、新政の代表作。伝統の生酛造り、秋田県産米、無添加を原則とし、爽やかな酸と微発泡感が特徴の現代日本酒のアイコン。"], ["젊은 토지(杜氏)가 이끄는 신세대 사케의 기수. 과즙 같은 산뜻한 단맛과 산미의 균형으로 '프레시 & 주시' 스타일의 대표 주자.", "若い杜氏が率いる新世代日本酒の旗手。果汁のような爽やかな甘さと酸のバランスで、「フレッシュ&ジューシー」スタイルの代表格。"], ["2011년 IWC(인터내셔널 와인 챌린지) SAKE 부문 최고상 '챔피언 사케'를 수상하며 세계적 명성을 얻은 사가현의 명주.", "2011年IWC(インターナショナル・ワイン・チャレンジ)SAKE部門の最高賞「チャンピオン・サケ」を受賞し、世界的な名声を得た佐賀県の銘酒。"], ["'탄레이 카라쿠치(淡麗辛口, 맑고 드라이)' 니가타 사케를 대표하는 쿠보타 시리즈의 최상위 라벨. 부드럽고 품격 있는 감칠맛.", "「淡麗辛口」の新潟酒を代表する久保田シリーズの最上位ラベル。やわらかく品のある旨味。"], ["압착하지 않고 술덧을 자루에 매달아 자연스럽게 떨어지는 방울만 모은 '시즈쿠도리' 방식의 다이긴죠. 저온 숙성으로 매끄럽고 섬세하다.", "圧搾せず、もろみを袋に吊るして自然に落ちる雫だけを集めた「雫取り」の大吟醸。低温熟成でなめらかで繊細。"], ["'논(田)의 술' — 쌀 이외의 것은 넣지 않는다는 철학의 준마이. 쌀의 감칠맛이 풍부하면서도 무겁지 않아 식중주로 사랑받는다.", "「田んぼの酒」— 米以外のものは入れないという哲学の純米酒。米の旨味が豊かなのに重くなく、食中酒として愛される。"], ["모든 제품을 무여과·무가수·생주로 출하하는 개성 있는 양조장. 병 속 미세 탄산과 과즙감이 특징.", "全商品を無濾過・無加水・生で出荷する個性的な酒蔵。瓶内の微発泡と果汁感が特徴。"], ["니가타 탄레이 카라쿠치의 정석. 깔끔하고 드라이해 어떤 음식에도 무난한 스테디셀러 식중주.", "新潟淡麗辛口の定番。すっきり辛口でどんな料理にも合わせやすいロングセラーの食中酒。"], ["1923년 일본 최초의 몰트 위스키 증류소 야마자키의 대표작. 미즈나라(일본 참나무) 캐스크 원액이 더하는 백단향·오리엔탈 향이 특징.", "1923年、日本初のモルトウイスキー蒸溜所・山崎の代表作。ミズナラ樽原酒がもたらす白檀やオリエンタルな香りが特徴。"], ["산토리의 블렌딩 기술을 집약한 프리미엄 블렌디드. World Whiskies Awards의 '월드 베스트 블렌디드'를 여러 차례 수상했다.", "サントリーのブレンド技術を結集したプレミアムブレンデッド。World Whiskies Awardsの「ワールド・ベスト・ブレンデッド」を何度も受賞。"], ["스페인 헤레스산 셰리 시즈닝 오크통에서만 숙성한 맥캘란의 상징. 진한 말린 과일과 스파이스 풍미.", "スペイン・ヘレス産のシェリーシーズニング樽だけで熟成したマッカランの象徴。濃いドライフルーツとスパイスの風味。"], ["싱글 몰트 카테고리를 세계에 알린 선구자로 세계 판매 최상위권. 배·청사과 같은 산뜻한 과실미.", "シングルモルトというカテゴリーを世界に広めた先駆者で、世界販売トップクラス。洋梨や青りんごのような爽やかな果実味。"], ["아일라 피트 위스키의 교과서. 강렬한 피트 스모크와 셰리의 단맛, 긴 숙성이 만든 깊이로 '아일라의 왕'으로 불린다.", "アイラ・ピートウイスキーの教科書。強烈なピートスモークとシェリーの甘さ、長期熟成による深みで「アイラの王」と呼ばれる。"], ["'약품 같은' 요오드·피트향으로 호불호가 극명한 아일라 몰트. 영국 왕실 인증(Royal Warrant)을 받은 위스키.", "「薬品のような」ヨード・ピート香で好みがはっきり分かれるアイラモルト。英国王室御用達(ロイヤル・ワラント)のウイスキー。"], ["조니워커의 최상위 상시 라인업. 1만 캐스크 중 1개꼴로 선별한 희귀 원액을 블렌딩했다고 홍보되는 부드러운 스모크 블렌드.", "ジョニーウォーカーの最上位定番ライン。1万樽に1樽の割合で選んだ希少原酒をブレンドしたとされる、やわらかなスモークのブレンド。"], ["미국에서 가장 오래 연속 가동된 증류소 중 하나. 바닐라·캐러멜 풍미의 균형형 버번으로 가성비가 뛰어나 품귀 현상이 잦다.", "アメリカで最も長く操業を続ける蒸溜所のひとつ。バニラ・キャラメル風味のバランス型バーボンで、コスパがよく品薄になりがち。"], ["2015 World Whiskies Awards '월드 베스트 싱글 몰트'를 수상하며 대만 위스키를 세계에 알린 작품. 아열대 기후의 빠른 숙성과 와인 캐스크의 진한 풍미.", "2015年World Whiskies Awardsで「ワールド・ベスト・シングルモルト」を受賞し、台湾ウイスキーを世界に知らしめた一本。亜熱帯気候の早い熟成とワイン樽の濃い風味。"], ["1870년 세계 최초의 'XO' 등급 꼬냑으로 탄생. 최대 100여 종 오드비를 블렌딩한 진하고 스파이시한 스타일.", "1870年、世界初の「XO」等級のコニャックとして誕生。最大100種ほどのオー・ド・ヴィーをブレンドした濃厚でスパイシーなスタイル。"], ["1817년 영국 왕실(후일 조지 4세)의 주문으로 시작된 VSOP 등급의 원조 격. 바닐라·토스트 풍미의 균형형.", "1817年、英国王室(のちのジョージ4世)の注文で始まったVSOP等級の元祖的存在。バニラ・トースト風味のバランス型。"], ["최상급 크뤼인 그랑드·쁘띠 샹파뉴 원액만 쓰는 '핀 샹파뉴' 꼬냑. 잘 익은 과일과 꽃향의 우아한 스타일.", "最上級クリュのグランド・シャンパーニュとプティット・シャンパーニュの原酒だけを使う「フィーヌ・シャンパーニュ」コニャック。熟した果実と花の香りのエレガントなスタイル。"], ["1912년 출시. 가장 작은 크뤼인 보르드리(Borderies) 원액을 중심으로 한 독특한 제비꽃·견과 향의 클래식.", "1912年発売。最も小さなクリュ、ボルドリ(Borderies)の原酒を中心にした、スミレとナッツの香りが独特なクラシック。"], ["그랑드 샹파뉴 원액만 최대 100년에 걸쳐 숙성·블렌딩한 최상위 꼬냑. 바카라 크리스털 디캔터로 유명하다.", "グランド・シャンパーニュの原酒だけを最長100年かけて熟成・ブレンドした最上位のコニャック。バカラのクリスタルデキャンタで有名。"], ["19세기 칵테일용 꼬냑 레시피를 재현한 바텐더들의 애용품. 고도수로 칵테일에서도 꼬냑의 개성이 살아난다.", "19世紀のカクテル用コニャックのレシピを再現した、バーテンダー御用達の一本。高い度数でカクテルにしてもコニャックの個性が生きる。"], ["중국 '국주(國酒)'로 불리는 장향형 백주의 정점. 1952년 제1회 전국평주회에서 최초의 4대 '중국명주'로 선정되었으며, 1915년 파나마-태평양 만국박람회 수상 이력으로도 유명하다. 1년 생산 주기(12987 공법)와 수년 숙성을 거친다.", "中国の「国酒」と呼ばれる醤香型白酒の頂点。1952年の第1回全国評酒会で最初の四大「中国名酒」に選ばれ、1915年パナマ太平洋万国博覧会での受賞歴でも知られる。1年の生産サイクル(12987工法)と数年の熟成を経る。"], ["다섯 가지 곡물로 빚는 농향형 백주의 대표. 1963년 제2회 전국평주회에서 중국명주로 선정. 과일 같은 화사한 향과 부드러운 단맛이 특징.", "5種類の穀物で造る濃香型白酒の代表。1963年の第2回全国評酒会で中国名酒に選定。果実のような華やかな香りとやわらかな甘さが特徴。"], ["1573년부터 연속 사용된 것으로 알려진 오래된 발효 구덩이(窖池)에서 빚는 농향형 백주. 루저우라오자오는 1952년 최초 4대 명주 중 하나.", "1573年から使い続けられているとされる古い発酵窖池で造る濃香型白酒。瀘州老窖は1952年の最初の四大名酒のひとつ。"], ["가장 오래된 백주 전통 중 하나로 청향형의 원조. 1952년 최초 4대 명주. 깨끗하고 맑은 향으로 백주 입문자에게 권하기 좋다.", "最も古い白酒の伝統のひとつで、清香型の元祖。1952年の最初の四大名酒。きれいで澄んだ香りで、白酒の入門者にすすめやすい。"], ["'부드러움(绵柔)'을 내세운 장쑤의 대표 백주. 1979년 제3회 전국평주회 명주. 상대적으로 낮은 도수 라인업이 있어 접근성이 좋다.", "「綿柔(やわらかさ)」を掲げる江蘇省の代表的な白酒。1979年の第3回全国評酒会の名酒。比較的低い度数のラインがあり手に取りやすい。"], ["대만 진먼섬의 국영 주창에서 만드는 대표 고량주. 높은 도수에도 깨끗한 청향과 단맛이 특징으로 한국 중식당에서도 친숙하다.", "台湾・金門島の国営酒造が造る代表的な高粱酒。高い度数でもきれいな清香と甘さが特徴で、韓国の中華料理店でもおなじみ。"], ["한국 수입 와인 판매 최상위권의 스테디셀러. 칠레 프리미엄 와인 붐을 이끈 몬테스의 대표작으로 진한 과실과 오크 풍미가 균형 잡혀 있다.", "韓国の輸入ワイン販売トップクラスのロングセラー。チリのプレミアムワインブームを牽引したモンテスの代表作で、濃い果実とオークの風味のバランスがよい。"], ["몬테스의 아이콘 와인. 아팔타 언덕 포도로 만든 보르도 스타일 블렌드로, 칠레 최고급 와인 중 하나로 꼽힌다.", "モンテスのアイコンワイン。アパルタの丘のブドウで造るボルドースタイルのブレンドで、チリ最高級ワインのひとつとされる。"], ["칠레의 상징 품종 카르메네르로 만든 몬테스의 프리미엄 레드. 진한 색과 스파이시한 풍미가 특징.", "チリの象徴品種カルメネールで造るモンテスのプレミアムレッド。濃い色とスパイシーな風味が特徴。"], ["'18홀을 65타에 치라'는 골프 마케팅으로 한국에서 크게 유명해진 칠레 와인. 단일 포도밭 카베르네의 진한 과실미.", "「18ホールを65打で回れ」というゴルフにちなんだマーケティングで韓国で有名になったチリワイン。単一畑のカベルネの濃い果実味。"], ["'악마의 저장고' 전설로 유명한 콘차이토로의 데일리 와인. 편의점·마트에서 쉽게 구할 수 있는 대중적 칠레 레드.", "「悪魔の蔵」の伝説で有名なコンチャ・イ・トロのデイリーワイン。コンビニやスーパーで手軽に買える大衆的なチリの赤。"], ["칠레 최초의 아이콘급 카베르네 소비뇽. 안데스 산자락 푸엔테 알토의 단일 포도밭에서 생산하며 세계 평론가 고득점 단골.", "チリ初のアイコン級カベルネ・ソーヴィニヨン。アンデス山麓プエンテ・アルトの単一畑で造られ、世界の評論家から高得点の常連。"], ["무통 로칠드 가문과 콘차이토로의 합작 와인. 칠레의 '오퍼스 원'으로 불리며 카르메네르를 블렌딩하는 것이 특징.", "ムートン・ロスチャイルド家とコンチャ・イ・トロの共同ワイン。チリの「オーパス・ワン」と呼ばれ、カルメネールをブレンドするのが特徴。"], ["무통 로칠드 가문이 칠레에서 만드는 블렌드 와인. 합리적 가격에 보르도식 구조감을 보여준다.", "ムートン・ロスチャイルド家がチリで造るブレンドワイン。手頃な価格でボルドー式の骨格を見せる。"], ["1973년 2등급에서 1등급으로 승격된 유일한 샤또. 매년 유명 화가가 그리는 아트 레이블로도 유명하다.", "1973年に第2級から第1級へ昇格した唯一のシャトー。毎年有名画家が描くアートラベルでも知られる。"], ["가장 남성적이고 장기 숙성형인 1등급. 2012 빈티지부터 앙프리뫼르 판매를 중단하고 숙성 후 출시하는 것으로 유명.", "最も男性的で長期熟成型の第1級。2012年ヴィンテージからアン・プリムール販売をやめ、熟成後に出荷することで有名。"], ["1855 등급에서 메독 외 지역으로 유일하게 1등급에 오른 샤또. 흙·담배·스모키한 그라브 특유의 개성.", "1855年格付けでメドック以外から唯一第1級に選ばれたシャトー。土・タバコ・スモーキーなグラーヴ特有の個性。"], ["점토 토양의 포므롤에서 메를로로 만드는 보르도 최고가 와인. 공식 등급은 없지만 1등급 이상의 위상.", "粘土質土壌のポムロールでメルローから造るボルドー最高価格のワイン。公式の格付けはないが第1級以上の格。"], ["카베르네 프랑 비중이 높은 생테밀리옹 최정상 샤또. 2022년 생테밀리옹 등급 분류 참여를 거부하고 등급 밖으로 나왔다.", "カベルネ・フランの比率が高いサン・テミリオンの最上位シャトー。2022年のサン・テミリオン格付けへの参加を拒み、格付けの外に出た。"], ["한국에서 특히 사랑받는 그랑 크뤼. 합리적 가격에 클래식 보르도의 구조감을 보여준다.", "韓国で特に愛されているグラン・クリュ。手頃な価格でクラシックなボルドーの骨格を見せる。"], ["만화 '신의 물방울'에 등장하며 한국·일본에서 유명해진 보르도 레드. 부드럽고 과실미가 풍부해 입문자에게 인기.", "漫画『神の雫』に登場して韓国・日本で有名になったボルドーの赤。やわらかく果実味豊かで入門者に人気。"], ["부르고뉴 대형 네고시앙 루이 자도의 기본급 피노 누아. 부르고뉴 입문용으로 무난한 선택.", "ブルゴーニュの大手ネゴシアン、ルイ・ジャドのベーシックなピノ・ノワール。ブルゴーニュ入門に無難な選択。"], ["열대과일 향이 폭발적인 말보로 소비뇽 블랑. 마트·레스토랑에서 흔히 보는 대중적 화이트.", "トロピカルフルーツの香りがはじけるマールボロのソーヴィニヨン・ブラン。スーパーやレストランでよく見かける大衆的な白。"], ["한국에서 '달달한 와인'의 대명사가 된 모스카토. 낮은 도수와 은은한 기포, 꽃·복숭아 향으로 입문자에게 인기.", "韓国で「甘いワイン」の代名詞になったモスカート。低い度数とほのかな泡、花や桃の香りで入門者に人気。"], ["노란 레이블로 유명한 샴페인. 피노 누아 비중이 높아 과실미와 바디감이 풍부한 하우스 스타일.", "イエローラベルで有名なシャンパーニュ。ピノ・ノワールの比率が高く、果実味とボディが豊かなハウススタイル。"], ["10개 이상 빈티지, 100종이 넘는 원액을 블렌딩해 매년 '에디션'으로 출시하는 최고급 논빈티지 샴페인.", "10以上のヴィンテージ、100種を超える原酒をブレンドし、毎年「エディション」として出す最高級のノン・ヴィンテージ・シャンパーニュ。"], ["아르누보 아네모네 꽃 그림 병으로 유명한 빈티지 샴페인. 샤르도네 중심의 섬세하고 꽃향 가득한 스타일.", "アールヌーボーのアネモネの花が描かれたボトルで有名なヴィンテージ・シャンパーニュ。シャルドネ主体の繊細で花の香り豊かなスタイル。"], ["나파 밸리를 세계에 알린 로버트 몬다비의 대표 카베르네. 잘 익은 과실과 부드러운 탄닌의 정석적 나파 스타일.", "ナパ・ヴァレーを世界に広めたロバート・モンダヴィの代表的なカベルネ。熟した果実とやわらかなタンニンの王道ナパスタイル。"], ["진하고 부드러운 '벨벳' 스타일로 미국 레스토랑에서 가장 많이 팔리는 고급 카베르네 중 하나.", "濃くやわらかな「ベルベット」スタイルで、米国のレストランで最も売れている高級カベルネのひとつ。"], ["미국산 오크통만 고집하는 카베르네 전문 와이너리. 딜·바닐라 향이 특징적이며 출시 시 이미 마시기 좋게 숙성되어 나온다.", "アメリカンオーク樽にこだわるカベルネ専門ワイナリー。ディル・バニラの香りが特徴で、出荷時にはすでに飲み頃に熟成している。"], ["호주로 유배된 죄수들의 사연을 레이블에 담고, 앱으로 비추면 레이블이 말하는 AR 마케팅으로 유명한 데일리 와인.", "オーストラリアに流刑された囚人たちの物語をラベルに描き、アプリでかざすとラベルが話すARマーケティングで有名なデイリーワイン。"], ["캥거루 레이블로 유명한 세계적 대중 와인. 과일잼 같은 부드러운 맛으로 가볍게 즐기기 좋다.", "カンガルーのラベルで有名な世界的大衆ワイン。ジャムのようなやわらかな味わいで気軽に楽しめる。"], ["그랜지를 숙성했던 오크통을 사용해 '베이비 그랜지'로 불린다. 호주 특유의 카베르네·쉬라즈 블렌드.", "グランジを熟成させた樽を使うことから「ベビー・グランジ」と呼ばれる。オーストラリアらしいカベルネ・シラーズのブレンド。"], ["안티노리의 데일리 토스카나 레드. 산지오베제의 체리 풍미와 산뜻한 산미로 이탈리아 음식과 무난하게 어울린다.", "アンティノリのデイリーなトスカーナの赤。サンジョヴェーゼのチェリーの風味と爽やかな酸で、イタリア料理と合わせやすい。"], ["브루넬로 디 몬탈치노를 세계 시장에 알린 대표 생산자. 법정 장기 숙성을 거쳐 출시되는 이탈리아 최고급 산지오베제.", "ブルネッロ・ディ・モンタルチーノを世界市場に知らしめた代表的な生産者。法定の長期熟成を経て出荷されるイタリア最高級のサンジョヴェーゼ。"], ["사시까이아와 함께 볼게리를 대표하는 슈퍼 투스칸. 매년 예술가와 협업한 한정 레이블을 선보인다.", "サッシカイアとともにボルゲリを代表するスーパータスカン。毎年アーティストとコラボした限定ラベルを出す。"], ["수확한 포도를 몇 달간 말려(아파시멘토) 당도와 풍미를 응축시킨 뒤 드라이하게 발효한 묵직한 레드.", "収穫したブドウを数か月陰干し(アパッシメント)して糖度と風味を凝縮させ、辛口に発酵させた重厚な赤。"], ["병목에 달린 작은 플라스틱 황소 장식으로 유명한 스페인 데일리 레드. 따뜻한 과실미와 향신료 풍미.", "ボトルの首についた小さなプラスチックの雄牛の飾りで有名なスペインのデイリーレッド。温かな果実味とスパイスの風味。"], ["스페인 최고의 와인으로 꼽히는 전설적 레드. 10년 안팎의 긴 숙성 후 출시된다.", "スペイン最高のワインとされる伝説的な赤。10年前後の長い熟成を経て出荷される。"], ["리오하의 가장 오래된 와이너리 중 하나. 오크 숙성 레세르바의 바닐라·가죽 풍미가 매력.", "リオハで最も古いワイナリーのひとつ。樽熟成レセルバのバニラ・レザーの風味が魅力。"], ["석회질 토양에서 자란 샤르도네로 만드는 샤블리의 정석. 오크 풍미 없이 날카로운 산미와 미네랄이 특징.", "石灰質土壌で育ったシャルドネで造るシャブリの王道。樽の風味がなく、シャープな酸とミネラルが特徴。"], ["론 최고 명가 기갈의 데일리 레드. 시라 비중이 높아 같은 가격대에서 구조감과 향신료 풍미가 돋보인다.", "ローヌ屈指の名門ギガルのデイリーレッド。シラーの比率が高く、同価格帯では骨格とスパイスの風味が際立つ。"], ["닷사이 라인업의 입문용이자 가장 많이 팔리는 제품. 화사한 과일향과 깨끗한 단맛.", "獺祭ラインナップの入門編で最も売れている商品。華やかな果実香ときれいな甘さ。"], ["식사와 함께 마시는 것을 목표로 한 쿠보타의 스테디셀러. 깔끔하고 드라이한 니가타 스타일.", "食事と一緒に飲むことを目指した久保田のロングセラー。すっきり辛口の新潟スタイル。"], ["'최고의 선은 물과 같다'는 노자의 말에서 이름을 딴, 물처럼 가볍고 맑은 사케. 사케 입문용으로 한국에서도 인기.", "「上善は水の如し」という老子の言葉から名付けた、水のように軽く澄んだ日本酒。日本酒入門として韓国でも人気。"], ["전통 야마하이 방식으로 빚은 묵직하고 감칠맛 강한 사케. 숙성감 있는 황금빛과 산미가 특징.", "伝統の山廃造りで醸した重厚で旨味の強い日本酒。熟成感のある黄金色と酸が特徴。"], ["해외 수출 1세대를 대표하는 미야기의 준마이 긴죠. 해산물이 풍부한 시오가마 항구의 식중주.", "海外輸出の第一世代を代表する宮城の純米吟醸。魚介が豊かな塩竈港の食中酒。"], ["일본 사케 발상지 중 하나로 꼽히는 미와(三輪) 지역 양조장의 신세대 브랜드. 투명한 과즙감으로 최근 인기 급상승.", "日本酒発祥の地のひとつとされる三輪の酒蔵による新世代ブランド。透明感のある果汁感で最近人気急上昇。"], ["파인애플·멜론 같은 압도적 과일향으로 열성 팬이 많은 품귀 브랜드. 대부분 무여과 생원주로 출하.", "パイナップルやメロンのような圧倒的な果実香で熱心なファンの多い入手困難なブランド。ほとんどが無濾過生原酒で出荷される。"], ["현대 사케 효모의 기준이 된 '협회 7호 효모'가 발견된 양조장. 차분하고 균형 잡힌 식중주 스타일.", "現代の日本酒酵母の基準となった「協会7号酵母」が発見された酒蔵。落ち着いたバランスのよい食中酒スタイル。"], ["'취한 고래'라는 이름의 고치현 대표 사케. 술 센 고치 사람들의 입맛에 맞춘 드라이하고 날렵한 맛.", "「酔った鯨」という名の高知県を代表する日本酒。酒に強い土佐の人の好みに合わせた辛口でキレのある味。"], ["1970년대 '환상의 사케' 붐과 니가타 탄레이 카라쿠치 열풍의 주인공. 맑고 드라이한 맛의 교과서.", "1970年代の「幻の酒」ブームと新潟淡麗辛口ブームの主役。澄んだ辛口の教科書。"], ["1972년 출시된 최초의 캔 생원주. 갓 짜낸 원주를 살균하지 않고 담아 진하고 달콤하며 도수가 높다.", "1972年に発売された初の缶入り生原酒。搾りたての原酒を火入れせずに詰め、濃く甘く度数が高い。"], ["전통 키모토 방식만 고집하는 키모토의 명가. 깊은 감칠맛과 숙성감으로 데워 마셔도 훌륭하다.", "伝統の生酛造りにこだわる生酛の名門。深い旨味と熟成感で、燗にしても見事。"], ["시즈오카 긴죠의 대표 주자. 바나나·멜론 같은 우아한 향과 맑은 맛으로 고급 스시집에서 사랑받는다.", "静岡吟醸の代表格。バナナやメロンのようなエレガントな香りと澄んだ味で高級寿司店に愛される。"], ["500년 넘는 역사를 내세우는 나다(灘)의 오래된 브랜드. 숙성 원주를 블렌딩한 진하고 감칠맛 있는 전통 스타일.", "500年以上の歴史を掲げる灘の老舗ブランド。熟成原酒をブレンドした濃く旨味のある伝統的スタイル。"], ["1824년 스페이사이드 최초의 합법 증류소 중 하나. 꽃·과일 향의 부드러운 스타일로 세계 판매 최상위 싱글 몰트.", "1824年、スペイサイド初の合法蒸溜所のひとつ。花や果実の香りのやわらかなスタイルで、世界販売トップクラスのシングルモルト。"], ["스코틀랜드에서 가장 키가 큰 단식 증류기로 만든 섬세하고 부드러운 몰트. 버번 캐스크 숙성의 정석.", "スコットランドで最も背の高い単式蒸留器で造る繊細でやわらかなモルト。バーボン樽熟成の王道。"], ["셰리 시즈닝 아메리칸·유러피언 오크를 함께 써 셰리 오크보다 가볍고 달콤한 맥캘란.", "シェリーシーズニングのアメリカンオークとヨーロピアンオークを併用し、シェリーオークより軽く甘いマッカラン。"], ["셰리 오크 숙성 맥캘란의 상징적 숙성 표기 제품. 수집·선물 수요가 높아 가격이 매년 오르는 편.", "シェリーオーク熟成マッカランの象徴的な年数表記品。収集・贈答の需要が高く、価格は年々上がりがち。"], ["버번 캐스크 숙성 후 셰리 캐스크로 옮겨 피니시하는 '캐스크 피니시'의 원조 격. 꿀처럼 부드러운 맛으로 한국에서 특히 인기.", "バーボン樽熟成後にシェリー樽へ移して仕上げる「カスクフィニッシュ」の元祖的存在。蜂蜜のようなやわらかな味で韓国で特に人気。"], ["캐리비안 럼을 담았던 캐스크에서 피니시해 열대과일·토피 풍미를 더한 발베니.", "カリビアンラムを入れていた樽でフィニッシュし、トロピカルフルーツとトフィーの風味を加えたバルヴェニー。"], ["솔레라 통(Solera Vat)에서 원액을 섞어 숙성하는 독특한 방식. 꿀·과일의 풍성함.", "ソレラ槽(Solera Vat)で原酒を混ぜて熟成する独特の手法。蜂蜜と果実の豊かさ。"], ["올로로소 셰리와 버번 캐스크 원액을 매링한 숙성 글렌피딕. 구운 사과와 오크의 깊이.", "オロロソ・シェリー樽とバーボン樽の原酒をマリッジした熟成グレンフィディック。焼きりんごとオークの深み。"], ["스카이섬 바닷가 증류소의 몰트. 후추 같은 스파이스와 바다 내음, 은은한 피트 스모크가 특징.", "スカイ島の海辺の蒸溜所のモルト。胡椒のようなスパイスと潮の香り、ほのかなピートスモークが特徴。"], ["냉각여과하지 않은 강렬한 피트 위스키. 스모크 뒤에 숨은 레몬·바닐라의 단맛이 매력.", "冷却濾過をしない強烈なピートウイスキー。スモークの奥に潜むレモン・バニラの甘さが魅力。"], ["아일라에서 가장 오래된 증류소 중 하나. 피트 스모크와 꿀·시트러스가 균형 잡힌 중간 강도의 아일라 몰트.", "アイラで最も古い蒸溜所のひとつ。ピートスモークと蜂蜜・柑橘のバランスがとれた中程度の強さのアイラモルト。"], ["오크니 섬의 헤더 피트로 만들어 꿀과 은은한 스모크가 어우러지는 '올라운더' 몰트.", "オークニー島のヘザーピートで造り、蜂蜜とほのかなスモークが調和する「オールラウンダー」のモルト。"], ["페드로 히메네스·올로로소 셰리 캐스크에서 숙성한 셰리 폭탄 스타일. 진한 건과일 풍미.", "ペドロ・ヒメネスとオロロソのシェリー樽で熟成した「シェリーボム」スタイル。濃厚なドライフルーツの風味。"], ["올로로소 셰리 캐스크 원액을 물 타지 않고 병입한 배치 한정 제품. 셰리 팬들의 필수 코스.", "オロロソ・シェリー樽の原酒を加水せずにボトリングしたバッチ限定品。シェリーファン必携。"], ["수사슴 엠블럼으로 유명한 하이랜드 몰트. 오렌지·초콜릿 풍미의 진한 스타일.", "雄鹿のエンブレムで有名なハイランドモルト。オレンジとチョコレートの風味の濃いスタイル。"], ["몰팅부터 병입까지 증류소에서 모두 하는 드문 곳. 오일리하고 짭조름한 개성으로 마니아층이 두터워 품귀.", "モルティングから瓶詰めまですべてを蒸溜所で行う珍しいところ。オイリーで塩気のある個性で熱心なファンが多く品薄。"], ["한국 명절 선물 위스키의 대명사. 스카파·글렌버기·밀튼더프 등 원액의 부드럽고 균형 잡힌 블렌드.", "韓国の名節ギフトウイスキーの代名詞。スキャパ・グレンバーギー・ミルトンダフなどの原酒によるやわらかでバランスのよいブレンド。"], ["30년 이상 숙성 원액만 블렌딩한 발렌타인의 최상위 상시 라인. 귀한 선물용으로 상징적인 위스키.", "30年以上熟成の原酒だけをブレンドしたバランタインの最上位定番ライン。特別な贈り物として象徴的なウイスキー。"], ["세계에서 가장 많이 팔리는 12년 블렌디드 중 하나. 스모키함과 달콤함의 균형이 기준점이 되는 위스키.", "世界で最も売れている12年ブレンデッドのひとつ。スモーキーさと甘さのバランスが基準となるウイスキー。"], ["스트라스아일라 몰트를 핵심으로 한 부드럽고 달콤한 블렌디드. 한국 유흥 시장의 상징적 위스키.", "ストラスアイラのモルトを核にしたやわらかく甘いブレンデッド。韓国のナイトシーンを象徴するウイスキー。"], ["1953년 엘리자베스 2세 대관식을 기념해 탄생. 21발 예포에서 이름을 딴 21년 이상 블렌드로, 도자기 병이 상징.", "1953年のエリザベス2世戴冠式を記念して誕生。21発の礼砲にちなんだ21年以上のブレンドで、陶器のボトルが象徴。"], ["그레인 없이 스페이사이드 몰트들만 블렌딩한 위스키. 몰트 작업자의 직업병에서 이름을 따왔고 하이볼·칵테일용으로 인기.", "グレーンを使わずスペイサイドのモルトだけをブレンドしたウイスキー。モルト職人の職業病にちなんだ名前で、ハイボールやカクテルに人気。"], ["24면 커팅 병으로 유명한 히비키의 숙성연수 미표기 제품. 꽃·꿀 향의 섬세한 블렌드.", "24面カットのボトルで有名な響の年数表記なし商品。花と蜂蜜の香りの繊細なブレンド。"], ["1937년 출시된 일본 하이볼 문화의 주역. 거북 등껍질 무늬 병이 상징이며 이자카야 '가쿠 하이볼'로 유명.", "1937年発売、日本のハイボール文化の主役。亀甲模様のボトルが象徴で、居酒屋の「角ハイボール」で有名。"], ["남알프스 숲속 증류소에서 만드는 '숲의 위스키'. 풋사과·민트와 은은한 스모크의 청량한 스타일.", "南アルプスの森の蒸溜所で造る「森のウイスキー」。青りんご・ミントとほのかなスモークの爽やかなスタイル。"], ["창업자 다케쓰루 마사타카가 세운 니카의 첫 증류소. 지금도 석탄 직화 증류를 고수해 묵직하고 스모키하다.", "創業者・竹鶴政孝が建てたニッカ最初の蒸溜所。今も石炭直火蒸留を守り、重厚でスモーキー。"], ["세계에서 가장 많이 팔리는 미국 위스키. 사탕단풍나무 숯으로 원액을 한 방울씩 걸러내는 '링컨 카운티 공정'이 특징.", "世界で最も売れているアメリカンウイスキー。サトウカエデの炭で原酒を一滴ずつ濾過する「リンカーン・カウンティ・プロセス」が特徴。"], ["세계 판매 1위권의 버번. 가볍고 달콤해 하이볼 베이스로 가장 많이 쓰인다.", "世界販売トップクラスのバーボン。軽く甘く、ハイボールのベースとして最もよく使われる。"], ["빨간 밀랍 봉인을 손으로 입히는 것으로 유명. 라이 대신 겨울밀을 써 부드럽고 달콤한 '휘티드 버번'의 대표.", "赤い封蝋を手作業で施すことで有名。ライ麦の代わりに冬小麦を使い、やわらかく甘い「ウィーテッド・バーボン」の代表。"], ["101프루프(50.5%) 고도수와 높은 라이 비율로 힘 있고 스파이시한 버번. 가성비 칵테일 베이스로 바텐더들이 애용.", "101プルーフ(50.5%)の高い度数と高いライ麦比率で力強くスパイシーなバーボン。コスパのよいカクテルベースとしてバーテンダーが愛用。"], ["구리 단식 증류기와 연속식 원액을 섞어 만드는 프리미엄 버번. 켄터키 더비 공식 버번.", "銅製単式蒸留器と連続式の原酒を合わせて造るプレミアムバーボン。ケンタッキー・ダービー公式バーボン。"], ["1984년 세계 최초로 출시된 싱글 배럴 버번. 경주마 마개 8종을 모으는 재미로도 유명하며 품귀가 잦다.", "1984年に世界で初めて発売されたシングルバレル・バーボン。競走馬のキャップ8種を集める楽しみでも知られ、品薄になりがち。"], ["세계에서 가장 많이 팔리는 아이리시 위스키. 3회 증류로 매우 부드럽다.", "世界で最も売れているアイリッシュウイスキー。3回蒸留でとてもやわらか。"], ["세계에서 가장 많이 팔리는 꼬냑. 칵테일·하이볼 베이스로 널리 쓰이는 생기 있는 스타일.", "世界で最も売れているコニャック。カクテルやハイボールのベースとして広く使われる生き生きとしたスタイル。"], ["헤네시 저장고의 희귀 고숙성 원액으로 블렌딩한 최고급 라인. XO보다 섬세하고 우아한 스타일.", "ヘネシーの貯蔵庫にある希少な長期熟成原酒でブレンドした最高級ライン。XOより繊細でエレガントなスタイル。"], ["그랑드·쁘띠 샹파뉴 원액만 쓰는 핀 샹파뉴 VSOP의 대표. 바닐라·살구의 부드러운 맛.", "グランド・シャンパーニュとプティット・シャンパーニュの原酒だけを使うフィーヌ・シャンパーニュVSOPの代表。バニラとアプリコットのやわらかな味。"], ["1738년 루이 15세가 레미 마르땡에 포도밭 확장을 허락한 것을 기념한 제품. 토스트한 오크 풍미가 진하다.", "1738年、ルイ15世がレミーマルタンにブドウ畑の拡張を許したことを記念した商品。トーストしたオークの風味が濃い。"], ["1715년 설립된 가장 오래된 꼬냑 하우스 중 하나. 레드와인 캐스크 피니시 등으로 과실미를 강조한다.", "1715年創業、最も古いコニャックハウスのひとつ。赤ワイン樽フィニッシュなどで果実味を強調している。"], ["아치형 병이 특징인 마르텔 XO. 그랑드 샹파뉴의 구조감과 보르드리의 꽃·견과 향이 어우러진다.", "アーチ型のボトルが特徴のマーテルXO。グランド・シャンパーニュの骨格とボルドリの花・ナッツの香りが調和する。"], ["'나폴레옹의 꼬냑'으로 홍보되는 하우스. 크렘 브륄레·꽃 향의 부드러운 XO.", "「ナポレオンのコニャック」として知られるハウス。クレームブリュレと花の香りのやわらかなXO。"], ["5대째 가족이 운영하는 꼬냑 하우스. 보르드리 원액 비중이 높아 제비꽃 같은 꽃향이 두드러진다. 면세점 인기 제품.", "5代続く家族経営のコニャックハウス。ボルドリ原酒の比率が高く、スミレのような花の香りが際立つ。免税店の人気商品。"], ["공자 가문의 술이라는 이름의 산둥 백주. 비교적 낮은 도수와 부드러운 맛으로 한국 중식당의 스테디셀러.", "孔子の家の酒という名の山東の白酒。比較的低い度数とやわらかな味で、韓国の中華料理店のロングセラー。"], ["원·명대 양조장 유적 '수정가 주방(水井街酒坊)'에서 이름을 딴 고급 백주. 디아지오가 인수해 해외 유통이 활발하다.", "元・明代の酒造遺跡「水井街酒坊」にちなんで名付けた高級白酒。ディアジオが買収し、海外流通も盛ん。"], ["당나라 궁중 술 '검남소춘'의 전통을 잇는다고 알려진 쓰촨 명주. 1979년 전국평주회 명주 선정.", "唐代の宮廷酒「剣南焼春」の伝統を受け継ぐとされる四川の名酒。1979年の全国評酒会で名酒に選定。"], ["분주(汾酒)에 대나무 잎과 10여 가지 약재를 우려 만든 연둣빛 술. 은은한 단맛과 약초향.", "汾酒に竹の葉と10種あまりの薬材を漬けて造る若草色の酒。ほのかな甘さと薬草の香り。"], ["한국 중식당·마라탕집에서 가장 흔히 보는 고량주. 34도의 비교적 낮은 도수와 달콤한 과일향으로 젊은 층에 인기.", "韓国の中華料理店や麻辣湯の店で最もよく見かける高粱酒。34度と比較的低い度数と甘い果実香で若い層に人気。"], ["베이징 서민의 술. 두 번째 솥에서 받은 가장 좋은 원액이라는 이름의 뜻처럼 맑고 강렬하다. 작은 병이 상징.", "北京の庶民の酒。2番目の釜で取る最も良い原酒という名の通り、澄んで力強い。小瓶が象徴。"], ["1952년 최초 4대 명주 중 하나. 청향과 농향의 중간인 독자적 '봉향형'으로, 버드나무 바구니 용기 숙성이 특징.", "1952年の最初の四大名酒のひとつ。清香と濃香の中間にある独自の「鳳香型」で、柳のかごの容器で熟成させるのが特徴。"], ["마오타이와 강 하나를 사이에 둔 지역의 장향형 백주. 천연 동굴 숙성으로 유명하며 중국명주로 선정되었다.", "茅台と川ひとつを隔てた地域の醤香型白酒。天然の洞窟熟成で有名で、中国名酒に選ばれた。"], ["조조의 고향 보저우에서 만드는 명주. 1963년 제2회 전국평주회 명주 선정. '연분(年份)' 라인이 유명.", "曹操の故郷・亳州で造る名酒。1963年の第2回全国評酒会で名酒に選定。「年份」ラインが有名。"], ["키안티 클라시코 중심지 판차노의 폰토디가 만드는 대표 와인. 키안티 클라시코 DOCG 규정 밖(IGT)에서 산지오베제 100%로 빚는 '슈퍼 투스칸' 계열로, 단일 포도밭의 농축된 과실, 단단한 구조와 긴 숙성력으로 이탈리아 최상급 산지오베제로 꼽힌다.", "キャンティ・クラシコの中心地パンツァーノのフォントディによる代表作。キャンティ・クラシコDOCGの規定外(IGT)でサンジョヴェーゼ100%で造る「スーパータスカン」系で、単一畑の凝縮した果実、しっかりした骨格と長い熟成力でイタリア最上級のサンジョヴェーゼとされる。"], ["나파 밸리 오크빌 동쪽 텐치 빈야드의 대표 레드. 블랙베리·카시스 같은 진한 과실 향과 탄탄한 구조감이 특징인 오크빌 까베르네.", "ナパ・ヴァレー、オークヴィル東部のテンチ・ヴィンヤードの代表的な赤。ブラックベリーやカシスのような濃い果実香としっかりした骨格が特徴のオークヴィル・カベルネ。"], ["텐치 빈야드의 세컨드 성격 까베르네. 같은 오크빌 포도로 만들어 더 일찍 마시기 좋은 스타일.", "テンチ・ヴィンヤードのセカンド的なカベルネ。同じオークヴィルのブドウで造り、より早く楽しめるスタイル。"], ["오크빌에서 드물게 소량 생산되는 소비뇽 블랑. 리치·흰 복숭아 향에 오크 숙성에서 오는 부드러운 질감이 어우러진다.", "オークヴィルでは珍しく少量生産されるソーヴィニヨン・ブラン。ライチや白桃の香りに、樽熟成由来のやわらかな質感が調和する。"], ["다나 에스테이트의 싱글 빈야드 까베르네 중 하나. 캘리스토가 산기슭 로터스 포도밭의 개성을 담은 플래그십급 레드.", "ダナ・エステートのシングル・ヴィンヤード・カベルネのひとつ。カリストガの山麓、ロータス畑の個性を表したフラッグシップ級の赤。"], ["러더퍼드 헬름스 포도밭의 싱글 빈야드 까베르네. 러더퍼드 특유의 흙내음(러더퍼드 더스트)과 단단한 탄닌.", "ラザフォードのヘルムズ畑のシングル・ヴィンヤード・カベルネ。ラザフォード特有の土の香り(ラザフォード・ダスト)としっかりしたタンニン。"], ["하웰 마운틴 고지대 허쉬 포도밭의 싱글 빈야드 까베르네. 산지 와인다운 농축감과 긴 숙성력.", "ハウエル・マウンテンの高地、ハーシュ畑のシングル・ヴィンヤード・カベルネ。山のワインらしい凝縮感と長い熟成力。"], ["다나 에스테이트의 블렌드 레드. 여러 포도밭의 까베르네를 섞어 싱글 빈야드보다 일찍 즐기기 좋다.", "ダナ・エステートのブレンドの赤。複数の畑のカベルネを合わせ、シングル・ヴィンヤードより早く楽しめる。"], ["다나 에스테이트의 바소 라인 레드. 나파 까베르네의 진한 과실을 비교적 부담 없는 가격에 담은 엔트리.", "ダナ・エステートのバソ・ラインの赤。ナパ・カベルネの濃い果実を比較的手頃な価格で味わえるエントリー。"], ["허쉬 포도밭의 소비뇽 블랑. 고지대 포도의 또렷한 산도와 농축된 과실.", "ハーシュ畑のソーヴィニヨン・ブラン。高地ブドウのくっきりした酸と凝縮した果実。"], ["바소 라인의 소비뇽 블랑. 상큼한 시트러스와 열대 과일 향의 데일리 나파 화이트.", "バソ・ラインのソーヴィニヨン・ブラン。爽やかな柑橘とトロピカルフルーツの香りのデイリーなナパの白。"], ["피에몬테 바롤로의 명가 G.D. 바이라가 네비올로 100%로 빚는 바롤로. 장미·체리와 타르 향, 단단한 탄닌과 산도로 숙성 잠재력이 높다.", "ピエモンテ・バローロの名門G.D.ヴァイラがネッビオーロ100%で造るバローロ。バラ・チェリー・タールの香り、しっかりしたタンニンと酸で熟成ポテンシャルが高い。"], ["시칠리아 돈나푸가타의 데일리 레드. 토착 네로 다볼라에 메를로·까베르네를 섞어 과실이 풍성하고 부드럽다.", "シチリア、ドンナフガータのデイリーレッド。土着品種ネロ・ダーヴォラにメルロー・カベルネを合わせ、果実が豊かでやわらか。"], ["화가 산드로 키아가 소유한 몬탈치노의 와이너리 로미토리오의 브루넬로. 산지오베제 100%이며 라벨에 키아의 작품이 쓰인다.", "画家サンドロ・キアが所有するモンタルチーノのワイナリー、ロミトリオのブルネッロ。サンジョヴェーゼ100%で、ラベルにはキアの作品が使われる。"], ["소노마 코스트의 서늘한 기후에서 자란 피노 누아. 키슬러 특유의 정교한 과실과 산도가 특징.", "ソノマ・コーストの冷涼な気候で育ったピノ・ノワール。キスラーらしい精緻な果実と酸が特徴。"], ["코트 드 뉘 고지대의 피노 누아. 붉은 과실과 신선한 산도가 살아 있는 모노폴 포도밭 와인.", "コート・ド・ニュイの高地のピノ・ノワール。赤い果実とフレッシュな酸が生きたモノポールの畑のワイン。"], ["샹볼 뮈지니 오래된 포도나무(비에이 비뉴)에서 얻는 섬세하고 우아한 피노 누아.", "シャンボール・ミュジニーの古樹(ヴィエイユ・ヴィーニュ)から得る繊細でエレガントなピノ・ノワール。"], ["섬세한 꽃향과 붉은 과실이 특징인 샹볼 뮈지니 빌라주 와인.", "繊細な花の香りと赤い果実が特徴のシャンボール・ミュジニーの村名ワイン。"], ["본 로마네 빌라주. 붉은 과실과 향신료, 실키한 질감의 피노 누아.", "ヴォーヌ・ロマネの村名。赤い果実とスパイス、シルキーな質感のピノ・ノワール。"], ["본 로마네의 샹 페르드릭스 구획에서 만든 피노 누아. 진한 과실과 향신료 풍미.", "ヴォーヌ・ロマネのシャン・ペルドリ区画で造ったピノ・ノワール。濃い果実とスパイスの風味。"], ["쥐브레 샹베르탱 프리미에 크뤼 레 코르보. 검붉은 과실과 단단한 구조가 어우러진 피노 누아.", "ジュヴレ・シャンベルタン・プルミエ・クリュ・レ・コルボー。黒みがかった果実としっかりした骨格が調和するピノ・ノワール。"], ["생토뱅 프리미에 크뤼 레 콩브. 부르고뉴 1er Cru를 합리적인 가격에 만날 수 있는 와인.", "サン・トーバン・プルミエ・クリュ・レ・コンブ。ブルゴーニュの1er Cruを手頃な価格で楽しめるワイン。"], ["코르통 언덕과 이웃한 페르낭 베르줄레스 1er Cru 앙 카라되의 피노 누아. 붉은 과실과 흙내음, 단단한 구조.", "コルトンの丘に隣接するペルナン・ヴェルジュレス1er Cruアン・カラドゥーのピノ・ノワール。赤い果実と土の香り、しっかりした骨格。"], ["아마로네로 유명한 달 포르노 로마노의 발폴리첼라 수페리오레. 농축된 과실과 깊이 있는 구조.", "アマローネで有名なダル・フォルノ・ロマーノのヴァルポリチェッラ・スペリオーレ。凝縮した果実と奥行きのある骨格。"], ["바르바레스코 협동조합이 단일 포도밭 아실리에서 만드는 리제르바. 네비올로의 장미·타르 향과 견고한 탄닌.", "バルバレスコ協同組合が単一畑アジーリで造るリゼルヴァ。ネッビオーロのバラ・タールの香りと堅固なタンニン。"], ["미국인 네고시앙 알렉스 감발이 만드는 본 로마네 빌라주. 우아한 붉은 과실과 부드러운 탄닌.", "アメリカ人ネゴシアン、アレックス・ガンバルが造るヴォーヌ・ロマネの村名。エレガントな赤い果実とやわらかなタンニン。"], ["소노마 샤르도네의 대표 생산자 오베르가 러시안 리버 밸리 포도로 만든 샤르도네. 풍성한 질감과 긴 여운.", "ソノマ・シャルドネを代表する生産者オーベールがロシアン・リヴァー・ヴァレーのブドウで造るシャルドネ。豊かな質感と長い余韻。"], ["서늘한 소노마 코스트 포도로 빚은 오베르의 샤르도네. 또렷한 산도와 농축된 과실.", "冷涼なソノマ・コーストのブドウで醸したオーベールのシャルドネ。くっきりした酸と凝縮した果実。"], ["나파의 컬트 화이트로 꼽히는 콩스가드 샤르도네. 자연 효모 발효와 오크 숙성으로 깊고 풍부한 스타일.", "ナパのカルト白ワインとされるコングスガード・シャルドネ。天然酵母発酵と樽熟成で深く豊かなスタイル。"], ["퓔리니 몽라셰 빌라주. 레몬·흰 꽃의 향과 광물감, 단단한 산도의 샤르도네.", "ピュリニー・モンラッシェの村名。レモンや白い花の香りとミネラル感、しっかりした酸のシャルドネ。"], ["바롱 필립 드 로칠드의 소테른. 꿀·살구·귤 껍질 향의 달콤한 귀부 와인. 하프 보틀(375ml)로 많이 유통된다.", "バロン・フィリップ・ド・ロスチャイルドのソーテルヌ。蜂蜜・アプリコット・みかんの皮の香りの甘い貴腐ワイン。ハーフボトル(375ml)で多く流通する。"], ["카르스트 지방 토착 품종 비토브스카로 빚는 오렌지(스킨 컨택트) 화이트. 단단한 미네랄감과 은은한 탄닌.", "カルスト地方の土着品種ヴィトフスカで造るオレンジ(スキンコンタクト)の白。しっかりしたミネラル感とほのかなタンニン。"], ["피페르 하이직 계열의 프레스티지 빈티지 샴페인 '레어'. 샤르도네 중심의 섬세함과 화려한 장식 보틀이 특징.", "パイパー・エドシック系のプレステージ・ヴィンテージ・シャンパーニュ「レア」。シャルドネ主体の繊細さと華やかな装飾ボトルが特徴。"], ["에페르네의 베르트랑 세네쿠르가 만드는 샴페인. 구리빛 철망 케이지 보틀로 유명하다.", "エペルネのベルトラン・セネクールが造るシャンパーニュ。銅色のワイヤーケージのボトルで有名。"], ["자크송의 번호 시리즈 퀴베. 베이스 빈티지 위에 리저브 와인을 더한 엑스트라 브뤼 스타일로 도자주(당 첨가)를 최소화했다.", "ジャクソンの番号シリーズのキュヴェ。ベース・ヴィンテージにリザーブワインを加えたエクストラ・ブリュットで、ドサージュ(糖分添加)を最小限にしている。"], ["마뢰이 쉬르 아이의 재배농 샴페인 에브라르의 스페셜 클럽 퀴베. 샹파뉴 재배농 조합 '스페셜 클럽'의 엄선 빈티지 샴페인.", "マルイユ・シュル・アイの栽培家シャンパーニュ、エヴラールのスペシャル・クラブ・キュヴェ。栽培家団体「スペシャル・クラブ」の厳選ヴィンテージ。"], ["얼린 포도로 만드는 독일 아이스바인. 농축된 단맛과 산미의 균형이 특징이며 하프 보틀(375ml)로 흔히 유통된다.", "凍ったブドウで造るドイツのアイスヴァイン。凝縮した甘さと酸のバランスが特徴で、ハーフボトル(375ml)でよく流通する。"], ["마코네의 푸이 퓌세. 잘 익은 과실과 신선한 산도가 어우러지는 샤르도네.", "マコネのプイィ・フュイッセ。熟した果実とフレッシュな酸が調和するシャルドネ。"], ["뫼르소의 피에르 지라르댕이 만드는 부르고뉴 샤르도네. 이름 그대로 석회질(칼케르) 토양의 광물감을 살린 스타일.", "ムルソーのピエール・ジラルダンが造るブルゴーニュ・シャルドネ。名前の通り石灰質(カルケール)土壌のミネラル感を生かしたスタイル。"], ["농약을 쓰지 않은 쌀 전량으로 빚어 2015년부터 숙성한 사케. 라벨만으로 양조장을 특정하지 못해 생산자 정보는 직접 확인이 필요하다.", "農薬を使わない米だけで醸し、2015年から熟成させた日本酒。ラベルだけでは蔵元を特定できないため、生産者情報は直接確認が必要。"], ["피에몬테 명가 비에티의 모스카토 다스티. 복숭아·아카시아 향의 가볍고 달콤한 약발포 와인으로 도수가 낮다.", "ピエモンテの名門ヴィエッティのモスカート・ダスティ。桃やアカシアの香りの軽く甘い微発泡ワインで、度数が低い。"], ["카탈루냐 페네데스의 로제 까바(빈티지). 붉은 베리 향과 섬세한 기포가 특징이다.", "カタルーニャ・ペネデスのロゼ・カヴァ(ヴィンテージ)。赤いベリーの香りと繊細な泡が特徴。"], ["베네토의 명가 토마시가 만드는 가벼운 화이트. 신선한 과일 향의 데일리 와인.", "ヴェネトの名門トマージが造る軽やかな白。フレッシュな果実香のデイリーワイン。"], ["리스본 트램 그림 라벨로 유명한 포르타 6의 스파클링. 가볍고 상큼한 데일리 버블.", "リスボンの路面電車のラベルで有名なポルタ6のスパークリング。軽く爽やかなデイリーの泡。"], ["보데가스 밀레니움의 스페인 화이트 리미티드 에디션. 이름 그대로 부드럽고 달콤한 스타일로 보인다.", "ボデガス・ミレニウムのスペインの白、リミテッド・エディション。名前の通りやわらかく甘いスタイルとみられる。"], ["전통 방식(메토도 트라디시오날)으로 만든 까바 브뤼. 깔끔한 산도와 가벼운 바디.", "伝統方式(メトド・トラディシオナル)で造ったカヴァ・ブリュット。すっきりした酸と軽いボディ。"], ["로마 인근 DOC 화이트. 토착 말바시아 계열 품종의 향긋하고 산뜻한 맛.", "ローマ近郊のDOCの白。土着のマルヴァジア系品種による香り高く爽やかな味。"], ["효고 니시노미야 다쓰우마 혼케(하쿠시카)의 준마이 다이긴조 '센넨주'. 화려한 향과 깔끔한 끝맛의 고급 사케.", "兵庫・西宮の辰馬本家酒造(白鹿)の純米大吟醸「千年寿」。華やかな香りとすっきりした後味の高級酒。"], ["1588년부터 이어 온 포트 하우스 크로프트의 10년 숙성 토니 포트. 오크통에서 숙성되어 견과·버터스카치·말린 과일 향이 난다.", "1588年から続くポートハウス、クロフトの10年熟成トウニー・ポート。樽で熟成され、ナッツ・バタースコッチ・ドライフルーツの香りがする。"], ["샤또 발랑드로가 베토벤 교향곡 3번 '에로이카'를 라벨에 담은 스페셜 에디션(베토벤 탄생 250주년·GS25 30주년 헌정). 생테밀리옹 그랑 크뤼 AOC.", "シャトー・ヴァランドローがベートーヴェンの交響曲第3番「英雄」をラベルに描いたスペシャル・エディション(ベートーヴェン生誕250周年・GS25の30周年記念)。サン・テミリオン・グラン・クリュAOC。"], ["알타미라 지역 니카시아 포도밭의 싱글 빈야드 말벡. 고도가 높은 우코 밸리의 진한 과실과 단단한 구조.", "アルタミラ地区ニカシア畑のシングル・ヴィンヤード・マルベック。標高の高いウコ・ヴァレーの濃い果実としっかりした骨格。"], ["카차포알 밸리의 빅(VIK) 와이너리가 만드는 블렌드 레드. '가장 아름다운'이라는 이름의 세컨드 와인 성격.", "カチャポアル・ヴァレーのVIKワイナリーが造るブレンドの赤。「最も美しい」という名のセカンドワイン的な存在。"], ["80년 넘은 포도나무 한 구획에서 얻은 보나르다. 프랑스 오크 소형 통에서 18개월 숙성했다고 라벨에 적혀 있다.", "樹齢80年を超えるブドウの一区画から得たボナルダ。フレンチオークの小樽で18か月熟成したとラベルに記されている。"], ["라벨에 'Red Wine'이라고만 표기된 캘리포니아 레드 블렌드. 포도 품종과 생산자는 확인이 필요하다.", "ラベルに「Red Wine」とだけ書かれたカリフォルニアのレッドブレンド。品種と生産者は確認が必要。"], ["1763년 설립, 스코틀랜드에서 가장 오래된 현역 증류소 글렌터렛의 12년. 말린 과일·생강·시나몬·바닐라의 풍미(2024 릴리즈).", "1763年創業、スコットランド最古の現役蒸溜所グレンタレットの12年。ドライフルーツ・生姜・シナモン・バニラの風味(2024年リリース)。"], ["1899년 창업 산토리의 블렌디드 위스키 '로열'. 풍성하고 부드러운 향과 선명한 여운.", "1899年創業のサントリーのブレンデッドウイスキー「ローヤル」。豊かでやわらかな香りとくっきりした余韻。"], ["양허의 '몽지람(梦之蓝)' 라인 가운데 상위 등급인 M9. '부드러움(绵柔)'을 내세운 장쑤 면유형 백주로 꿀·과일 향과 둥근 단맛, 깔끔한 여운이 특징이다.", "洋河の「夢之藍」ラインの上位等級M9。「綿柔」を掲げる江蘇の綿柔型白酒で、蜂蜜や果実の香り、丸い甘さ、すっきりした余韻が特徴。"], ["전통 위스키 캐스크와 셰리 캐스크 두 가지 오크에서 숙성한 발베니 18년. 꿀·말린 과일·셰리의 부드럽고 풍성한 풍미.", "伝統的なウイスキー樽とシェリー樽の2種類のオークで熟成したバルヴェニー18年。蜂蜜・ドライフルーツ・シェリーのやわらかく豊かな風味。"], ["빈티지별 블렌딩 비율이 달라짐(위는 최근 빈티지 대표값).", "ヴィンテージごとにブレンド比率が変わる(上は最近のヴィンテージの代表値)。"], ["빈티지에 따라 카베르네 소비뇽 비중 75~95%.", "ヴィンテージによりカベルネ・ソーヴィニヨンの比率は75〜95%。"], ["빈티지별로 Cabernet Franc, Petit Verdot 소량이 들어가기도 함.", "ヴィンテージによってカベルネ・フラン、プティ・ヴェルドが少量入ることもある。"], ["카베르네 소비뇽 비중은 빈티지별 0~10% 내외.", "カベルネ・ソーヴィニヨンの比率はヴィンテージにより0〜10%前後。"], ["빈티지별로 대략 50:50 내외.", "ヴィンテージによっておおよそ50:50前後。"], ["정미보합(精米歩合) 23% — 숫자가 낮을수록 쌀을 많이 깎은 것.", "精米歩合23% — 数字が小さいほど米を多く削っている。"], ["사용 쌀 품종 세부는 비공개인 경우가 많음.", "使用米の品種の詳細は非公開のことが多い。"], ["6호 효모 사용, 키모토(生酛) 방식, 저알코올 원주.", "6号酵母使用、生酛造り、低アルコール原酒。"], ["코지미 정미보합 50%, 카케마이 33%.", "麹米の精米歩合50%、掛米33%。"], ["'657' = 정미보합 65% + 7호 효모.", "「657」= 精米歩合65% + 7号酵母。"], ["캐스크: 아메리칸 오크, 셰리, 미즈나라.", "樽: アメリカンオーク、シェリー、ミズナラ。"], ["몰트:그레인 비율은 비공개(추정치).", "モルトとグレーンの比率は非公開(推定値)。"], ["100% 셰리 시즈닝 유러피언/아메리칸 오크 캐스크.", "100%シェリーシーズニングのヨーロピアン/アメリカンオーク樽。"], ["비율 비공개(추정치).", "比率は非公開(推定値)。"], ["매시빌 #1 (라이 10% 미만 추정, 정확한 비율 비공개).", "マッシュビル#1(ライ麦10%未満と推定、正確な比率は非公開)。"], ["STR(Shaved-Toasted-Recharred) 와인 바리크 숙성.", "STR(削り・焼き・再チャー)したワインのバリックで熟成。"], ["크뤼: Grande·Petite Champagne, Borderies, Fins Bois. XO = 최소 10년 숙성 원액(2018 규정).", "クリュ: グランド・プティット・シャンパーニュ、ボルドリ、ファン・ボワ。XO = 最低10年熟成の原酒(2018年規定)。"], ["VSOP = 최소 4년 숙성 원액.", "VSOP = 最低4年熟成の原酒。"], ["Borderies 비중이 높은 블렌드.", "ボルドリの比率が高いブレンド。"], ["'12987' 공법: 1년 주기, 2번 투료, 9번 증자, 8번 발효, 7번 취주.", "「12987」工法: 1年周期、2回の原料投入、9回の蒸し、8回の発酵、7回の取酒。"], ["땅에 묻은 항아리(地缸)에서 발효.", "地中に埋めた甕(地缸)で発酵。"], ["원료 배합 비공개(추정치).", "原料配合は非公開(推定値)。"], ["빈티지별 비율 상이.", "ヴィンテージにより比率が異なる。"], ["비율은 빈티지별 상이(추정치).", "比率はヴィンテージにより異なる(推定値)。"], ["빈티지별로 Cabernet Sauvignon 소량 포함.", "ヴィンテージによりカベルネ・ソーヴィニヨンを少量含む。"], ["비율 추정치.", "比率は推定値。"], ["에디션별 비율 상이.", "エディションにより比率が異なる。"], ["블렌딩 비율 비공개(추정).", "ブレンド比率は非公開(推定)。"], ["협회 7호 효모 발상지.", "協会7号酵母の発祥地。"], ["캐스크: 아메리칸·유러피언 오크.", "樽: アメリカン・ヨーロピアンオーク。"], ["엑스-버번 아메리칸 오크 캐스크.", "元バーボンのアメリカンオーク樽。"], ["셰리 시즈닝 아메리칸 + 유러피언 오크.", "シェリーシーズニングのアメリカン+ヨーロピアンオーク。"], ["100% 셰리 시즈닝 오크.", "100%シェリーシーズニングのオーク。"], ["엑스-버번 → 올로로소 셰리 캐스크 피니시.", "元バーボン樽 → オロロソ・シェリー樽でフィニッシュ。"], ["럼 캐스크 피니시.", "ラム樽フィニッシュ。"], ["셰리·버번·신품 오크 → 솔레라 배트.", "シェリー・バーボン・新樽 → ソレラ槽。"], ["PX + 올로로소 셰리 캐스크.", "PX + オロロソ・シェリー樽。"], ["올로로소 셰리 버트 숙성, 배치마다 도수 상이.", "オロロソ・シェリーのバット熟成、バッチごとに度数が異なる。"], ["버번 → 올로로소 셰리 피니시.", "バーボン → オロロソ・シェリーでフィニッシュ。"], ["비율 비공개(추정).", "比率は非公開(推定)。"], ["매시빌 추정치(비공개).", "マッシュビルは推定値(非公開)。"], ["Buffalo Trace 매시빌 #2(하이 라이) — 비율 비공개(추정).", "バッファロートレース・マッシュビル#2(ハイライ)— 比率は非公開(推定)。"], ["VS = 최소 2년 숙성 원액.", "VS = 最低2年熟成の原酒。"], ["Fine Champagne = Grande Champagne 50% 이상.", "フィーヌ・シャンパーニュ = グランド・シャンパーニュ50%以上。"], ["원료 배합 추정치.", "原料配合は推定値。"], ["오곡 배합(추정).", "五穀の配合(推定)。"]].map(([ko, ja]) => [ko, ja, null]));
/* 술별 설명·테이스팅 노트·원료 메모 (영어, 미국식) */
window.I18N_X.ui.push(...[["블랙커런트, 블랙체리, 삼나무, 바닐라", "Black currant, black cherry, cedar, vanilla"], ["풀바디, 촘촘하고 매끄러운 탄닌", "Full-bodied, with dense, silky tannins"], ["길고 우아한 모카·흑연 여운", "Long, elegant finish of mocha and graphite"], ["제비꽃, 카시스, 삼나무, 흑연", "Violet, cassis, cedar, graphite"], ["실크 같은 탄닌, 정교한 산도", "Silky tannins, precise acidity"], ["매우 긴 꽃향·미네랄 여운", "Very long floral, mineral finish"], ["연필심, 삼나무, 카시스, 시가 박스", "Pencil shavings, cedar, cassis, cigar box"], ["미디엄~풀바디, 고운 탄닌", "Medium to full body, fine-grained tannins"], ["길고 단정한 미네랄 여운", "Long, refined mineral finish"], ["블랙베리, 지중해 허브, 담배, 삼나무", "Blackberry, Mediterranean herbs, tobacco, cedar"], ["미디엄+ 바디, 생생한 산도와 정제된 탄닌", "Medium-plus body, lively acidity and polished tannins"], ["길고 신선한 허브·과실 여운", "Long, fresh finish of herbs and fruit"], ["체리, 자두, 바이올렛, 향신료", "Cherry, plum, violet, spice"], ["미디엄+ 바디, 탄탄한 산미", "Medium-plus body, firm acidity"], ["다크초콜릿·감초 여운", "Dark chocolate and licorice finish"], ["블랙베리 잼, 모카, 감초, 미국 오크 바닐라", "Blackberry jam, mocha, licorice, American oak vanilla"], ["매우 농밀한 풀바디", "Very dense and full-bodied"], ["길고 스파이시한 여운", "Long, spicy finish"], ["장미, 체리, 오리엔탈 향신료, 숲 바닥", "Rose, cherry, Asian spice, forest floor"], ["가볍지만 밀도 높은 실크 질감", "Light yet concentrated, with a silky texture"], ["끝없이 이어지는 향의 여운", "Endless aromatic finish"], ["살구, 오렌지 마멀레이드, 사프란, 꿀", "Apricot, orange marmalade, saffron, honey"], ["농밀한 단맛과 높은 산도의 균형", "Rich sweetness balanced by high acidity"], ["매우 긴 캐러멜·시트러스 여운", "Very long caramel and citrus finish"], ["장미, 타르, 체리, 감초", "Rose, tar, cherry, licorice"], ["높은 산도와 강한 탄닌", "High acidity and firm tannins"], ["길고 드라이한 여운", "Long, dry finish"], ["패션프루트, 라임, 풀, 구스베리", "Passion fruit, lime, cut grass, gooseberry"], ["라이트~미디엄, 상쾌한 산도", "Light to medium body, crisp acidity"], ["깔끔한 시트러스", "Clean citrus"], ["브리오슈, 흰 꽃, 시트러스, 토스트", "Brioche, white flowers, citrus, toast"], ["섬세한 기포, 크리미한 질감", "Fine bubbles, creamy texture"], ["길고 짭조름한 미네랄", "Long, saline mineral finish"], ["청사과, 배, 흰 꽃, 브리오슈", "Green apple, pear, white flowers, brioche"], ["생기 있는 산도, 부드러운 기포", "Lively acidity, soft bubbles"], ["깔끔한 과실 여운", "Clean, fruity finish"], ["자두, 블랙베리, 바이올렛, 바닐라", "Plum, blackberry, violet, vanilla"], ["미디엄+ 바디, 부드러운 탄닌", "Medium-plus body, soft tannins"], ["모카·향신료", "Mocha and spice"], ["청사과, 복숭아, 라임, 슬레이트 미네랄", "Green apple, peach, lime, slate"], ["라이트 바디, 은은한 단맛과 산미", "Light body, gentle sweetness and acidity"], ["깔끔하고 상쾌함", "Clean and refreshing"], ["멜론, 백도, 배, 화사한 긴죠향", "Melon, white peach, pear, bright ginjo aromas"], ["부드럽고 맑은 단맛, 실키한 질감", "Soft, clear sweetness and a silky texture"], ["짧고 깨끗하게 사라짐", "Short and clean"], ["잘 익은 배, 멜론, 쌀의 단향", "Ripe pear, melon, sweet rice"], ["둥글고 풍부한 단맛·감칠맛", "Round, rich sweetness and umami"], ["부드럽고 길게", "Soft and lingering"], ["청포도, 사과, 요거트", "Green grape, apple, yogurt"], ["가벼운 바디, 생기 있는 산미, 미세 탄산", "Light body, lively acidity, a slight spritz"], ["깔끔하고 짧음", "Clean and short"], ["청사과, 머스캣, 파인애플", "Green apple, muscat, pineapple"], ["주시한 단맛과 생생한 산미", "Juicy sweetness and vibrant acidity"], ["깔끔한 여운", "Clean finish"], ["화사한 사과·배, 긴죠향", "Bright apple and pear, ginjo aromas"], ["부드러운 단맛과 깔끔한 산미", "Gentle sweetness and clean acidity"], ["우아한 여운", "Elegant finish"], ["은은한 배·바나나, 쌀향", "Subtle pear and banana, rice"], ["부드럽고 둥근 감칠맛", "Soft, round umami"], ["드라이하고 깔끔", "Dry and clean"], ["멜론, 흰 꽃, 은은한 숙성향", "Melon, white flowers, a hint of age"], ["벨벳 같은 질감, 섬세한 단맛", "Velvety texture, delicate sweetness"], ["길고 우아함", "Long and elegant"], ["찐쌀, 은은한 과일향", "Steamed rice, subtle fruit"], ["풍부한 감칠맛, 부드러운 산미", "Rich umami, gentle acidity"], ["깔끔한 쌀 여운", "Clean rice finish"], ["청사과, 라무네, 쌀", "Green apple, ramune soda, rice"], ["미세 탄산, 주시한 단맛과 산미", "Slight spritz, juicy sweetness and acidity"], ["쌉쌀하고 상쾌함", "Bittersweet and refreshing"], ["은은한 쌀향, 배", "Subtle rice, pear"], ["가볍고 드라이", "Light and dry"], ["짧고 깨끗함", "Short and clean"], ["복숭아, 파인애플, 미즈나라 백단향, 바닐라", "Peach, pineapple, Mizunara sandalwood, vanilla"], ["부드러운 과실·꿀", "Soft fruit and honey"], ["생강·시나몬·오크", "Ginger, cinnamon and oak"], ["건포도, 셰리, 백단향, 꿀", "Raisin, sherry, sandalwood, honey"], ["농밀하고 둥근 단맛", "Rich, round sweetness"], ["길고 우아한 미즈나라 여운", "Long, elegant Mizunara finish"], ["건포도, 생강, 오렌지필, 셰리", "Raisin, ginger, orange peel, sherry"], ["풍부한 말린과일·나무향", "Rich dried fruit and wood"], ["따뜻한 스파이스", "Warm spice"], ["서양배, 청사과, 몰트", "Pear, green apple, malt"], ["가볍고 달콤한 과실", "Light, sweet fruit"], ["부드러운 오크", "Soft oak"], ["피트 스모크, 요오드, 셰리, 해초", "Peat smoke, iodine, sherry, seaweed"], ["묵직한 스모크와 단맛", "Heavy smoke and sweetness"], ["매우 긴 훈연 여운", "Very long, smoky finish"], ["요오드, 소독약, 피트, 해조류", "Iodine, medicinal notes, peat, seaweed"], ["스모키, 바닐라 단맛", "Smoky, with vanilla sweetness"], ["길고 짭조름", "Long and salty"], ["헤이즐넛, 꿀, 장미, 은은한 스모크", "Hazelnut, honey, rose, a whisper of smoke"], ["실키하고 부드러운 단맛", "Silky, soft sweetness"], ["길고 은은한 스모크", "Long, gentle smoke"], ["바닐라, 캐러멜, 민트, 당밀", "Vanilla, caramel, mint, molasses"], ["토피, 갈색 설탕, 오크", "Toffee, brown sugar, oak"], ["부드럽고 스파이시", "Smooth and spicy"], ["블랙베리, 체리, 바닐라, 코코넛", "Blackberry, cherry, vanilla, coconut"], ["농밀하고 진한 과실, 높은 도수", "Dense, concentrated fruit, high proof"], ["길고 따뜻한 스파이스", "Long, warm spice"], ["말린 과일, 초콜릿, 후추, 시나몬", "Dried fruit, chocolate, pepper, cinnamon"], ["풀바디, 진한 스파이스", "Full-bodied, rich spice"], ["길고 따뜻한 오크·커피", "Long, warm oak and coffee"], ["바닐라, 꿀, 토스트, 정향", "Vanilla, honey, toast, clove"], ["부드럽고 둥근 단맛", "Soft, round sweetness"], ["중간 길이 오크", "Medium-length oak"], ["자스민, 무화과, 오렌지 껍질, 시나몬", "Jasmine, fig, orange peel, cinnamon"], ["벨벳 질감, 과실 풍미", "Velvety texture, fruity"], ["길고 부드러운 여운", "Long, smooth finish"], ["제비꽃, 말린 과일, 견과", "Violet, dried fruit, nuts"], ["부드럽고 둥근 질감", "Soft, round texture"], ["향신료와 볶은 견과", "Spice and roasted nuts"], ["몰약, 시가 박스, 꿀, 말린 장미", "Myrrh, cigar box, honey, dried rose"], ["매우 복합적이고 실키", "Extremely complex and silky"], ["1시간 이상 지속된다고 회자되는 여운", "A finish said to last over an hour"], ["살구, 오렌지, 바닐라", "Apricot, orange, vanilla"], ["힘 있는 과실·스파이스", "Powerful fruit and spice"], ["선명한 꼬냑 여운", "Vivid cognac finish"], ["간장·된장 같은 장향, 볶은 곡물, 버섯", "Soy- and miso-like savory aroma, roasted grain, mushroom"], ["묵직하고 감칠맛, 고소함", "Heavy, savory and nutty"], ["빈 잔에도 남는 길고 그윽한 공배향(空杯香)", "Long, deep aroma that lingers even in the empty glass"], ["파인애플·배 같은 과일향, 곡물향", "Pineapple and pear fruit, grain"], ["풍부하고 매끄러운 단맛", "Rich, smooth sweetness"], ["깨끗하고 긴 여운", "Clean, long finish"], ["파인애플, 곡물, 은은한 꽃향", "Pineapple, grain, subtle florals"], ["부드럽고 달콤한 곡물 풍미", "Soft, sweet grain"], ["깔끔하고 긴 단맛", "Clean, long sweetness"], ["맑은 곡물, 배, 은은한 꽃향", "Clear grain, pear, subtle florals"], ["깔끔하고 순수한 단맛", "Clean, pure sweetness"], ["상쾌하고 깨끗함", "Fresh and clean"], ["꿀, 과일, 곡물", "Honey, fruit, grain"], ["매우 부드럽고 둥근 단맛", "Very soft, round sweetness"], ["자극 적은 깔끔한 여운", "Smooth, clean finish"], ["맑은 수수향, 배", "Clear sorghum, pear"], ["강렬하지만 깨끗한 단맛", "Intense but clean sweetness"], ["드라이하고 뜨거운 여운", "Dry, hot finish"], ["블랙커런트, 블랙체리, 바닐라, 민트", "Black currant, black cherry, vanilla, mint"], ["풀바디, 부드러운 탄닌", "Full-bodied, soft tannins"], ["카시스, 삼나무, 담배, 다크초콜릿", "Cassis, cedar, tobacco, dark chocolate"], ["농밀한 풀바디, 정제된 탄닌", "Dense, full body, polished tannins"], ["블랙베리, 후추, 파프리카, 초콜릿", "Blackberry, pepper, paprika, chocolate"], ["농밀하고 부드러움", "Dense and smooth"], ["스파이시한 여운", "Spicy finish"], ["블랙체리, 자두, 바닐라", "Black cherry, plum, vanilla"], ["풀바디, 매끄러운 탄닌", "Full-bodied, smooth tannins"], ["토스트·초콜릿", "Toast and chocolate"], ["체리, 블랙커런트, 바닐라", "Cherry, black currant, vanilla"], ["미디엄 바디, 부드러움", "Medium body, smooth"], ["짧고 깔끔", "Short and clean"], ["카시스, 흑연, 삼나무, 제비꽃", "Cassis, graphite, cedar, violet"], ["정교한 탄닌, 우아한 풀바디", "Refined tannins, elegant full body"], ["매우 길다", "Very long"], ["블랙커런트, 흑연, 허브, 카카오", "Black currant, graphite, herbs, cacao"], ["실키한 풀바디", "Silky and full-bodied"], ["블랙베리, 후추, 바닐라", "Blackberry, pepper, vanilla"], ["미디엄+ 바디", "Medium-plus body"], ["카시스, 커피, 삼나무, 시가박스", "Cassis, coffee, cedar, cigar box"], ["풍성하고 화려한 풀바디", "Lush, opulent full body"], ["카시스, 흑연, 호두, 시가", "Cassis, graphite, walnut, cigar"], ["강건한 구조, 촘촘한 탄닌", "Powerful structure, dense tannins"], ["블랙베리, 담배, 그을린 흙, 트러플", "Blackberry, tobacco, scorched earth, truffle"], ["부드럽고 관능적인 질감", "Smooth, sensual texture"], ["긴 미네랄 여운", "Long mineral finish"], ["블랙체리, 트러플, 모카, 제비꽃", "Black cherry, truffle, mocha, violet"], ["벨벳 같은 질감, 풍성함", "Velvety and opulent"], ["라즈베리, 제비꽃, 민트, 향신료", "Raspberry, violet, mint, spice"], ["실키하고 정교함", "Silky and refined"], ["길고 향기로움", "Long and fragrant"], ["카시스, 삼나무, 가죽", "Cassis, cedar, leather"], ["미디엄+ 바디, 단정한 탄닌", "Medium-plus body, neat tannins"], ["중간 길이", "Medium length"], ["자두, 블랙체리, 바닐라", "Plum, black cherry, vanilla"], ["부드러운 미디엄+ 바디", "Smooth, medium-plus body"], ["모카 여운", "Mocha finish"], ["체리, 라즈베리, 흙내음", "Cherry, raspberry, earth"], ["라이트~미디엄, 상쾌한 산미", "Light to medium body, crisp acidity"], ["가볍고 깔끔", "Light and clean"], ["패션프루트, 자몽, 풀", "Passion fruit, grapefruit, grass"], ["상쾌한 산미", "Crisp acidity"], ["시트러스", "Citrus"], ["복숭아, 오렌지 꽃, 머스캣", "Peach, orange blossom, muscat"], ["달콤하고 가벼움, 은은한 기포", "Sweet and light, gentle bubbles"], ["산뜻함", "Fresh"], ["사과, 배, 브리오슈, 바닐라", "Apple, pear, brioche, vanilla"], ["풍성한 과실, 크리미한 기포", "Generous fruit, creamy bubbles"], ["토스트 여운", "Toasty finish"], ["구운 견과, 브리오슈, 꿀, 시트러스", "Roasted nuts, brioche, honey, citrus"], ["풍부하고 복합적", "Rich and complex"], ["매우 긴 여운", "Very long finish"], ["흰 꽃, 복숭아, 브리오슈", "White flowers, peach, brioche"], ["섬세하고 우아한 기포", "Delicate, elegant bubbles"], ["길고 꽃향기", "Long, floral finish"], ["블랙체리, 카시스, 바닐라, 코코아", "Black cherry, cassis, vanilla, cocoa"], ["풀바디, 부드러움", "Full-bodied and smooth"], ["블랙베리 잼, 코코아, 바닐라", "Blackberry jam, cocoa, vanilla"], ["농밀하고 매끈함", "Dense and sleek"], ["달콤한 여운", "Sweet finish"], ["블랙체리, 딜, 바닐라, 코코넛", "Black cherry, dill, vanilla, coconut"], ["부드러운 풀바디", "Smooth and full-bodied"], ["달콤한 오크", "Sweet oak"], ["잼 같은 붉은 과실, 바닐라", "Jammy red fruit, vanilla"], ["부드럽고 달콤한 미디엄 바디", "Soft, sweet medium body"], ["짧음", "Short"], ["자두, 블랙베리, 향신료", "Plum, blackberry, spice"], ["부드럽고 과즙 풍부", "Soft and juicy"], ["블랙커런트, 자두, 모카, 민트", "Black currant, plum, mocha, mint"], ["풀바디, 탄탄한 구조", "Full-bodied, firm structure"], ["긴 오크·향신료", "Long oak and spice"], ["체리, 제비꽃, 허브", "Cherry, violet, herbs"], ["미디엄 바디, 산뜻한 산미", "Medium body, fresh acidity"], ["깔끔함", "Clean"], ["체리, 가죽, 담배, 허브", "Cherry, leather, tobacco, herbs"], ["탄탄한 산미와 탄닌", "Firm acidity and tannins"], ["긴 여운", "Long finish"], ["블랙커런트, 지중해 허브, 감초, 초콜릿", "Black currant, Mediterranean herbs, licorice, chocolate"], ["풍성하고 정교한 풀바디", "Rich, refined full body"], ["건포도, 체리 리큐어, 초콜릿, 향신료", "Raisin, cherry liqueur, chocolate, spice"], ["농밀한 풀바디", "Dense and full-bodied"], ["길고 따뜻함", "Long and warm"], ["딸기, 자두, 후추", "Strawberry, plum, pepper"], ["부드러운 미디엄 바디", "Soft medium body"], ["스파이시", "Spicy"], ["블랙체리, 시가, 가죽, 발사믹", "Black cherry, cigar, leather, balsamic"], ["실키하고 복합적", "Silky and complex"], ["끝없이 길다", "Endlessly long"], ["체리, 바닐라, 가죽, 딜", "Cherry, vanilla, leather, dill"], ["향신료 여운", "Spicy finish"], ["레몬, 청사과, 굴껍질 미네랄", "Lemon, green apple, oyster-shell minerality"], ["상쾌하고 단정함", "Crisp and precise"], ["짭조름한 미네랄", "Saline minerality"], ["블랙베리, 후추, 라벤더", "Blackberry, pepper, lavender"], ["멜론, 배, 바나나", "Melon, pear, banana"], ["부드럽고 깨끗한 단맛", "Soft, clean sweetness"], ["산뜻한 마무리", "Fresh finish"], ["짧고 산뜻", "Short and fresh"], ["청사과, 멜론", "Green apple, melon"], ["가볍고 산뜻", "Light and fresh"], ["깨끗함", "Clean"], ["버섯, 요거트, 견과", "Mushroom, yogurt, nuts"], ["진한 감칠맛과 산미", "Deep umami and acidity"], ["길고 고소함", "Long and nutty"], ["은은한 사과, 쌀향", "Subtle apple, rice"], ["부드럽고 균형 잡힘", "Soft and balanced"], ["청사과, 백도, 라무네", "Green apple, white peach, ramune soda"], ["주시하고 깨끗함", "Juicy and clean"], ["산뜻한 산미", "Fresh acidity"], ["파인애플, 멜론, 리치", "Pineapple, melon, lychee"], ["진한 단맛과 산미", "Rich sweetness and acidity"], ["화사한 여운", "Vibrant finish"], ["사과, 쌀, 허브", "Apple, rice, herbs"], ["부드럽고 단정함", "Soft and composed"], ["은은한 쌀향, 시트러스", "Subtle rice, citrus"], ["드라이하고 날카로움", "Dry and sharp"], ["은은한 쌀향", "Subtle rice aroma"], ["맑고 드라이", "Clear and dry"], ["잘 익은 과일, 쌀", "Ripe fruit, rice"], ["진하고 달콤함", "Rich and sweet"], ["알코올감 있는 여운", "Warming finish"], ["쌀, 견과, 은은한 유산", "Rice, nuts, a hint of lactic tang"], ["깊은 감칠맛, 부드러운 산미", "Deep umami, soft acidity"], ["멜론, 바나나, 흰 꽃", "Melon, banana, white flowers"], ["맑고 섬세한 단맛", "Clear, delicate sweetness"], ["깨끗한 여운", "Clean finish"], ["캐러멜, 쌀, 은은한 숙성향", "Caramel, rice, a hint of age"], ["묵직한 감칠맛", "Heavy umami"], ["길고 쌉쌀함", "Long and bittersweet"], ["파인애플, 배, 꽃", "Pineapple, pear, flowers"], ["부드러운 꿀·바닐라", "Soft honey and vanilla"], ["오렌지, 복숭아, 바닐라", "Orange, peach, vanilla"], ["크리미하고 부드러움", "Creamy and smooth"], ["꿀, 건포도, 바닐라, 생강", "Honey, raisin, vanilla, ginger"], ["부드러운 단맛", "Gentle sweetness"], ["따뜻한 오크", "Warm oak"], ["말린 과일, 오렌지, 시나몬, 나무", "Dried fruit, orange, cinnamon, wood"], ["풍부하고 진함", "Rich and deep"], ["길고 스파이시", "Long and spicy"], ["꿀, 바닐라, 셰리 과일", "Honey, vanilla, sherried fruit"], ["부드럽고 달콤함", "Smooth and sweet"], ["따뜻한 시나몬", "Warm cinnamon"], ["토피, 바나나, 망고, 바닐라", "Toffee, banana, mango, vanilla"], ["달콤하고 부드러움", "Sweet and smooth"], ["꿀, 건포도, 시나몬", "Honey, raisin, cinnamon"], ["풍성하고 부드러움", "Rich and smooth"], ["구운 사과, 시나몬, 오크", "Baked apple, cinnamon, oak"], ["부드럽고 깊음", "Smooth and deep"], ["바다 소금, 스모크, 후추", "Sea salt, smoke, pepper"], ["강렬한 스파이스와 단맛", "Intense spice and sweetness"], ["강한 피트 스모크, 레몬, 타르", "Heavy peat smoke, lemon, tar"], ["스모키하면서 달콤함", "Smoky yet sweet"], ["매우 긴 훈연", "Very long smoke"], ["레몬, 꿀, 은은한 스모크", "Lemon, honey, a whisper of smoke"], ["부드러운 스모크와 단맛", "Soft smoke and sweetness"], ["헤더 꿀, 오렌지, 은은한 스모크", "Heather honey, orange, a whisper of smoke"], ["균형 잡힌 단맛", "Balanced sweetness"], ["드라이한 스모크", "Dry smoke"], ["건포도, 무화과, 초콜릿", "Raisin, fig, chocolate"], ["체리, 오렌지, 다크초콜릿", "Cherry, orange, dark chocolate"], ["매우 진하고 강렬함", "Very rich and intense"], ["오렌지 마멀레이드, 초콜릿", "Orange marmalade, chocolate"], ["부드럽고 진함", "Smooth and rich"], ["커피·향신료", "Coffee and spice"], ["바다 내음, 배, 은은한 스모크", "Sea breeze, pear, a whisper of smoke"], ["오일리하고 복합적", "Oily and complex"], ["짭조름하고 길다", "Salty and long"], ["꿀, 바닐라, 은은한 스모크", "Honey, vanilla, a whisper of smoke"], ["부드럽고 크리미함", "Soft and creamy"], ["열대과일, 꿀, 오크", "Tropical fruit, honey, oak"], ["실키하고 깊음", "Silky and deep"], ["바닐라, 건포도, 스모크", "Vanilla, raisin, smoke"], ["풍부하고 부드러움", "Rich and smooth"], ["은은한 스모크", "Subtle smoke"], ["꿀, 사과, 바닐라", "Honey, apple, vanilla"], ["헤이즐넛", "Hazelnut"], ["배, 꿀, 헤이즐넛", "Pear, honey, hazelnut"], ["벨벳 같은 질감", "Velvety texture"], ["바닐라, 오렌지, 꿀", "Vanilla, orange, honey"], ["가벼운 스파이스", "Light spice"], ["장미, 리치, 꿀", "Rose, lychee, honey"], ["부드럽고 섬세함", "Soft and delicate"], ["미즈나라 백단향", "Mizunara sandalwood"], ["바닐라, 꿀, 곡물", "Vanilla, honey, grain"], ["풋사과, 민트, 오이, 은은한 스모크", "Green apple, mint, cucumber, a whisper of smoke"], ["산뜻하고 상쾌함", "Bright and refreshing"], ["피트 스모크, 바다 소금, 구운 사과", "Peat smoke, sea salt, baked apple"], ["묵직하고 오일리", "Heavy and oily"], ["길고 스모키", "Long and smoky"], ["바나나, 캐러멜, 숯", "Banana, caramel, charcoal"], ["약간의 스모크", "A touch of smoke"], ["바닐라, 옥수수, 오크", "Vanilla, corn, oak"], ["가볍고 달콤", "Light and sweet"], ["캐러멜, 바닐라, 빵", "Caramel, vanilla, bread"], ["캐러멜, 오렌지, 후추", "Caramel, orange, pepper"], ["강하고 스파이시", "Bold and spicy"], ["말린 과일, 토피, 코코아", "Dried fruit, toffee, cocoa"], ["풍부하고 균형 잡힘", "Rich and balanced"], ["스파이시한 오크", "Spicy oak"], ["오렌지, 캐러멜, 바닐라, 육두구", "Orange, caramel, vanilla, nutmeg"], ["부드럽고 풍부", "Smooth and rich"], ["바닐라, 꽃, 풋사과", "Vanilla, flowers, green apple"], ["가볍고 부드러움", "Light and smooth"], ["은은한 스파이스", "Gentle spice"], ["구운 아몬드, 바닐라, 시트러스", "Roasted almond, vanilla, citrus"], ["가볍고 생기 있음", "Light and lively"], ["짧은 오크", "Short oak"], ["재스민, 말린 과일, 꿀", "Jasmine, dried fruit, honey"], ["실키하고 섬세함", "Silky and delicate"], ["바닐라, 살구, 감초", "Vanilla, apricot, licorice"], ["토피, 구운 빵, 자두", "Toffee, toasted bread, plum"], ["자두, 살구, 바닐라", "Plum, apricot, vanilla"], ["부드럽고 과실 풍부", "Smooth and fruity"], ["무화과, 샌달우드, 향신료", "Fig, sandalwood, spice"], ["풍부하고 매끈함", "Rich and sleek"], ["크렘 브륄레, 오렌지, 꽃", "Crème brûlée, orange, flowers"], ["긴 바닐라", "Long vanilla"], ["부드럽고 향기로움", "Smooth and fragrant"], ["곡물, 파인애플", "Grain, pineapple"], ["배, 파인애플, 곡물", "Pear, pineapple, grain"], ["매끄럽고 풍부함", "Smooth and rich"], ["길고 달콤함", "Long and sweet"], ["과일, 곡물, 꽃", "Fruit, grain, flowers"], ["대나무 잎, 약초, 꿀", "Bamboo leaf, herbs, honey"], ["허브 여운", "Herbal finish"], ["파인애플, 곡물", "Pineapple, grain"], ["맑은 수수향", "Clear sorghum aroma"], ["강렬하고 드라이", "Intense and dry"], ["뜨겁고 짧음", "Hot and short"], ["과일, 꽃, 곡물", "Fruit, flowers, grain"], ["산뜻하면서 풍부함", "Bright yet rich"], ["장향, 볶은 곡물, 건과일", "Savory soy-like aroma, roasted grain, dried fruit"], ["묵직하고 감칠맛", "Heavy and savory"], ["길고 그윽함", "Long and deep"], ["블랙체리·자두, 제비꽃, 토스트·삼나무", "Black cherry and plum, violet, toast and cedar"], ["농축된 붉은·검은 과실, 짜임새 있는 탄닌과 산도", "Concentrated red and black fruit, structured tannins and acidity"], ["길고 견고한 여운", "Long, firm finish"], ["로버트 몬다비와 샤토 무통 로칠드의 바롱 필립 드 로칠드가 1979년 합작해 만든 나파 밸리의 아이콘 와인. 보르도식 블렌딩에 캘리포니아의 풍부한 과실미를 더한 스타일로, 숙성 잠재력이 20년 이상이다.", "Napa Valley's icon wine, founded in 1979 as a joint venture between Robert Mondavi and Baron Philippe de Rothschild of Château Mouton Rothschild. A Bordeaux-style blend with California's generous fruit, built to age 20+ years."], ["1855년 메독 등급 분류의 5대 1등급(Premier Grand Cru Classé) 중 하나. '여왕의 와인'으로 불릴 만큼 섬세함과 향의 복합미로 유명하다.", "One of the five First Growths (Premier Grand Cru Classé) of the 1855 Médoc classification. Known as the \"queen of wines\" for its finesse and complex aromatics."], ["1855 등급 분류의 1등급 중 첫 번째로 이름을 올린 샤또. 절제되고 우아한 스타일, 긴 수명으로 아시아 시장에서 특히 상징성이 높다.", "The first château listed among the 1855 First Growths. Restrained, elegant and remarkably long-lived — especially iconic in Asian markets."], ["슈퍼 투스칸의 원조. 이탈리아 최초로 단일 와이너리 이름의 DOC(Bolgheri Sassicaia)를 받은 와인으로, 보르도 품종을 토스카나 해안 테루아에서 키운다.", "The original Super Tuscan and the first Italian wine with its own single-estate DOC (Bolgheri Sassicaia), growing Bordeaux varieties on the Tuscan coast."], ["산지오베제에 보르도 품종을 블렌딩하고 바리크 숙성을 도입해 1970년대 이탈리아 와인 혁신을 이끈 상징적 와인.", "An iconic wine that blended Sangiovese with Bordeaux varieties and introduced barrique aging, leading Italy's wine revolution in the 1970s."], ["호주를 대표하는 아이콘 와인. 여러 포도밭의 쉬라즈를 블렌딩하고 미국 오크에서 숙성해 진하고 오래 가는 스타일. 남호주 문화유산(Heritage Icon)으로 지정되었다.", "Australia's icon wine: multi-vineyard Shiraz aged in American oak, rich and long-lived. Listed as a South Australian Heritage Icon."], ["약 1.8ha 단일 모노폴 그랑 크뤼에서 연 수천 병만 생산되는 세계 최고가 와인 중 하나. 피노 누아 테루아 표현의 정점으로 평가된다.", "From a tiny 1.8-hectare monopole Grand Cru producing only a few thousand bottles a year — one of the world's most expensive wines and the pinnacle of Pinot Noir terroir."], ["1855 등급에서 유일하게 '프르미에 크뤼 쉬페리외르'를 받은 소테른의 정점. 귀부병(보트리티스) 포도를 한 알씩 선별 수확해 100년 이상 숙성 가능하다.", "The only Sauternes rated \"Premier Cru Supérieur\" in 1855. Botrytized grapes are picked berry by berry, and it can age for over a century."], ["안젤로 가야가 바르바레스코를 세계적 반열에 올린 대표작. 네비올로 특유의 장미·타르 향과 단단한 구조감을 지녔다.", "Angelo Gaja's flagship that put Barbaresco on the world stage, with Nebbiolo's signature rose and tar aromas and firm structure."], ["뉴질랜드 말보로 소비뇽 블랑을 세계에 알린 선구자. 상쾌한 산미와 열대과일·허브 향이 특징.", "The pioneer that introduced Marlborough Sauvignon Blanc to the world, with zesty acidity and tropical fruit and herbal notes."], ["작황이 좋은 해에만 만드는 빈티지 전용 프레스티지 퀴베. 7년 이상 효모 숙성을 거쳐 토스트·브리오슈 풍미가 깊다.", "A vintage-only prestige cuvée made only in great years. Seven-plus years on the lees give it deep toast and brioche notes."], ["세계에서 가장 많이 팔리는 샴페인 중 하나. 세 품종을 블렌딩해 과실미와 신선함이 균형 잡힌 하우스 스타일.", "One of the world's best-selling Champagnes — a three-grape blend with a house style balancing fruit and freshness."], ["고지대 말벡 연구를 선도한 카테나 자파타의 엔트리급 대표 와인. 가성비 높은 진한 과실미로 데일리 레드로 인기.", "The entry-level flagship from Catena Zapata, pioneers of high-altitude Malbec. Rich fruit at a great price makes it a popular everyday red."], ["모젤의 슬레이트 토양에서 자란 리슬링으로 만든 산뜻한 오프드라이 화이트. 낮은 알코올과 산미·단맛의 균형이 좋다.", "A crisp off-dry white from Riesling grown on Mosel slate, with low alcohol and a lovely balance of acidity and sweetness."], ["쌀을 23%까지 깎아(77%를 깎아냄) 빚은 닷사이의 플래그십. 화려한 과일 향과 투명하고 깨끗한 맛으로 일본 사케 수출 붐을 이끈 대표 브랜드.", "Dassai's flagship, polished down to 23% of the grain (77% milled away). Showy fruit aromas and a pure, clean taste made it the brand that led Japan's sake export boom."], ["'환상의 사케'로 불리는 쥬욘다이의 대표 라벨. 과일 같은 단맛과 감칠맛을 강조한 '방순 감구(芳醇旨口)' 붐을 만든 주역으로, 정가 대비 시중가가 매우 높게 형성된다.", "The signature label of Juyondai, the so-called \"phantom sake.\" It led the boom for rich, fruity, umami-driven sake and sells far above its list price."], ["현존 가장 오래된 협회 효모인 '6호 효모'의 발상지 아라마사의 대표작. 전통 키모토 방식, 아키타산 쌀, 무첨가 원칙으로 산뜻한 산미와 미세한 탄산감이 특징인 현대 사케의 아이콘.", "The flagship of Aramasa, birthplace of No. 6 yeast, the oldest association yeast still in use. Traditional kimoto, Akita rice and no additives give it bright acidity and a light spritz — an icon of modern sake."], ["젊은 토지(杜氏)가 이끄는 신세대 사케의 기수. 과즙 같은 산뜻한 단맛과 산미의 균형으로 '프레시 & 주시' 스타일의 대표 주자.", "The standard-bearer of new-wave sake, led by a young toji. Its juicy sweetness and acidity define the \"fresh & juicy\" style."], ["2011년 IWC(인터내셔널 와인 챌린지) SAKE 부문 최고상 '챔피언 사케'를 수상하며 세계적 명성을 얻은 사가현의 명주.", "The Saga Prefecture sake that won Champion Sake at the 2011 International Wine Challenge, earning worldwide acclaim."], ["'탄레이 카라쿠치(淡麗辛口, 맑고 드라이)' 니가타 사케를 대표하는 쿠보타 시리즈의 최상위 라벨. 부드럽고 품격 있는 감칠맛.", "The top label in Kubota's lineup, the benchmark for Niigata's crisp, dry \"tanrei karakuchi\" style. Soft, refined umami."], ["압착하지 않고 술덧을 자루에 매달아 자연스럽게 떨어지는 방울만 모은 '시즈쿠도리' 방식의 다이긴죠. 저온 숙성으로 매끄럽고 섬세하다.", "A daiginjo made by the \"shizuku-dori\" method: the mash hangs in bags and only the free-run drops are collected, then cold-aged for a smooth, delicate sake."], ["'논(田)의 술' — 쌀 이외의 것은 넣지 않는다는 철학의 준마이. 쌀의 감칠맛이 풍부하면서도 무겁지 않아 식중주로 사랑받는다.", "A junmai built on the idea of \"sake of the rice field\" — nothing but rice. Rich in umami yet never heavy, it's a favorite with food."], ["모든 제품을 무여과·무가수·생주로 출하하는 개성 있는 양조장. 병 속 미세 탄산과 과즙감이 특징.", "A distinctive brewery that ships everything unfiltered, undiluted and unpasteurized. Expect a light spritz in the bottle and juicy fruit."], ["니가타 탄레이 카라쿠치의 정석. 깔끔하고 드라이해 어떤 음식에도 무난한 스테디셀러 식중주.", "The classic Niigata crisp-and-dry sake. Clean and dry, it's an easy, long-selling match for almost any dish."], ["1923년 일본 최초의 몰트 위스키 증류소 야마자키의 대표작. 미즈나라(일본 참나무) 캐스크 원액이 더하는 백단향·오리엔탈 향이 특징.", "The flagship of Yamazaki, Japan's first malt whisky distillery (1923). Mizunara oak adds sandalwood and incense-like notes."], ["산토리의 블렌딩 기술을 집약한 프리미엄 블렌디드. World Whiskies Awards의 '월드 베스트 블렌디드'를 여러 차례 수상했다.", "Suntory's premium blend showcasing its blending artistry, a multiple winner of World's Best Blended at the World Whiskies Awards."], ["스페인 헤레스산 셰리 시즈닝 오크통에서만 숙성한 맥캘란의 상징. 진한 말린 과일과 스파이스 풍미.", "The Macallan's signature, aged exclusively in sherry-seasoned casks from Jerez, Spain. Rich dried fruit and spice."], ["싱글 몰트 카테고리를 세계에 알린 선구자로 세계 판매 최상위권. 배·청사과 같은 산뜻한 과실미.", "The pioneer that introduced single malt to the world and one of the best-selling. Fresh fruit notes of pear and green apple."], ["아일라 피트 위스키의 교과서. 강렬한 피트 스모크와 셰리의 단맛, 긴 숙성이 만든 깊이로 '아일라의 왕'으로 불린다.", "The textbook Islay peated whisky. Bold peat smoke, sherry sweetness and the depth of long aging earn it the title \"King of Islay.\""], ["'약품 같은' 요오드·피트향으로 호불호가 극명한 아일라 몰트. 영국 왕실 인증(Royal Warrant)을 받은 위스키.", "An Islay malt with \"medicinal\" iodine and peat that people either love or hate. Holds a Royal Warrant."], ["조니워커의 최상위 상시 라인업. 1만 캐스크 중 1개꼴로 선별한 희귀 원액을 블렌딩했다고 홍보되는 부드러운 스모크 블렌드.", "Johnnie Walker's top permanent expression, a smooth, smoky blend said to use only one in 10,000 casks."], ["미국에서 가장 오래 연속 가동된 증류소 중 하나. 바닐라·캐러멜 풍미의 균형형 버번으로 가성비가 뛰어나 품귀 현상이 잦다.", "One of America's longest continuously operating distilleries. A balanced bourbon of vanilla and caramel — such a great value that it's often hard to find."], ["2015 World Whiskies Awards '월드 베스트 싱글 몰트'를 수상하며 대만 위스키를 세계에 알린 작품. 아열대 기후의 빠른 숙성과 와인 캐스크의 진한 풍미.", "The whisky that put Taiwan on the map by winning World's Best Single Malt at the 2015 World Whiskies Awards. Fast subtropical aging and rich wine-cask flavor."], ["1870년 세계 최초의 'XO' 등급 꼬냑으로 탄생. 최대 100여 종 오드비를 블렌딩한 진하고 스파이시한 스타일.", "Created in 1870 as the world's first XO cognac. A bold, spicy blend of up to 100 eaux-de-vie."], ["1817년 영국 왕실(후일 조지 4세)의 주문으로 시작된 VSOP 등급의 원조 격. 바닐라·토스트 풍미의 균형형.", "Arguably the original VSOP, first made in 1817 for the British royal household (later George IV). A balanced style with vanilla and toast."], ["최상급 크뤼인 그랑드·쁘띠 샹파뉴 원액만 쓰는 '핀 샹파뉴' 꼬냑. 잘 익은 과일과 꽃향의 우아한 스타일.", "A \"Fine Champagne\" cognac using only Grande and Petite Champagne eaux-de-vie. Elegant, with ripe fruit and floral notes."], ["1912년 출시. 가장 작은 크뤼인 보르드리(Borderies) 원액을 중심으로 한 독특한 제비꽃·견과 향의 클래식.", "Launched in 1912 and built around eaux-de-vie from Borderies, the smallest cru — a classic with distinctive violet and nut notes."], ["그랑드 샹파뉴 원액만 최대 100년에 걸쳐 숙성·블렌딩한 최상위 꼬냑. 바카라 크리스털 디캔터로 유명하다.", "The pinnacle cognac, blended solely from Grande Champagne eaux-de-vie aged up to a century. Famous for its Baccarat crystal decanter."], ["19세기 칵테일용 꼬냑 레시피를 재현한 바텐더들의 애용품. 고도수로 칵테일에서도 꼬냑의 개성이 살아난다.", "A bartender favorite that recreates a 19th-century cocktail cognac. Its high proof keeps the cognac's character in mixed drinks."], ["중국 '국주(國酒)'로 불리는 장향형 백주의 정점. 1952년 제1회 전국평주회에서 최초의 4대 '중국명주'로 선정되었으며, 1915년 파나마-태평양 만국박람회 수상 이력으로도 유명하다. 1년 생산 주기(12987 공법)와 수년 숙성을 거친다.", "The pinnacle of sauce-aroma baijiu, known as China's \"national liquor.\" Named one of the first four Famous Chinese Liquors at the first National Liquor Competition in 1952, and also known for its award at the 1915 Panama–Pacific Exposition. Made over a one-year cycle (the \"12987\" method) and aged for several years."], ["다섯 가지 곡물로 빚는 농향형 백주의 대표. 1963년 제2회 전국평주회에서 중국명주로 선정. 과일 같은 화사한 향과 부드러운 단맛이 특징.", "The leading strong-aroma baijiu, made from five grains. Named a Famous Chinese Liquor at the second National Liquor Competition in 1963. Showy fruity aromas and a soft sweetness."], ["1573년부터 연속 사용된 것으로 알려진 오래된 발효 구덩이(窖池)에서 빚는 농향형 백주. 루저우라오자오는 1952년 최초 4대 명주 중 하나.", "A strong-aroma baijiu fermented in old pits said to have been in continuous use since 1573. Luzhou Laojiao was one of the first four famous liquors of 1952."], ["가장 오래된 백주 전통 중 하나로 청향형의 원조. 1952년 최초 4대 명주. 깨끗하고 맑은 향으로 백주 입문자에게 권하기 좋다.", "One of the oldest baijiu traditions and the origin of the light-aroma style. One of the first four famous liquors of 1952. Its clean, clear aroma makes it a great introduction to baijiu."], ["'부드러움(绵柔)'을 내세운 장쑤의 대표 백주. 1979년 제3회 전국평주회 명주. 상대적으로 낮은 도수 라인업이 있어 접근성이 좋다.", "Jiangsu's signature baijiu, known for its \"mianrou\" (soft) style. A famous liquor of the third National Liquor Competition in 1979, with lower-proof options that make it approachable."], ["대만 진먼섬의 국영 주창에서 만드는 대표 고량주. 높은 도수에도 깨끗한 청향과 단맛이 특징으로 한국 중식당에서도 친숙하다.", "The flagship gaoliang from the state-run distillery on Taiwan's Kinmen Island. Clean, light aroma and sweetness despite its high proof — a familiar sight at Korean-Chinese restaurants."], ["한국 수입 와인 판매 최상위권의 스테디셀러. 칠레 프리미엄 와인 붐을 이끈 몬테스의 대표작으로 진한 과실과 오크 풍미가 균형 잡혀 있다.", "A perennial top seller among imported wines in Korea. The flagship of Montes, which led Chile's premium wine boom, balancing rich fruit and oak."], ["몬테스의 아이콘 와인. 아팔타 언덕 포도로 만든 보르도 스타일 블렌드로, 칠레 최고급 와인 중 하나로 꼽힌다.", "Montes' icon wine, a Bordeaux-style blend from the Apalta hillsides and one of Chile's finest."], ["칠레의 상징 품종 카르메네르로 만든 몬테스의 프리미엄 레드. 진한 색과 스파이시한 풍미가 특징.", "Montes' premium red from Carmenère, Chile's signature grape. Deep color and spicy flavor."], ["'18홀을 65타에 치라'는 골프 마케팅으로 한국에서 크게 유명해진 칠레 와인. 단일 포도밭 카베르네의 진한 과실미.", "A Chilean wine made famous in Korea by golf marketing (\"shoot 65 on 18 holes\"). Rich fruit from single-vineyard Cabernet."], ["'악마의 저장고' 전설로 유명한 콘차이토로의 데일리 와인. 편의점·마트에서 쉽게 구할 수 있는 대중적 칠레 레드.", "Concha y Toro's everyday wine, famous for the \"Devil's Cellar\" legend. A popular Chilean red found in convenience stores and supermarkets."], ["칠레 최초의 아이콘급 카베르네 소비뇽. 안데스 산자락 푸엔테 알토의 단일 포도밭에서 생산하며 세계 평론가 고득점 단골.", "Chile's first icon-level Cabernet Sauvignon, from a single vineyard in Puente Alto at the foot of the Andes — a regular among critics' top scores."], ["무통 로칠드 가문과 콘차이토로의 합작 와인. 칠레의 '오퍼스 원'으로 불리며 카르메네르를 블렌딩하는 것이 특징.", "A joint venture between the Mouton Rothschild family and Concha y Toro, called Chile's \"Opus One\" and notable for blending in Carmenère."], ["무통 로칠드 가문이 칠레에서 만드는 블렌드 와인. 합리적 가격에 보르도식 구조감을 보여준다.", "A blend made in Chile by the Mouton Rothschild family, showing Bordeaux-style structure at a reasonable price."], ["1973년 2등급에서 1등급으로 승격된 유일한 샤또. 매년 유명 화가가 그리는 아트 레이블로도 유명하다.", "The only château ever promoted from Second to First Growth (1973). Also famous for its annual art labels by renowned painters."], ["가장 남성적이고 장기 숙성형인 1등급. 2012 빈티지부터 앙프리뫼르 판매를 중단하고 숙성 후 출시하는 것으로 유명.", "The most masculine and long-lived of the First Growths. Famous for leaving the en primeur system with the 2012 vintage and releasing wines only after aging."], ["1855 등급에서 메독 외 지역으로 유일하게 1등급에 오른 샤또. 흙·담배·스모키한 그라브 특유의 개성.", "The only château outside the Médoc ranked a First Growth in 1855. Earthy, tobacco and smoky notes typical of Graves."], ["점토 토양의 포므롤에서 메를로로 만드는 보르도 최고가 와인. 공식 등급은 없지만 1등급 이상의 위상.", "Bordeaux's most expensive wine, made from Merlot on Pomerol's clay. It has no official classification but outranks the First Growths in prestige."], ["카베르네 프랑 비중이 높은 생테밀리옹 최정상 샤또. 2022년 생테밀리옹 등급 분류 참여를 거부하고 등급 밖으로 나왔다.", "A top Saint-Émilion château with a high share of Cabernet Franc. It withdrew from the 2022 Saint-Émilion classification."], ["한국에서 특히 사랑받는 그랑 크뤼. 합리적 가격에 클래식 보르도의 구조감을 보여준다.", "A Grand Cru especially loved in Korea, showing classic Bordeaux structure at a reasonable price."], ["만화 '신의 물방울'에 등장하며 한국·일본에서 유명해진 보르도 레드. 부드럽고 과실미가 풍부해 입문자에게 인기.", "A Bordeaux red made famous in Korea and Japan by the manga \"Drops of God.\" Soft and fruity, it's popular with beginners."], ["부르고뉴 대형 네고시앙 루이 자도의 기본급 피노 누아. 부르고뉴 입문용으로 무난한 선택.", "The basic Pinot Noir from Louis Jadot, a major Burgundy négociant. A safe introduction to Burgundy."], ["열대과일 향이 폭발적인 말보로 소비뇽 블랑. 마트·레스토랑에서 흔히 보는 대중적 화이트.", "An explosively tropical Marlborough Sauvignon Blanc and a popular white found in supermarkets and restaurants alike."], ["한국에서 '달달한 와인'의 대명사가 된 모스카토. 낮은 도수와 은은한 기포, 꽃·복숭아 향으로 입문자에게 인기.", "The Moscato that became Korea's go-to \"sweet wine.\" Low alcohol, gentle bubbles and floral, peachy aromas make it a beginner favorite."], ["노란 레이블로 유명한 샴페인. 피노 누아 비중이 높아 과실미와 바디감이 풍부한 하우스 스타일.", "The Champagne famous for its yellow label. A high share of Pinot Noir gives its house style generous fruit and body."], ["10개 이상 빈티지, 100종이 넘는 원액을 블렌딩해 매년 '에디션'으로 출시하는 최고급 논빈티지 샴페인.", "A top non-vintage Champagne blending 100+ wines from 10+ vintages, released each year as a numbered \"Édition.\""], ["아르누보 아네모네 꽃 그림 병으로 유명한 빈티지 샴페인. 샤르도네 중심의 섬세하고 꽃향 가득한 스타일.", "A vintage Champagne famous for its Art Nouveau anemone bottle. Chardonnay-led, delicate and full of floral notes."], ["나파 밸리를 세계에 알린 로버트 몬다비의 대표 카베르네. 잘 익은 과실과 부드러운 탄닌의 정석적 나파 스타일.", "Robert Mondavi's signature Cabernet, which helped put Napa on the map. Classic Napa style with ripe fruit and soft tannins."], ["진하고 부드러운 '벨벳' 스타일로 미국 레스토랑에서 가장 많이 팔리는 고급 카베르네 중 하나.", "Rich and smooth in a \"velvet\" style — one of the best-selling luxury Cabernets in American restaurants."], ["미국산 오크통만 고집하는 카베르네 전문 와이너리. 딜·바닐라 향이 특징적이며 출시 시 이미 마시기 좋게 숙성되어 나온다.", "A Cabernet specialist that uses only American oak. Known for dill and vanilla notes and released already ready to drink."], ["호주로 유배된 죄수들의 사연을 레이블에 담고, 앱으로 비추면 레이블이 말하는 AR 마케팅으로 유명한 데일리 와인.", "An everyday wine whose labels tell the stories of convicts exiled to Australia, famous for AR labels that \"talk\" through an app."], ["캥거루 레이블로 유명한 세계적 대중 와인. 과일잼 같은 부드러운 맛으로 가볍게 즐기기 좋다.", "The kangaroo-label wine known worldwide. Soft and jammy, made for easy drinking."], ["그랜지를 숙성했던 오크통을 사용해 '베이비 그랜지'로 불린다. 호주 특유의 카베르네·쉬라즈 블렌드.", "Called \"Baby Grange\" because it's aged in barrels previously used for Grange. A classic Australian Cabernet–Shiraz blend."], ["안티노리의 데일리 토스카나 레드. 산지오베제의 체리 풍미와 산뜻한 산미로 이탈리아 음식과 무난하게 어울린다.", "Antinori's everyday Tuscan red. Sangiovese's cherry fruit and fresh acidity make it an easy match for Italian food."], ["브루넬로 디 몬탈치노를 세계 시장에 알린 대표 생산자. 법정 장기 숙성을 거쳐 출시되는 이탈리아 최고급 산지오베제.", "The producer that brought Brunello di Montalcino to the world — Italy's finest Sangiovese, released after the legally required long aging."], ["사시까이아와 함께 볼게리를 대표하는 슈퍼 투스칸. 매년 예술가와 협업한 한정 레이블을 선보인다.", "A Super Tuscan that, alongside Sassicaia, defines Bolgheri. Releases a limited artist-collaboration label every year."], ["수확한 포도를 몇 달간 말려(아파시멘토) 당도와 풍미를 응축시킨 뒤 드라이하게 발효한 묵직한 레드.", "A powerful red made by drying grapes for months (appassimento) to concentrate sugar and flavor, then fermenting dry."], ["병목에 달린 작은 플라스틱 황소 장식으로 유명한 스페인 데일리 레드. 따뜻한 과실미와 향신료 풍미.", "A Spanish everyday red famous for the little plastic bull on its neck. Warm fruit and spice."], ["스페인 최고의 와인으로 꼽히는 전설적 레드. 10년 안팎의 긴 숙성 후 출시된다.", "A legendary red considered Spain's greatest wine, released only after a decade or so of aging."], ["리오하의 가장 오래된 와이너리 중 하나. 오크 숙성 레세르바의 바닐라·가죽 풍미가 매력.", "One of Rioja's oldest wineries. Its oak-aged Reserva charms with vanilla and leather notes."], ["석회질 토양에서 자란 샤르도네로 만드는 샤블리의 정석. 오크 풍미 없이 날카로운 산미와 미네랄이 특징.", "Textbook Chablis from Chardonnay grown on limestone. No oak — just razor-sharp acidity and minerality."], ["론 최고 명가 기갈의 데일리 레드. 시라 비중이 높아 같은 가격대에서 구조감과 향신료 풍미가 돋보인다.", "The everyday red from Guigal, the Rhône's top name. A high share of Syrah gives it standout structure and spice for the price."], ["닷사이 라인업의 입문용이자 가장 많이 팔리는 제품. 화사한 과일향과 깨끗한 단맛.", "Dassai's entry-level bottle and its best seller. Bright fruit aromas and a clean sweetness."], ["식사와 함께 마시는 것을 목표로 한 쿠보타의 스테디셀러. 깔끔하고 드라이한 니가타 스타일.", "Kubota's long-selling sake designed to go with meals. Clean, dry Niigata style."], ["'최고의 선은 물과 같다'는 노자의 말에서 이름을 딴, 물처럼 가볍고 맑은 사케. 사케 입문용으로 한국에서도 인기.", "Named after Laozi's saying \"the highest good is like water,\" a sake as light and clear as water. A popular introduction to sake in Korea too."], ["전통 야마하이 방식으로 빚은 묵직하고 감칠맛 강한 사케. 숙성감 있는 황금빛과 산미가 특징.", "A rich, umami-heavy sake made in the traditional yamahai style. Golden, with a sense of age and bright acidity."], ["해외 수출 1세대를 대표하는 미야기의 준마이 긴죠. 해산물이 풍부한 시오가마 항구의 식중주.", "A Miyagi junmai ginjo that represents the first generation of sake exports — the go-to with seafood from the port of Shiogama."], ["일본 사케 발상지 중 하나로 꼽히는 미와(三輪) 지역 양조장의 신세대 브랜드. 투명한 과즙감으로 최근 인기 급상승.", "A new-wave brand from a brewery in Miwa, one of the birthplaces of Japanese sake. Clear, juicy fruit has made it a recent hit."], ["파인애플·멜론 같은 압도적 과일향으로 열성 팬이 많은 품귀 브랜드. 대부분 무여과 생원주로 출하.", "A cult brand with overwhelming pineapple and melon aromas and passionate fans; hard to find. Most bottles are unfiltered, undiluted nama."], ["현대 사케 효모의 기준이 된 '협회 7호 효모'가 발견된 양조장. 차분하고 균형 잡힌 식중주 스타일.", "The brewery where Association No. 7 yeast, a modern sake standard, was discovered. A calm, balanced food sake."], ["'취한 고래'라는 이름의 고치현 대표 사케. 술 센 고치 사람들의 입맛에 맞춘 드라이하고 날렵한 맛.", "Kochi's signature sake, named \"Drunken Whale.\" Dry and sharp, made for Kochi's famously hard drinkers."], ["1970년대 '환상의 사케' 붐과 니가타 탄레이 카라쿠치 열풍의 주인공. 맑고 드라이한 맛의 교과서.", "The star of the 1970s \"phantom sake\" craze and Niigata's crisp-and-dry boom. The textbook clear, dry sake."], ["1972년 출시된 최초의 캔 생원주. 갓 짜낸 원주를 살균하지 않고 담아 진하고 달콤하며 도수가 높다.", "The first canned nama genshu, launched in 1972. Freshly pressed, unpasteurized sake that's rich, sweet and strong."], ["전통 키모토 방식만 고집하는 키모토의 명가. 깊은 감칠맛과 숙성감으로 데워 마셔도 훌륭하다.", "A kimoto specialist that sticks to the traditional method. Deep umami and maturity — excellent warmed, too."], ["시즈오카 긴죠의 대표 주자. 바나나·멜론 같은 우아한 향과 맑은 맛으로 고급 스시집에서 사랑받는다.", "The leading Shizuoka ginjo. Elegant banana and melon aromas and a clear taste make it a favorite at high-end sushi bars."], ["500년 넘는 역사를 내세우는 나다(灘)의 오래된 브랜드. 숙성 원주를 블렌딩한 진하고 감칠맛 있는 전통 스타일.", "A long-established Nada brand with over 500 years of history. A rich, savory traditional style blended with aged sake."], ["1824년 스페이사이드 최초의 합법 증류소 중 하나. 꽃·과일 향의 부드러운 스타일로 세계 판매 최상위 싱글 몰트.", "Founded in 1824 as one of Speyside's first licensed distilleries. A smooth, floral and fruity style and one of the best-selling single malts."], ["스코틀랜드에서 가장 키가 큰 단식 증류기로 만든 섬세하고 부드러운 몰트. 버번 캐스크 숙성의 정석.", "A delicate, smooth malt from the tallest stills in Scotland — the benchmark for bourbon-cask aging."], ["셰리 시즈닝 아메리칸·유러피언 오크를 함께 써 셰리 오크보다 가볍고 달콤한 맥캘란.", "A lighter, sweeter Macallan than Sherry Oak, using both sherry-seasoned American and European oak."], ["셰리 오크 숙성 맥캘란의 상징적 숙성 표기 제품. 수집·선물 수요가 높아 가격이 매년 오르는 편.", "The age-statement icon of sherry-oak Macallan. Strong demand from collectors and gift buyers pushes its price up year after year."], ["버번 캐스크 숙성 후 셰리 캐스크로 옮겨 피니시하는 '캐스크 피니시'의 원조 격. 꿀처럼 부드러운 맛으로 한국에서 특히 인기.", "Arguably the original cask finish: aged in bourbon casks, then finished in sherry casks. Honeyed and smooth, it's especially popular in Korea."], ["캐리비안 럼을 담았던 캐스크에서 피니시해 열대과일·토피 풍미를 더한 발베니.", "A Balvenie finished in casks that once held Caribbean rum, adding tropical fruit and toffee."], ["솔레라 통(Solera Vat)에서 원액을 섞어 숙성하는 독특한 방식. 꿀·과일의 풍성함.", "Aged using a unique Solera Vat that marries the whiskies. Generous honey and fruit."], ["올로로소 셰리와 버번 캐스크 원액을 매링한 숙성 글렌피딕. 구운 사과와 오크의 깊이.", "An aged Glenfiddich marrying Oloroso sherry and bourbon casks. Baked apple and oaky depth."], ["스카이섬 바닷가 증류소의 몰트. 후추 같은 스파이스와 바다 내음, 은은한 피트 스모크가 특징.", "A malt from a seaside distillery on the Isle of Skye, with peppery spice, sea air and gentle peat smoke."], ["냉각여과하지 않은 강렬한 피트 위스키. 스모크 뒤에 숨은 레몬·바닐라의 단맛이 매력.", "A bold, non-chill-filtered peated whisky. Lemon and vanilla sweetness hide behind the smoke."], ["아일라에서 가장 오래된 증류소 중 하나. 피트 스모크와 꿀·시트러스가 균형 잡힌 중간 강도의 아일라 몰트.", "One of Islay's oldest distilleries — a medium-peated Islay malt balancing smoke with honey and citrus."], ["오크니 섬의 헤더 피트로 만들어 꿀과 은은한 스모크가 어우러지는 '올라운더' 몰트.", "An all-rounder malt made with Orkney heather peat, blending honey and gentle smoke."], ["페드로 히메네스·올로로소 셰리 캐스크에서 숙성한 셰리 폭탄 스타일. 진한 건과일 풍미.", "A \"sherry bomb\" aged in Pedro Ximénez and Oloroso casks. Rich dried-fruit flavor."], ["올로로소 셰리 캐스크 원액을 물 타지 않고 병입한 배치 한정 제품. 셰리 팬들의 필수 코스.", "A batch-limited, cask-strength release bottled straight from Oloroso sherry casks. A must for sherry lovers."], ["수사슴 엠블럼으로 유명한 하이랜드 몰트. 오렌지·초콜릿 풍미의 진한 스타일.", "A Highland malt famous for its stag emblem. A rich style with orange and chocolate notes."], ["몰팅부터 병입까지 증류소에서 모두 하는 드문 곳. 오일리하고 짭조름한 개성으로 마니아층이 두터워 품귀.", "A rare distillery that does everything from malting to bottling on site. Oily and salty, with a devoted following — often sold out."], ["한국 명절 선물 위스키의 대명사. 스카파·글렌버기·밀튼더프 등 원액의 부드럽고 균형 잡힌 블렌드.", "Korea's quintessential holiday-gift whisky. A smooth, balanced blend built on malts like Scapa, Glenburgie and Miltonduff."], ["30년 이상 숙성 원액만 블렌딩한 발렌타인의 최상위 상시 라인. 귀한 선물용으로 상징적인 위스키.", "Ballantine's top permanent expression, blended only from whiskies aged 30+ years — an iconic prestige gift."], ["세계에서 가장 많이 팔리는 12년 블렌디드 중 하나. 스모키함과 달콤함의 균형이 기준점이 되는 위스키.", "One of the world's best-selling 12-year-old blends, the benchmark for balancing smoke and sweetness."], ["스트라스아일라 몰트를 핵심으로 한 부드럽고 달콤한 블렌디드. 한국 유흥 시장의 상징적 위스키.", "A smooth, sweet blend built around Strathisla malt — the iconic whisky of Korea's nightlife scene."], ["1953년 엘리자베스 2세 대관식을 기념해 탄생. 21발 예포에서 이름을 딴 21년 이상 블렌드로, 도자기 병이 상징.", "Created for Queen Elizabeth II's coronation in 1953. A 21-year-old blend named after the 21-gun salute, famous for its ceramic bottle."], ["그레인 없이 스페이사이드 몰트들만 블렌딩한 위스키. 몰트 작업자의 직업병에서 이름을 따왔고 하이볼·칵테일용으로 인기.", "A blended malt made only from Speyside malts, with no grain whisky. Named for a maltman's occupational injury and popular in highballs and cocktails."], ["24면 커팅 병으로 유명한 히비키의 숙성연수 미표기 제품. 꽃·꿀 향의 섬세한 블렌드.", "Hibiki's no-age-statement blend, famous for its 24-faceted bottle. A delicate blend with floral and honey notes."], ["1937년 출시된 일본 하이볼 문화의 주역. 거북 등껍질 무늬 병이 상징이며 이자카야 '가쿠 하이볼'로 유명.", "Launched in 1937 and the star of Japan's highball culture. Its tortoiseshell-patterned bottle is famous for the izakaya \"Kaku highball.\""], ["남알프스 숲속 증류소에서 만드는 '숲의 위스키'. 풋사과·민트와 은은한 스모크의 청량한 스타일.", "\"Forest whisky\" from a distillery in the woods of the Southern Alps. Fresh green apple, mint and gentle smoke."], ["창업자 다케쓰루 마사타카가 세운 니카의 첫 증류소. 지금도 석탄 직화 증류를 고수해 묵직하고 스모키하다.", "Nikka's first distillery, built by founder Masataka Taketsuru. Still direct-fired with coal for a heavy, smoky style."], ["세계에서 가장 많이 팔리는 미국 위스키. 사탕단풍나무 숯으로 원액을 한 방울씩 걸러내는 '링컨 카운티 공정'이 특징.", "The world's best-selling American whiskey, filtered drop by drop through sugar maple charcoal (the \"Lincoln County Process\")."], ["세계 판매 1위권의 버번. 가볍고 달콤해 하이볼 베이스로 가장 많이 쓰인다.", "One of the world's best-selling bourbons. Light and sweet, it's the most common highball base."], ["빨간 밀랍 봉인을 손으로 입히는 것으로 유명. 라이 대신 겨울밀을 써 부드럽고 달콤한 '휘티드 버번'의 대표.", "Famous for its hand-dipped red wax seal. Uses winter wheat instead of rye — the classic smooth, sweet \"wheated bourbon.\""], ["101프루프(50.5%) 고도수와 높은 라이 비율로 힘 있고 스파이시한 버번. 가성비 칵테일 베이스로 바텐더들이 애용.", "A 101-proof (50.5%) high-rye bourbon that's bold and spicy — a bartender favorite as a value cocktail base."], ["구리 단식 증류기와 연속식 원액을 섞어 만드는 프리미엄 버번. 켄터키 더비 공식 버번.", "A premium bourbon combining copper pot-still and column-still whiskey. The official bourbon of the Kentucky Derby."], ["1984년 세계 최초로 출시된 싱글 배럴 버번. 경주마 마개 8종을 모으는 재미로도 유명하며 품귀가 잦다.", "The world's first single-barrel bourbon (1984). Fans collect its eight racehorse stoppers, and it often sells out."], ["세계에서 가장 많이 팔리는 아이리시 위스키. 3회 증류로 매우 부드럽다.", "The world's best-selling Irish whiskey. Triple-distilled for exceptional smoothness."], ["세계에서 가장 많이 팔리는 꼬냑. 칵테일·하이볼 베이스로 널리 쓰이는 생기 있는 스타일.", "The world's best-selling cognac — a lively style widely used in cocktails and highballs."], ["헤네시 저장고의 희귀 고숙성 원액으로 블렌딩한 최고급 라인. XO보다 섬세하고 우아한 스타일.", "Hennessy's top line, blended from rare, long-aged eaux-de-vie in its cellars. More delicate and elegant than XO."], ["그랑드·쁘띠 샹파뉴 원액만 쓰는 핀 샹파뉴 VSOP의 대표. 바닐라·살구의 부드러운 맛.", "The benchmark Fine Champagne VSOP, using only Grande and Petite Champagne eaux-de-vie. Soft vanilla and apricot."], ["1738년 루이 15세가 레미 마르땡에 포도밭 확장을 허락한 것을 기념한 제품. 토스트한 오크 풍미가 진하다.", "Commemorates Louis XV allowing Rémy Martin to expand its vineyards in 1738. Rich toasted-oak flavor."], ["1715년 설립된 가장 오래된 꼬냑 하우스 중 하나. 레드와인 캐스크 피니시 등으로 과실미를 강조한다.", "One of the oldest cognac houses, founded in 1715. Emphasizes fruit with finishes such as red wine casks."], ["아치형 병이 특징인 마르텔 XO. 그랑드 샹파뉴의 구조감과 보르드리의 꽃·견과 향이 어우러진다.", "Martell XO in its distinctive arched bottle, combining Grande Champagne structure with Borderies' floral and nutty notes."], ["'나폴레옹의 꼬냑'으로 홍보되는 하우스. 크렘 브륄레·꽃 향의 부드러운 XO.", "The house marketed as \"the cognac of Napoleon.\" A smooth XO with crème brûlée and floral notes."], ["5대째 가족이 운영하는 꼬냑 하우스. 보르드리 원액 비중이 높아 제비꽃 같은 꽃향이 두드러진다. 면세점 인기 제품.", "A fifth-generation family cognac house. A high share of Borderies gives it pronounced violet-like florals — a duty-free favorite."], ["공자 가문의 술이라는 이름의 산둥 백주. 비교적 낮은 도수와 부드러운 맛으로 한국 중식당의 스테디셀러.", "A Shandong baijiu whose name refers to the family of Confucius. Relatively low proof and smooth — a staple at Korean-Chinese restaurants."], ["원·명대 양조장 유적 '수정가 주방(水井街酒坊)'에서 이름을 딴 고급 백주. 디아지오가 인수해 해외 유통이 활발하다.", "A premium baijiu named after the Shuijingjie Distillery ruins from the Yuan and Ming dynasties. Owned by Diageo, it's widely distributed overseas."], ["당나라 궁중 술 '검남소춘'의 전통을 잇는다고 알려진 쓰촨 명주. 1979년 전국평주회 명주 선정.", "A Sichuan famous liquor said to carry on the tradition of \"Jiannan Shaochun,\" a Tang-dynasty court liquor. Named a famous liquor in 1979."], ["분주(汾酒)에 대나무 잎과 10여 가지 약재를 우려 만든 연둣빛 술. 은은한 단맛과 약초향.", "A pale green liquor made by steeping bamboo leaves and a dozen herbs in Fenjiu. Gentle sweetness and herbal notes."], ["한국 중식당·마라탕집에서 가장 흔히 보는 고량주. 34도의 비교적 낮은 도수와 달콤한 과일향으로 젊은 층에 인기.", "The gaoliang you'll see most at Korean-Chinese and malatang restaurants. A relatively low 34% and sweet, fruity aroma make it popular with younger drinkers."], ["베이징 서민의 술. 두 번째 솥에서 받은 가장 좋은 원액이라는 이름의 뜻처럼 맑고 강렬하다. 작은 병이 상징.", "Beijing's everyday liquor. As its name (\"second pot head\") suggests — the best spirit from the second distillation — it's clear and fiery. Famous for its small bottles."], ["1952년 최초 4대 명주 중 하나. 청향과 농향의 중간인 독자적 '봉향형'으로, 버드나무 바구니 용기 숙성이 특징.", "One of the first four famous liquors of 1952. Its own \"feng-aroma\" style sits between light and strong aroma, and it's aged in willow-basket vessels."], ["마오타이와 강 하나를 사이에 둔 지역의 장향형 백주. 천연 동굴 숙성으로 유명하며 중국명주로 선정되었다.", "A sauce-aroma baijiu from just across the river from Moutai, famous for natural-cave aging and named a Famous Chinese Liquor."], ["조조의 고향 보저우에서 만드는 명주. 1963년 제2회 전국평주회 명주 선정. '연분(年份)' 라인이 유명.", "A famous liquor from Bozhou, hometown of Cao Cao. Named a famous liquor at the second National Liquor Competition in 1963; known for its \"vintage\" line."], ["키안티 클라시코 중심지 판차노의 폰토디가 만드는 대표 와인. 키안티 클라시코 DOCG 규정 밖(IGT)에서 산지오베제 100%로 빚는 '슈퍼 투스칸' 계열로, 단일 포도밭의 농축된 과실, 단단한 구조와 긴 숙성력으로 이탈리아 최상급 산지오베제로 꼽힌다.", "The flagship of Fontodi in Panzano, the heart of Chianti Classico. A 100% Sangiovese \"Super Tuscan\" made outside the DOCG rules (IGT) — concentrated single-vineyard fruit, firm structure and long aging potential make it one of Italy's top Sangioveses."], ["나파 밸리 오크빌 동쪽 텐치 빈야드의 대표 레드. 블랙베리·카시스 같은 진한 과실 향과 탄탄한 구조감이 특징인 오크빌 까베르네.", "The signature red from Tench Vineyard on the east side of Oakville, Napa Valley. An Oakville Cabernet with rich blackberry and cassis and firm structure."], ["텐치 빈야드의 세컨드 성격 까베르네. 같은 오크빌 포도로 만들어 더 일찍 마시기 좋은 스타일.", "Tench Vineyard's second-label-style Cabernet. Made from the same Oakville fruit in an earlier-drinking style."], ["오크빌에서 드물게 소량 생산되는 소비뇽 블랑. 리치·흰 복숭아 향에 오크 숙성에서 오는 부드러운 질감이 어우러진다.", "A rare, small-production Oakville Sauvignon Blanc. Lychee and white peach meet a soft texture from oak aging."], ["다나 에스테이트의 싱글 빈야드 까베르네 중 하나. 캘리스토가 산기슭 로터스 포도밭의 개성을 담은 플래그십급 레드.", "One of Dana Estates' single-vineyard Cabernets — a flagship-level red expressing Lotus Vineyard in the foothills near Calistoga."], ["러더퍼드 헬름스 포도밭의 싱글 빈야드 까베르네. 러더퍼드 특유의 흙내음(러더퍼드 더스트)과 단단한 탄닌.", "A single-vineyard Cabernet from Helms Vineyard in Rutherford, with the region's signature earthiness (\"Rutherford dust\") and firm tannins."], ["하웰 마운틴 고지대 허쉬 포도밭의 싱글 빈야드 까베르네. 산지 와인다운 농축감과 긴 숙성력.", "A single-vineyard Cabernet from Hershey Vineyard high on Howell Mountain, with mountain-grown concentration and long aging potential."], ["다나 에스테이트의 블렌드 레드. 여러 포도밭의 까베르네를 섞어 싱글 빈야드보다 일찍 즐기기 좋다.", "Dana Estates' blended red. Cabernet from several vineyards makes it more approachable young than the single-vineyard wines."], ["다나 에스테이트의 바소 라인 레드. 나파 까베르네의 진한 과실을 비교적 부담 없는 가격에 담은 엔트리.", "The red from Dana Estates' Vaso line — an entry point to rich Napa Cabernet at a more accessible price."], ["허쉬 포도밭의 소비뇽 블랑. 고지대 포도의 또렷한 산도와 농축된 과실.", "Sauvignon Blanc from Hershey Vineyard, with mountain-grown acidity and concentrated fruit."], ["바소 라인의 소비뇽 블랑. 상큼한 시트러스와 열대 과일 향의 데일리 나파 화이트.", "The Vaso line's Sauvignon Blanc — an everyday Napa white with zesty citrus and tropical fruit."], ["피에몬테 바롤로의 명가 G.D. 바이라가 네비올로 100%로 빚는 바롤로. 장미·체리와 타르 향, 단단한 탄닌과 산도로 숙성 잠재력이 높다.", "Barolo from the renowned Piedmont producer G.D. Vajra, 100% Nebbiolo. Rose, cherry and tar with firm tannins and acidity for long aging."], ["시칠리아 돈나푸가타의 데일리 레드. 토착 네로 다볼라에 메를로·까베르네를 섞어 과실이 풍성하고 부드럽다.", "Donnafugata's everyday Sicilian red. Native Nero d'Avola blended with Merlot and Cabernet — generous fruit and soft texture."], ["화가 산드로 키아가 소유한 몬탈치노의 와이너리 로미토리오의 브루넬로. 산지오베제 100%이며 라벨에 키아의 작품이 쓰인다.", "Brunello from Romitorio, the Montalcino winery owned by painter Sandro Chia. 100% Sangiovese, with Chia's artwork on the label."], ["소노마 코스트의 서늘한 기후에서 자란 피노 누아. 키슬러 특유의 정교한 과실과 산도가 특징.", "Pinot Noir from the cool Sonoma Coast, with Kistler's trademark precise fruit and acidity."], ["코트 드 뉘 고지대의 피노 누아. 붉은 과실과 신선한 산도가 살아 있는 모노폴 포도밭 와인.", "A high-elevation Côte de Nuits Pinot Noir from a monopole vineyard, with lively red fruit and fresh acidity."], ["샹볼 뮈지니 오래된 포도나무(비에이 비뉴)에서 얻는 섬세하고 우아한 피노 누아.", "A delicate, elegant Pinot Noir from old vines (vieilles vignes) in Chambolle-Musigny."], ["섬세한 꽃향과 붉은 과실이 특징인 샹볼 뮈지니 빌라주 와인.", "A Chambolle-Musigny village wine with delicate floral aromas and red fruit."], ["본 로마네 빌라주. 붉은 과실과 향신료, 실키한 질감의 피노 누아.", "A Vosne-Romanée village wine — Pinot Noir with red fruit, spice and a silky texture."], ["본 로마네의 샹 페르드릭스 구획에서 만든 피노 누아. 진한 과실과 향신료 풍미.", "Pinot Noir from the Champs Perdrix parcel in Vosne-Romanée, with rich fruit and spice."], ["쥐브레 샹베르탱 프리미에 크뤼 레 코르보. 검붉은 과실과 단단한 구조가 어우러진 피노 누아.", "Gevrey-Chambertin Premier Cru Les Corbeaux — Pinot Noir with dark red fruit and firm structure."], ["생토뱅 프리미에 크뤼 레 콩브. 부르고뉴 1er Cru를 합리적인 가격에 만날 수 있는 와인.", "Saint-Aubin Premier Cru Les Combes — a Burgundy 1er Cru at a reasonable price."], ["코르통 언덕과 이웃한 페르낭 베르줄레스 1er Cru 앙 카라되의 피노 누아. 붉은 과실과 흙내음, 단단한 구조.", "Pinot Noir from Pernand-Vergelesses 1er Cru En Caradeux, next to the hill of Corton. Red fruit, earthiness and firm structure."], ["아마로네로 유명한 달 포르노 로마노의 발폴리첼라 수페리오레. 농축된 과실과 깊이 있는 구조.", "Valpolicella Superiore from Dal Forno Romano, famous for Amarone. Concentrated fruit and deep structure."], ["바르바레스코 협동조합이 단일 포도밭 아실리에서 만드는 리제르바. 네비올로의 장미·타르 향과 견고한 탄닌.", "A single-vineyard Riserva from Asili by the Produttori del Barbaresco cooperative. Nebbiolo's rose and tar with firm tannins."], ["미국인 네고시앙 알렉스 감발이 만드는 본 로마네 빌라주. 우아한 붉은 과실과 부드러운 탄닌.", "A Vosne-Romanée village wine from American négociant Alex Gambal. Elegant red fruit and soft tannins."], ["소노마 샤르도네의 대표 생산자 오베르가 러시안 리버 밸리 포도로 만든 샤르도네. 풍성한 질감과 긴 여운.", "Chardonnay from Russian River Valley fruit by Aubert, a leading Sonoma Chardonnay producer. Generous texture and a long finish."], ["서늘한 소노마 코스트 포도로 빚은 오베르의 샤르도네. 또렷한 산도와 농축된 과실.", "Aubert's Chardonnay from the cool Sonoma Coast, with vivid acidity and concentrated fruit."], ["나파의 컬트 화이트로 꼽히는 콩스가드 샤르도네. 자연 효모 발효와 오크 숙성으로 깊고 풍부한 스타일.", "Kongsgaard Chardonnay, considered a Napa cult white. Native-yeast fermentation and oak aging give it a deep, rich style."], ["퓔리니 몽라셰 빌라주. 레몬·흰 꽃의 향과 광물감, 단단한 산도의 샤르도네.", "A Puligny-Montrachet village Chardonnay with lemon and white flowers, minerality and firm acidity."], ["바롱 필립 드 로칠드의 소테른. 꿀·살구·귤 껍질 향의 달콤한 귀부 와인. 하프 보틀(375ml)로 많이 유통된다.", "Baron Philippe de Rothschild's Sauternes — a sweet botrytized wine with honey, apricot and tangerine peel. Often sold in half bottles (375 ml)."], ["카르스트 지방 토착 품종 비토브스카로 빚는 오렌지(스킨 컨택트) 화이트. 단단한 미네랄감과 은은한 탄닌.", "An orange (skin-contact) white from Vitovska, a native grape of the Karst. Firm minerality and subtle tannins."], ["피페르 하이직 계열의 프레스티지 빈티지 샴페인 '레어'. 샤르도네 중심의 섬세함과 화려한 장식 보틀이 특징.", "\"Rare,\" the prestige vintage Champagne from the Piper-Heidsieck family. Chardonnay-led finesse in an ornate, decorated bottle."], ["에페르네의 베르트랑 세네쿠르가 만드는 샴페인. 구리빛 철망 케이지 보틀로 유명하다.", "Champagne from Bertrand Senécourt in Épernay, famous for its copper-colored wire cage."], ["자크송의 번호 시리즈 퀴베. 베이스 빈티지 위에 리저브 와인을 더한 엑스트라 브뤼 스타일로 도자주(당 첨가)를 최소화했다.", "A numbered cuvée from Jacquesson. Reserve wines added to a base vintage, made in an Extra Brut style with minimal dosage."], ["마뢰이 쉬르 아이의 재배농 샴페인 에브라르의 스페셜 클럽 퀴베. 샹파뉴 재배농 조합 '스페셜 클럽'의 엄선 빈티지 샴페인.", "The Special Club cuvée from grower Champagne house Hébrart in Mareuil-sur-Aÿ — a top vintage selected by the \"Special Club\" growers' association."], ["얼린 포도로 만드는 독일 아이스바인. 농축된 단맛과 산미의 균형이 특징이며 하프 보틀(375ml)로 흔히 유통된다.", "A German Eiswein made from frozen grapes, prized for its balance of concentrated sweetness and acidity. Commonly sold in half bottles (375 ml)."], ["마코네의 푸이 퓌세. 잘 익은 과실과 신선한 산도가 어우러지는 샤르도네.", "Pouilly-Fuissé from the Mâconnais — Chardonnay with ripe fruit and fresh acidity."], ["뫼르소의 피에르 지라르댕이 만드는 부르고뉴 샤르도네. 이름 그대로 석회질(칼케르) 토양의 광물감을 살린 스타일.", "A Bourgogne Chardonnay from Pierre Girardin of Meursault. As the name suggests, it highlights the minerality of limestone (calcaire) soils."], ["농약을 쓰지 않은 쌀 전량으로 빚어 2015년부터 숙성한 사케. 라벨만으로 양조장을 특정하지 못해 생산자 정보는 직접 확인이 필요하다.", "Sake brewed entirely from pesticide-free rice and aged since 2015. The label alone doesn't identify the brewery, so check producer details directly."], ["피에몬테 명가 비에티의 모스카토 다스티. 복숭아·아카시아 향의 가볍고 달콤한 약발포 와인으로 도수가 낮다.", "Moscato d'Asti from the renowned Piedmont producer Vietti. A light, sweet, gently sparkling wine with peach and acacia aromas and low alcohol."], ["카탈루냐 페네데스의 로제 까바(빈티지). 붉은 베리 향과 섬세한 기포가 특징이다.", "A vintage rosé Cava from Penedès, Catalonia, with red berry aromas and fine bubbles."], ["베네토의 명가 토마시가 만드는 가벼운 화이트. 신선한 과일 향의 데일리 와인.", "A light white from Tommasi, the noted Veneto producer. An everyday wine with fresh fruit aromas."], ["리스본 트램 그림 라벨로 유명한 포르타 6의 스파클링. 가볍고 상큼한 데일리 버블.", "Sparkling wine from Porta 6, famous for its Lisbon tram label. Light, crisp everyday bubbles."], ["보데가스 밀레니움의 스페인 화이트 리미티드 에디션. 이름 그대로 부드럽고 달콤한 스타일로 보인다.", "A limited-edition Spanish white from Bodegas Milenium. As the name suggests, it appears to be a soft, sweet style."], ["전통 방식(메토도 트라디시오날)으로 만든 까바 브뤼. 깔끔한 산도와 가벼운 바디.", "Cava Brut made by the traditional method (método tradicional). Clean acidity and a light body."], ["로마 인근 DOC 화이트. 토착 말바시아 계열 품종의 향긋하고 산뜻한 맛.", "A white DOC from near Rome. Fragrant, fresh flavors from native Malvasia-family grapes."], ["효고 니시노미야 다쓰우마 혼케(하쿠시카)의 준마이 다이긴조 '센넨주'. 화려한 향과 깔끔한 끝맛의 고급 사케.", "\"Sennenju,\" a junmai daiginjo from Tatsuuma-Honke (Hakushika) in Nishinomiya, Hyogo. A premium sake with showy aromas and a clean finish."], ["1588년부터 이어 온 포트 하우스 크로프트의 10년 숙성 토니 포트. 오크통에서 숙성되어 견과·버터스카치·말린 과일 향이 난다.", "A 10-year-old tawny port from Croft, a port house dating to 1588. Aged in oak, with nut, butterscotch and dried-fruit aromas."], ["샤또 발랑드로가 베토벤 교향곡 3번 '에로이카'를 라벨에 담은 스페셜 에디션(베토벤 탄생 250주년·GS25 30주년 헌정). 생테밀리옹 그랑 크뤼 AOC.", "A special edition from Château Valandraud featuring Beethoven's Symphony No. 3 \"Eroica\" on the label (honoring Beethoven's 250th birthday and GS25's 30th anniversary). Saint-Émilion Grand Cru AOC."], ["알타미라 지역 니카시아 포도밭의 싱글 빈야드 말벡. 고도가 높은 우코 밸리의 진한 과실과 단단한 구조.", "A single-vineyard Malbec from the Nicasia vineyard in Altamira. Rich fruit and firm structure from the high-altitude Uco Valley."], ["카차포알 밸리의 빅(VIK) 와이너리가 만드는 블렌드 레드. '가장 아름다운'이라는 이름의 세컨드 와인 성격.", "A blended red from VIK in the Cachapoal Valley. Named \"the most beautiful,\" it plays a second-wine role."], ["80년 넘은 포도나무 한 구획에서 얻은 보나르다. 프랑스 오크 소형 통에서 18개월 숙성했다고 라벨에 적혀 있다.", "Bonarda from a single block of vines over 80 years old. The label says it was aged 18 months in small French oak barrels."], ["라벨에 'Red Wine'이라고만 표기된 캘리포니아 레드 블렌드. 포도 품종과 생산자는 확인이 필요하다.", "A California red blend labeled simply \"Red Wine.\" Grapes and producer need to be confirmed."], ["1763년 설립, 스코틀랜드에서 가장 오래된 현역 증류소 글렌터렛의 12년. 말린 과일·생강·시나몬·바닐라의 풍미(2024 릴리즈).", "The 12-year-old from Glenturret, founded in 1763 and Scotland's oldest working distillery. Dried fruit, ginger, cinnamon and vanilla (2024 release)."], ["1899년 창업 산토리의 블렌디드 위스키 '로열'. 풍성하고 부드러운 향과 선명한 여운.", "\"Royal,\" a blended whisky from Suntory (founded 1899). Rich, smooth aromas and a crisp finish."], ["양허의 '몽지람(梦之蓝)' 라인 가운데 상위 등급인 M9. '부드러움(绵柔)'을 내세운 장쑤 면유형 백주로 꿀·과일 향과 둥근 단맛, 깔끔한 여운이 특징이다.", "M9, a top tier of Yanghe's \"Dream Blue\" line. A Jiangsu mianrou-style baijiu known for its softness — honey and fruit aromas, round sweetness and a clean finish."], ["전통 위스키 캐스크와 셰리 캐스크 두 가지 오크에서 숙성한 발베니 18년. 꿀·말린 과일·셰리의 부드럽고 풍성한 풍미.", "Balvenie 18, aged in traditional whisky casks and sherry casks. Smooth, generous honey, dried fruit and sherry."], ["빈티지별 블렌딩 비율이 달라짐(위는 최근 빈티지 대표값).", "Blend ratios vary by vintage (shown above: a recent vintage)."], ["빈티지에 따라 카베르네 소비뇽 비중 75~95%.", "Cabernet Sauvignon is 75–95% depending on the vintage."], ["빈티지별로 Cabernet Franc, Petit Verdot 소량이 들어가기도 함.", "Some vintages include small amounts of Cabernet Franc and Petit Verdot."], ["카베르네 소비뇽 비중은 빈티지별 0~10% 내외.", "Cabernet Sauvignon is around 0–10% depending on the vintage."], ["빈티지별로 대략 50:50 내외.", "Roughly 50:50, depending on the vintage."], ["정미보합(精米歩合) 23% — 숫자가 낮을수록 쌀을 많이 깎은 것.", "Polishing ratio 23% — the lower the number, the more of the rice is milled away."], ["사용 쌀 품종 세부는 비공개인 경우가 많음.", "Details of the rice varieties are often not disclosed."], ["6호 효모 사용, 키모토(生酛) 방식, 저알코올 원주.", "No. 6 yeast, kimoto method, low-alcohol genshu."], ["코지미 정미보합 50%, 카케마이 33%.", "Koji rice polished to 50%, kake rice to 33%."], ["'657' = 정미보합 65% + 7호 효모.", "\"657\" = 65% polishing ratio + No. 7 yeast."], ["캐스크: 아메리칸 오크, 셰리, 미즈나라.", "Casks: American oak, sherry, Mizunara."], ["몰트:그레인 비율은 비공개(추정치).", "Malt-to-grain ratio not disclosed (estimate)."], ["100% 셰리 시즈닝 유러피언/아메리칸 오크 캐스크.", "100% sherry-seasoned European/American oak casks."], ["비율 비공개(추정치).", "Ratio not disclosed (estimate)."], ["매시빌 #1 (라이 10% 미만 추정, 정확한 비율 비공개).", "Mash bill #1 (estimated under 10% rye; exact ratio not disclosed)."], ["STR(Shaved-Toasted-Recharred) 와인 바리크 숙성.", "Aged in STR (shaved, toasted, re-charred) wine barriques."], ["크뤼: Grande·Petite Champagne, Borderies, Fins Bois. XO = 최소 10년 숙성 원액(2018 규정).", "Crus: Grande & Petite Champagne, Borderies, Fins Bois. XO = eaux-de-vie aged at least 10 years (2018 rule)."], ["VSOP = 최소 4년 숙성 원액.", "VSOP = eaux-de-vie aged at least 4 years."], ["Borderies 비중이 높은 블렌드.", "A blend with a high share of Borderies."], ["'12987' 공법: 1년 주기, 2번 투료, 9번 증자, 8번 발효, 7번 취주.", "The \"12987\" method: a 1-year cycle, 2 grain additions, 9 steamings, 8 fermentations, 7 distillations."], ["땅에 묻은 항아리(地缸)에서 발효.", "Fermented in clay jars buried in the ground."], ["원료 배합 비공개(추정치).", "Grain mix not disclosed (estimate)."], ["빈티지별 비율 상이.", "Ratios vary by vintage."], ["비율은 빈티지별 상이(추정치).", "Ratios vary by vintage (estimate)."], ["빈티지별로 Cabernet Sauvignon 소량 포함.", "Some vintages include a small amount of Cabernet Sauvignon."], ["비율 추정치.", "Ratio is an estimate."], ["에디션별 비율 상이.", "Ratios vary by edition."], ["블렌딩 비율 비공개(추정).", "Blend ratio not disclosed (estimate)."], ["협회 7호 효모 발상지.", "Birthplace of Association No. 7 yeast."], ["캐스크: 아메리칸·유러피언 오크.", "Casks: American and European oak."], ["엑스-버번 아메리칸 오크 캐스크.", "Ex-bourbon American oak casks."], ["셰리 시즈닝 아메리칸 + 유러피언 오크.", "Sherry-seasoned American + European oak."], ["100% 셰리 시즈닝 오크.", "100% sherry-seasoned oak."], ["엑스-버번 → 올로로소 셰리 캐스크 피니시.", "Ex-bourbon → finished in Oloroso sherry casks."], ["럼 캐스크 피니시.", "Rum cask finish."], ["셰리·버번·신품 오크 → 솔레라 배트.", "Sherry, bourbon and new oak → Solera Vat."], ["PX + 올로로소 셰리 캐스크.", "PX + Oloroso sherry casks."], ["올로로소 셰리 버트 숙성, 배치마다 도수 상이.", "Aged in Oloroso sherry butts; ABV varies by batch."], ["버번 → 올로로소 셰리 피니시.", "Bourbon → Oloroso sherry finish."], ["비율 비공개(추정).", "Ratio not disclosed (estimate)."], ["매시빌 추정치(비공개).", "Mash bill estimated (not disclosed)."], ["Buffalo Trace 매시빌 #2(하이 라이) — 비율 비공개(추정).", "Buffalo Trace Mash Bill #2 (high rye) — ratio not disclosed (estimate)."], ["VS = 최소 2년 숙성 원액.", "VS = eaux-de-vie aged at least 2 years."], ["Fine Champagne = Grande Champagne 50% 이상.", "Fine Champagne = at least 50% Grande Champagne."], ["원료 배합 추정치.", "Grain mix is an estimate."], ["오곡 배합(추정).", "Five-grain blend (estimate)."]].map(([ko, en]) => [ko, null, en]));
