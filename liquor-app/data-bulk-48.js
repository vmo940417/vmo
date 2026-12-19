/* 오늘술상 대량 DB (48) — 나파밸리 4종 (사용자 제공 블로그 글: 미국 와인 시음회 1~4등 와인) + 반 폴크센 샤츠호프베르거 GG
 * 타임세터·크리스 해밀턴(월프·블루 블렌드)·마테라 신칸.
 * 글에 가격 정보가 없어 참고가(₩)는 국내 시판 근사치(추정)이며 실제 공구가·시판가와 다를 수 있다.
 */
(() => {
  const { rows } = window.BULK;
  rows("wine", "redIcon", [
    ["크리스 해밀턴 월프","Chris Hamilton Wolf Cabernet Sauvignon","레드 · 카베르네 소비뇽",14.5,"미국","캘리포니아 나파밸리","Chris Hamilton",350000,"Cabernet Sauvignon","redIcon"],
  ]);
  rows("wine", "redFull", [
    ["타임세터","Timesetter Oakville Bordeaux Blend","레드 · 메를로 보르도 블렌드",14.5,"미국","캘리포니아 나파밸리 오크빌","Timesetter",120000,"Merlot","redFull"],
    ["크리스 해밀턴 블루 블렌드","Chris Hamilton Blue Blend","레드 · 메를로 보르도 블렌드",14.5,"미국","캘리포니아 나파밸리","Chris Hamilton",150000,"Merlot","redFull"],
  ]);
  rows("wine", "whiteCrisp", [
    ["반 폴크센 샤츠호프베르거 그로쎄스 게벡스","Van Volxem Scharzhofberger Riesling GG (Grosses Gewächs)","화이트 · 리슬링 드라이 (그로쎄스 게벡스)",12.5,"독일","모젤 자르 샤르츠호프베르거","Van Volxem",120000,"Riesling","whiteCrisp"],
    ["마테라 신칸 나파밸리","Matera Shinkan Napa Valley Chardonnay","화이트 · 샤르도네",13.5,"미국","캘리포니아 나파밸리","Matera",110000,"Chardonnay","whiteCrisp"],
  ]);
})();
