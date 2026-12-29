/* 오늘술상 대량 DB (46) — 조지아 와인 보강 (사용자 요청)
 * 바지수비·프렌즈 와인·아스카넬리·위니베리아 등 조지아 생산자 위주.
 * 이미 수록된 술은 BULK.add 가 걸러 건너뛴다.
 * 도수는 대표값, 참고가(₩)는 국내 시판 근사치(추정)이며 실제 라인업·가격과 다를 수 있다.
 */
(() => {
  const { rows } = window.BULK;
  rows("wine", "redFull", [
    ["바지수비 에스테이트 사페라비 크베브리","Vazisubani Estate Saperavi Qvevri","레드 · 사페라비",13.5,"조지아","카헤티","Vazisubani Estate",30000,"Saperavi","redFull"],
    ["위니베리아 무쿠자니","Winiveria Mukuzani","레드 · 사페라비",13.5,"조지아","카헤티 무쿠자니","Winiveria",27000,"Saperavi","redFull"],
  ]);
  rows("wine", "whiteCrisp", [
    ["바지수비 에스테이트 키시","Vazisubani Estate Kisi","화이트 · 키시",12,"조지아","카헤티","Vazisubani Estate",25000,"Kisi","whiteCrisp"],
    ["바지수비 에스테이트 므츠바네","Vazisubani Estate Mtsvane","화이트 · 므츠바네",12,"조지아","카헤티","Vazisubani Estate",25000,"Mtsvane","whiteCrisp"],
  ]);
  rows("wine", "sweet", [
    ["프렌즈 와인 킨즈마라울리","Friends Wine Kindzmarauli","레드 · 사페라비 세미스위트",11.5,"조지아","카헤티 킨즈마라울리","Friends Wine",18000,"Saperavi","sweet"],
    ["아스카넬리 킨즈마라울리","Askaneli Kindzmarauli","레드 · 사페라비 세미스위트",11.5,"조지아","카헤티 킨즈마라울리","Askaneli",20000,"Saperavi","sweet"],
    ["위니베리아 킨즈마라울리","Winiveria Kindzmarauli","레드 · 사페라비 세미스위트",11,"조지아","카헤티 킨즈마라울리","Winiveria",35000,"Saperavi","sweet"],
  ]);
})();
