/* 오늘술상 대량 DB (47) — 한국 전통주 보강 (사용자 요청)
 * 2025 대한민국 우리술 품평회·K-술 어워드 수상작 및 안동 농암종택 일엽편주 라인 위주.
 * 이미 수록된 술은 BULK.add 가 걸러 건너뛴다.
 * 도수는 대표값, 참고가(₩)는 국내 시판 근사치(추정)이며 실제 라인업·가격과 다를 수 있다.
 */
(() => {
  const { rows } = window.BULK;
  // 탁주·약주 (안동 일엽편주 라인, 호랑이 유자 생막걸리)
  rows("makgeolli", "yakju", [
    ["일엽편주 약주","Ilyeop Pyeonju Yakju","약주",15,"한국","경북 안동","농암종택",30000,"Rice","yakju"],
    ["일엽편주 탁주","Ilyeop Pyeonju Takju","탁주",6,"한국","경북 안동","농암종택",15000,"Rice","yakju"],
    ["일엽편주 청주","Ilyeop Pyeonju Cheongju","청주",13,"한국","경북 안동","농암종택",25000,"Rice","yakju"],
    ["호랑이 유자 생막걸리","Horangi Yuja Saeng Makgeolli","생막걸리",6,"한국","","배혜정도가",12000,"Rice","yakju"],
  ]);
  // 소주 (2025 K-술 어워드 소주류 수상작)
  rows("soju", "spirit", [
    ["경복궁소주","Gyeongbokgung Soju","증류식 소주",40,"한국","서울","",45000,"Rice","spirit"],
    ["내외39","Naeoe 39","증류식 소주",39,"한국","","",35000,"Rice","spirit"],
    ["사락 GOLD","Sarak Gold","증류식 소주",40,"한국","","",50000,"Rice","spirit"],
  ]);
})();
