/* 술사전 대량 DB (37) — 스카치 싱글 몰트 숙성연수 보강
 * 같은 생산자 라인의 숙성연수 빈칸을 채운다. 도수는 공개 라벨 기준 대표값, 참고가(₩)는 비움.
 * 이미 등록된 이름은 자동으로 건너뛴다.
 */
(() => {
  const { rows } = window.BULK;
  const SMS = "싱글 몰트 스카치", MALT = "맥아 보리", SC = "스코틀랜드";
  const BR = (bk, be, producer, region, items, preset = "scotchLight") =>
    rows("whisky", preset, items.map(([xk, xe, abv]) => [`${bk} ${xk}`, `${be} ${xe}`, SMS, abv, SC, region, producer, null, MALT]));
  const AGE = (n, abv) => [`${n}년`, `${n} Year Old`, abv];

  BR("글렌고인", "Glengoyne", "Ian Macleod Distillers", "하이랜드", [AGE(25, 48)]);
  BR("맥캘란", "The Macallan", "The Edrington Group", "스페이사이드 크레이겔라키", [AGE(10, 40), AGE(21, 40)]);
  BR("글렌리벳", "The Glenlivet", "Chivas Brothers (Pernod Ricard)", "스페이사이드 글렌리벳", [AGE(18, 40), AGE(21, 40)]);
  BR("발베니", "The Balvenie", "William Grant & Sons", "스페이사이드 더프타운", [AGE(16, 40), AGE(17, 43), AGE(50, 40)]);
  BR("달모어", "The Dalmore", "Whyte & Mackay", "하이랜드 알네스", [AGE(30, 42)]);
  BR("오반", "Oban", "Diageo", "하이랜드 오반", [AGE(18, 43)]);
  BR("스프링뱅크", "Springbank", "Springbank Distillers", "캠벨타운", [AGE(25, 46)], "scotchPeat");
  BR("글렌모렌지", "Glenmorangie", "Moët Hennessy", "하이랜드 토인", [AGE(25, 43)]);
})();
