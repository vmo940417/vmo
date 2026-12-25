/* 오늘술상 — 품종·종류의 일반적인 맛 (v368)
 * 병마다의 테이스팅 노트가 아니라 '이 품종·종류가 보통 어떤 맛인지'다. 화면에도 그렇게 적는다.
 * 궁합 계산용 분류(Pairing.styleOf)는 모르는 품종을 비슷한 것으로 어림잡으므로 여기서는 쓰지 않고,
 * 품종·종류가 분명한 술에만 자료를 붙인다. 분명하지 않으면 of() 가 null 을 주고 화면에 아무것도 쓰지 않는다. */
(() => {
  // 열쇠|한국어|영어|맛 0~5|흔한 향   — 맛 순서: r 레드 = 산도 당도 바디 탄닌 향 / w 화이트·기타 와인·우메슈 = 산도 당도 바디 향 / s 사케·발효주 = 산도 당도 바디 감칠맛 향 / d 증류주 = 당도 바디 향 오크 / b 맥주 = 쓴맛 당도 바디 산도 향
  const RAW = `
r|cab|카베르네 소비뇽|Cabernet Sauvignon|3.5 .5 4.5 4.5 3.5|블랙커런트,삼나무,블랙체리
r|cabfranc|카베르네 프랑|Cabernet Franc|3.5 .5 3 3 3.5|라즈베리,피망,제비꽃
r|carmenere|카르메네르|Carmenère|3 .5 4 3 3.5|블랙베리,피망,후추
r|petitverdot|프티 베르도|Petit Verdot|4 .5 4.5 4.5 3.5|블랙베리,제비꽃,감초
r|merlot|메를로|Merlot|3 .5 3.5 3 3|자두,블랙체리,초콜릿
r|pinot|피노 누아|Pinot Noir|4 .5 3 2 4|체리,라즈베리,버섯
r|syrah|시라 / 쉬라즈|Syrah / Shiraz|3 1 4.5 4 4|블랙베리,후추,훈연
r|petitesirah|프티 시라|Petite Sirah|3.5 1 5 5 3.5|블루베리,초콜릿,후추
r|pinotage|피노타지|Pinotage|3 1 4 3.5 4|블랙베리,훈연,커피
r|grenache|그르나슈|Grenache|2.5 1 3.5 2.5 3.5|딸기,감초,허브
r|mourvedre|무르베드르 (모나스트렐)|Mourvèdre (Monastrell)|3 .5 4.5 4 3.5|블랙베리,가죽,허브
r|cinsault|생소|Cinsault|3 .5 2.5 2 3.5|딸기,장미,허브
r|carignan|카리냥|Carignan|4 .5 3.5 3.5 3|크랜베리,감초,허브
r|malbec|말벡|Malbec|3 1 4 3.5 3.5|자두,블루베리,제비꽃
r|tannat|타나|Tannat|4 .5 5 5 3.5|블랙베리,초콜릿,훈연
r|sangiovese|산지오베제|Sangiovese|4.5 .5 3 3.5 3|체리,토마토잎,허브
r|montepulciano|몬테풀치아노|Montepulciano|3.5 .5 4 3.5 3|체리,자두,허브
r|aglianico|알리아니코|Aglianico|4.5 .5 4.5 5 3.5|블랙체리,가죽,훈연
r|nerodavola|네로 다볼라|Nero d'Avola|3 1 4 3 3.5|블랙체리,자두,감초
r|nerello|네렐로 마스칼레제|Nerello Mascalese|4.5 .5 3 3.5 4|체리,장미,미네랄
r|frappato|프라파토|Frappato|4 .5 2 1.5 4|딸기,장미,석류
r|negroamaro|네그로아마로|Negroamaro|3 1 4 3 3.5|자두,블랙베리,허브
r|sagrantino|사그란티노|Sagrantino|3.5 .5 5 5 3.5|블랙베리,자두,계피
r|teroldego|테롤데고|Teroldego|4 .5 3.5 3 3.5|블랙체리,블루베리,허브
r|nebbiolo|네비올로|Nebbiolo|4.5 .5 4 5 4|장미,체리,타르
r|barbera|바르베라|Barbera|4.5 .5 3 2 3|체리,자두,감초
r|dolcetto|돌체토|Dolcetto|2.5 .5 3 3 3|자두,블랙베리,아몬드
r|corvina|코르비나 (발폴리첼라)|Corvina (Valpolicella)|4 .5 3 2.5 3.5|체리,라즈베리,계피
r|amarone|아마로네|Amarone|3 1.5 5 3.5 4.5|건포도,체리,초콜릿
r|recioto|레치오토|Recioto|3 4.5 4.5 3 4.5|건포도,체리,초콜릿
r|tempranillo|템프라니요|Tempranillo|3 .5 3.5 3.5 3|체리,가죽,바닐라
r|touriga|투리가 (포르투갈 품종)|Touriga (Portuguese grapes)|3.5 .5 4.5 4 4|블랙베리,제비꽃,허브
r|mencia|멘시아|Mencía|4 .5 3 2.5 4|라즈베리,제비꽃,미네랄
r|zinfandel|진판델 / 프리미티보|Zinfandel / Primitivo|2.5 1.5 4.5 3 4|블랙베리,후추,건포도
r|gamay|가메|Gamay|4 .5 2 1.5 3.5|딸기,체리,제비꽃
r|saperavi|사페라비|Saperavi|4.5 .5 4.5 4.5 3.5|블랙베리,자두,후추
r|xinomavro|시노마브로|Xinomavro|4.5 .5 3.5 4.5 4|딸기,토마토잎,올리브
r|agiorgitiko|아기오르기티코|Agiorgitiko|3 .5 3.5 3 3.5|체리,자두,계피
r|blaufrankisch|블라우프랭키슈|Blaufränkisch|4 .5 3 3 3.5|체리,블랙베리,후추
r|bonarda|보나르다|Bonarda|3 .5 3.5 2.5 3|체리,자두,감초
w|chardonnay|샤르도네|Chardonnay|3.5 .5 3.5 3|사과,레몬,버터
w|chablis|샤블리|Chablis|4.5 .5 2.5 2.5|청사과,레몬,미네랄
w|sauvblanc|소비뇽 블랑|Sauvignon Blanc|5 .5 2 4.5|자몽,패션프루트,허브
w|semillon|세미용|Sémillon|3 .5 3.5 2.5|레몬,꿀,견과
w|riesling|리슬링|Riesling|5 1.5 2 4|라임,청사과,복숭아
w|rieslingoff|리슬링 (약간 단맛)|Riesling (off-dry)|4.5 3 2 4|살구,꿀,라임
w|gewurz|게뷔르츠트라미너|Gewürztraminer|2.5 2 3.5 5|리치,장미,생강
w|chenin|슈냉 블랑|Chenin Blanc|4.5 1.5 3 3.5|사과,모과,꿀
w|albarino|알바리뇨|Albariño|4.5 .5 2 3.5|레몬,복숭아,바다 내음
w|pinotgris|피노 그리 / 피노 그리지오|Pinot Gris / Grigio|3.5 .5 2.5 2.5|배,레몬,아몬드
w|pinotblanc|피노 블랑|Pinot Blanc|3.5 .5 2.5 2|사과,배,아몬드
w|viognier|비오니에|Viognier|2 1 4 5|살구,복숭아,흰 꽃
w|gruner|그뤼너 펠트리너|Grüner Veltliner|4 .5 2.5 3|후추,청사과,허브
w|garganega|가르가네가 (소아베)|Garganega (Soave)|3.5 .5 2.5 2.5|배,레몬,아몬드
w|vermentino|베르멘티노|Vermentino|3.5 .5 2.5 3|레몬,허브,아몬드
w|torrontes|토론테스|Torrontés|3 1 2.5 5|흰 꽃,복숭아,오렌지
w|verdejo|베르데호|Verdejo|4 .5 2.5 4|자몽,허브,아몬드
w|fiano|피아노|Fiano|3.5 .5 3.5 3.5|배,견과,꿀
w|verdicchio|베르디키오|Verdicchio|4 .5 2.5 2.5|레몬,사과,아몬드
w|viura|비우라 (마카베오)|Viura (Macabeo)|3.5 .5 2.5 2.5|사과,레몬,흰 꽃
w|assyrtiko|아시르티코|Assyrtiko|5 .5 3 3|레몬,미네랄,바다 내음
w|koshu|고슈|Koshu|3.5 .5 1.5 2.5|유자,배,흰 꽃
w|cortese|코르테제 (가비)|Cortese (Gavi)|4 .5 2 2.5|레몬,청사과,아몬드
w|arneis|아르네이스|Arneis|3 .5 2.5 3|배,살구,아몬드
w|greco|그레코|Greco|4 .5 3 3|복숭아,레몬,미네랄
w|savagnin|사바냉|Savagnin|4.5 .5 3.5 4|호두,사과,레몬
w|falanghina|팔랑기나|Falanghina|4 .5 2.5 3|레몬,복숭아,흰 꽃
w|vernaccia|베르나차|Vernaccia|3.5 .5 2.5 2.5|레몬,사과,아몬드
w|ribolla|리볼라 지알라|Ribolla Gialla|4.5 .5 2.5 2.5|레몬,사과,미네랄
w|carricante|카리칸테|Carricante|5 .5 2.5 3|레몬,청사과,미네랄
w|marsanne|마르산 · 루산|Marsanne / Roussanne|2.5 .5 4 3.5|배,꿀,견과
w|grenacheblanc|그르나슈 블랑|Grenache Blanc|2.5 .5 3.5 2.5|배,복숭아,허브
w|rkatsiteli|르카치텔리|Rkatsiteli|4.5 .5 3 3|모과,사과,허브
w|friulano|프리울라노|Friulano|3 .5 3 3|배,아몬드,허브
w|aligote|알리고테|Aligoté|4.5 .5 2 2.5|레몬,청사과,미네랄
w|silvaner|실바너|Silvaner|3.5 .5 2.5 2|배,사과,허브
w|melon|믈롱 드 부르고뉴 (뮈스카데)|Melon de Bourgogne (Muscadet)|4.5 .5 1.5 2|레몬,미네랄,바다 내음
w|godello|고데요|Godello|3.5 .5 3 3|사과,레몬,미네랄
w|furmint|푸르민트|Furmint|5 .5 3 3|사과,배,미네랄
w|muscat|머스캣|Muscat|3 2.5 2.5 5|머스캣 포도,오렌지,장미
w|rose|로제 와인|Rosé|3.5 1 2 3|딸기,자몽,허브
w|champagne|샴페인 · 전통방식 스파클링|Champagne / traditional method|5 1 2.5 3|레몬,구운 빵,사과
w|prosecco|프로세코|Prosecco|3.5 1.5 1.5 3|배,청사과,흰 꽃
w|cava|카바|Cava|4 1 2 2.5|레몬,사과,구운 빵
w|sparkling|스파클링 와인|Sparkling wine|4 1.5 2 3|사과,레몬,흰 꽃
r|lambrusco|람브루스코|Lambrusco|4 2 2.5 2 3.5|딸기,체리,제비꽃
w|brachetto|브라케토|Brachetto|3 4 1.5 4.5|딸기,장미,라즈베리
w|moscato|모스카토 다스티|Moscato d'Asti|3.5 4 1.5 4.5|복숭아,머스캣 포도,오렌지
w|port|포트 와인|Port|2.5 5 5 4.5|건포도,무화과,초콜릿
w|madeira|마데이라|Madeira|4.5 3.5 4 4.5|캐러멜,호두,오렌지
w|fino|피노 · 만사니야 셰리|Fino / Manzanilla sherry|3 0 2.5 3.5|아몬드,구운 빵,바다 내음
w|oloroso|올로로소 · 아몬티야도 셰리|Oloroso / Amontillado sherry|3 1 4 4.5|호두,건포도,캐러멜
w|px|페드로 히메네스 셰리|Pedro Ximénez sherry|2 5 5 4.5|건포도,무화과,초콜릿
w|noble|귀부 스위트 와인|Botrytis sweet wine|3.5 5 4.5 4.5|꿀,살구,오렌지
w|icewine|아이스와인|Ice wine|4.5 5 4 4.5|꿀,복숭아,파인애플
s|junmai|준마이|Junmai|3 1.5 3.5 4 2.5|쌀,곡물,버섯
s|junmaiginjo|준마이 긴조|Junmai Ginjo|2.5 1.5 2.5 3 4|사과,배,쌀
s|junmaidaiginjo|준마이 다이긴조|Junmai Daiginjo|2 2 2 2 5|멜론,복숭아,흰 꽃
s|daiginjo|다이긴조|Daiginjo|2 1.5 2 2 5|멜론,사과,흰 꽃
s|ginjo|긴조|Ginjo|2 1.5 2 2 4|사과,배,흰 꽃
s|honjozo|혼조조|Honjozo|2.5 1 2.5 2.5 2|쌀,곡물,배
s|kimoto|기모토 / 야마하이|Kimoto / Yamahai|4 1 4 4.5 3|쌀,요구르트,버섯
s|nama|나마자케 (생주)|Namazake (unpasteurized)|3.5 2 3 3 4|사과,멜론,쌀
s|nigori|니고리|Nigori|2 3.5 4 2.5 3|쌀,요구르트,바나나
s|koshuaged|숙성 사케|Aged sake|3.5 3 4.5 4.5 4.5|캐러멜,간장,호두
s|sakesparkling|스파클링 사케|Sparkling sake|2.5 3 1.5 1 3.5|사과,배,쌀
s|makgeolli|막걸리|Makgeolli|3.5 2.5 3 2.5 2.5|쌀,요구르트,사과
s|yakju|약주 · 청주|Yakju / Cheongju|3 2 3 3.5 3|쌀,곡물,배
s|huangjiu|황주 (소흥주)|Huangjiu (Shaoxing)|2.5 2 3.5 4 4|캐러멜,대추,간장
w|bokbunja|복분자주|Bokbunja (black raspberry wine)|3 3.5 3 4|블랙베리,라즈베리,자두
w|umeshu|매실주|Plum wine (umeshu)|4 4 2.5 4|매실,살구,아몬드
w|omija|오미자주|Omija wine|4.5 3 2.5 4|크랜베리,라즈베리,허브
w|yuzu|유자 리큐어|Yuzu liqueur|4.5 4 2 4.5|유자,오렌지,흰 꽃
d|imo|고구마 소주 (이모 쇼추)|Sweet potato shochu|1.5 3 4 0|고구마,흙,흰 꽃
d|mugi|보리 소주 (무기 쇼추)|Barley shochu|1 2 3 .5|곡물,견과,구운 빵
d|kome|쌀 소주 (고메 쇼추)|Rice shochu|1 2 3 0|쌀,배,흰 꽃
d|kokuto|흑당 소주|Brown sugar shochu|1.5 2.5 3.5 .5|흑설탕,바닐라,바나나
d|sojudist|증류식 소주|Distilled soju|.5 2.5 3 .5|쌀,곡물,배
d|sojudil|희석식 소주|Diluted soju|1 1.5 1 0|곡물
d|scotch|스카치 위스키|Scotch whisky|1.5 3 4 3|꿀,바닐라,사과
d|sherrycask|셰리 캐스크 위스키|Sherry cask whisky|2 4 4.5 4|건포도,무화과,초콜릿
d|peated|피트 위스키|Peated whisky|1 4 5 3|훈연,바다 내음,약초
d|bourbon|버번 위스키|Bourbon whiskey|2.5 4 4 4.5|바닐라,캐러멜,구운 오크
d|rye|라이 위스키|Rye whiskey|1.5 3.5 4 4|후추,계피,캐러멜
d|irish|아이리시 위스키|Irish whiskey|1.5 2.5 3.5 2.5|꿀,사과,곡물
d|jpwhisky|일본 위스키|Japanese whisky|1.5 3 4 3|꿀,사과,구운 오크
d|whisky|위스키|Whisky|1.5 3 4 3|바닐라,꿀,구운 오크
d|cognac|꼬냑 VS · VSOP|Cognac VS / VSOP|2 3.5 4.5 3|살구,바닐라,흰 꽃
d|cognacxo|꼬냑 XO|Cognac XO|2.5 5 5 4|건포도,견과,시가
d|armagnac|아르마냑|Armagnac|2 4 4.5 4|자두,바닐라,계피
d|calvados|칼바도스|Calvados|2 3.5 4.5 3|사과,계피,바닐라
d|bjsauce|장향형 백주|Sauce-aroma baijiu|1 4.5 5 0|간장,구운 빵,견과
d|bjstrong|농향형 백주|Strong-aroma baijiu|1.5 4 5 0|파인애플,배,곡물
d|bjlight|청향형 백주|Light-aroma baijiu|.5 2.5 3 0|곡물,배,사과
d|vodka|보드카|Vodka|.5 2 1 0|곡물,레몬
d|gin|진|Gin|.5 2 4.5 0|주니퍼,레몬,허브
d|rumwhite|화이트 럼|White rum|1 2 2.5 .5|사탕수수,바닐라,레몬
d|rumdark|다크 · 숙성 럼|Dark / aged rum|2.5 4 4.5 4|흑설탕,바닐라,캐러멜
d|agricole|아그리콜 럼|Rhum agricole|1 3 4.5 1.5|사탕수수,허브,레몬
d|rum|럼|Rum|2 3 4 2.5|흑설탕,바닐라,바나나
d|tequila|데킬라 블랑코|Tequila blanco|1 2.5 4 0|아가베,레몬,후추
d|reposado|데킬라 레포사도|Tequila reposado|1.5 3 4 2.5|아가베,바닐라,꿀
d|anejo|데킬라 아녜호|Tequila añejo|2 4 4.5 4|캐러멜,바닐라,아가베
d|mezcal|메스칼|Mezcal|.5 3 5 .5|훈연,아가베,허브
w|vermouth|베르무트|Vermouth|2.5 3.5 3 4.5|허브,오렌지,바닐라
d|bitterliq|아마로 · 허브 리큐어|Amaro / herbal liqueur|3.5 3.5 5 .5|약초,오렌지,허브
d|orangeliq|오렌지 리큐어|Orange liqueur|4 3 4.5 .5|오렌지,꿀,바닐라
d|creamliq|크림 리큐어|Cream liqueur|4.5 4.5 3.5 .5|초콜릿,커피,바닐라
b|lager|라거|Lager|2 1 2 1 1.5|곡물,구운 빵
b|lightlager|라이트 라거|Light lager|1 1 1 1 1|곡물
b|pilsner|필스너|Pilsner|3.5 1 2.5 1 2.5|홉,구운 빵,허브
b|stronglager|스트롱 라거|Strong lager|2 2.5 3.5 1 2.5|곡물,꿀,구운 빵
b|bock|복 · 도펠복|Bock / Doppelbock|2 3.5 4.5 1 3.5|캐러멜,구운 빵,건포도
b|darklager|흑맥주 라거 (둔켈·슈바르츠)|Dark lager (Dunkel / Schwarz)|2 2 3 1 3|구운 빵,캐러멜,커피
b|paleale|페일 에일|Pale ale|3.5 1.5 2.5 1 3.5|홉,오렌지,캐러멜
b|ipa|IPA|IPA|4.5 1.5 3 1 4.5|홉,자몽,오렌지
b|dipa|더블 IPA|Double IPA|5 2 4 1 5|홉,자몽,파인애플
b|wheat|밀맥주|Wheat beer|1.5 2 3 2 4|바나나,오렌지,구운 빵
b|stout|스타우트 · 포터|Stout / Porter|3.5 2 4 1.5 4|커피,초콜릿,구운 빵
b|brown|브라운 에일|Brown ale|2.5 2.5 3 1 3|견과,캐러멜,구운 빵
b|bitter|잉글리시 비터|English bitter|3.5 1.5 2.5 1 3|홉,캐러멜,구운 빵
b|tripel|벨지안 트리펠|Belgian tripel|2.5 2.5 3.5 1.5 4|바나나,오렌지,후추
b|dubbel|벨지안 두벨 · 쿼드루펠|Belgian dubbel / quadrupel|2 3.5 4 1.5 4.5|건포도,캐러멜,바나나
b|belgian|벨지안 에일|Belgian ale|2.5 2 3 1.5 4|바나나,오렌지,후추
b|saison|세종|Saison|3 1 2.5 2 4|후추,레몬,허브
b|sour|사워 · 람빅|Sour / Lambic|1 2 2 5 4|레몬,청사과,체리
b|cider|사이다 (사과술)|Cider|1 2.5 2 3.5 3|사과,배,꿀`;
  const G = {};
  for (const l of RAW.trim().split("\n")) { const [k, id, ko, en, p, a] = l.split("|"); G[id] = { k, id, ko, en, p: p.split(" ").map(Number), a: a.split(",") }; }
  const NAMES = `cab|カベルネ・ソーヴィニヨン|赤霞珠
cabfranc|カベルネ・フラン|品丽珠
carmenere|カルメネール|佳美娜
petitverdot|プティ・ヴェルド|小味儿多
merlot|メルロー|梅洛
pinot|ピノ・ノワール|黑皮诺
syrah|シラー / シラーズ|西拉 / 设拉子
petitesirah|プティ・シラー|小西拉
pinotage|ピノタージュ|皮诺塔吉
grenache|グルナッシュ|歌海娜
mourvedre|ムールヴェードル|慕合怀特
cinsault|サンソー|神索
carignan|カリニャン|佳丽酿
malbec|マルベック|马尔贝克
tannat|タナ|丹娜
sangiovese|サンジョヴェーゼ|桑娇维塞
montepulciano|モンテプルチアーノ|蒙特布查诺
aglianico|アリアニコ|艾格尼科
nerodavola|ネロ・ダーヴォラ|黑珍珠
nerello|ネレッロ・マスカレーゼ|马斯卡斯奈莱洛
frappato|フラッパート|弗莱帕托
negroamaro|ネグロアマーロ|黑曼罗
sagrantino|サグランティーノ|萨格兰蒂诺
teroldego|テロルデゴ|泰罗德格
nebbiolo|ネッビオーロ|内比奥罗
barbera|バルベーラ|巴贝拉
dolcetto|ドルチェット|多姿桃
corvina|コルヴィーナ(ヴァルポリチェッラ)|科维纳(瓦坡里切拉)
amarone|アマローネ|阿玛罗尼
recioto|レチョート|雷乔托
tempranillo|テンプラニーリョ|丹魄
touriga|トウリガ(ポルトガル品種)|国产多瑞加(葡萄牙品种)
mencia|メンシア|门西亚
zinfandel|ジンファンデル / プリミティーヴォ|仙粉黛 / 普里米蒂沃
gamay|ガメイ|佳美
saperavi|サペラヴィ|萨别拉维
blaufrankisch|ブラウフレンキッシュ|蓝佛朗克
bonarda|ボナルダ|伯纳达
chardonnay|シャルドネ|霞多丽
chablis|シャブリ|夏布利
sauvblanc|ソーヴィニヨン・ブラン|长相思
semillon|セミヨン|赛美蓉
riesling|リースリング|雷司令
rieslingoff|リースリング(やや甘口)|雷司令(微甜)
gewurz|ゲヴュルツトラミネール|琼瑶浆
chenin|シュナン・ブラン|白诗南
albarino|アルバリーニョ|阿尔巴利诺
pinotgris|ピノ・グリ / ピノ・グリージョ|灰皮诺
pinotblanc|ピノ・ブラン|白皮诺
viognier|ヴィオニエ|维欧尼
gruner|グリューナー・ヴェルトリーナー|绿维特利纳
garganega|ガルガネーガ(ソアーヴェ)|卡尔卡耐卡(索阿维)
vermentino|ヴェルメンティーノ|维蒙蒂诺
torrontes|トロンテス|特浓情
verdejo|ベルデホ|弗德乔
fiano|フィアーノ|菲亚诺
verdicchio|ヴェルディッキオ|维蒂奇诺
viura|ビウラ(マカベオ)|维尤拉(马卡贝奥)
assyrtiko|アシルティコ|阿斯提可
koshu|甲州|甲州
cortese|コルテーゼ(ガヴィ)|柯蒂斯(加维)
arneis|アルネイス|阿内斯
greco|グレコ|格雷克
savagnin|サヴァニャン|萨瓦涅
falanghina|ファランギーナ|法兰娜
vernaccia|ヴェルナッチャ|维奈西卡
ribolla|リボッラ・ジャッラ|丽波拉
carricante|カッリカンテ|卡利坎特
marsanne|マルサンヌ / ルーサンヌ|玛珊 / 瑚珊
grenacheblanc|グルナッシュ・ブラン|白歌海娜
rkatsiteli|ルカツィテリ|白羽
friulano|フリウラーノ|弗留拉诺
aligote|アリゴテ|阿里高特
silvaner|シルヴァーナー|西万尼
melon|ムロン・ド・ブルゴーニュ(ミュスカデ)|勃艮第香瓜(密斯卡岱)
godello|ゴデーリョ|格德约
furmint|フルミント|福明特
muscat|マスカット|麝香葡萄
rose|ロゼワイン|桃红葡萄酒
champagne|シャンパーニュ・瓶内二次発酵|香槟 / 传统法起泡酒
prosecco|プロセッコ|普洛赛克
cava|カヴァ|卡瓦
sparkling|スパークリングワイン|起泡酒
lambrusco|ランブルスコ|蓝布鲁斯科
brachetto|ブラケット|布拉凯多
moscato|モスカート・ダスティ|阿斯蒂莫斯卡托
port|ポートワイン|波特酒
madeira|マデイラ|马德拉
fino|フィノ・マンサニーリャ(シェリー)|菲诺 / 曼萨尼亚雪莉
oloroso|オロロソ・アモンティリャード(シェリー)|欧罗索 / 阿蒙提拉多雪莉
px|ペドロ・ヒメネス(シェリー)|佩德罗-希梅内斯雪莉
noble|貴腐ワイン|贵腐甜酒
icewine|アイスワイン|冰酒
junmai|純米|纯米
junmaiginjo|純米吟醸|纯米吟酿
junmaidaiginjo|純米大吟醸|纯米大吟酿
daiginjo|大吟醸|大吟酿
ginjo|吟醸|吟酿
honjozo|本醸造|本酿造
kimoto|生酛 / 山廃|生酛 / 山废
nama|生酒|生酒
nigori|にごり酒|浊酒
koshuaged|熟成酒|陈年清酒
sakesparkling|スパークリング日本酒|起泡清酒
makgeolli|マッコリ|马格利
yakju|薬酒・清酒|药酒 / 清酒
huangjiu|黄酒(紹興酒)|黄酒(绍兴酒)
bokbunja|覆盆子酒|覆盆子酒
umeshu|梅酒|梅酒
omija|五味子酒|五味子酒
yuzu|柚子リキュール|柚子利口酒
imo|芋焼酎|红薯烧酎
mugi|麦焼酎|麦烧酎
kome|米焼酎|米烧酎
kokuto|黒糖焼酎|黑糖烧酎
sojudist|蒸留式焼酎|蒸馏烧酒
sojudil|希釈式焼酎|稀释烧酒
scotch|スコッチ・ウイスキー|苏格兰威士忌
sherrycask|シェリーカスク・ウイスキー|雪莉桶威士忌
peated|ピーテッド・ウイスキー|泥煤威士忌
bourbon|バーボン|波本威士忌
rye|ライ・ウイスキー|黑麦威士忌
irish|アイリッシュ・ウイスキー|爱尔兰威士忌
jpwhisky|ジャパニーズ・ウイスキー|日本威士忌
whisky|ウイスキー|威士忌
cognac|コニャック VS・VSOP|干邑 VS / VSOP
cognacxo|コニャック XO|干邑 XO
armagnac|アルマニャック|雅文邑
calvados|カルヴァドス|卡尔瓦多斯
bjsauce|醤香型白酒|酱香型白酒
bjstrong|濃香型白酒|浓香型白酒
bjlight|清香型白酒|清香型白酒
vodka|ウォッカ|伏特加
gin|ジン|金酒
rumwhite|ホワイトラム|白朗姆酒
rumdark|ダーク・熟成ラム|黑朗姆 / 陈年朗姆酒
agricole|アグリコール・ラム|农业朗姆酒
rum|ラム|朗姆酒
tequila|テキーラ・ブランコ|银龙舌兰酒
reposado|テキーラ・レポサド|微陈龙舌兰酒
anejo|テキーラ・アネホ|陈年龙舌兰酒
mezcal|メスカル|梅斯卡尔
vermouth|ベルモット|味美思
bitterliq|アマーロ・薬草リキュール|苦味 / 草药利口酒
orangeliq|オレンジリキュール|橙味利口酒
creamliq|クリームリキュール|奶油利口酒
lager|ラガー|拉格
lightlager|ライトラガー|淡拉格
pilsner|ピルスナー|皮尔森
stronglager|ストロングラガー|烈性拉格
bock|ボック・ドッペルボック|博克 / 双料博克
darklager|ダークラガー|深色拉格
paleale|ペールエール|淡色艾尔
ipa|IPA|IPA
dipa|ダブルIPA|双倍 IPA
wheat|小麦ビール|小麦啤酒
stout|スタウト・ポーター|世涛 / 波特
brown|ブラウンエール|棕色艾尔
bitter|イングリッシュビター|英式苦啤
tripel|ベルジャン・トリペル|比利时三料
dubbel|ベルジャン・デュベル / クアドルペル|比利时双料 / 四料
belgian|ベルジャンエール|比利时艾尔
saison|セゾン|赛松
sour|サワー・ランビック|酸啤 / 兰比克
cider|シードル|西打(苹果酒)`;
  for (const l of NAMES.split("\n")) { const [id, ja, zh] = l.split("|"); Object.assign(G[id], { ja, zh }); }
  const RED_WHITE = { rb: { ko: "레드 블렌드", en: "Red blend", ja: "赤ブレンド", zh: "红葡萄混酿" }, wb: { ko: "화이트 블렌드", en: "White blend", ja: "白ブレンド", zh: "白葡萄混酿" } };

  const L = { ko: 0, ja: 1, en: 2, fr: 3, it: 4, zh: 5 }, lang = () => window.SulApp?.LANG || "ko";
  const WORDS = `블랙커런트|カシス|blackcurrant|cassis|ribes nero|黑加仑
삼나무|杉|cedar|cèdre|cedro|雪松
블랙체리|ブラックチェリー|black cherry|cerise noire|amarena|黑樱桃
라즈베리|ラズベリー|raspberry|framboise|lampone|覆盆子
피망|ピーマン|bell pepper|poivron|peperone|青椒
제비꽃|スミレ|violet|violette|violetta|紫罗兰
블랙베리|ブラックベリー|blackberry|mûre|mora|黑莓
후추|胡椒|pepper|poivre|pepe|胡椒
감초|甘草|licorice|réglisse|liquirizia|甘草
자두|プラム|plum|prune|prugna|李子
초콜릿|チョコレート|chocolate|chocolat|cioccolato|巧克力
체리|チェリー|cherry|cerise|ciliegia|樱桃
버섯|きのこ|mushroom|champignon|funghi|蘑菇
훈연|スモーク|smoke|fumée|affumicato|烟熏
블루베리|ブルーベリー|blueberry|myrtille|mirtillo|蓝莓
커피|コーヒー|coffee|café|caffè|咖啡
딸기|イチゴ|strawberry|fraise|fragola|草莓
허브|ハーブ|herbs|herbes|erbe|香草
가죽|革|leather|cuir|cuoio|皮革
장미|バラ|rose|rose|rosa|玫瑰
크랜베리|クランベリー|cranberry|canneberge|mirtillo rosso|蔓越莓
토마토잎|トマトの葉|tomato leaf|feuille de tomate|foglia di pomodoro|番茄叶
미네랄|ミネラル|mineral notes|notes minérales|note minerali|矿物
석류|ザクロ|pomegranate|grenade|melograno|石榴
계피|シナモン|cinnamon|cannelle|cannella|肉桂
타르|タール|tar|goudron|catrame|焦油
아몬드|アーモンド|almond|amande|mandorla|杏仁
건포도|レーズン|raisin|raisin sec|uva passa|葡萄干
바닐라|バニラ|vanilla|vanille|vaniglia|香草荚
올리브|オリーブ|olive|olive|oliva|橄榄
사과|リンゴ|apple|pomme|mela|苹果
레몬|レモン|lemon|citron|limone|柠檬
버터|バター|butter|beurre|burro|黄油
청사과|青リンゴ|green apple|pomme verte|mela verde|青苹果
자몽|グレープフルーツ|grapefruit|pamplemousse|pompelmo|西柚
패션프루트|パッションフルーツ|passion fruit|fruit de la passion|frutto della passione|百香果
꿀|蜂蜜|honey|miel|miele|蜂蜜
견과|ナッツ|nuts|noix et noisette|frutta secca|坚果
라임|ライム|lime|citron vert|lime|青柠
복숭아|桃|peach|pêche|pesca|桃子
살구|アプリコット|apricot|abricot|albicocca|杏子
리치|ライチ|lychee|litchi|litchi|荔枝
생강|ショウガ|ginger|gingembre|zenzero|生姜
모과|カリン|quince|coing|mela cotogna|榅桲
바다 내음|潮の香り|sea breeze|air marin|brezza marina|海风
배|洋ナシ|pear|poire|pera|梨
흰 꽃|白い花|white flowers|fleurs blanches|fiori bianchi|白花
오렌지|オレンジ|orange|orange|arancia|橙子
유자|ユズ|yuzu|yuzu|yuzu|柚子
호두|クルミ|walnut|noix|noce|核桃
머스캣 포도|マスカット|muscat grape|raisin muscat|uva moscato|麝香葡萄
구운 빵|トースト|toasted bread|pain grillé|pane tostato|烤面包
무화과|イチジク|fig|figue|fico|无花果
캐러멜|キャラメル|caramel|caramel|caramello|焦糖
파인애플|パイナップル|pineapple|ananas|ananas|菠萝
쌀|米|rice|riz|riso|米香
곡물|穀物|grain|céréales|cereali|谷物
멜론|メロン|melon|melon|melone|蜜瓜
요구르트|ヨーグルト|yogurt|yaourt|yogurt|酸奶
바나나|バナナ|banana|banane|banana|香蕉
간장|醤油|soy sauce|sauce soja|salsa di soia|酱油
대추|ナツメ|jujube|jujube|giuggiola|红枣
매실|梅|ume plum|prune ume|prugna ume|青梅
고구마|サツマイモ|sweet potato|patate douce|patata dolce|红薯
흙|土|earth|terre|terra|泥土
흑설탕|黒糖|brown sugar|sucre brun|zucchero di canna|红糖
약초|薬草|medicinal herbs|plantes médicinales|erbe officinali|草药
구운 오크|焦がしたオーク|toasted oak|chêne grillé|rovere tostato|烤橡木
시가|シガー|cigar|cigare|sigaro|雪茄
주니퍼|ジュニパー|juniper|genièvre|ginepro|杜松子
사탕수수|サトウキビ|sugarcane|canne à sucre|canna da zucchero|甘蔗
아가베|アガベ|agave|agave|agave|龙舌兰
홉|ホップ|hops|houblon|luppolo|啤酒花`;
  const W = {}; for (const l of WORDS.split("\n")) { const r = l.split("|"); W[r[0]] = r; }
  // 축: 이름(6개 언어), 높을 때 말, 낮을 때 말. 한국어 말은 [이어 줄 때, 끝맺을 때]
  const AX = {
    a: [["산도", "酸味", "Acidity", "Acidité", "Acidità", "酸度"], [["산도가 높고", "산도가 높은"], "酸味は高め", "high acidity", "acidité vive", "acidità alta", "酸度高"], [["산도가 낮고", "산도가 낮은"], "酸味は控えめ", "low acidity", "acidité faible", "acidità bassa", "酸度低"]],
    s: [["당도", "甘み", "Sweetness", "Douceur", "Dolcezza", "甜度"], [["달콤하고", "달콤한"], "甘口", "sweet", "doux", "dolce", "偏甜"], null],
    b: [["바디", "ボディ", "Body", "Corps", "Corpo", "酒体"], [["묵직하고", "묵직한"], "ボディは重め", "full body", "corps ample", "corpo pieno", "酒体饱满"], [["가볍고", "가벼운"], "ボディは軽め", "light body", "corps léger", "corpo leggero", "酒体轻盈"]],
    t: [["탄닌", "タンニン", "Tannin", "Tanins", "Tannini", "单宁"], [["탄닌이 단단하고", "탄닌이 단단한"], "タンニンはしっかり", "firm tannins", "tanins fermes", "tannini decisi", "单宁紧实"], [["탄닌이 적고", "탄닌이 적은"], "タンニンは控えめ", "soft tannins", "tanins souples", "tannini morbidi", "单宁柔和"]],
    u: [["감칠맛", "うま味", "Umami", "Umami", "Umami", "鲜味"], [["감칠맛이 진하고", "감칠맛이 진한"], "うま味は濃いめ", "rich umami", "umami prononcé", "umami intenso", "鲜味浓"], null],
    r: [["향", "香り", "Aroma", "Arômes", "Aromi", "香气"], [["향이 화려하고", "향이 화려한"], "香りは華やか", "intense aroma", "arômes intenses", "aromi intensi", "香气浓郁"], [["향이 은은하고", "향이 은은한"], "香りは穏やか", "subtle aroma", "arômes discrets", "aromi delicati", "香气淡雅"]],
    o: [["오크", "オーク", "Oak", "Boisé", "Rovere", "橡木"], [["오크 풍미가 진하고", "오크 풍미가 진한"], "オーク感は強め", "strong oak", "boisé marqué", "rovere marcato", "橡木味重"], null],
    h: [["쓴맛", "苦味", "Bitterness", "Amertume", "Amaro", "苦味"], [["쌉쌀하고", "쌉쌀한"], "苦味は強め", "bitter", "amertume marquée", "amaro deciso", "苦味明显"], [["쓴맛이 적고", "쓴맛이 적은"], "苦味は控えめ", "low bitterness", "peu d’amertume", "poco amaro", "苦味低"]],
  };
  const ORDER = { r: "asbtr", w: "asbr", s: "asbur", d: "sbro", b: "hsbar" };

  /* ── 술 → 품종·종류 ───────────────── */
  const GRAPE = [
    [/cabernet franc|까베르네 프랑|카베르네 프랑/, "cabfranc"], [/cabernet|까베르네|카베르네/, "cab"], [/carm[eé]n[eè]re/, "carmenere"], [/petit verdot/, "petitverdot"], [/merlot|메를로/, "merlot"],
    [/pinot (blanc|bianco)|weissburgunder|weißburgunder/, "pinotblanc"], [/pinot (gris|grigio)|grauburgunder/, "pinotgris"], [/pinot (noir|nero)|sp[aä]tburgunder/, "pinot"],
    [/petite sirah|durif/, "petitesirah"], [/pinotage/, "pinotage"], [/syrah|shiraz/, "syrah"], [/(grenache|garnacha) (blanc|gris)/, "grenacheblanc"], [/grenache|garnacha|cannonau/, "grenache"],
    [/mourv|monastrell|mataro/, "mourvedre"], [/cinsau/, "cinsault"], [/cari[gñ]n?an|cari[ñn]ena|mazuelo/, "carignan"], [/malbec/, "malbec"], [/tannat/, "tannat"],
    [/sangiovese|prugnolo|sangioveto/, "sangiovese"], [/montepulciano/, "montepulciano"], [/aglianico/, "aglianico"], [/nero d.avola/, "nerodavola"], [/nerello/, "nerello"], [/frappato/, "frappato"], [/negroamaro/, "negroamaro"],
    [/sagrantino/, "sagrantino"], [/teroldego/, "teroldego"], [/nebbiolo/, "nebbiolo"], [/barbera/, "barbera"], [/dolcetto/, "dolcetto"], [/corvin/, "corvina"],
    [/tempranillo|tinto fino|tinta de toro|tinta del pa[ií]s/, "tempranillo"], [/touriga|tinta roriz|aragonez/, "touriga"], [/menc[ií]a/, "mencia"], [/zinfandel|primitivo/, "zinfandel"], [/gamay/, "gamay"],
    [/saperavi/, "saperavi"], [/xinomavro/, "xinomavro"], [/agiorgitiko/, "agiorgitiko"], [/blaufr|k[eé]kfrankos/, "blaufrankisch"], [/bonarda/, "bonarda"], [/lambrusco/, "lambrusco"], [/brachetto/, "brachetto"],
    [/chardonnay/, "chardonnay"], [/sauvignon blanc/, "sauvblanc"], [/s[eé]millon/, "semillon"], [/riesling/, "riesling"], [/gew[uü]rz/, "gewurz"], [/chenin/, "chenin"], [/albari[ñn]o|alvarinho/, "albarino"],
    [/viognier/, "viognier"], [/gr[uü]ner/, "gruner"], [/garganega/, "garganega"], [/vermentino/, "vermentino"], [/torront/, "torrontes"], [/verdejo/, "verdejo"], [/fiano/, "fiano"], [/verdicchio|turbiana/, "verdicchio"],
    [/viura|macabeo/, "viura"], [/assyrtiko/, "assyrtiko"], [/koshu/, "koshu"], [/cortese/, "cortese"], [/arneis/, "arneis"], [/^greco/, "greco"], [/savagnin/, "savagnin"], [/falanghina/, "falanghina"], [/vernaccia/, "vernaccia"],
    [/ribolla/, "ribolla"], [/carricante/, "carricante"], [/marsanne|roussanne/, "marsanne"], [/rkatsiteli/, "rkatsiteli"], [/friulano/, "friulano"], [/aligot/, "aligote"], [/silvaner|sylvaner/, "silvaner"], [/melon de/, "melon"],
    [/godello/, "godello"], [/furmint/, "furmint"], [/muscat|moscat|zibibbo|머스캣/, "muscat"], [/^red blend/, "rb"], [/^white blend/, "wb"],
  ];
  function wine(it, t, st) {
    const g = String(it.ingredients?.[0]?.name || "").toLowerCase(), by = GRAPE.find(([re]) => re.test(g))?.[1] || null;
    const rose = /로제|ros[eé]\b|rosado|rosato/i.test(t);
    if (/스파클링|샴페인|크레망|카바|까바|프로세코|발포|펫낫|젝트/.test(st) || /champagne|cr[eé]mant|prosecco|franciacorta|\bcava\b|spumante|asti\b/i.test(it.en || "")) {
      if (/모스카토 다스티|moscato d.asti|\basti\b/i.test(t) || by === "muscat") return "moscato";
      if (/glera/.test(g) || /prosecco|프로세코/i.test(t)) return "prosecco";
      if (by === "lambrusco" || by === "brachetto") return by;
      if (/xarel|macabeo|parellada/.test(g) || /\bcava\b|카바|까바/i.test(t)) return "cava";
      return /샴페인|샹파뉴|champagne|크레망|cr[eé]mant|franciacorta|프란치?아?코르타|전통/i.test(t) ? "champagne" : "sparkling";
    }
    if (/셰리|sherry|jerez|헤레스/i.test(t)) return /px\b|페드로|pedro/i.test(t) ? "px" : /피노|fino|만사니|manzanilla/i.test(t) ? "fino" : /올로로소|oloroso|아몬티|amontillado|팔로 ?코르|palo cortado/i.test(t) ? "oloroso" : null;
    if (/마데이라|madeira/i.test(t)) return /세르시알|sercial|베르델|verdelho|드라이/i.test(t) ? null : "madeira";
    if (/오렌지|스킨 ?컨택|암포라|크베브리/.test(st) || (!/레드/.test(st) && /앰버|amber|크베브리|qvevri/i.test(t))) return null;   // 껍질째 발효한 와인은 같은 품종의 화이트와 맛이 많이 다르다
    if (/포트|\bport\b|porto/i.test(t) && (it.country === "포르투갈" || g === "fortified")) return /화이트|white|로제|ros[eé]|드라이|테이블/i.test(st) || /douro|도우루 (레드|화이트)/i.test(st) ? (by && !rose ? by : null) : "port";
    if (/주정강화/.test(st) && it.country === "포르투갈" && /touriga/.test(g)) return "port";
    if (/아이스 ?와인|아이스바인|eiswein|ice ?wine/i.test(t)) return "icewine";
    if (/귀부|스위트|sweet|소테른|sauternes|바르삭|barsac|아수|asz[uú]|\bTBA\b|beerenauslese|베렌아우스레제/i.test(st) || /sauternes|barsac|asz[uú]|beerenauslese/i.test(it.en || "")) return /레드/.test(st) ? null : /s[eé]millon|furmint|muscadelle|riesling|sauvignon|chenin/.test(g) ? "noble" : by === "muscat" ? "muscat" : null;
    if (g === "fortified" || /주정강화/.test(st)) return null;
    if (rose) return "rose";
    if (/아마로네|amarone/i.test(t)) return "amarone";
    if (/레치오토|recioto/i.test(t)) return /소아베|soave/i.test(t) ? null : "recioto";
    if (!by) return null;
    // 품종 색과 병의 색이 다르면(레드 품종으로 빚은 화이트 등) 일반적인 맛을 적지 않는다
    const red = by === "rb" || G[by]?.k === "r";
    if ((/화이트/.test(st) && red) || (/레드/.test(st) && !red)) return null;
    if (by === "chardonnay" && /샤블리|chablis/i.test(t)) return "chablis";
    if (by === "riesling" && /카비넷|kabinett|슈페트|sp[aä]tlese|아우스레제|auslese|오프|feinherb|파인헤르프/i.test(t) && !/trocken|트로켄|드라이|GG|그로쎄스/i.test(t)) return "rieslingoff";
    return by;
  }
  const first = (t, L) => { for (const [re, id] of L) if (re.test(t)) return id; return null; };
  function idOf(it) {
    if (!it) return null;
    const st = String(it.style || ""), nm = [it.ko, it.en, it.ja, it.zh].filter(Boolean).join(" "), t = nm + " " + st;
    switch (it.cat) {
      case "wine": return wine(it, `${t} ${it.region || ""}`, st);
      case "sake": return first(st, [[/칵테일|사와/, "-"], [/우메슈|매실주/, "umeshu"], [/유자|유즈/, "yuzu"], [/ 진$/, "gin"], [/고구마/, "imo"], [/보리 ?(소주|쇼추)/, "mugi"], [/흑당/, "kokuto"], [/쌀 ?(소주|쇼추)/, "kome"]]) || first(t, [[/쇼추|焼酎|shochu|리큐어|リキュール|liqueur/i, "-"],
        [/스파클링|발포|sparkling|スパークリング|泡/i, "sakesparkling"], [/니고리|にごり|nigori|濁/i, "nigori"], [/히야오로시|ひやおろし|冷卸|hiyaoroshi|가을 한정/i.test(t) ? /古酒/ : /숙성|古酒|koshu|장기/i, "koshuaged"], [/키모토|기모토|야마하이|生酛|山廃|kimoto|yamahai/i, "kimoto"], [/생주|생원주|나마(?!즈메|쓰메|츠메|초|쵸)|生酒|生原酒|\bnama(?!zume|tsume|cho)/i, "nama"],
        [/준마이 ?다이긴|純米大吟|junmai dai ?ginjo/i, "junmaidaiginjo"], [/다이긴|大吟醸|dai ?ginjo/i, "daiginjo"], [/준마이 ?긴|純米吟|junmai ginjo/i, "junmaiginjo"], [/긴죠|긴조|吟醸|ginjo/i, "ginjo"], [/혼죠조|혼조조|本醸造|honjozo/i, "honjozo"], [/준마이|純米|junmai/i, "junmai"]]);
      case "whisky": return first(t, [[/피티드|피트|아일라|islay|peat|라프로익|laphroaig|아드벡|ardbeg|라가불린|lagavulin|쿨 ?일라|caol ila|탈리스커|talisker/i, /언피트|논피트|unpeated/i.test(t) ? "scotch" : "peated"], [it.country === "미국" || it.country === "캐나다" ? /\brye\b|라이 위스키|라이$/i : /스트레이트 라이/, "rye"], [it.country === "미국" ? /버번|bourbon|테네시|tennessee/i : /^버번/, "bourbon"], [/셰리|sherry|올로로소|oloroso|\bpx\b/i, "sherrycask"]])
        || ({ "스코틀랜드": "scotch", "아일랜드": "irish", "일본": "jpwhisky" }[it.country] || (it.country === "미국" ? null : "whisky"));
      case "cognac": return first(t, [[/칼바도스|calvados/i, "calvados"], [/아르마냑|armagnac/i, "armagnac"], [/그라파|grappa|피스코|pisco|오 드 비|\bmarc\b/i, "-"]]) || (/꼬냑|코냑|cognac/i.test(t) ? (/\bxo\b|xxo|엑스오|엑스트라|extra|hors d|나폴레옹|napoleon/i.test(t) ? "cognacxo" : "cognac") : null);
      case "baijiu": return first(t, [[/장향|酱香|醬香/, "bjsauce"], [/농향|浓香|濃香/, "bjstrong"], [/청향|清香/, "bjlight"], [/황주|소흥|绍兴|黄酒|shaoxing|huangjiu/i, "huangjiu"]]);
      case "soju": case "makgeolli": return first(`${st} ${nm}`, [[/과일 소주|리큐어형/, "-"], [/막걸리|탁주|makgeolli/i, "makgeolli"], [/희석식|참이슬|처음처럼|좋은데이|대선|잎새주|한라산|새로/, /증류/.test(st) ? "sojudist" : "sojudil"], [/증류|distill/i, "sojudist"], [/복분자/, "bokbunja"], [/매실/, "umeshu"], [/오미자/, "omija"], [/약주|청주|소곡주|법주/, "yakju"]]);
      case "beer": return first(st, BEER) || first(nm.replace(/뉴 벨기에|new belgium/gi, ""), BEER);
      case "other": return /칵테일/.test(st) ? null : first(st, [[/플레이버드|드라이 베르무트|드라이 화이트 베르무트/, "-"], [/^보드카/, "vodka"], [/슬로 진/, "-"], [/진$|진\b/, "gin"], [/아그리콜/, "agricole"], [/화이트 럼|라이트 럼/, "rumwhite"], [/다크 럼|숙성 럼|에이지드 럼|골드 럼/, "rumdark"], [/스파이스드|코코넛/, "-"], [/럼/, "rum"], [/메스칼/, "mezcal"], [/아녜호/, "anejo"], [/레포사도/, "reposado"], [/블랑코/, "tequila"], [/베르무트/, "vermouth"], [/아마로|허브 리큐어|비터/, "bitterliq"], [/오렌지 리큐어|트리플 섹|큐라소/, "orangeliq"], [/크림 리큐어/, "creamliq"]]);
      default: return null;
    }
  }
  const BEER = [[/사이다|시드르|cider/i, "cider"], [/무알코올|논알코올|non-?alco/i, "-"], [/더블 IPA|double ipa|임페리얼 IPA|트리플 IPA/i, "dipa"], [/IPA/i, "ipa"], [/스타우트|포터|stout|porter/i, "stout"], [/필스|pils/i, "pilsner"], [/복\b|도펠복|bock/i, "bock"],
        [/바이젠|위트|밀맥|윗비어|weiz|weiss|wheat|witbier|블랑/i, "wheat"], [/둔켈|둥켈|슈바르츠|다크 라거|흑맥주|dunkel|schwarz/i, "darklager"],
        [/트리펠|tripel/i, "tripel"], [/두벨|쿼드|dubbel|quad/i, "dubbel"], [/세종|saison/i, "saison"], [/람빅|사워|괴즈|고제|크릭|lambic|sour|gueuze|gose/i, "sour"], [/벨지안|벨기에|belgian/i, "belgian"], [/브라운 에일|brown ale/i, "brown"], [/비터|bitter|\bESB\b/i, "bitter"], [/페일 에일|pale ale/i, "paleale"], [/스트롱 라거/, "stronglager"], [/라이트 라거|light/i, "lightlager"], [/라거|lager|헬레스|helles/i, "lager"]];
  const cache = new WeakMap();
  const keyOf = (it) => { if (!it) return null; if (!cache.has(it)) { const k = idOf(it); cache.set(it, k === "-" ? null : k); } return cache.get(it); };
  const of = (it) => G[keyOf(it)] || null;
  const nameIn = (g) => g[lang()] || g.en;
  const BASE = ["{} 중심", "{}主体", "{}-based blend", "assemblage à base de {}", "blend a base di {}", "以{}为主的混酿"];
  const label = (it, g) => (it.cat === "wine" && (it.ingredients || []).length > 1 && GRAPE.some(([, id]) => id === g.id) && !/^(muscat|lambrusco|brachetto|touriga|marsanne)$/.test(g.id) ? BASE[L[lang()]].replace("{}", nameIn(g)) : nameIn(g));
  const word = (w) => W[w]?.[L[lang()]] || w;

  // 두 문장: 흔한 향 + 두드러진 느낌
  function sentence(g) {
    const n = L[lang()], ws = g.a.map(word);
    const ph = [...ORDER[g.k]].map((x, i) => ({ x, v: g.p[i] })).filter(({ x, v }) => (v >= 4 && AX[x][1]) || (v <= 2 && AX[x][2])).sort((a, b) => Math.abs(b.v - 3) - Math.abs(a.v - 3)).slice(0, 3).map(({ x, v }) => (v >= 4 ? AX[x][1] : AX[x][2])[n]);
    const mid = ["맛이 어느 쪽으로도 치우치지 않은 편이에요.", "全体にバランスのとれた味わいです。", "Generally balanced.", "En général équilibré.", "In genere equilibrato.", "整体口感均衡。"][n];
    if (!ph.length && "rws".includes(g.k)) return sentence.head(n, ws) + (n === 1 || n === 5 ? "" : " ") + mid;
    const and = (l, w) => (l.length > 1 ? `${l.slice(0, -1).join(", ")} ${w} ${l[l.length - 1]}` : l[0]);
    if (n === 0) return `${ws.join(", ")} 향이 흔히 느껴져요.` + (ph.length ? ` 대체로 ${ph.map((p, i) => p[i === ph.length - 1 ? 1 : 0]).join(" ")} 편이에요.` : "");
    if (n === 1) return `${ws.join("、")}の香りがよく感じられます。` + (ph.length ? `一般に${ph.join("、")}です。` : "");
    if (n === 2) return `Often shows ${and(ws, "and")}.` + (ph.length ? ` Typically: ${ph.join(", ")}.` : "");
    if (n === 3) return `Arômes fréquents : ${ws.join(", ")}.` + (ph.length ? ` En général : ${ph.join(", ")}.` : "");
    if (n === 4) return `Aromi frequenti: ${ws.join(", ")}.` + (ph.length ? ` In genere: ${ph.join(", ")}.` : "");
    return `常见香气：${ws.join("、")}。` + (ph.length ? `通常${ph.join("、")}。` : "");
  }
  sentence.head = (n, ws) => [`${ws.join(", ")} 향이 흔히 느껴져요.`, `${ws.join("、")}の香りがよく感じられます。`, `Often shows ${ws.join(", ")}.`, `Arômes fréquents : ${ws.join(", ")}.`, `Aromi frequenti: ${ws.join(", ")}.`, `常见香气：${ws.join("、")}。`][n];
  const TX = {
    h: ["이런 맛이에요", "こんな味わいです", "What it tastes like", "Quel goût ?", "Che gusto ha", "味道如何"],
    note: ["이 병을 직접 평가한 내용이 아니라 ‘{}’의 일반적인 맛이에요. 생산자와 빈티지에 따라 달라요.", "このボトル自体の評価ではなく、「{}」の一般的な味わいです。生産者やヴィンテージで変わります。", "This describes {} in general, not this exact bottle. Producer and vintage make a difference.", "Description générale de « {} », pas de cette bouteille précise. Le producteur et le millésime comptent.", "Descrizione generale di “{}”, non di questa bottiglia. Produttore e annata fanno la differenza.", "这是“{}”的一般风味，并非对这瓶酒的评价。会因酒庄和年份而异。"],
    blend: ["여러 품종을 섞은 와인이라, 섞은 품종과 산지에 따라 맛이 꽤 달라요.", "複数の品種を合わせたワインです。品種や産地によって味わいが変わります。", "A blend of several grapes, so the taste varies with the grapes and region.", "Assemblage de plusieurs cépages : le goût varie selon les cépages et la région.", "Un blend di più vitigni: il gusto varia con le uve e la zona.", "由多种葡萄混酿，味道会因品种和产地而不同。"],
    serve: ["맛있게 마시는 법", "おいしい飲み方", "How to serve", "Comment le servir", "Come servirlo", "饮用建议"],
    sim: ["비슷한 술", "似たお酒", "Similar drinks", "Boissons similaires", "Bevande simili", "类似的酒"],
    simsub: ["같은 종류 · 비슷한 가격", "同じタイプ・近い価格", "same type, similar price", "même type, prix proche", "stesso tipo, prezzo simile", "同类 · 价格相近"],
  };
  const tx = (k) => TX[k][L[lang()]];

  function panel(it) {
    const { esc } = window.SulApp, g = of(it), bl = RED_WHITE[keyOf(it)];
    if (bl) return `<div class="tt" data-taste="${keyOf(it)}"><h3>${esc(nameIn(bl))}</h3><p class="tt-p">${esc(tx("blend"))}</p></div>`;
    if (!g) return "";
    const n = L[lang()], bars = [...ORDER[g.k]].map((x, i) => `<div class="p-bar"><span>${esc(AX[x][0][n])}</span><i><em style="width:${g.p[i] * 20}%"></em></i></div>`).join("");
    return `<div class="tt" data-taste="${g.id}"><h3>${esc(tx("h"))} <small>${esc(label(it, g))}</small></h3><p class="tt-p">${esc(sentence(g))}</p>
      <div class="p-bars">${bars}</div><p class="tt-n">${esc(tx("note").replace("{}", label(it, g)))}</p></div>`;
  }
  const EMPTY = (v) => !v || v === "—";
  function serve(it) {
    const p = it.pairing || {}, L3 = [["서빙 온도", p.temp], ["잔", p.glass], ["디캔팅/브리딩", p.decant]].filter(([, v]) => !EMPTY(v)); if (!L3.length) return "";
    const { esc } = window.SulApp;
    return `<h3>${esc(tx("serve"))}</h3><div class="serve" style="grid-template-columns:repeat(${L3.length},1fr)">${L3.map(([k, v]) => `<div><small>${k}</small>${esc(v)}</div>`).join("")}</div>`;
  }
  /* 비슷한 술: 같은 품종·종류에서 가격이 가까운 다른 생산자의 술 4종 */
  let GROUP = null;
  const groupOf = (it) => { const k = keyOf(it); return k && !RED_WHITE[k] ? it.cat + ":" + k : `${it.cat}:s:${it.style || ""}:${it.country || ""}`; };
  const maker = (x) => String(x.producer || x.en || x.ko || x.id).toLowerCase();
  function similar(it, n = 4) {
    const S = window.SulApp;
    if (!GROUP) { GROUP = new Map(); for (const x of window.LIQUORS) { if (x.user) continue; const k = groupOf(x); GROUP.has(k) ? GROUP.get(k).push(x) : GROUP.set(k, [x]); } }
    if (EMPTY(it.style) && !keyOf(it)) return [];
    const krw = S.krwOf(it), seen = new Set([maker(it)]), out = [];
    const c = (GROUP.get(groupOf(it)) || []).filter((x) => x.id !== it.id && x.ko !== it.ko).map((x) => {
      const w = S.krwOf(x), d = krw && w ? Math.abs(Math.log(w / krw)) : 0.7;
      return { x, d, s: d + (x.country === it.country ? 0 : 0.25) - (x.bulk ? 0 : 0.2) - ((x.ratings || []).some((r) => /\d/.test(r.score)) ? 0.15 : 0) };
    }).filter((r) => r.d < 0.75).sort((a, b) => a.s - b.s);
    for (const { x } of c) { if (seen.has(maker(x))) continue; seen.add(maker(x)); out.push(x); if (out.length >= n) break; }
    return out;
  }
  function similarHTML(it) {
    const { esc, itemRow } = window.SulApp, l = similar(it); if (!l.length) return "";
    return `<div class="section-title">${esc(tx("sim"))} <small>${esc(tx("simsub"))}</small></div><div class="list" id="simList">${l.map((x) => itemRow(x, { price: true })).join("")}</div>`;
  }
  window.Taste = { of, keyOf, panel, serve, similar, similarHTML, sentence, guides: G, words: W };
})();
