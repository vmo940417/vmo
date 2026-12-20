/* 오늘술상 대량 DB (52) — 켄달 잭슨(Kendall-Jackson) 라인업 보강 (사용자 요청)
 * 빈트너스 리저브·그랜드 리저브·잭슨 에스테이트. 이미 수록된 술은 BULK.add 가 걸러 건너뛴다.
 * 참고가(₩)는 미국 리테일 평균가(Wine-Searcher 등)에 국내 유통 마진을 붙인 근사치(추정)이며 실제와 다를 수 있다.
 */
(() => {
  const { rows } = window.BULK;
  const U = "미국", P = "Kendall-Jackson", CA = "캘리포니아";
  rows("wine", "pinot", [
    ["켄달 잭슨 빈트너스 리저브 피노 누아","Kendall-Jackson Vintner's Reserve Pinot Noir","레드 · 피노 누아",13.5,U,CA,P,30000,"Pinot Noir","pinot"],
    ["켄달 잭슨 그랜드 리저브 피노 누아","Kendall-Jackson Grand Reserve Pinot Noir","레드 · 피노 누아",13.5,U,CA,P,45000,"Pinot Noir","pinot"],
  ]);
  rows("wine", "redFull", [
    ["켄달 잭슨 빈트너스 리저브 메를로","Kendall-Jackson Vintner's Reserve Merlot","레드 · 메를로",13.5,U,CA,P,28000,"Merlot","redFull"],
    ["켄달 잭슨 그랜드 리저브 메를로","Kendall-Jackson Grand Reserve Merlot","레드 · 메를로",14,U,CA,P,40000,"Merlot","redFull"],
    ["켄달 잭슨 잭슨 에스테이트 호크아이 마운틴 카베르네 소비뇽","Kendall-Jackson Jackson Estate Hawkeye Mountain Cabernet Sauvignon","레드 · 카베르네 소비뇽",14.5,U,"캘리포니아 알렉산더 밸리",P,100000,"Cabernet Sauvignon","redFull"],
  ]);
  rows("wine", "whiteCrisp", [
    ["켄달 잭슨 빈트너스 리저브 소비뇽 블랑","Kendall-Jackson Vintner's Reserve Sauvignon Blanc","화이트 · 소비뇽 블랑",13,U,CA,P,25000,"Sauvignon Blanc","whiteCrisp"],
    ["켄달 잭슨 그랜드 리저브 샤르도네","Kendall-Jackson Grand Reserve Chardonnay","화이트 · 샤르도네",14,U,CA,P,35000,"Chardonnay","whiteCrisp"],
    ["켄달 잭슨 잭슨 에스테이트 카멜롯 하이랜즈 샤르도네","Kendall-Jackson Jackson Estate Camelot Highlands Chardonnay","화이트 · 샤르도네",14,U,CA,P,60000,"Chardonnay","whiteCrisp"],
  ]);
})();
