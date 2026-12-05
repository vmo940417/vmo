/* 술이 먼저야 대량 DB (34) — 전산 누락분 보충 (사용자 영수증 기준)
 * 도수는 공개 라벨·제조사 정보 기준 대표값. 참고가(₩)는 마트 정가 표기(영수증)를 그대로 쓴 값이며 시세 변동이 있을 수 있음.
 */
(() => {
  const { rows } = window.BULK;
  rows("wine", "redFull", [
    ["킬리카눈 코브넌트 쉬라즈", "Kilikanoon Covenant Shiraz", "레드 · 시라즈", 14.5, "호주", "클레어 밸리", "Kilikanoon Wines", 54800, "Shiraz"],
  ]);
  rows("wine", "whiteCrisp", [
    ["깔멜 앤 조셉 빌라 블랑쉬 그르나슈 로제", "Calmel & Joseph Villa Blanche Grenache Rosé|", "로제 · 그르나슈", 12.5, "프랑스", "랑그도크 (피 도크 IGP)", "Calmel & Joseph", 9800, "Grenache Gris/Grenache Noir"],
    ["무통 카데 레 빠셀 로제 2021", "Mouton Cadet Les Parcelles Rosé 2021|", "로제 · 보르도", 13, "프랑스", "보르도", "Baron Philippe de Rothschild", 16800, "Merlot/Cabernet Sauvignon/Cabernet Franc"],
  ]);
})();

/* 이미 수록된 같은 술(영문명 기준)에 영수증 표기 별칭을 붙여 한글 검색이 되도록 한다 */
(() => {
  const L = window.LIQUORS;
  const hit = L.find((x) => x.en === "Kilikanoon Covenant Shiraz");
  if (hit) hit.aliases = [...new Set([...(hit.aliases || []), "킬리카눈 코브넌트 쉬라즈", "킬리카눈 코브넌트", "킬리카눈 코버넌트"])];
})();
