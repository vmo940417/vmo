/* 오늘술상 대량 DB (53) — 도멘 샤비 슈에(Domaine Chavy-Chouet, 뫼르소) (사용자 사진 요청)
 * 참고가(₩)는 해외 리테일 평균가에 국내 유통 마진을 붙인 근사치(추정)이며 실제와 다를 수 있다.
 */
(() => {
  const { rows } = window.BULK;
  const F = "프랑스", R = "부르고뉴 코트 드 본", P = "Domaine Chavy-Chouet", C = "Chardonnay";
  rows("wine", "whiteCrisp", [
    ["샤비 슈에 뫼르소 레 그랑 샤롱","Chavy-Chouet Meursault Les Grands Charrons","화이트 · 뫼르소",13,F,R,P,150000,C,"whiteCrisp"],
    ["샤비 슈에 뫼르소 레 나르보","Chavy-Chouet Meursault Les Narvaux","화이트 · 뫼르소",13,F,R,P,160000,C,"whiteCrisp"],
    ["샤비 슈에 뫼르소 레 클루","Chavy-Chouet Meursault Les Clous","화이트 · 뫼르소",13,F,R,P,140000,C,"whiteCrisp"],
    ["샤비 슈에 뫼르소 1er 크뤼 레 샤름","Chavy-Chouet Meursault 1er Cru Les Charmes","화이트 · 뫼르소 1er Cru",13.5,F,R,P,230000,C,"whiteCrisp"],
    ["샤비 슈에 뫼르소 1er 크뤼 레 제느브리에르","Chavy-Chouet Meursault 1er Cru Les Genevrières","화이트 · 뫼르소 1er Cru",13.5,F,R,P,250000,C,"whiteCrisp"],
    ["샤비 슈에 퓔리니 몽라셰 1er 크뤼 레 폴라티에르","Chavy-Chouet Puligny-Montrachet 1er Cru Les Folatières","화이트 · 퓔리니 몽라셰 1er Cru",13.5,F,R,P,250000,C,"whiteCrisp"],
    ["샤비 슈에 부르고뉴 블랑 레 페멜로트","Chavy-Chouet Bourgogne Blanc Les Femelottes","화이트 · 부르고뉴",12.5,F,R,P,60000,C,"whiteCrisp"],
  ]);
})();
