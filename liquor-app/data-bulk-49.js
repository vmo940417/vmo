/* 오늘술상 대량 DB (49) — 골든 블랑(Golden Blanc) 라인업 (사용자 요청)
 * 쓰리·포·파이브 스타 바이 골든 블랑, 식스 스타 빈티지. 등급(스타) 순으로 상위 라인.
 * 참고가(₩)는 데일리샷 등 국내 판매가 범위의 중간값 근사치(추정)이며 판매처·행사에 따라 크게 다르다.
 * 세븐 스타 빈티지 2013은 국내 가격을 확인하지 못해 넣지 않았다.
 */
(() => {
  const { rows } = window.BULK;
  rows("wine", "bubbly", [
    ["쓰리 스타 바이 골든 블랑","Three Star by Golden Blanc","스파클링 · 브뤼",12,"프랑스","프랑스","Golden Blanc",58000,"","bubbly"],
    ["쓰리 스타 바이 골든 블랑 오로라","Three Star by Golden Blanc Aurora","스파클링 · 오로라",12,"프랑스","프랑스","Golden Blanc",55000,"","bubbly"],
    ["쓰리 스타 바이 골든 블랑 로제","Three Star by Golden Blanc Rosé","스파클링 · 로제",12,"프랑스","프랑스","Golden Blanc",65000,"","bubbly"],
    ["포 스타 바이 골든 블랑","Four Star by Golden Blanc","스파클링 · 브뤼",12,"프랑스","프랑스","Golden Blanc",65000,"","bubbly"],
    ["포 스타 바이 골든 블랑 로제","Four Star by Golden Blanc Rosé","스파클링 · 로제",12,"프랑스","프랑스","Golden Blanc",65000,"","bubbly"],
    ["파이브 스타 바이 골든 블랑 브뤼","Five Star by Golden Blanc Brut","샴페인 · 브뤼",12,"프랑스","샹파뉴","Golden Blanc",90000,"","bubbly"],
    ["파이브 스타 바이 골든 블랑 로제","Five Star by Golden Blanc Rosé","샴페인 · 로제",12,"프랑스","샹파뉴","Golden Blanc",110000,"","bubbly"],
    ["골든 블랑 식스 스타 빈티지 2018","Golden Blanc Six Star Vintage 2018","샴페인 · 빈티지",12,"프랑스","샹파뉴","Golden Blanc",550000,"","bubbly"],
  ]);
})();
