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
없음|なし|None
웹에서 찾기|ウェブで探す|Search the web
기타·미상|その他・不明|Other / unknown
가격 미상|価格不明|Price unknown`.split("\n").map((l) => l.split("|")));
window.I18N_X.pat.push(
  [/^(.+) 현지 (\S+) 기준$/, "$1 現地価格($2あたり)", "$1 local, per $2"],
  [/^(\S+) (\S+) 소매 통상가\(등급 기준\)$/, "$1 $2 小売の通常価格(等級基準)", "$1 $2 typical retail (by grade)"],
  [/^향 (.+)$/, "香り $1", "Nose: $1"], [/^맛 (.+)$/, "味わい $1", "Palate: $1"],
  [/^(.+) ([A-Z]+)급$/, "$1 $2クラス", "$1 $2 grade"],
  [/^평가 기준: (.+)$/, "評価基準: $1", "Rated by: $1"],
  [/^(\d{4}) 빈티지 (.+)$/, "$1年ヴィンテージ $2", "$1 vintage $2"],
  [/^([A-Z]+)급$/, "$1クラス", "$1 grade"],
);
for (const l of `더프타운|ダフタウン
파리|パリ
지라르두프|ジラルドゥフ
나바리|名張
산시성|山西省
미들턴|ミドルトン
코크|コーク
금박|金箔
라벨별|ラベル別
카스티용|カスティヨン
아몬티야도|アモンティリャード
로카몬피나|ロッカモンフィーナ
코르피나트|コルピナット
블렌드|ブレンド
맥아|麦芽
옥수수|トウモロコシ
수수|コーリャン
호밀|ライ麦
밀|小麦
찹쌀|もち米
포도|ブドウ
글레라|グレーラ
코르비나|コルヴィーナ
네로|ネロ
다볼라|ダーヴォラ`.split("\n")) { const [k, v] = l.split("|"); window.I18N_X.wja[k] = v; }
