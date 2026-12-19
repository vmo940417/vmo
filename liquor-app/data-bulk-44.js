/* 술이 먼저야 대량 DB (44) — 일본 생산 와인 추가 (사용자 요청)
 * 주요 산지: 야마나시(고슈·머스캣 베일리 A), 나가노, 홋카이도.
 * 산지·생산자는 공개 자료 기준. 이미 수록된 술은 BULK.add 가 걸러 건너뛴다.
 * 도수는 대표값, 참고가(₩)는 국내 시판 근사치(추정)이며 퀴베명·가격은 실제 라인업과 다를 수 있다.
 */
(() => {
  const { rows } = window.BULK;
  rows("wine", "whiteCrisp", [
    // 야마나시 — 샤토 메르시앙
    ["셔토 메르시앙 키이로카","Château Mercian Kiiroka","화이트 · 고슈",12,"일본","야마나시","Château Mercian",35000,"Koshu","whiteCrisp"],
    ["셔토 메르시앙 이와사키 고슈","Château Mercian Iwasaki Koshu","화이트 · 고슈",12,"일본","야마나시","Château Mercian",30000,"Koshu","whiteCrisp"],
    ["셔토 메르시앙 이와데 고슈 오르툼","Château Mercian Iwade Koshu Ortum","화이트 · 고슈",12,"일본","야마나시 이와데","Château Mercian",40000,"Koshu","whiteCrisp"],
    ["셔토 메르시앙 후에후키 고슈 그리 드 그리","Château Mercian Fuefuki Koshu Gris de Gris","오렌지 · 고슈",12.5,"일본","야마나시 후에후키","Château Mercian",45000,"Koshu","whiteCrisp"],
    // 야마나시 — 그레이스 와인 (가쓰누마)
    ["그레이스 프라이빗 리저브 고슈","Grace Private Reserve Koshu","화이트 · 고슈",12.5,"일본","야마나시 가쓰누마","Grace Wine",45000,"Koshu","whiteCrisp"],
    ["그레이스 카야가타케 고슈","Grace Kayagatake Koshu","화이트 · 고슈",12,"일본","야마나시 가쓰누마","Grace Wine",30000,"Koshu","whiteCrisp"],
    ["그레이스 미사와 빈야드 고슈","Grace Misawa Vineyard Koshu","화이트 · 고슈",12.5,"일본","야마나시 가쓰누마","Grace Wine",60000,"Koshu","whiteCrisp"],
    // 야마나시 — 기타 생산자
    ["이와사키 조조 오렌지 고슈","Iwasaki Jyozo Orange Koshu","오렌지 · 고슈",12.5,"일본","야마나시","Iwasaki Jyozo",35000,"Koshu","whiteCrisp"],
    ["다카오 우치다 고슈","Takao Uchida Koshu","화이트 · 고슈",12,"일본","야마나시","Takao Uchida",30000,"Koshu","whiteCrisp"],
    ["룸리에르 고슈 스파클링","Lumière Koshu Sparkling","스파클링 · 고슈",12,"일본","야마나시","Lumière",40000,"Koshu","whiteCrisp"],
  ]);
  rows("wine", "redFull", [
    // 머스캣 베일리 A (일본 대표 적포도)
    ["다카오 우치다 머스캣 베일리 A","Takao Uchida Muscat Bailey A","레드 · 머스캣 베일리 A",12,"일본","야마나시","Takao Uchida",28000,"Muscat Bailey A","redFull"],
    ["마루후지 머스캣 베일리 A","Marufuji Muscat Bailey A","레드 · 머스캣 베일리 A",11.5,"일본","야마나시","Marufuji",20000,"Muscat Bailey A","redFull"],
    ["만즈 카츠누마 머스캣 베일리 A","Manns Katsunuma Muscat Bailey A","레드 · 머스캣 베일리 A",11.5,"일본","야마나시 가쓰누마","Manns Wines",22000,"Muscat Bailey A","redFull"],
    ["만즈 코마로 머스캣 베일리 A","Manns Komoro Muscat Bailey A","레드 · 머스캣 베일리 A",11.5,"일본","나가노 고모로","Manns Wines",20000,"Muscat Bailey A","redFull"],
    ["스이토리 나가노 머스캣 베일리 A","Suntory Nagano Muscat Bailey A","레드 · 머스캣 베일리 A",12,"일본","나가노","Suntory",25000,"Muscat Bailey A","redFull"],
  ]);
  rows("wine", "pinot", [
    // 홋카이도 — 시리베시 (피노 누아)
    ["10R 홋카이도 피노 누아","10R Hokkaido Pinot Noir","레드 · 피노 누아",13,"일본","홋카이도 시리베시","10R",45000,"Pinot Noir","pinot"],
  ]);
})();
