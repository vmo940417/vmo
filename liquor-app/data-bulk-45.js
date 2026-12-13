/* 술이 먼저야 대량 DB (45) — 독일·포르투갈·조지아·칠레 와인 추가 (사용자 요청)
 * 조지아(카헤티·크베브리 전통)를 중심으로 보강하고, 독일·포르투갈·칠레는 대표 생산자 위주로 추가.
 * 이미 수록된 술은 BULK.add 가 걸러 건너뛴다.
 * 도수는 대표값, 참고가(₩)는 국내 시판 근사치(추정)이며 퀴베명·가격은 실제 라인업과 다를 수 있다.
 */
(() => {
  const { rows } = window.BULK;
  // 독일 — 리슬링·실바너·뮐러 투르가우 (화이트)
  rows("wine", "whiteCrisp", [
    ["돌 드 L 리슬링","Dr. Loosen Dr. L Riesling","화이트 · 리슬링",11.5,"독일","모젤","Dr. Loosen",28000,"Riesling","whiteCrisp"],
    ["돌 로센 에르데너 프랠라트 슈페트레제","Dr. Loosen Erdener Prälat Spätlese","화이트 · 리슬링",8,"독일","모젤 에르덴","Dr. Loosen",60000,"Riesling","whiteCrisp"],
    ["로베르트 바일 키드리히 그래펜베르크 리슬링","Robert Weil Kiedrich Gräfenberg Riesling","화이트 · 리슬링",12.5,"독일","라인가우 키드리히","Robert Weil",90000,"Riesling","whiteCrisp"],
    ["JJ 프륌 베흘레너 존넨우어 슈페트레제","J.J. Prüm Wehlener Sonnenuhr Spätlese","화이트 · 리슬링",8,"독일","모젤 베흘레","J.J. Prüm",85000,"Riesling","whiteCrisp"],
    ["되호프 헤르만스회레 리슬링 슈페트레제","Dönnhoff Hermannshöhle Riesling Spätlese","화이트 · 리슬링",8.5,"독일","노에 나헤","Dönnhoff",80000,"Riesling","whiteCrisp"],
    ["율리우스슈필라 실바너","Juliusspital Silvaner","화이트 · 실바너",12.5,"독일","프랑켄","Juliusspital",28000,"Silvaner","whiteCrisp"],
  ]);
  // 독일 — 슈페트부르군더(피노 누아)
  rows("wine", "pinot", [
    ["루돌프 퓌르스트 센트그라펜베르크 슈페트부르군더","Rudolf Fürst Centgrafenberg Spätburgunder","레드 · 피노 누아",13.5,"독일","프랑켄 뷔르그슈타트","Rudolf Fürst",90000,"Pinot Noir","pinot"],
    ["마이어 네이켈 슈페트부르군더 아르","Meyer-Näkel Spätburgunder Ahr","레드 · 피노 누아",13,"독일","아르","Meyer-Näkel",60000,"Pinot Noir","pinot"],
  ]);
  // 포르투갈 — 두루(도우루)·비뉴 베르드·알렌테주·포트
  rows("wine", "redFull", [
    ["퀸타 두 발 메앙 메앙 틴투","Quinta do Vale Meão Meão Tinto","레드 · 투리가 프랑카",13.5,"포르투갈","도우루","Quinta do Vale Meão",80000,"Touriga Franca","redFull"],
    ["니포르트 레도마 틴투","Niepoort Redoma Tinto","레드 · 투리가 나시오날",13.5,"포르투갈","도우루","Niepoort",50000,"Touriga Nacional","redFull"],
    ["퀸타 두 크라스토 올드 바인스 레제르바","Quinta do Crasto Old Vines Reserva","레드 · 투리가 나시오날",14,"포르투갈","도우루","Quinta do Crasto",60000,"Touriga Nacional","redFull"],
    ["에스포랑 레제르바 틴투","Herdade do Esporão Reserva Tinto","레드 · 아라고네스",14,"포르투갈","알렌테주","Herdade do Esporão",45000,"Aragonez","redFull"],
  ]);
  rows("wine", "whiteCrisp", [
    ["아벨레다 카자우 가르시아 비뉴 베르드","Aveleda Casal Garcia Vinho Verde","화이트 · 로우레이루",9.5,"포르투갈","비뉴 베르드","Aveleda",12000,"Loureiro","whiteCrisp"],
    ["소알레이루 알바리뉴","Soalheiro Alvarinho","화이트 · 알바리뉴",12.5,"포르투갈","비뉴 베르드 멜가수","Soalheiro",38000,"Albariño","whiteCrisp"],
  ]);
  rows("wine", "sweet", [
    ["그레이엄스 10년 토니 포트","Graham's 10 Year Old Tawny Port","스위트 · 주정강화",20,"포르투갈","도우루","Graham's",70000,"Fortified","sweet"],
    ["테일러스 빈티지 포트","Taylor's Vintage Port","스위트 · 주정강화",20,"포르투갈","도우루","Taylor's",120000,"Fortified","sweet"],
  ]);
  // 조지아 — 크베브리 전통 와인 (루카치텔리·사페라비·므츠바네)
  rows("wine", "whiteCrisp", [
    ["페전츠 티어스 흐카체리 오렌지","Pheasant's Tears Rkatsiteli Orange","오렌지 · 흐카체리",12.5,"조지아","카헤티","Pheasant's Tears",65000,"Rkatsiteli","whiteCrisp"],
    ["샤토 치나달리 화이트","Chateau Tsinandali White","화이트 · 흐카체리",12.5,"조지아","카헤티 치나달리","Chateau Tsinandali",35000,"Rkatsiteli","whiteCrisp"],
    ["마라니 흐카체리","Marani Rkatsiteli","화이트 · 흐카체리",12,"조지아","카헤티","Marani",22000,"Rkatsiteli","whiteCrisp"],
    ["테리아니 밸리 므츠바네","Teliani Valley Mtsvane","화이트 · 므츠바네",12,"조지아","카헤티","Teliani Valley",25000,"Mtsvane","whiteCrisp"],
  ]);
  rows("wine", "redFull", [
    ["페전츠 티어스 사페라비","Pheasant's Tears Saperavi","레드 · 사페라비",13,"조지아","카헤티","Pheasant's Tears",65000,"Saperavi","redFull"],
    ["샤토 무크라니 사페라비","Chateau Mukhrani Saperavi","레드 · 사페라비",13,"조지아","카르틀리 무크라니","Chateau Mukhrani",35000,"Saperavi","redFull"],
    ["텔리아니 밸리 사페라비","Teliani Valley Saperavi","레드 · 사페라비",13.5,"조지아","카헤티","Teliani Valley",30000,"Saperavi","redFull"],
    ["카레바 사페라비","Khareba Saperavi","레드 · 사페라비",13.5,"조지아","카헤티","Khareba",25000,"Saperavi","redFull"],
    ["타빌비노 사페라비","Tbilvino Saperavi","레드 · 사페라비",13,"조지아","카헤티","Tbilvino",18000,"Saperavi","redFull"],
  ]);
  // 칠레 — 프리미엄 카베르네·카르메네르 (부족분 보강)
  rows("wine", "redFull", [
    ["돈 멜초르","Don Melchor","레드 · 카베르네 소비뇽",14.5,"칠레","푸엔테 알토","Concha y Toro",250000,"Cabernet Sauvignon","redFull"],
    ["알마비바","Almaviva","레드 · 카베르네 소비뇽",14,"칠레","푸엔테 알토","Almaviva",180000,"Cabernet Sauvignon","redFull"],
    ["클로스 아탈파","Clos Apalta","레드 · 카르메네르",14.5,"칠레","콜차구아","Lapostolle",120000,"Carmenère","redFull"],
    ["세냐","Seña","레드 · 카베르네 소비뇽",14.5,"칠레","아콩카구아","Viña Seña",200000,"Cabernet Sauvignon","redFull"],
    ["테루뇨 카르메네르","Terrunyo Carmenère","레드 · 카르메네르",14.5,"칠레","페우모","Concha y Toro",85000,"Carmenère","redFull"],
    ["몬테스 폴리 시라","Montes Folly Syrah","레드 · 시라",15,"칠레","아팔타","Viña Montes",110000,"Syrah","redFull"],
  ]);
  rows("wine", "whiteCrisp", [
    ["라포스톨 퀴베 알렉산드르 샤르도네","Lapostolle Cuvée Alexandre Chardonnay","화이트 · 샤르도네",13.5,"칠레","카사블랑카","Lapostolle",60000,"Chardonnay","whiteCrisp"],
  ]);
  rows("wine", "pinot", [
    ["마테티치 EQ 피노 누아","Matetic EQ Pinot Noir","레드 · 피노 누아",13.5,"칠레","산 안토니오","Matetic",45000,"Pinot Noir","pinot"],
  ]);
})();
