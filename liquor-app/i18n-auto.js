/* 자동 설명(app.js autoDesc)의 외국어 문장 — "생산자의 산지산 종류 (도수)." 를 항목별로 번역해 새로 짓는다.
 * 형식: 한국어|日本語|English. R = 산지, S = 술 종류, P = 생산자. 여기 없는 말은 i18n-dict.js 에서 찾는다.
 * 프랑스어·이탈리아어·중국어는 그 언어 사전에 없으면 영어(중국어는 한자로만 된 일본어 표기)를 쓴다.
 * 확실하지 않은 표기는 넣지 않는다 — 모르는 말은 문장에서 뺀다.
 */
(() => {
  if (!window.I18N || window.I18N.lang === "ko") return;
  const R = `
시가|滋賀|Shiga
청주|清州|Cheongju
사쿠라|さくら|Sakura
산시(陝西)|陝西|Shaanxi
산시(山西)|山西|Shanxi
산시성 펑샹|陝西 鳳翔|Fengxiang, Shaanxi
태국|タイ|Thailand
베트남|ベトナム|Vietnam
라 리오하|ラ・リオハ|La Rioja
본 로마네|ヴォーヌ・ロマネ|Vosne-Romanée
샤토뇌프 뒤 파프|シャトーヌフ・デュ・パプ|Châteauneuf-du-Pape
샤또네프 뒤 파프|シャトーヌフ・デュ・パプ|Châteauneuf-du-Pape
핀 샹파뉴|フィーヌ・シャンパーニュ|Fine Champagne
코트 드 프로방스|コート・ド・プロヴァンス|Côtes de Provence
퓔리니 몽라셰|ピュリニー・モンラッシェ|Puligny-Montrachet
샤샤뉴 몽라셰|シャサーニュ・モンラッシェ|Chassagne-Montrachet
쥐브레 샹베르탱|ジュヴレ・シャンベルタン|Gevrey-Chambertin
주브레 샹베르탱|ジュヴレ・シャンベルタン|Gevrey-Chambertin
샹볼 뮈지니|シャンボール・ミュジニー|Chambolle-Musigny
페삭 레오냥|ペサック・レオニャン|Pessac-Léognan
푸이 퓌메|プイィ・フュメ|Pouilly-Fumé
남부 론|ローヌ南部|Southern Rhône
북부 론|ローヌ北部|Northern Rhône
론 남부|ローヌ南部|Southern Rhône
론 북부|ローヌ北部|Northern Rhône
론 노르|ローヌ北部|Northern Rhône
프랑스 북부|フランス北部|Northern France
북독일|北ドイツ|Northern Germany
하이랜드|ハイランド|Highlands
웨스트 하이랜드|西ハイランド|West Highlands
할리스코 하이랜드|ハリスコ高地|Jalisco Highlands
로우랜드|ローランド|Lowlands
로랜드|ローランド|Lowlands
아일랜즈|アイランズ|Islands
마르티니크|マルティニーク|Martinique
몰도바|モルドバ|Moldova
루마니아|ルーマニア|Romania
불가리아|ブルガリア|Bulgaria
가이아나|ガイアナ|Guyana
노르웨이|ノルウェー|Norway
우크라이나|ウクライナ|Ukraine
북마케도니아|北マケドニア|North Macedonia
트리니다드 토바고|トリニダード・トバゴ|Trinidad and Tobago
트리니다드|トリニダード|Trinidad
도미니카공화국|ドミニカ共和国|Dominican Republic
모로코|モロッコ|Morocco
니카라과|ニカラグア|Nicaragua
아이티|ハイチ|Haiti
콜롬비아|コロンビア|Colombia
미국령 버진아일랜드|米領ヴァージン諸島|U.S. Virgin Islands
영국령 버진아일랜드|英領ヴァージン諸島|British Virgin Islands
버진 아일랜드|ヴァージン諸島|Virgin Islands
버뮤다|バミューダ|Bermuda
파나마|パナマ|Panama
리투아니아|リトアニア|Lithuania
에스토니아|エストニア|Estonia
아이슬란드|アイスランド|Iceland
카자흐스탄|カザフスタン|Kazakhstan
코스타리카|コスタリカ|Costa Rica
케냐|ケニア|Kenya
나이지리아|ナイジェリア|Nigeria
이집트|エジプト|Egypt
말버러|マールボロ|Marlborough
호크스 베이|ホークス・ベイ|Hawke's Bay
혹스 베이|ホークス・ベイ|Hawke's Bay
김블렛 그래블스|ギムレット・グラヴェルズ|Gimblett Gravels
와이파라|ワイパラ|Waipara
와이라라파|ワイララパ|Wairarapa
넬슨|ネルソン|Nelson
와이헤케 섬|ワイヘケ島|Waiheke Island
와이헤케섬|ワイヘケ島|Waiheke Island
와이헤케|ワイヘケ島|Waiheke Island
마틴버러|マーティンボロ|Martinborough
오클랜드|オークランド|Auckland
쿠뮤|クメウ|Kumeu
쿠메우|クメウ|Kumeu
매타카나|マタカナ|Matakana
기스본|ギズボーン|Gisborne
기즈번|ギズボーン|Gisborne
노스랜드|ノースランド|Northland
노스 캔터베리|ノース・カンタベリー|North Canterbury
캔터베리|カンタベリー|Canterbury
와나카|ワナカ|Wanaka
와이타키|ワイタキ|Waitaki
와이카토|ワイカト|Waikato
더니든|ダニーデン|Dunedin
웰링턴|ウェリントン|Wellington
우코|ウコ|Uco
과티야이|グアルタジャリ|Gualtallary
구알타야리|グアルタジャリ|Gualtallary
구알탈라리|グアルタジャリ|Gualtallary
알타미라|アルタミラ|Altamira
아그렐로|アグレロ|Agrelo
엘 세피요|エル・セピージョ|El Cepillo
로스 차카예스|ロス・チャカジェス|Los Chacayes
루한 데 쿠요|ルハン・デ・クージョ|Luján de Cuyo
살타|サルタ|Salta
칼차키|カルチャキ|Calchaquí
산후안|サン・フアン|San Juan
산 라파엘|サン・ラファエル|San Rafael
파타고니아|パタゴニア|Patagonia
리오 네그로|リオ・ネグロ|Río Negro
카타마르카|カタマルカ|Catamarca
마울레|マウレ|Maule
쿠리코|クリコ|Curicó
산 안토니오|サン・アントニオ|San Antonio
콜차과|コルチャグア|Colchagua
로스 링게스|ロス・リンゲス|Los Lingues
마르치구에|マルチグエ|Marchigüe
라펠|ラペル|Rapel
리마리|リマリ|Limarí
엘키|エルキ|Elqui
카차포알|カチャポアル|Cachapoal
페우모|ペウモ|Peumo
레이다|レイダ|Leyda
이타타|イタタ|Itata
비오비오|ビオビオ|Bío Bío
아콩카과|アコンカグア|Aconcagua
코스타|コスタ|Costa
푸엔테 알토|プエンテ・アルト|Puente Alto
아타카마|アタカマ|Atacama
발디비아|バルディビア|Valdivia
카넬로네스|カネロネス|Canelones
말도나도|マルドナド|Maldonado
마르도나도|マルドナド|Maldonado
세라 가우샤|セラ・ガウーシャ|Serra Gaúcha
미나스제라이스|ミナスジェライス|Minas Gerais
이카|イカ|Ica
쿠스코|クスコ|Cusco
라 미니스|ラ・ミエル|La Miel
카르타헤나|カルタヘナ|Cartagena
케찰테낭고|ケツァルテナンゴ|Quetzaltenango
푸에르토 플라타|プエルト・プラタ|Puerto Plata
산토 도밍고|サントドミンゴ|Santo Domingo
포트오브스페인|ポートオブスペイン|Port of Spain
카타뇨|カターニョ|Cataño
트렐로니|トレローニー|Trelawny
킹스턴|キングストン|Kingston
데메라라|デメララ|Demerara
산타 크루스|サンタ・クルス|Santa Cruz
아바나|ハバナ|Havana
할리스코|ハリスコ|Jalisco
오악사카|オアハカ|Oaxaca
과나후아토|グアナフアト|Guanajuato
과달루페|グアダルーペ|Guadalupe
바하 칼리포르니아|バハ・カリフォルニア|Baja California
파라스|パラス|Parras
티후아나|ティフアナ|Tijuana
마가렛 리버|マーガレット・リヴァー|Margaret River
야라|ヤラ|Yarra
클레어|クレア|Clare
태즈메이니아|タスマニア|Tasmania
사우스 이스턴 오스트레일리아|南東オーストラリア|South Eastern Australia
사우스 오스트레일리아|南オーストラリア|South Australia
남호주|南オーストラリア|South Australia
웨스턴 오스트레일리아|西オーストラリア|Western Australia
서호주|西オーストラリア|Western Australia
모닝턴 페닌슐라|モーニントン半島|Mornington Peninsula
헌터|ハンター|Hunter
이든|イーデン|Eden
에덴|イーデン|Eden
애들레이드 힐스|アデレード・ヒルズ|Adelaide Hills
애들레이드 평원|アデレード平野|Adelaide Plains
애들레이드|アデレード|Adelaide
빅토리아|ヴィクトリア|Victoria
루더글렌|ラザグレン|Rutherglen
러더글렌|ラザグレン|Rutherglen
그레이트 서던|グレート・サザン|Great Southern
프랭클랜드 리버|フランクランド・リヴァー|Frankland River
캔버라 디스트릭트|キャンベラ|Canberra District
캔버라|キャンベラ|Canberra
킹|キング|King
마케도니아 레인지|マセドン・レーンジズ|Macedon Ranges
마세돈 레인지|マセドン・レーンジズ|Macedon Ranges
히스코트|ヒースコート|Heathcote
나가밤비 레이크스|ナガンビー・レイクス|Nagambie Lakes
빅토리아 피레네|ヴィクトリア ピレニーズ|Pyrenees, Victoria
퍼레니|ピレニーズ|Pyrenees
그램피언스|グランピアンズ|Grampians
랭혼 크릭|ラングホーン・クリーク|Langhorne Creek
리베리나|リヴェリーナ|Riverina
리버리나|リヴェリーナ|Riverina
리버랜드|リヴァーランド|Riverland
깁스랜드|ギップスランド|Gippsland
길스랜드|ギップスランド|Gippsland
벤디고|ベンディゴ|Bendigo
비치워스|ビーチワース|Beechworth
질롱|ジーロング|Geelong
선버리|サンベリー|Sunbury
글렌로완|グレンローワン|Glenrowan
뉴사우스웨일스|ニューサウスウェールズ|New South Wales
뉴 사우스 웨일즈|ニューサウスウェールズ|New South Wales
퀸즐랜드|クイーンズランド|Queensland
멜버른|メルボルン|Melbourne
시드니|シドニー|Sydney
오리건|オレゴン|Oregon
윌라메트|ウィラメット|Willamette
윌래밋|ウィラメット|Willamette
윌라멧|ウィラメット|Willamette
던디 힐스|ダンディー・ヒルズ|Dundee Hills
엄프콰|アンプクア|Umpqua
로그|ローグ|Rogue
월라월라|ワラワラ|Walla Walla
왈라 왈라|ワラワラ|Walla Walla
컬럼비아 리버 걸지|コロンビア川渓谷|Columbia Gorge
컬럼비아|コロンビア|Columbia
콜롬비아 밸리|コロンビア・ヴァレー|Columbia Valley
레드 마운틴|レッド・マウンテン|Red Mountain
호스 헤븐 힐스|ホース・ヘヴン・ヒルズ|Horse Heaven Hills
퓨젯 사운드|ピュージェット湾|Puget Sound
시애틀|シアトル|Seattle
캘리포니아 코스트|カリフォルニア沿岸|California Coast
센트럴 코스트|セントラル・コースト|Central Coast
노스 코스트|ノース・コースト|North Coast
소노마 코스트|ソノマ・コースト|Sonoma Coast
소노마 마운틴|ソノマ・マウンテン|Sonoma Mountain
파소 로블스|パソ・ロブレス|Paso Robles
파소 로블레스|パソ・ロブレス|Paso Robles
산타 바바라|サンタ・バーバラ|Santa Barbara
산타 리타 힐스|サンタ・リタ・ヒルズ|Sta. Rita Hills
산타 마리아|サンタ・マリア|Santa Maria
산타크루즈 마운틴스|サンタ・クルーズ・マウンテンズ|Santa Cruz Mountains
산타 크루즈 마운틴|サンタ・クルーズ・マウンテンズ|Santa Cruz Mountains
산타 크루즈|サンタ・クルーズ|Santa Cruz
산타 루시아 하이랜즈|サンタ・ルシア・ハイランズ|Santa Lucia Highlands
아로요 세코|アロヨ・セコ|Arroyo Seco
몬터레이|モントレー|Monterey
멘도시노|メンドシーノ|Mendocino
앤더슨|アンダーソン|Anderson
리버모어|リヴァモア|Livermore
카르네로스|カーネロス|Carneros
카네로스|カーネロス|Carneros
나파밸리|ナパ・ヴァレー|Napa Valley
스태그스 립|スタッグス・リープ|Stags Leap
스택스 립|スタッグス・リープ|Stags Leap
프리처드 힐|プリチャード・ヒル|Pritchard Hill
욘트빌|ヨントヴィル|Yountville
러더퍼드|ラザフォード|Rutherford
세인트 헬레나|セント・ヘレナ|St. Helena
캘리스토가|カリストガ|Calistoga
칼리스토가|カリストガ|Calistoga
하웰 마운틴|ハウエル・マウンテン|Howell Mountain
마운트 비더|マウント・ヴィーダー|Mount Veeder
스프링 마운틴|スプリング・マウンテン|Spring Mountain
다이아몬드 마운틴|ダイヤモンド・マウンテン|Diamond Mountain
오크 놀|オーク・ノール|Oak Knoll
러시안 리버|ロシアン・リヴァー|Russian River
알렉산더|アレキサンダー|Alexander
드라이 크릭|ドライ・クリーク|Dry Creek
나이츠|ナイツ|Knights
수이선|スイスン|Suisun
마운트 할란|マウント・ハーラン|Mount Harlan
마운트 할런|マウント・ハーラン|Mount Harlan
에드나|エドナ|Edna
벤투라|ヴェンチュラ|Ventura
시에라 풋힐스|シエラ・フットヒルズ|Sierra Foothills
아마도르|アマドール|Amador
버클리|バークレー|Berkeley
샌프란시스코|サンフランシスコ|San Francisco
뉴욕|ニューヨーク|New York
핑거 레이크스|フィンガー・レイクス|Finger Lakes
핑거 레이크|フィンガー・レイクス|Finger Lakes
브루클린|ブルックリン|Brooklyn
인디애나|インディアナ|Indiana
루이빌|ルイビル|Louisville
바즈타운|バーズタウン|Bardstown
로렌스버그|ローレンスバーグ|Lawrenceburg
툴라호마|タラホーマ|Tullahoma
내슈빌|ナッシュビル|Nashville
텍사스|テキサス|Texas
웨이코|ウェイコ|Waco
유타|ユタ|Utah
파크시티|パークシティ|Park City
콜로라도|コロラド|Colorado
덴버|デンバー|Denver
버몬트|バーモント|Vermont
펜실베이니아|ペンシルベニア|Pennsylvania
필라델피아|フィラデルフィア|Philadelphia
일리노이|イリノイ|Illinois
버지니아|バージニア|Virginia
웨스트버지니아|ウェストバージニア|West Virginia
미시간|ミシガン|Michigan
플로리다|フロリダ|Florida
뉴올리언스|ニューオーリンズ|New Orleans
델라웨어|デラウェア|Delaware
오하이오|オハイオ|Ohio
메인|メイン|Maine
뉴저지|ニュージャージー|New Jersey
위스콘신|ウィスコンシン|Wisconsin
보스턴|ボストン|Boston
아이오와|アイオワ|Iowa
매사추세츠|マサチューセッツ|Massachusetts
오카나간|オカナガン|Okanagan
브리티시컬럼비아|ブリティッシュコロンビア|British Columbia
나이아가라 페닌슐라|ナイアガラ半島|Niagara Peninsula
나이아가라|ナイアガラ|Niagara
온타리오|オンタリオ|Ontario
프린스 에드워드|プリンス・エドワード|Prince Edward
윈저|ウィンザー|Windsor
그림즈비|グリムズビー|Grimsby
매니토바|マニトバ|Manitoba
김리|ギムリ|Gimli
퀘벡|ケベック|Québec
뉴펀들랜드|ニューファンドランド|Newfoundland
뉴브런즈윅|ニューブランズウィック|New Brunswick
노바스코샤|ノバスコシア|Nova Scotia
웨스턴 케이프|西ケープ|Western Cape
워커 베이|ウォーカー・ベイ|Walker Bay
헤멜 엔 아르데|ヘメル・エン・アールデ|Hemel-en-Aarde
파를|パール|Paarl
페이를|パール|Paarl
콘스탄시아|コンスタンシア|Constantia
로버트슨|ロバートソン|Robertson
프란스후크|フランシュック|Franschhoek
프랜슈호크|フランシュック|Franschhoek
프란슈후크|フランシュック|Franschhoek
프란슈훅|フランシュック|Franschhoek
스와틀랜드|スワートランド|Swartland
스바르틀란트|スワートランド|Swartland
엘진|エルギン|Elgin
엘긴|エルギン|Elgin
더반빌|ダーバンヴィル|Durbanville
케이프 포인트|ケープ・ポイント|Cape Point
말머즈베리|マームズベリー|Malmesbury
서머싯 웨스트|サマセット・ウェスト|Somerset West
티룰러|タルバッハ|Tulbagh
스텔렌보쉬|ステレンボッシュ|Stellenbosch
남아공|南アフリカ|South Africa
사르데냐|サルデーニャ|Sardinia
마르케|マルケ|Marche
트렌티노 알토 아디제|トレンティーノ・アルト・アディジェ|Trentino-Alto Adige
트렌티노|トレンティーノ|Trentino
롬바르디아|ロンバルディア|Lombardy
움브리아|ウンブリア|Umbria
몬테팔코|モンテファルコ|Montefalco
칼라브리아|カラブリア|Calabria
에밀리아로마냐|エミリア・ロマーニャ|Emilia-Romagna
에밀리아 로마냐|エミリア・ロマーニャ|Emilia-Romagna
에밀리아|エミリア|Emilia
발도비아데네|ヴァルドッビアーデネ|Valdobbiadene
소아베|ソアーヴェ|Soave
델레 베네치에|デッレ・ヴェネツィエ|Delle Venezie
루가나|ルガーナ|Lugana
알바|アルバ|Alba
가비|ガヴィ|Gavi
아퀴|アックイ|Acqui
로에로|ロエロ|Roero
세라룽가|セッラルンガ|Serralunga
라모라|ラ・モッラ|La Morra
몬포르테|モンフォルテ|Monforte
베르두노|ヴェルドゥーノ|Verduno
토리노|トリノ|Turin
밀라노|ミラノ|Milan
파도바|パドヴァ|Padua
베네치아|ヴェネツィア|Venice
트리에스테|トリエステ|Trieste
로마|ローマ|Rome
소렌토|ソレント|Sorrento
카프리|カプリ|Capri
바사노 델 그라파|バッサーノ・デル・グラッパ|Bassano del Grappa
프란치아코르타|フランチャコルタ|Franciacorta
프란차코르타|フランチャコルタ|Franciacorta
발텔리나|ヴァルテッリーナ|Valtellina
올트레포 파베제|オルトレポ・パヴェーゼ|Oltrepò Pavese
비토리아|ヴィットーリア|Vittoria
노토|ノート|Noto
판텔레리아|パンテッレリーア|Pantelleria
마르살라|マルサーラ|Marsala
바실리카타|バジリカータ|Basilicata
불투레|ヴルトゥレ|Vulture
라치오|ラツィオ|Lazio
카스텔 델 몬테|カステル・デル・モンテ|Castel del Monte
산니오|サンニオ|Sannio
피아노 디 아벨리노|フィアーノ・ディ・アヴェッリーノ|Fiano di Avellino
그레코 디 투포|グレコ・ディ・トゥーフォ|Greco di Tufo
프리울리 베네치아 줄리아|フリウリ・ヴェネツィア・ジュリア|Friuli-Venezia Giulia
콜리 오리엔탈리|コッリ・オリエンターリ|Colli Orientali
콜리오|コッリオ|Collio
이손초|イゾンツォ|Isonzo
오슬라비아|オスラヴィア|Oslavia
루피나|ルフィナ|Rufina
판차노|パンツァーノ|Panzano
수베레토|スヴェレート|Suvereto
라다 인 키안티|ラッダ・イン・キャンティ|Radda in Chianti
가이올레|ガイオーレ|Gaiole
그레베 인 키안티|グレーヴェ・イン・キャンティ|Greve in Chianti
발 도르차|ヴァル・ドルチャ|Val d'Orcia
마렘마|マレンマ|Maremma
토스카나 코스타|トスカーナ沿岸|Tuscan Coast
카르미냐노|カルミニャーノ|Carmignano
포미노|ポミーノ|Pomino
몬테풀차노|モンテプルチアーノ|Montepulciano
산 지미냐노|サン・ジミニャーノ|San Gimignano
프리오라트|プリオラート|Priorat
리오하 알라베사|リオハ・アラベサ|Rioja Alavesa
나바라|ナバラ|Navarra
루에다|ルエダ|Rueda
후미야|フミーリャ|Jumilla
예클라|イエクラ|Yecla
야클라|イエクラ|Yecla
비에르소|ビエルソ|Bierzo
비에르조|ビエルソ|Bierzo
리베이라 사크라|リベイラ・サクラ|Ribeira Sacra
리베이로|リベイロ|Ribeiro
발데오라스|バルデオラス|Valdeorras
몬테레이|モンテレイ|Monterrei
리아스 바이사스|リアス・バイシャス|Rías Baixas
갈리시아|ガリシア|Galicia
몬산트|モンサン|Montsant
몬트산트|モンサン|Montsant
카스티야 이 레온|カスティーリャ・イ・レオン|Castilla y León
카스티야 라 만차|カスティーリャ・ラ・マンチャ|Castilla-La Mancha
라 만차|ラ・マンチャ|La Mancha
발렌시아|バレンシア|Valencia
알리칸테|アリカンテ|Alicante
소몬타노|ソモンターノ|Somontano
마요르카|マヨルカ|Mallorca
메노르카|メノルカ|Menorca
몬티야 모릴레스|モンティーリャ・モリレス|Montilla-Moriles
말라가|マラガ|Málaga
코스테르스 델 세그레|コステルス・デル・セグレ|Costers del Segre
게타리아|ゲタリア|Getaria
비스카이코|ビスカイコ|Bizkaia
엠포르다|エンポルダ|Empordà
테라 알타|テラ・アルタ|Terra Alta
우티엘 레퀘나|ウティエル・レケーナ|Utiel-Requena
마드리드|マドリード|Madrid
시에라 데 그레도스|シエラ・デ・グレドス|Sierra de Gredos
그레도스|グレドス|Gredos
캄포 데 보르하|カンポ・デ・ボルハ|Campo de Borja
보르하|ボルハ|Borja
아라곤|アラゴン|Aragón
카리녜나|カリニェナ|Cariñena
발데페냐스|バルデペーニャス|Valdepeñas
만추엘라|マンチュエラ|Manchuela
무르시아|ムルシア|Murcia
테네리페|テネリフェ|Tenerife
타코론테 아세텐호|タコロンテ・アセンテホ|Tacoronte-Acentejo
란사로테|ランサローテ|Lanzarote
카나리아스|カナリア諸島|Canary Islands
카나리아|カナリア諸島|Canary Islands
바르셀로나|バルセロナ|Barcelona
빌라노바|ビラノバ|Vilanova
알레야|アレーリャ|Alella
콘카 델 리우 아노이아|コンカ・デル・リウ・アノイア|Conca del Riu Anoia
안달루시아|アンダルシア|Andalusia
산루카르 데 바라메다|サンルーカル・デ・バラメダ|Sanlúcar de Barrameda
산루카르|サンルーカル|Sanlúcar
엘 푸에르토 데 산타 마리아|エル・プエルト・デ・サンタ・マリア|El Puerto de Santa María
그라나다|グラナダ|Granada
세비야|セビリア|Seville
살라망카|サラマンカ|Salamanca
사르돈 데 두에로|サルドン・デ・ドゥエロ|Sardón de Duero
투델라 데 두에로|トゥデラ・デ・ドゥエロ|Tudela de Duero
도루|ドウロ|Douro
다웅|ダン|Dão
바이하다|バイラーダ|Bairrada
바이라다|バイラーダ|Bairrada
세투발|セトゥーバル|Setúbal
리스보아|リスボア|Lisboa
리스본|リスボン|Lisbon
부르겐란트|ブルゲンラント|Burgenland
노이지들러제|ノイジードラーゼー|Neusiedlersee
루스트|ルスト|Rust
쥐트슈타이어마르크|南シュタイヤーマルク|Südsteiermark
슈타이어마르크|シュタイヤーマルク|Steiermark
스티리아|シュタイヤーマルク|Styria
크렘스탈|クレムスタール|Kremstal
캄탈|カンプタール|Kamptal
트라이젠탈|トライゼンタール|Traisental
니더외스터라이히|ニーダーエスターライヒ|Lower Austria
비엔나|ウィーン|Vienna
빈|ウィーン|Vienna
잘츠부르크|ザルツブルク|Salzburg
바덴|バーデン|Baden
나헤|ナーエ|Nahe
나에|ナーエ|Nahe
노에 나헤|ナーエ|Nahe
프랑켄|フランケン|Franken
뷔르그슈타트|ビュルクシュタット|Bürgstadt
뷔르템베르크|ヴュルテンベルク|Württemberg
아르|アール|Ahr
자르|ザール|Saar
샤르츠호프베르거|シャルツホーフベルガー|Scharzhofberger
루버|ルーヴァー|Ruwer
에르덴|エルデン|Erden
베흘레|ヴェーレン|Wehlen
뤼데스하임|リューデスハイム|Rüdesheim
슈바르츠발트|黒い森|Black Forest
블랙 포레스트|黒い森|Black Forest
바이에른|バイエルン|Bavaria
뮌헨|ミュンヘン|Munich
안덱스 수도원|アンデックス修道院|Andechs Abbey
에르딩|エルディング|Erding
쿨름바흐|クルムバッハ|Kulmbach
뉘른베르크|ニュルンベルク|Nuremberg
밤베르크|バンベルク|Bamberg
쾰른|ケルン|Cologne
뒤셀도르프|デュッセルドルフ|Düsseldorf
함부르크|ハンブルク|Hamburg
쥐라|ジュラ|Jura
아르부아|アルボワ|Arbois
샤토 샬롱|シャトー・シャロン|Château-Chalon
사부아|サヴォワ|Savoie
샹베리|シャンベリー|Chambéry
코르시카|コルシカ|Corsica
피가리|フィガリ|Figari
아작시오|アジャクシオ|Ajaccio
파트리모니오|パトリモニオ|Patrimonio
뉘 생 조르주|ニュイ・サン・ジョルジュ|Nuits-Saint-Georges
알록스 코르통|アロース・コルトン|Aloxe-Corton
마르사네|マルサネ|Marsannay
사비니 레 본|サヴィニー・レ・ボーヌ|Savigny-lès-Beaune
모레 생 드니|モレ・サン・ドニ|Morey-Saint-Denis
메르퀴레|メルキュレ|Mercurey
상트네|サントネー|Santenay
륄리|リュリー|Rully
픽생|フィサン|Fixin
몽타니|モンタニー|Montagny
오트 코트 드 뉘|オート・コート・ド・ニュイ|Hautes-Côtes de Nuits
지브리|ジヴリ|Givry
생 토뱅|サン・トーバン|Saint-Aubin
생 오뱅|サン・トーバン|Saint-Aubin
생 베랑|サン・ヴェラン|Saint-Véran
마꽁 빌라주|マコン・ヴィラージュ|Mâcon-Villages
코트 샬로네즈|コート・シャロネーズ|Côte Chalonnaise
부조|ヴージョ|Vougeot
푸이 퓌세|プイィ・フュイッセ|Pouilly-Fuissé
코트 드 뉘|コート・ド・ニュイ|Côte de Nuits
코트 드 본|コート・ド・ボーヌ|Côte de Beaune
코트 로티|コート・ロティ|Côte-Rôtie
리베라 델 두에로|リベラ・デル・ドゥエロ|Ribera del Duero
리아스 바이샤스|リアス・バイシャス|Rías Baixas
비뉴 베르드|ヴィーニョ・ヴェルデ|Vinho Verde
알토 아디제|アルト・アディジェ|Alto Adige
그랑드 샹파뉴|グランド・シャンパーニュ|Grande Champagne
마이포 알토|マイポ・アルト|Maipo Alto
센트럴 오타고|セントラル・オタゴ|Central Otago
맥라렌 베일|マクラーレン・ヴェイル|McLaren Vale
마거릿 리버|マーガレット・リヴァー|Margaret River
모레 생드니|モレ・サン・ドニ|Morey-Saint-Denis
피레네|ピレニーズ|Pyrenees
앙트르 되 메르|アントル・ドゥー・メール|Entre-Deux-Mers
물리스|ムーリス|Moulis
물리|ムーリス|Moulis
리스트락 메독|リストラック・メドック|Listrac-Médoc
리스트락|リストラック|Listrac
마르고|マルゴー|Margaux
코트 드 부르|コート・ド・ブール|Côtes de Bourg
카디야크|カディヤック|Cadillac
리부르네|リブルネ|Libournais
방돌|バンドール|Bandol
팔레트|パレット|Palette
카시스|カシス|Cassis
엑상프로방스|エクス・アン・プロヴァンス|Aix-en-Provence
레 보 드 프로방스|レ・ボー・ド・プロヴァンス|Les Baux-de-Provence
레 보|レ・ボー|Les Baux
크로즈 에르미타주|クローズ・エルミタージュ|Crozes-Hermitage
생 조제프|サン・ジョセフ|Saint-Joseph
코르나스|コルナス|Cornas
방투|ヴァントゥー|Ventoux
타벨|タヴェル|Tavel
뤼베롱|リュベロン|Luberon
바케라스|ヴァケラス|Vacqueyras
봄 드 브니즈|ボーム・ド・ヴニーズ|Beaumes-de-Venise
기공다스|ジゴンダス|Gigondas
라스토|ラストー|Rasteau
케란|ケランヌ|Cairanne
뱅소브르|ヴァンソーブル|Vinsobres
꼬뜨 뒤 론|コート・デュ・ローヌ|Côtes du Rhône
샤토 그리예|シャトー・グリエ|Château-Grillet
아비즈|アヴィーズ|Avize
아이|アイ|Aÿ
부지|ブジー|Bouzy
베르튀|ヴェルテュ|Vertus
디지|ディジー|Dizy
르 메닐 쉬르 오제|ル・メニル・シュール・オジェ|Le Mesnil-sur-Oger
르 메닐|ル・メニル・シュール・オジェ|Le Mesnil-sur-Oger
앙보네|アンボネイ|Ambonnay
마뢰이 쉬르 아이|マルイユ・シュール・アイ|Mareuil-sur-Aÿ
릴리 라 몽타뉴|リリー・ラ・モンターニュ|Rilly-la-Montagne
코트 데 바르|コート・デ・バール|Côte des Bar
오브|オーブ|Aube
퀴스|キュイ|Cuis
크라망|クラマン|Cramant
코트 드 세잔|コート・ド・セザンヌ|Côte de Sézanne
몽타뉴 드 랭스|モンターニュ・ド・ランス|Montagne de Reims
메리페르|メルフィ|Merfy
코토 뒤 프티 모랭|コトー・デュ・プティ・モラン|Coteaux du Petit Morin
그뤼|グー|Gueux
트레퐁|トレパイユ|Trépail
슈이|シュイィ|Chouilly
마이|マイィ|Mailly
퀴미에르|キュミエール|Cumières
쿠르테롱|クルトロン|Courteron
시니 레 로즈|シニー・レ・ローズ|Chigny-les-Roses
투르 쉬르 마른|トゥール・シュール・マルヌ|Tours-sur-Marne
위르빌|ユルヴィル|Urville
페이 도주|ペイ・ドージュ|Pays d'Auge
칼바도스|カルヴァドス|Calvados
동프롱테|ドンフロンテ|Domfrontais
사브니에르|サヴニエール|Savennières
부르괴유|ブルグイユ|Bourgueil
앙주|アンジュー|Anjou
앙제|アンジェ|Angers
몽루이|モンルイ|Montlouis
낭트|ナント|Nantes
뮈스카데|ミュスカデ|Muscadet
소뮈르 샹피니|ソミュール・シャンピニー|Saumur-Champigny
멘느투 살롱|ムヌトゥー・サロン|Menetou-Salon
모르공|モルゴン|Morgon
플뢰리|フルーリー|Fleurie
물랭 아 방|ムーラン・ア・ヴァン|Moulin-à-Vent
코트 드 브루이|コート・ド・ブルイイ|Côte de Brouilly
남서부|南西部|South-West
남서|南西部|South-West
마디랑|マディラン|Madiran
쥐랑송|ジュランソン|Jurançon
베르주라크|ベルジュラック|Bergerac
가이야크|ガイヤック|Gaillac
가스코뉴|ガスコーニュ|Gascony
몽바지악|モンバジャック|Monbazillac
에로|エロー|Hérault
오드|オード|Aude
코르비에르|コルビエール|Corbières
미네르부아|ミネルヴォワ|Minervois
카브리에르|カブリエール|Cabrières
포제르|フォジェール|Faugères
테라스 뒤 라자르크|テラス・デュ・ラルザック|Terrasses du Larzac
리무|リムー|Limoux
루시옹|ルーション|Roussillon
코트 카탈란|コート・カタラーヌ|Côtes Catalanes
바-아르마냑|バ・アルマニャック|Bas-Armagnac
바 아르마냑|バ・アルマニャック|Bas-Armagnac
그랑 상파뉴|グランド・シャンパーニュ|Grande Champagne
프티트 샹파뉴|プティット・シャンパーニュ|Petite Champagne
봉 부아|ボン・ボワ|Bons Bois
일 드 레|レ島|Île de Ré
라 로셸|ラ・ロシェル|La Rochelle
자르낙|ジャルナック|Jarnac
디종|ディジョン|Dijon
마르세유|マルセイユ|Marseille
마르세이앙|マルセイヤン|Marseillan
마르세이양|マルセイヤン|Marseillan
퐁타를리에|ポンタルリエ|Pontarlier
이제르|イゼール|Isère
브르타뉴|ブルターニュ|Brittany
크레이겔라키|クライゲラヒ|Craigellachie
로시스|ローゼス|Rothes
글렌리벳|グレンリベット|Glenlivet
아버라워|アベラワー|Aberlour
스페이사이드 엘긴|スペイサイド エルギン|Elgin, Speyside
롱모른|ロングモーン|Longmorn
노칸두|ノッカンドゥ|Knockando
파이프|ファイフ|Fife
캐머런브리지|キャメロンブリッジ|Cameronbridge
테인|テイン|Tain
토인|テイン|Tain
앨니스|アルネス|Alness
윅|ウィック|Wick
와이크|ウィック|Wick
오반|オーバン|Oban
서덜랜드|サザーランド|Sutherland
서소|サーソー|Thurso
퍼스셔|パースシャー|Perthshire
피트로크리|ピトロッホリー|Pitlochry
픽로크리|ピトロッホリー|Pitlochry
디사이드|ディーサイド|Deeside
로크 로몬드|ローモンド湖|Loch Lomond
브루라디|ブルックラディ|Bruichladdich
아일랜드 아란|アラン島|Isle of Arran
아란섬|アラン島|Isle of Arran
아일랜드 쥬라|ジュラ島|Isle of Jura
아일랜드 주라|ジュラ島|Isle of Jura
아일랜드 멀|マル島|Isle of Mull
아일랜드 오크니|オークニー|Orkney
주라섬|ジュラ島|Isle of Jura
주라|ジュラ島|Isle of Jura
멀섬|マル島|Isle of Mull
라세이|ラッセイ島|Raasay
스카이|スカイ島|Isle of Skye
런던|ロンドン|London
요크셔|ヨークシャー|Yorkshire
켄트|ケント|Kent
이스트 서식스|イースト・サセックス|East Sussex
웨스트 서식스|ウェスト・サセックス|West Sussex
서식스|サセックス|Sussex
서섹스|サセックス|Sussex
햄프셔|ハンプシャー|Hampshire
콘월|コーンウォール|Cornwall
컴브리아|カンブリア|Cumbria
서퍽|サフォーク|Suffolk
서머싯|サマセット|Somerset
도싯|ドーセット|Dorset
서리|サリー|Surrey
플리머스|プリマス|Plymouth
더비셔|ダービーシャー|Derbyshire
맨체스터|マンチェスター|Manchester
리즈|リーズ|Leeds
펜더린|ペンデリン|Penderyn
브레콘 비컨스|ブレコン・ビーコンズ|Brecon Beacons
북아일랜드|北アイルランド|Northern Ireland
앤트림|アントリム|Antrim
라우스 쿨리|ラウス州クーリー|Cooley, County Louth
미스 슬레인|ミース州スレーン|Slane, County Meath
스키버린|スキバリーン|Skibbereen
케리|ケリー|Kerry
딩글|ディングル|Dingle
칼로|カーロウ|Carlow
카를로우|カーロウ|Carlow
암스테르담|アムステルダム|Amsterdam
스히담|スヒーダム|Schiedam
바트우트|ワトウ|Watou
아르덴|アルデンヌ|Ardennes
브뤼헤|ブルージュ|Bruges
루체른|ルツェルン|Lucerne
프리부르|フリブール|Fribourg
아펜첼|アッペンツェル|Appenzell
발레|ヴァレー州|Valais
코펜하겐|コペンハーゲン|Copenhagen
오후스|オーフス|Åhus
예블레|イェヴレ|Gävle
회가쿠스텐|ホーガ・クステン|High Coast
오슬로|オスロ|Oslo
보르가네스|ボルガルネス|Borgarnes
플젠|プルゼニ|Plzeň
크루쇼비체|クルショヴィツェ|Krušovice
나호트|ナーホト|Náchod
자라두프|ジラルドゥフ|Żyrardów
리비우|リヴィウ|Lviv
리가|リガ|Riga
상트페테르부르크|サンクトペテルブルク|Saint Petersburg
시베리아|シベリア|Siberia
모스크바|モスクワ|Moscow
카헤티|カヘティ|Kakheti
카르틀리|カルトリ|Kartli
킨즈마라울리|キンズマラウリ|Kindzmarauli
치나달리|ツィナンダリ|Tsinandali
무쿠자니|ムクザニ|Mukuzani
트빌리시|トビリシ|Tbilisi
예레반|エレバン|Yerevan
에게르|エゲル|Eger
빌라니|ヴィッラーニ|Villány
세크사르드|セクサールド|Szekszárd
가르도니|ガールドニ|Gárdony
코드루|コドゥル|Codru
크리코바|クリコバ|Cricova
스테판 보다|シュテファン・ヴォダ|Ștefan Vodă
티미슈|ティミシュ|Timiș
데알루 마레|デアル・マーレ|Dealu Mare
후시|フシ|Huși
스트루마|ストルマ|Struma
트라키아|トラキア|Thrace
티크베시|ティクヴェシュ|Tikveš
브르다|ブルダ|Brda
고리슈카|ゴリシュカ|Goriška
스타이에르스카|シュタイエルスカ|Štajerska
이스트리아|イストリア|Istria
달마티아|ダルマチア|Dalmatia
펠례샤츠|ペリェシャツ|Pelješac
펠레샤츠|ペリェシャツ|Pelješac
플레슈베츠|プレシヴィツァ|Plešivica
흐바르|フヴァル|Hvar
자다르|ザダル|Zadar
나우사|ナウサ|Naoussa
아민데오|アミンデオ|Amyndeon
마케도니아|マケドニア|Macedonia
펠로폰네소스|ペロポネソス|Peloponnese
할키디키|ハルキディキ|Halkidiki
케팔로니아|ケファロニア|Cephalonia
칼라브리타|カラヴリタ|Kalavryta
아나톨리아|アナトリア|Anatolia
앙카라|アンカラ|Ankara
이즈미르|イズミル|İzmir
베카|ベカー|Bekaa
바트룬|バトルーン|Batroun
갈릴리|ガリラヤ|Galilee
골란 하이츠|ゴラン高原|Golan Heights
골란 고원|ゴラン高原|Golan Heights
유대 언덕|ユダヤ丘陵|Judean Hills
유다 구릉|ユダヤ丘陵|Judean Hills
카르멜 산|カルメル山|Mount Carmel
텔아비브|テルアビブ|Tel Aviv
메크네스|メクネス|Meknes
고아|ゴア|Goa
벵갈루루|ベンガルール|Bengaluru
하리아나|ハリヤーナー|Haryana
하노이|ハノイ|Hanoi
다낭|ダナン|Da Nang
나다|灘|Nada
아카시|明石|Akashi
니시노미야|西宮|Nishinomiya
가쓰누마|勝沼|Katsunuma
이와데|岩出|Iwade
메이호|明野|Akeno
후에후키|笛吹|Fuefuki
치치부|秩父|Chichibu
하뉴|羽生|Hanyu
고마가타케|駒ヶ岳|Komagatake
미나미미노와|南箕輪|Minamiminowa
가루이자와|軽井沢|Karuizawa
고모로|小諸|Komoro
스와|諏訪|Suwa
히오키|日置|Hioki
쓰누키|津貫|Tsunuki
츠누키|津貫|Tsunuki
아키시|厚岸|Akkeshi
아케시|厚岸|Akkeshi
앗케시|厚岸|Akkeshi
시리베시|後志|Shiribeshi
이시노마키|石巻|Ishinomaki
고텐바|御殿場|Gotemba
나고야|名古屋|Nagoya
치타|知多|Chita
스즈카|鈴鹿|Suzuka
아이즈|会津|Aizu
사이조|西条|Saijo
다케하라|竹原|Takehara
하기|萩|Hagi
무라카미|村上|Murakami
하치노헤|八戸|Hachinohe
히로사키|弘前|Hirosaki
이즈모|出雲|Izumo
도나미|砺波|Tonami
나가하마|長浜|Nagahama
강원|江原|Gangwon
원주|原州|Wonju
대전|大田|Daejeon
부산|釜山|Busan
울산|蔚山|Ulsan
울주|蔚州|Ulju
문경|聞慶|Mungyeong
영천|永川|Yeongcheon
봉화|奉化|Bonghwa
함양|咸陽|Hamyang
정읍|井邑|Jeongeup
진안|鎮安|Jinan
진도|珍島|Jindo
남양주|南楊州|Namyangju
김포|金浦|Gimpo
포천|抱川|Pocheon
파주|坡州|Paju
화성|華城|Hwaseong
평택|平沢|Pyeongtaek
광주|広州|Gwangju
당진|唐津|Dangjin
예산|礼山|Yesan
금산|錦山|Geumsan
청양|青陽|Cheongyang
논산|論山|Nonsan
단양|丹陽|Danyang
진천|鎮川|Jincheon
영동|永同|Yeongdong
한국 병입 (스코틀랜드 원액)|韓国(スコットランド原酒を瓶詰め)|Korea (Scotch whisky bottled locally)|韩国（苏格兰原酒灌装）
저장|浙江|Zhejiang
핀 부아|ファン・ボワ|Fins Bois
도미니카|ドミニカ共和国|Dominican Republic
랴오닝|遼寧|Liaoning
선양|瀋陽|Shenyang
파쿠|法庫|Faku
진저우|錦州|Jinzhou
시수이|習水|Xishui
전위안|鎮遠|Zhenyuan
싱이|興義|Xingyi
몐주|綿竹|Mianzhu
몐양|綿陽|Mianyang
충라이|邛崍|Qionglai
구린|古藺|Gulin
얼랑진|二郎鎮|Erlang
쑹쯔|松滋|Songzi
다예|大冶|Daye
이창|宜昌|Yichang
우한|武漢|Wuhan
즈장|枝江|Zhijiang
안후이|安徽|Anhui
화이베이|淮北|Huaibei
훠산|霍山|Huoshan
쉬안청|宣城|Xuancheng
장시|江西|Jiangxi
장수|樟樹|Zhangshu
진셴|進賢|Jinxian
순이|順義|Shunyi
후난|湖南|Hunan
창더|常徳|Changde
샹시|湘西|Xiangxi
지서우|吉首|Jishou
류양|瀏陽|Liuyang
샤오양|邵陽|Shaoyang
포산|仏山|Foshan
메이저우|梅州|Meizhou
광저우|広州|Guangzhou
허난|河南|Henan
바오펑|宝豊|Baofeng
몐츠|澠池|Mianchi
뤄양|洛陽|Luoyang
루양|汝陽|Ruyang
루이|鹿邑|Luyi
충칭|重慶|Chongqing
장진|江津|Jiangjin
완저우|万州|Wanzhou
신장|新疆|Xinjiang
이리|伊犁|Ili
닝샤|寧夏|Ningxia
허란산|賀蘭山|Helan Mountains
마쭈|馬祖|Matsu
타이베이|台北|Taipei
푸리|埔里|Puli
광시|広西|Guangxi
구이린|桂林|Guilin
난단|南丹|Nandan
가오칭|高青|Gaoqing
안추|安丘|Anqiu
징즈|景芝|Jingzhi
칭다오|青島|Qingdao
지모|即墨|Jimo
취푸|曲阜|Qufu
타이안|泰安|Tai'an
란링|蘭陵|Lanling
칭저우|青州|Qingzhou
쓰훙|泗洪|Sihong
솽거우|双溝|Shuanggou
장자강|張家港|Zhangjiagang
롄윈강|連雲港|Lianyungang
칭하이|青海|Qinghai
후주|互助|Huzhu
상하이|上海|Shanghai
푸젠|福建|Fujian
푸저우|福州|Fuzhou
샤먼|廈門|Xiamen
헤이룽장|黒竜江|Heilongjiang
솽청|双城|Shuangcheng
하얼빈|哈爾浜|Harbin
치치하얼|斉斉哈爾|Qiqihar
푸위|富裕|Fuyu
바이수이|白水|Baishui
네이멍구|内蒙古|Inner Mongolia
바옌나오얼|巴彦淖爾|Bayannur
닝청|寧城|Ningcheng
간쑤|甘粛|Gansu
룽난|隴南|Longnan
장예|張掖|Zhangye
지린|吉林|Jilin
위수|楡樹|Yushu
윈난|雲南|Yunnan
취징|曲靖|Qujing
허베이|河北|Hebei
화이라이|懐来|Huailai
톈진|天津|Tianjin
고슈|甲州|Koshu
`;
  const S = `
셰리 · 피노|シェリー · フィノ|Sherry · Fino
금박 청주|金箔入り清酒|Sake with gold leaf
블렌드|ブレンド|Blend
까베르네 소비뇽|カベルネ・ソーヴィニヨン|Cabernet Sauvignon
카베르네 소비뇽|カベルネ・ソーヴィニヨン|Cabernet Sauvignon
까베르네 게르니슈트|カベルネ・ゲルニッシュト|Cabernet Gernischt
까베르네 프랑|カベルネ・フラン|Cabernet Franc
까베르네|カベルネ|Cabernet
피노 누아|ピノ・ノワール|Pinot Noir
피노 네로|ピノ・ネーロ|Pinot Nero
소비뇽 블랑|ソーヴィニヨン・ブラン|Sauvignon Blanc
말벡|マルベック|Malbec
템프라니요|テンプラニーリョ|Tempranillo
메를로|メルロー|Merlot
진판델|ジンファンデル|Zinfandel
산지오베제|サンジョヴェーゼ|Sangiovese
알바리뇨|アルバリーニョ|Albariño
네비올로 달바|ネッビオーロ・ダルバ|Nebbiolo d'Alba
네비올로|ネッビオーロ|Nebbiolo
슈냉 블랑|シュナン・ブラン|Chenin Blanc
게뷔르츠트라미너|ゲヴュルツトラミネール|Gewürztraminer
바르베라 달바|バルベーラ・ダルバ|Barbera d'Alba
바르베라 다스티|バルベーラ・ダスティ|Barbera d'Asti
바르베라|バルベーラ|Barbera
그르나슈|グルナッシュ|Grenache
가르나차 틴토|ガルナッチャ・ティンタ|Garnacha Tinta
아마로네|アマローネ|Amarone
가메|ガメイ|Gamay
비오니에|ヴィオニエ|Viognier
그뤼너 펠트리너|グリューナー・ヴェルトリーナー|Grüner Veltliner
그뤼너 벨트리너|グリューナー・ヴェルトリーナー|Grüner Veltliner
피노 셰리|フィノ・シェリー|Fino Sherry
모스카토 다스티|モスカート・ダスティ|Moscato d'Asti
막걸리|マッコリ|Makgeolli
복분자주|覆盆子酒|Bokbunja (black raspberry wine)
스파클링 사케|スパークリング日本酒|Sparkling sake
꼬냑 XO|コニャック XO|Cognac XO
피노 그리조|ピノ・グリージョ|Pinot Grigio
피노 비앙코|ピノ・ビアンコ|Pinot Bianco
시라|シラー|Syrah
쉬라즈 마타로|シラーズ・マタロ|Shiraz Mataro
고슈|甲州|Koshu
숙성 고슈|熟成古酒|Aged koshu
블랑 드 블랑|ブラン・ド・ブラン|Blanc de Blancs
블랑 드 누아|ブラン・ド・ノワール|Blanc de Noirs
보르도 코트|ボルドー・コート|Côtes de Bordeaux
바 아르마냑|バ・アルマニャック|Bas-Armagnac
전통 방식|瓶内二次発酵|Traditional method
귀부·늦수확|貴腐・遅摘み|Noble rot / late harvest
토론테스|トロンテス|Torrontés
멘시아|メンシア|Mencía
네렐로 마스칼레제|ネレッロ・マスカレーゼ|Nerello Mascalese
블랑코|ブランコ|Blanco
프리미티보 디 만두리아|プリミティーヴォ・ディ・マンドゥーリア|Primitivo di Manduria
살렌토|サレント|Salento
프리미티보|プリミティーヴォ|Primitivo
베르멘티노 디 사르데냐|ヴェルメンティーノ・ディ・サルデーニャ|Vermentino di Sardegna
베르멘티노|ヴェルメンティーノ|Vermentino
베르데호|ベルデホ|Verdejo
베르델료|ヴェルデーリョ|Verdelho
그란 레세르바|グラン・レセルバ|Gran Reserva
레세르바|レセルバ|Reserva
크리안사|クリアンサ|Crianza
아글리아니코 델 불투레|アリアーニコ・デル・ヴルトゥレ|Aglianico del Vulture
알리아니코 델 불투레|アリアーニコ・デル・ヴルトゥレ|Aglianico del Vulture
아글리아니코|アリアーニコ|Aglianico
페일 에일|ペールエール|Pale Ale
베르디키오|ヴェルディッキオ|Verdicchio
네그로아마로|ネグロアマーロ|Negroamaro
피노타주|ピノタージュ|Pinotage
피아노|フィアーノ|Fiano
돌체토 달바|ドルチェット・ダルバ|Dolcetto d'Alba
돌체토|ドルチェット|Dolcetto
비우라|ビウラ|Viura
가르가네가|ガルガーネガ|Garganega
타나트|タナ|Tannat
타나|タナ|Tannat
키안티 클라시코|キャンティ・クラシコ|Chianti Classico
그란 셀레치오네|グラン・セレツィオーネ|Gran Selezione
아그리콜 화이트 럼|アグリコール・ホワイトラム|White rhum agricole
아그리콜 럼|アグリコール・ラム|Rhum agricole
황주|黄酒|Huangjiu
화탸오|花雕|Huadiao
전통 약주|伝統薬酒|Traditional yakju
몬테풀치아노 다브루초|モンテプルチアーノ・ダブルッツォ|Montepulciano d'Abruzzo
몬테풀차노 다브루초|モンテプルチアーノ・ダブルッツォ|Montepulciano d'Abruzzo
사페라비|サペラヴィ|Saperavi
세미스위트|中甘口|Semi-sweet
세미 스위트|中甘口|Semi-sweet
아녜호|アネホ|Añejo
레포사도|レポサド|Reposado
데킬라|テキーラ|Tequila
시노마브로|クシノマヴロ|Xinomavro
팔랑기나|ファランギーナ|Falanghina
베르나차|ヴェルナッチャ|Vernaccia
카리냥|カリニャン|Carignan
생소|サンソー|Cinsault
아르네이스|アルネイス|Arneis
람브루스코|ランブルスコ|Lambrusco
뮈스카|ミュスカ|Muscat
칵테일|カクテル|Cocktail
셰이크|シェイク|Shaken
스터|ステア|Stirred
온더록|オン・ザ・ロック|On the rocks
쇼트|ショート|Short
롱|ロング|Long
샷|ショット|Shot
스프리츠|スプリッツ|Spritz
블렌드 칵테일|フローズン|Blended
티키|ティキ|Tiki
핫|ホット|Hot
런던 드라이 진|ロンドン・ドライ・ジン|London dry gin
드라이 진|ドライ・ジン|Dry gin
스트롱 라거|ストロング・ラガー|Strong lager
드라이 라거|ドライ・ラガー|Dry lager
포터|ポーター|Porter
더블 IPA|ダブルIPA|Double IPA
과일 사이다|フルーツ・サイダー|Fruit cider
사이다|サイダー|Cider
코르테제|コルテーゼ|Cortese
켄터키 스트레이트 휘티드 버번|ケンタッキー・ストレート・ウィーテッド・バーボン|Kentucky straight wheated bourbon
켄터키 스트레이트 휘트 위스키|ケンタッキー・ストレート・ホイート・ウイスキー|Kentucky straight wheat whiskey
위티드 버번|ウィーテッド・バーボン|Wheated bourbon
발폴리첼라 리파소|ヴァルポリチェッラ・リパッソ|Valpolicella Ripasso
리파소 스타일|リパッソ・スタイル|Ripasso style
리파소|リパッソ|Ripasso
무르베드르|ムールヴェードル|Mourvèdre
그레코|グレコ|Greco
투리가 나시오날|トウリガ・ナショナル|Touriga Nacional
투리가 프랑카|トウリガ・フランカ|Touriga Franca
푸르민트|フルミント|Furmint
퍼민트|フルミント|Furmint
사바냥|サヴァニャン|Savagnin
벨지안|ベルジャン|Belgian
트리펠|トリペル|Tripel
두벨|デュベル|Dubbel
쿼드|クアドルペル|Quadrupel
애비|アビイ|Abbey
머스캣 베일리 A|マスカット・ベーリーA|Muscat Bailey A
모나스트렐|モナストレル|Monastrell
플레이버드|フレーバード|Flavored
비노 노빌레 디 몬테풀치아노|ヴィーノ・ノビレ・ディ・モンテプルチアーノ|Vino Nobile di Montepulciano
비노 노빌레|ヴィーノ・ノビレ|Vino Nobile
비노 디탈리아|ヴィーノ・ディターリア|Vino d'Italia
바하우 스마라그트|ヴァッハウ・スマラクト|Wachau Smaragd
특향형|特香型|Te aroma
도향형|陶香型|Tao aroma
미향형|米香型|Rice aroma
형향형|馥郁香型|Fuyu aroma
시향형|豉香型|Chi aroma
동향형(약향)|董香型(薬香)|Dong (medicinal) aroma
사오싱주|紹興酒|Shaoxing
모노폴|モノポール|Monopole
마콩 빌라주|マコン・ヴィラージュ|Mâcon-Villages
마콩|マコン|Mâcon
에트나 비앙코|エトナ・ビアンコ|Etna Bianco
에트나 로소|エトナ・ロッソ|Etna Rosso
브랜디 데 헤레스|ブランデー・デ・ヘレス|Brandy de Jerez
솔레라|ソレラ|Solera
프라파토|フラッパート|Frappato
사텐|サテン|Satèn
마르산|マルサンヌ|Marsanne
루산|ルーサンヌ|Roussanne
아마로|アマーロ|Amaro
둥켈|ドゥンケル|Dunkel
브라운 에일|ブラウンエール|Brown ale
비엔나 라거|ウィンナー・ラガー|Vienna lager
약용주|薬用酒|Medicinal liquor
베로네제|ヴェロネーゼ|Veronese
드미 섹|ドゥミ・セック|Demi-Sec
보리 소주 (무기 쇼추)|麦焼酎|Barley shochu
고구마 소주 (프리미엄)|芋焼酎(プレミアム)|Sweet potato shochu (premium)
고구마 소주 (이모 쇼추)|芋焼酎|Sweet potato shochu
소주 (쇼추)|焼酎|Shochu
장기숙성|長期熟成|Long-aged
장기 숙성|長期熟成|Long-aged
무감미료|無甘味料|No sweetener
브뤼 나튀르|ブリュット・ナチュール|Brut Nature
브뤼 나투레|ブルット・ナトゥーレ|Brut Nature
까바|カヴァ|Cava
세미 세코|セミ・セコ|Semi Seco
밀레짐|ミレジム|Millésime
키안티|キャンティ|Chianti
리제르바|リゼルヴァ|Riserva
트레비아노 다브루초|トレッビアーノ・ダブルッツォ|Trebbiano d'Abruzzo
싱글 킨타 빈티지 포트|シングル・キンタ・ヴィンテージ・ポート|Single Quinta Vintage Port
슈페트부르군더|シュペートブルグンダー|Spätburgunder
그리스 브랜디|ギリシャ・ブランデー|Greek brandy
오 드 비|オー・ド・ヴィー|Eau-de-vie
오드비|オー・ド・ヴィー|eau-de-vie
서양배|洋梨|Pear
산딸기|木苺|Raspberry
라즈베리|ラズベリー|Raspberry
체리|チェリー|Cherry
살구|アプリコット|Apricot
자두|プラム|Plum
배|梨|Pear
퀸스|マルメロ|Quince
미라벨|ミラベル|Mirabelle
카리냐노 델 술치스|カリニャーノ・デル・スルチス|Carignano del Sulcis
리슬링|リースリング|Riesling
카비네트|カビネット|Kabinett
슈패트레제|シュペトレーゼ|Spätlese
아우슬레제|アウスレーゼ|Auslese
아우스레제|アウスレーゼ|Auslese
드라이 (그로쎄스 게벡스)|辛口(グローセス・ゲヴェックス)|Dry (Grosses Gewächs)
오프드라이|オフドライ|Off-dry
스포르차토 디 발텔리나|スフォルツァート・ディ・ヴァルテッリーナ|Sforzato di Valtellina
스푸르자트 발텔리나|スフルサット・ヴァルテッリーナ|Sfursat di Valtellina
수페리오레|スペリオーレ|Superiore
보다이모토|菩提酛|Bodaimoto
콜헤이타|コリェイタ|Colheita
아스티 스푸만테|アスティ・スプマンテ|Asti Spumante
아스티|アスティ|Asti
머스캣|マスカット|Muscat
루더글렌 토카이|ラザグレン・トカイ|Rutherglen Tokay
쁘띠 시라|プティット・シラー|Petite Sirah
프티트 시라|プティット・シラー|Petite Sirah
슬로 진|スロージン|Sloe gin
스파이스드|スパイスト|Spiced
스파이스|スパイス|Spiced
카시스 리큐어|カシス・リキュール|Blackcurrant liqueur
아쿠아비트|アクアビット|Aquavit
스코티시|スコティッシュ|Scottish
데메라라|デメララ|Demerara
아페리티프 와인|アペリティフ・ワイン|Aperitif wine
괴즈|グーズ|Gueuze
쾰쉬|ケルシュ|Kölsch
임페리얼|インペリアル|Imperial
비에르 드 가르드|ビエール・ド・ギャルド|Bière de garde
컬트 와인|カルトワイン|Cult wine
체라수올로 디 비토리아|チェラスオーロ・ディ・ヴィットーリア|Cerasuolo di Vittoria
랑게|ランゲ|Langhe
캅 클라시크|キャップ・クラシック|Cap Classique
오렌지|オレンジ|Orange
오렌지 리큐어|オレンジ・リキュール|Orange liqueur
스킨 컨택트|スキンコンタクト|Skin contact
스킨 콘택트|スキンコンタクト|Skin contact
암포라|アンフォラ|Amphora
크베브리|クヴェヴリ|Qvevri
초카라쿠치|超辛口|Extra dry
초카라|超辛口|Extra dry
카라쿠치|辛口|Dry
가라쿠치|辛口|Dry
스웨디시|スウェーディッシュ|Swedish
웰시|ウェルシュ|Welsh
인디안|インディアン|Indian
인디언|インディアン|Indian
오스트레일리안|オーストラリアン|Australian
프렌치|フレンチ|French
코리안|コリアン|Korean
멕시칸|メキシカン|Mexican
월드|ワールド|World
블렌디드|ブレンデッド|Blended
사그란티노 디 몬테팔코|サグランティーノ・ディ・モンテファルコ|Sagrantino di Montefalco
몬테팔코 사그란티노|モンテファルコ・サグランティーノ|Montefalco Sagrantino
몬테팔코 로쏘|モンテファルコ・ロッソ|Montefalco Rosso
사그란티노|サグランティーノ|Sagrantino
싱글 빈야드|シングル・ヴィンヤード|Single vineyard
블랑슈 아르마냑|ブランシュ・アルマニャック|Blanche Armagnac
모스토 베르데|モスト・ヴェルデ|Mosto Verde
푸로|プーロ|Puro
팔링카|パーリンカ|Pálinka
슬리보비츠|スリヴォヴィッツ|Slivovitz
슈납스|シュナップス|Schnapps
피트|ピーテッド|Peated
초고 피트|超ヘビーピート|Super heavily peated
라이틀리 피티드|ライトリー・ピーテッド|Lightly peated
칭커|青稞|Highland barley
칭솽형|清爽型|Light style
청솽형|清爽型|Light style
칭솽|清爽|Light style
고량 메밀주|高粱・蕎麦酒|Sorghum and buckwheat liquor
해파|海派|Shanghai-style
홍곡|紅麹|Red yeast rice
북방 황주 (기장)|北方黄酒(黍)|Northern huangjiu (millet)
죽엽청 (약초 배합주)|竹葉青(薬草配合酒)|Zhuyeqing (herbal liquor)
오가피주 (약초 배합주)|五加皮酒(薬草配合酒)|Wujiapi (herbal liquor)
보건주 (약초 배합)|保健酒(薬草配合)|Health tonic liquor (herbal)
산냥|善醸|Shanniang
샹쉐 (단맛)|香雪(甘口)|Xiangxue (sweet)
위안훙 (드라이)|元紅(辛口)|Yuanhong (dry)
자판|加飯|Jiafan
펑강 (단맛)|封缸(甘口)|Fenggang (sweet)
객가 미주|客家米酒|Hakka rice wine
계화 진주 (리큐어)|桂花陳酒(リキュール)|Osmanthus wine (liqueur)
로즈 리큐어 (메이구이루)|玫瑰露酒|Rose liqueur (Meiguilu)
매실주 (청향 백주 기주)|梅酒(清香白酒ベース)|Plum liqueur (light-aroma baijiu base)
돼지고기 숙성|豚肉熟成|Pork-fat aged
청향형 노주 (약재 침출)|清香型露酒(薬材浸出)|Light aroma liqueur (herbal infusion)
두시향형 미주|豉香型米酒|Chi aroma rice liquor
미주 (요리·음용)|米酒(料理・飲用)|Rice wine (cooking and drinking)
원주|原酒|Undiluted
후쓰슈|普通酒|Futsushu
보통주|普通酒|Futsushu
팩|パック|Carton
컵|カップ|Cup
우메슈 (사케 베이스)|梅酒(日本酒ベース)|Umeshu (sake base)
유즈 리큐어 (사케 베이스)|ゆずリキュール(日本酒ベース)|Yuzu liqueur (sake base)
토카이 아수|トカイ・アスー|Tokaji Aszú
토카이 레이트 하베스트|トカイ・レイトハーヴェスト|Tokaji Late Harvest
토카이|トカイ|Tokaji
크레망 달자스|クレマン・ダルザス|Crémant d'Alsace
크레망 뒤 쥐라|クレマン・デュ・ジュラ|Crémant du Jura
바뉼스|バニュルス|Banyuls
실바너|シルヴァーナー|Silvaner
실바네르|シルヴァネール|Sylvaner
프리울라노|フリウラーノ|Friulano
카나리아 제도|カナリア諸島|Canary Islands
다루자케 (삼나무 통)|樽酒(杉樽)|Taruzake (cedar cask)
삼나무통|杉樽|Cedar cask
셰리|シェリー|Sherry
페드로 히메네스|ペドロ・ヒメネス|Pedro Ximénez
올로로소 둘세|オロロソ・ドゥルセ|Sweet Oloroso
올로로소|オロロソ|Oloroso
팔로 코르타도|パロ・コルタド|Palo Cortado
테롤데고|テロルデゴ|Teroldego
리볼라 지알라|リボッラ・ジャッラ|Ribolla Gialla
리볼라 잘라|リボッラ・ジャッラ|Ribolla Gialla
그로 망상|グロ・マンサン|Gros Manseng
쁘띠 망상|プティ・マンサン|Petit Manseng
틴타 데 토로|ティンタ・デ・トロ|Tinta de Toro
카이프랑코스|ケークフランコシュ|Kékfrankos
블라우프랭키슈|ブラウフレンキッシュ|Blaufränkisch
카다르카|カダルカ|Kadarka
에게르 비카베르|エグリ・ビカヴェール|Egri Bikavér
프리미엄|プレミアム|Premium
리몬첼로|リモンチェッロ|Limoncello
파스티스|パスティス|Pastis
용담 아페리티프|ゲンチアナ・アペリティフ|Gentian aperitif
라크|ラク|Rakı
라키아|ラキア|Rakia
우조|ウーゾ|Ouzo
키르쉬|キルシュ|Kirsch
스트롱|ストロング|Strong
헬레스|ヘレス|Helles
헬스 라거|ヘレス・ラガー|Helles lager
도펠복|ドッペルボック|Doppelbock
바이젠 복|ヴァイツェンボック|Weizenbock
바이젠복|ヴァイツェンボック|Weizenbock
아이스복|アイスボック|Eisbock
복|ボック|Bock
오트밀|オートミール|Oatmeal
블론드|ブロンド|Blonde
앰버|アンバー|Amber
흑맥주|黒ビール|Dark beer
논알코올|ノンアルコール|Alcohol-free
골든|ゴールデン|Golden
카리칸테|カッリカンテ|Carricante
지비보|ジビッボ|Zibibbo
흐카체리|ルカツィテリ|Rkatsiteli
키시|キシ|Kisi
보졸레 누보|ボージョレ・ヌーヴォー|Beaujolais Nouveau
세미 스파클링 레드|微発泡 赤|Semi-sparkling red
스파클링 레드|赤スパークリング|Sparkling red
멜론|メロン|Melon
희석식 소주 (제로슈거)|希釈式焼酎(ゼロシュガー)|Diluted soju (zero sugar)
발포 생막걸리|発泡生マッコリ|Sparkling fresh makgeolli
국가무형문화재|国家無形文化財|National intangible heritage
과실|果実|Fruit
오미자 스파클링 와인|五味子スパークリングワイン|Omija sparkling wine
아메리칸|アメリカン|American
바이스비어|ヴァイスビア|Weissbier
발포주(제3맥주)|発泡酒(第3のビール)|Low-malt beer (third-category)
설실 숙성|雪室熟成|Snow-cellar aged
스위트 레드 람브루스코|甘口赤ランブルスコ|Sweet red Lambrusco
타우라지|タウラージ|Taurasi
타우라시|タウラージ|Taurasi
베로나|ヴェローナ|Verona
파시토|パッシート|Passito
유기농|有機|Organic
내추럴 스위트|ナチュラル・スイート|Natural sweet
내추럴|ナチュラル|Natural
섹|セック|Sec
므느투 살롱|ムヌトゥー・サロン|Menetou-Salon
픽풀 드 피네|ピクプール・ド・ピネ|Picpoul de Pinet
코트 드 가스코뉴|コート・ド・ガスコーニュ|Côtes de Gascogne
미네르부아 라 리비니에르|ミネルヴォワ・ラ・リヴィニエール|Minervois-La Livinière
트레베네치에|トレヴェネツィエ|Trevenezie
베수비오|ヴェスヴィオ|Vesuvio
칸노나우|カンノナウ|Cannonau
카노나우 디 사르데냐|カンノナウ・ディ・サルデーニャ|Cannonau di Sardegna
로마냐|ロマーニャ|Romagna
핑크 모스카토|ピンク・モスカート|Pink Moscato
레바논 베카|レバノン・ベカー|Bekaa, Lebanon
조지아 브랜디|ジョージア・ブランデー|Georgian brandy
호주 브랜디|オーストラリア・ブランデー|Australian brandy
중국 브랜디|中国ブランデー|Chinese brandy
일본 브랜디|日本ブランデー|Japanese brandy
독일 브랜디|ドイツ・ブランデー|German brandy
포도 브랜디|グレープ・ブランデー|Grape brandy
호주 싱글 몰트|オーストラリアン・シングル・モルト|Australian single malt
이스라엘 싱글 몰트|イスラエル・シングル・モルト|Israeli single malt
타이완 싱글 몰트|台湾シングル・モルト|Taiwanese single malt
코트 뒤 론|コート・デュ・ローヌ|Côtes du Rhône
코트 드 보르도|コート・ド・ボルドー|Côtes de Bordeaux
부즈롱 (알리고테)|ブーズロン(アリゴテ)|Bouzeron (Aligoté)
알리고테|アリゴテ|Aligoté
빈티지|ヴィンテージ|Vintage
귀양주|貴醸酒|Kijoshu
기모토|生酛|Kimoto
생주|生酒|Nama
저알코올 생주|低アルコール生酒|Low-alcohol nama
저알코올|低アルコール|Low-alcohol
고대 양조법, 단맛|古代製法・甘口|Ancient method, sweet
단맛|甘口|Sweet
산미, 생주|酸味・生酒|Tangy, nama
산미|酸味|Tangy
시즈쿠|雫|Shizuku
오칸용|お燗向き|For warming
야마하이|山廃|Yamahai
숙성|熟成|Aged
아카자케 (구마모토 전통 적주)|赤酒(熊本の伝統酒)|Akazake (traditional red sake of Kumamoto)
병내 2차 발효|瓶内二次発酵|Bottle-fermented
고산도|高酸度|High-acidity
고온 야마하이|高温山廃|Warm yamahai
와인통|ワイン樽|Wine cask
저정미|低精米|Low-polish
샤토 그리예|シャトー・グリエ|Château-Grillet
소아베 클라시코|ソアーヴェ・クラシコ|Soave Classico
필드 블렌드|フィールド・ブレンド|Field blend
세미용|セミヨン|Sémillon
페이 테로|ペイ・ドー|Pays d'Hérault
페이 데로|ペイ・ドー|Pays d'Hérault
프레스티지|プレステージ|Prestige
몽루이 쉬르 루아르|モンルイ・シュール・ロワール|Montlouis-sur-Loire
뱅 존|ヴァン・ジョーヌ|Vin Jaune
산화 숙성|酸化熟成|Oxidatively aged
포마르|ポマール|Pommard
퐁마르|ポマール|Pommard
사비니|サヴィニー|Savigny
생토뱅|サン・トーバン|Saint-Aubin
뱅 드 프랑스|ヴァン・ド・フランス|Vin de France
뱅 두 나튀렐|ヴァン・ドゥー・ナチュレル|Vin Doux Naturel
알피유|アルピーユ|Alpilles
콜리 디 살레르노|コッリ・ディ・サレルノ|Colli di Salerno
이솔라 데이 누라기|イーゾラ・デイ・ヌラーギ|Isola dei Nuraghi
트렌토|トレント|Trento
카르티체|カルティッツェ|Cartizze
루비 리저브 포트|ルビー・リザーヴ・ポート|Ruby Reserve Port
리저브 루비 포트|リザーヴ・ルビー・ポート|Reserve Ruby Port
딩가치|ディンガチ|Dingač
마스터 블렌더 셀렉션|マスターブレンダー・セレクション|Master Blender's Selection
8대 마스터 블렌더 헌정|8代目マスターブレンダー献呈|Tribute to the 8th Master Blender
셀러 마스터 셀렉션|セラーマスター・セレクション|Cellar Master's Selection
퓨어 화이트|ピュア・ホワイト|Pure White
리미티드|リミテッド|Limited
일 도레롱|オレロン島|Île d'Oléron
나폴레옹|ナポレオン|Napoléon
아이스|アイス|Ice
하이 프루프|ハイプルーフ|High proof
미즈나라 피니시|ミズナラ・フィニッシュ|Mizunara finish
이탈리아 브랜디 (아콰비테 디 비노)|イタリア・ブランデー(アクアヴィーテ・ディ・ヴィーノ)|Italian brandy (acquavite di vino)
캘리포니아 알렘빅 브랜디|カリフォルニア・アランビック・ブランデー|California alembic brandy
브랜디|ブランデー|Brandy
비숙성|未熟成|Unaged
마르 (포도 찌꺼기 브랜디)|マール(ブドウ粕ブランデー)|Marc (pomace brandy)
더블 배럴|ダブルバレル|Double barrel
배럴 프루프|バレルプルーフ|Barrel proof
캐스크 스트렝스|カスクストレングス|Cask strength
사워 매시|サワーマッシュ|Sour mash
텍사스|テキサス|Texas
콘 위스키|コーン・ウイスキー|Corn whiskey
애플 위스키|アップル・ウイスキー|Apple whiskey
스모크드|スモークド|Smoked
버번|バーボン|Bourbon
라이|ライ|Rye
논 도제|ノン・ドゼ|Non-dosé
뫼니에|ムニエ|Meunier
부브레|ヴーヴレ|Vouvray
무엘뢰|モワルー|Moelleux
코트 뒤 쥐라|コート・デュ・ジュラ|Côtes du Jura
라 클라프|ラ・クラープ|La Clape
빈 산토|ヴィン・サント|Vin Santo
코르피낫|コルピナット|Corpinnat
오베이데|オベイデ|Obaideh
메르와|メルワ|Merwah
토르자노 로소|トルジャーノ・ロッソ|Torgiano Rosso
토르지아노 로쏘|トルジャーノ・ロッソ|Torgiano Rosso
코네로|コーネロ|Conero
블랑케트 드 리무|ブランケット・ド・リムー|Blanquette de Limoux
파슈랑 뒤 빅 빌|パシュラン・デュ・ヴィック・ビル|Pacherenc du Vic-Bilh
몽바지야크|モンバジャック|Monbazillac
메토드 앙세스트랄|メトード・アンセストラル|Méthode ancestrale
메토도 클라시코|メトド・クラシコ|Metodo Classico
테라스 뒤 라르자크|テラス・デュ・ラルザック|Terrasses du Larzac
픽 생 루|ピク・サン・ルー|Pic Saint-Loup
캠벨 얼리|キャンベル・アーリー|Campbell Early
두시향형|豉香型|Chi aroma
그레카니코|グレカニコ|Grecanico
페르낭 베르즐레스|ペルナン・ヴェルジュレス|Pernand-Vergelesses
제브레 샹베르탱|ジュヴレ・シャンベルタン|Gevrey-Chambertin
사비니 레 본|サヴィニー・レ・ボーヌ|Savigny-lès-Beaune
아르데슈|アルデーシュ|Ardèche
케이프 블렌드|ケープ・ブレンド|Cape Blend
라크리마 크리스티|ラクリマ・クリスティ|Lacryma Christi
이르피니아|イルピニア|Irpinia
모스카델로|モスカデッロ|Moscadello
리포스코|レフォスコ|Refosco
베네치아 줄리아|ヴェネツィア・ジュリア|Venezia Giulia
아기오르기티코|アギオルギティコ|Agiorgitiko
모스코필레로|モスホフィレロ|Moschofilero
레이트 하비스트|レイトハーヴェスト|Late harvest
상세르 루즈|サンセール・ルージュ|Sancerre Rouge
질리오 섬|ジリオ島|Giglio Island
팔레르노 델 마시코|ファレルノ・デル・マッシコ|Falerno del Massico
살리체 살렌티노|サリチェ・サレンティーノ|Salice Salentino
알카모|アルカモ|Alcamo
치로 로쏘|チロ・ロッソ|Cirò Rosso
라그레인|ラグレイン|Lagrein
바르돌리노|バルドリーノ|Bardolino
알바나|アルバーナ|Albana
라벤나 로쏘|ラヴェンナ・ロッソ|Ravenna Rosso
벨리니|ベリーニ|Bellini
카리녜나|カリニェナ|Cariñena
고데요|ゴデーリョ|Godello
티모라소|ティモラッソ|Timorasso
로우레이루|ロウレイロ|Loureiro
제네버|ジュネヴァ|Genever
페퍼|ペッパー|Pepper
우유|ミルク|Milk
올드 톰 진|オールド・トム・ジン|Old Tom gin
메노르카 진|メノルカ・ジン|Menorca gin
컴파운드 진|コンパウンド・ジン|Compound gin
네이비 스트렝스 진|ネイビー・ストレングス・ジン|Navy strength gin
핑크 자몽 진|ピンクグレープフルーツ・ジン|Pink grapefruit gin
블러드 오렌지 진|ブラッドオレンジ・ジン|Blood orange gin
오버프루프 럼|オーバープルーフ・ラム|Overproof rum
네이비 럼|ネイビー・ラム|Navy rum
크리스탈|クリスタル|Cristalino
이중층 리큐어|二層リキュール|Layered liqueur
비터 아페리티보|ビター・アペリティーヴォ|Bitter aperitivo
로제 베르무트|ロゼ・ベルモット|Rosé vermouth
프루트|フルーツ|Fruit
허니|ハニー|Honey
세종|セゾン|Saison
뮌헨|ミュンヘン|Munich
메르첸|メルツェン|Märzen
알트비어|アルトビア|Altbier
체코 앰버 라거|チェコ・アンバー・ラガー|Czech amber lager
체코 라거|チェコ・ラガー|Czech lager
오스트리아 라거|オーストリア・ラガー|Austrian lager
체츠비어|ツヴィッケル|Zwickl
잉글리시|イングリッシュ|English
잉글리시 비터|イングリッシュ・ビター|English bitter
올드|オールド|Old
스트롱 비터|ストロング・ビター|Strong bitter
세션|セッション|Session
스팀 비어|スチームビア|Steam beer
밀크|ミルク|Milk
사워|サワー|Sour
뉴잉글랜드|ニューイングランド|New England
러시안|ロシアン|Russian
진저 에일|ジンジャーエール|Ginger ale
사츠마 고구마 앰버 라거|さつまいも アンバー・ラガー|Satsuma sweet potato amber lager
슈바르츠|シュヴァルツ|Schwarzbier
발틱|バルティック|Baltic
필스|ピルス|Pils
비어|ビール|Beer
전통 탁주|伝統濁酒|Traditional takju
탁주|濁酒|Takju
증류식 홍주|蒸留式紅酒|Distilled hongju
키모토|生酛|Kimoto
미국 브랜디|アメリカ・ブランデー|American brandy
스페인 브랜디|スペイン・ブランデー|Spanish brandy
이탈리아 브랜디|イタリア・ブランデー|Italian brandy
아르메니아 브랜디|アルメニア・ブランデー|Armenian brandy
남아공 포트 스틸 브랜디|南アフリカ・ポットスチル・ブランデー|South African pot still brandy
자메이카 럼|ジャマイカ・ラム|Jamaican rum
대한민국 싱글 몰트|韓国シングル・モルト|Korean single malt
퐁당|フォンダン|Fondant
1er 크뤼|1er Cru|1er Cru
`;
  const P = `
롯데칠성음료|ロッテ七星飲料|Lotte Chilsung
롯데칠성|ロッテ七星飲料|Lotte Chilsung
롯데주류|ロッテ酒類|Lotte Liquor
화요|火堯|Hwayo
해창주조장|海倉酒造場|Haechang Brewery
드링크인터내셔날|ドリンク・インターナショナル|Drinks International (Korea)
드링크인터내셔널|ドリンク・インターナショナル|Drinks International (Korea)
골든블루|ゴールデンブルー|Golden Blue
오미나라|オミナラ|Ominara
배상면주가|ペサンミョン酒家|Baesangmyun Brewery
디아지오코리아|ディアジオ・コリア|Diageo Korea
농암종택|聾巖宗宅|Nongam Jongtaek
쓰리소사이어티스|スリーソサエティーズ|Three Societies
김창수위스키증류소|キム・チャンス・ウイスキー蒸溜所|Kim Chang Soo Whisky Distillery
한라산소주|漢拏山焼酎|Hallasan Soju
한라산|漢拏山|Hallasan
국순당여주명주|麹醇堂 驪州名酒|Kooksoondang Yeoju Myeongju
국순당|麹醇堂|Kooksoondang
태인합동주조장|泰仁合同酒造場|Taein Brewery
원스피리츠|ウォンスピリッツ|Won Spirits
서울장수|ソウル長寿|Seoul Jangsoo
복순도가|福順都家|Boksoondoga
배혜정도가|ペ・ヘジョン都家|Baehyejung Doga
제주맥주|済州ビール|Jeju Beer
세븐브로이|セブンブロイ|Sevenbräu
맥키스컴퍼니|マッキスカンパニー|Mackiss Company
남한산성소주|南漢山城焼酎|Namhansanseong Soju
선양소주|鮮洋焼酎|Sunyang Soju
감홍로|甘紅露|Gamhongno
진도홍주|珍島紅酒|Jindo Hongju
토끼소주|トッキ焼酎|Tokki Soju
술샘|スルセム|Sulseam
금정산성토산주|金井山城土産酒|Geumjeongsanseong
이동주조|二東酒造|Idong Brewery
대강양조장|大崗醸造場|Daegang Brewery
덕산양조|徳山醸造|Deoksan Brewery
한강주조|漢江酒造|Hangang Brewery
신평양조장|新平醸造場|Shinpyeong Brewery
무학|舞鶴|Muhak
도란원 (샤토 미소)|トランウォン(シャトー・ミソ)|Doranwon (Chateau Miso)
그랑꼬또 (한국와인)|グランコト(韓国ワイン)|Grand Coteau (Korean wine)
더쎄를라잇브루잉|ザ・セルライト・ブルーイング|The Satellite Brewing
예산사과와인|礼山りんごワイン|Yesan Apple Wine
`;
  const { lang } = window.I18N, X = window.I18N_X, ja = lang === "ja", H = /[가-힣]/;
  // 중국어: 일본어 한자 표기를 간체자로 바꾼다
  const T1 = "倉勝馬馬徳慶懐斉新広庫廈張彦後東條楡樟沢済湾漢澠瀋瀏灘焼爾犁産竜粛紅綿義聞聾興蔵蔚藺蘭訪諏論諸豊貫賀賢軽輪連進遠遼鄧醸鈴錦鎮長門陽隴雲順驪鮮鳳鶴麹黒済両仏実国気浜発醤薬貴剤飲過宝県関双巻営鉄覚雑甕濁紹専種壩伝統無東麦銀豚単質時児浄経鹸聖薫闘団寧陝島賓瀘習楊蘇遷華龍愛岡鳥葉静宮韓財廃見機溝樹戸煙場飯崍鐘優鮭塩穀粮麺醞菓";
  const T2 = "仓胜马马德庆怀齐新广库厦张彦后东条榆樟泽济湾汉渑沈浏滩烧尔犁产龙肃红绵义闻聋兴藏蔚蔺兰访诹论诸丰贯贺贤轻轮连进远辽邓酿铃锦镇长门阳陇云顺骊鲜凤鹤曲黑济两佛实国气滨发酱药贵剂饮过宝县关双卷营铁觉杂瓮浊绍专种坝传统无东麦银豚单质时儿净经碱圣薰斗团宁陕岛宾泸习杨苏迁华龙爱冈鸟叶静宫韩财废见机沟树户烟场饭崃钟优鲑盐谷粮面酝果";
  const zhs = (s) => s.replace(/超辛口/g, "特干").replace(/辛口/g, "干").replace(/中甘口/g, "半甜").replace(/甘口/g, "甜").replace(/豚肉熟成/g, "猪肉陈酿").replace(/熟成/g, "陈酿").replace(/洋梨/g, "西洋梨").replace(/木苺/g, "树莓")
    .replace(/[^\x00-\x7f]/g, (c) => { const i = T1.indexOf(c); return i < 0 ? c : T2[i]; });
  const pick = (j, e) => (ja ? j : lang === "zh" && !/[\u3040-\u30ff]/.test(j) && /[\u4e00-\u9fff]/.test(j) ? zhs(j) : e);
  const load = (raw) => new Map(raw.trim().split("\n").map((l) => { const [k, j, e, z] = l.split("|"); return [k, (lang === "zh" && z) || pick(j, e)]; }));
  const D = { R: load(R), S: load(S), P: load(P) };
  const ok = (v) => (v && !H.test(v) && v.length <= 40 && !/[.。:：]\s*$/.test(v) ? v : null);   // 음식 안내용 긴 문장은 이름으로 쓰지 않는다
  const W = { ...(ja ? X.wja : X.wen), ...(X.wml?.[lang] || {}) };
  const PART = new Set("델 데 드 뒤 레 르 라 생 그랑 꼬뜨 코트 그랑드 바 샤또네프 파프 빌라주 드라이 샤르도네 화이트 로제 블렌디드 샤토 샤또".split(" "));   // 지명 안에서 혼자서는 뜻이 없는 말
  const find = (k, dicts) => {
    if (!H.test(k)) return k;
    for (const d of dicts) if (D[d].has(k)) return D[d].get(k);
    if (dicts[0] === "R") {
      if (PART.has(k)) return null;
      let v = ok(window.I18N.t(k)); if (lang === "zh" && (!v || /[A-Za-z]/.test(v)) && X.wja[k] && !/[\u3040-\u30ff]/.test(X.wja[k])) v = zhs(X.wja[k]);
      if (v && !(k.includes(" ") && /[ ,・]/.test(v))) return v;   // "토스카나 몬탈치노" 처럼 묶인 값은 나눠서 찾는다
      return ok(W[k]);
    }
    return ok(window.I18N.t(k)) || ok(W[k]);
  };
  // 띄어 쓴 말을 가장 긴 이름부터 맞춰 나눈다. 모르는 말은 null
  const split = (s, dicts) => {
    const w = s.trim().split(/\s+/), out = [];
    for (let i = 0; i < w.length;) {
      let j = w.length, v = null;
      for (; j > i; j--) if ((v = find(w.slice(i, j).join(" "), dicts)) != null) break;
      if (v == null) { out.push(null); i++; } else { out.push(v); i = j; }
    }
    return out;
  };
  const VALLEY = { 밸리: ["・ヴァレー", " Valley"], 카운티: ["郡", " County"] };
  function placePart(s) {   // 넓은 곳 → 좁은 곳 순서의 이름 목록
    const whole = find(s, ["R"]); if (whole) return [whole];
    const m = s.match(/^(.+?)\s*\((.+)\)$/); if (m) return [...placePart(m[1]), ...placePart(m[2])];
    const out = []; let buf = [];
    const flush = () => { if (buf.length) out.push(...split(buf.join(" "), ["R"])); buf = []; };
    for (const w of s.split(/\s+/)) {
      if (VALLEY[w] && buf.length) {
        const full = find([...buf.slice(-1), w].join(" "), ["R"]) || find([...buf.slice(-2), w].join(" "), ["R"]);
        if (full) { buf.push(w); continue; }
        flush(); const p = out.pop(); if (p) out.push(p + (ja ? VALLEY[w][0] : VALLEY[w][1]));
      } else buf.push(w);
    }
    flush(); return out.filter((v) => v && !/^\d+$/.test(v));
  }
  const E = (v) => !v || v === "—";
  function place(it) {
    const c = E(it.country) ? null : find(it.country, ["R"]), parts = E(it.region) ? [] : it.region.split(/[·\/](?![^(]*\))/).map((p) => placePart(p.trim()));
    const cjk = ja || lang === "zh", sep = cjk ? "・" : " / ";
    const order = (a) => (cjk ? a.join(" ") : [...a].reverse().join(", "));
    const uniq = parts.map((a) => a.filter((x, i) => x !== c && a.indexOf(x) === i)).filter((a) => a.length);
    // "보르도 물리·리스트락" — 앞 산지가 뒤에도 걸리면 한 번만 쓴다
    const shared = uniq.length > 1 && uniq[0].length > 1 && uniq.slice(1).every((a) => a.length === 1);
    const r = shared ? order([...uniq[0].slice(0, -1), [uniq[0].at(-1), ...uniq.slice(1).map((a) => a[0])].join(sep)]) : uniq.map(order).join(sep);
    if (c && r.startsWith(c)) return r;
    return cjk ? [c, r].filter(Boolean).join(" ") : [r, c].filter(Boolean).join(", ");
  }
  const joinS = (a) => (ja || lang === "zh" ? a.reduce((x, y) => x + (!x ? "" : /[A-Za-z0-9.]$/.test(x) || /^[A-Za-z0-9]/.test(y) ? " " : /[ァ-ヶー]$/.test(x) && /^[ァ-ヶ]/.test(y) ? "・" : "") + y, "") : a.join(" "));
  function name(s) {
    const whole = find(s, ["S", "R"]); if (whole) return whole;
    if (/ · /.test(s)) return s.split(" · ").map(name).filter(Boolean).join(" · ");
    const m = s.match(/^(.+?)\s*\((.+)\)$/);
    if (m) { const a = name(m[1]), b = name(m[2]); return a && b ? a + (ja ? `(${b})` : ` (${b})`) : a; }
    if (/[\/·,]/.test(s)) return s.split(/\s*[\/·,]\s*/).map(name).filter(Boolean).join(ja ? "・" : " / ");
    const a = split(s, ["S", "R"]); return a.includes(null) ? "" : joinS(a);
  }
  /** 자동 설명 한 줄. 내가 저장한 술에 모르는 말이 있으면 null (원래 문장을 그대로 보여 준다) */
  window.AutoDesc = (it, catKo) => {
    const style0 = (it.style && name(it.style)) || name(catKo || "") || "", where = place(it);
    const by = !it.producer || /칵테일$/.test(it.producer) ? "" : find(it.producer, ["P"]) || "";
    const jp = (s) => (it.country === "일본" && !ja ? s.replace(/\bsoju\b/gi, "Shochu") : s);   // 일본 소주는 쇼추
    const abv = it.abv && !H.test(it.abv) ? it.abv : "";
    const style = jp(style0);
    if (it.user && ((it.style && !name(it.style)) || (it.producer && !by) || (it.region && !E(it.region) && !placePart(it.region).length))) return null;
    if (!style) return null;
    if (ja) return `${by ? by + "による" : ""}${where ? where + "産の" : ""}${style}${abv ? `(${abv})` : ""}。`;
    if (lang === "zh") return `${style}${where ? "，" + where : ""}${by ? "，" + by + " 出品" : ""}${abv ? `（${abv}）` : ""}。`;
    const T = { en: ["from", "by"], fr: ["—", "par"], it: ["—", "di"] }[lang];
    return `${style}${where ? ` ${T[0]} ${where}` : ""}${by ? `${lang === "en" ? "" : ","} ${T[1]} ${by}` : ""}${abv ? ` (${abv})` : ""}.`;
  };
})();
