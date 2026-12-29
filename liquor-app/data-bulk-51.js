/* 오늘술상 대량 DB (51) — 리버스-마리(Rivers-Marie, 소노마·나파) (사용자 요청)
 * 토머스 리버스 브라운 + 제네비브 마리 웰시 부부. 손 수확·무정제·무여과, 병수 소량.
 * 참고가(₩)는 미국 리테일가(Flickinger 등, 2025년 스냅샷)에 국내 유통 마진을 붙인 근사치(추정)이며 실제와 다를 수 있다.
 */
(() => {
  const { rows } = window.BULK;
  const U = "미국", P = "Rivers-Marie";
  rows("wine", "pinot", [
    ["리버스 마리 숨마 빈야드 피노 누아","Rivers-Marie Summa Vineyard Pinot Noir","레드 · 피노 누아",13.5,U,"캘리포니아 소노마 코스트",P,270000,"Pinot Noir","pinot"],
    ["리버스 마리 오시덴탈 리지 빈야드 피노 누아","Rivers-Marie Occidental Ridge Vineyard Pinot Noir","레드 · 피노 누아",13.5,U,"캘리포니아 소노마 코스트",P,160000,"Pinot Noir","pinot"],
    ["리버스 마리 조이 로드 빈야드 피노 누아","Rivers-Marie Joy Road Vineyard Pinot Noir","레드 · 피노 누아",13.5,U,"캘리포니아 소노마 코스트",P,140000,"Pinot Noir","pinot"],
    ["리버스 마리 베어월로 빈야드 피노 누아","Rivers-Marie Bearwallow Vineyard Pinot Noir","레드 · 피노 누아",13.5,U,"캘리포니아 앤더슨 밸리",P,160000,"Pinot Noir","pinot"],
    ["리버스 마리 플랫 빈야드 피노 누아","Rivers-Marie Platt Vineyard Pinot Noir","레드 · 피노 누아",13.5,U,"캘리포니아 소노마 코스트",P,180000,"Pinot Noir","pinot"],
    ["리버스 마리 실버 이글 소노마 코스트 피노 누아","Rivers-Marie Silver Eagle Sonoma Coast Pinot Noir","레드 · 피노 누아",13.5,U,"캘리포니아 소노마 코스트",P,130000,"Pinot Noir","pinot"],
    ["리버스 마리 소노마 코스트 피노 누아","Rivers-Marie Sonoma Coast Pinot Noir","레드 · 피노 누아",13.5,U,"캘리포니아 소노마 코스트",P,120000,"Pinot Noir","pinot"],
    ["리버스 마리 앤더슨 밸리 피노 누아","Rivers-Marie Anderson Valley Pinot Noir","레드 · 피노 누아",13.5,U,"캘리포니아 앤더슨 밸리",P,100000,"Pinot Noir","pinot"],
  ]);
  rows("wine", "redIcon", [
    ["리버스 마리 오크빌 테라스 카베르네 소비뇽","Rivers-Marie Oakville Terraces Cabernet Sauvignon","레드 · 카베르네 소비뇽",14.5,U,"캘리포니아 나파밸리 오크빌",P,400000,"Cabernet Sauvignon","redIcon"],
    ["리버스 마리 칼리스토가 카베르네 소비뇽","Rivers-Marie Calistoga Cabernet Sauvignon","레드 · 카베르네 소비뇽",14.5,U,"캘리포니아 나파밸리 칼리스토가",P,250000,"Cabernet Sauvignon","redIcon"],
  ]);
})();
