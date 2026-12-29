/* 술사전 대량 DB (40) — 중국술 훙화랑(红花郎) 등급별 보강
 * 장향형 백주, 53%. 등급(연수) 표기는 제품 라벨 기준이며 도수 외 세부 값은 공개 정보 확인이 필요.
 * 참고가(₩)는 비움. 이미 등록된 이름은 자동으로 건너뛴다.
 */
(() => {
  const { rows } = window.BULK;
  const JX = "장향형 백주", CN = "중국", REG = "쓰촨 구린", PRO = "四川古蔺郎酒厂", ING = "수수";
  rows("baijiu", "baijiu", [
    ["랑주 훙화랑 10년", "Langjiu Honghualang 10|郎酒 红花郎 10", JX, 53, CN, REG, PRO, null, ING, "baijiu"],
    ["랑주 훙화랑 20년", "Langjiu Honghualang 20|郎酒 红花郎 20", JX, 53, CN, REG, PRO, null, ING, "baijiu"],
    ["랑주 훙화랑 30년", "Langjiu Honghualang 30|郎酒 红花郎 30", JX, 53, CN, REG, PRO, null, ING, "baijiu"],
  ]);
})();
