/* 술사전 대량 DB (41) — 일본 쇼핑몰(몰테일) 목록에서 확인한 와인 추가
 * 목록에 보이는 이름·빈티지·품종만 옮겼다. 도수·산지·생산자 세부는 확인되지 않아 비워 둠.
 * 참고가(₩)는 비움 (목록은 엔화 가격). 이미 등록된 이름은 자동으로 건너뛴다.
 */
(() => {
  const { rows } = window.BULK;
  rows("wine", "whiteCrisp", [
    ["샤토 준 코슈 2025", "Chateau Jun Koshu 2025", "화이트 · 고슈", null, "일본", "일본", "Chateau Jun", null, "Koshu"],
    ["뤼미에르 코슈 슈르리 2024", "Lumière Koshu Sur Lie 2024", "화이트 · 고슈", null, "일본", "일본", "Lumière", null, "Koshu"],
  ]);
  rows("wine", "redFull", [
    ["뤼미에르 이스토와르 아카 2020", "Lumière Istoire Aka 2020", "레드 · 블렌드", null, "일본", "일본", "Lumière", null, ""],
  ]);
})();
