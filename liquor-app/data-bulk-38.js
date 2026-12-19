/* 술사전 대량 DB (38) — 다프트밀 (Daftmill, 로우랜드 · 파이프)
 * 여름(Summer)·겨울(Winter) 증류 원액으로 연도별 배치(Batch)를 낸다. 라인업은 사용자 제공 목록 기준.
 * 도수: 시즌 릴리즈 46%, 15년 파이프 스트렝스 55.7~56.3%(빈티지별 표기). 2005 이누구럴은 도수 미확인으로 비움.
 * 참고가(₩)는 비움. 이미 등록된 이름은 자동으로 건너뛴다.
 */
(() => {
  const { rows } = window.BULK;
  const SMS = "싱글 몰트 스카치", MALT = "보리", SC = "스코틀랜드";
  const REG = "로우랜드 파이프", PRO = "Daftmill Distillery";
  const D = (ko, en, abv, style = SMS) => [ko, en, style, abv, SC, REG, PRO, null, MALT];
  const SEASON = [["서머", "Summer"], ["윈터", "Winter"]];
  const list = [
    D("다프트밀 2005 이누구럴 릴리즈 (12년)", "Daftmill 2005 Inaugural Release (12 Year Old)", null),
    // 시즌 릴리즈 (46%)
    ...[2006, 2007, 2008, 2009, 2010, 2011].flatMap((y) => SEASON.map(([k, e]) => D(`다프트밀 ${y} ${k} 릴리즈`, `Daftmill ${y} ${e} Release`, 46))),
    D("다프트밀 2012 서머 릴리즈 (12년)", "Daftmill 2012 Summer Release (12 Year Old)", 46),
    D("다프트밀 2012 윈터 릴리즈 (13년)", "Daftmill 2012 Winter Release (13 Year Old)", 46),
    D("다프트밀 2013 서머 릴리즈 (12년)", "Daftmill 2013 Summer Release (12 Year Old)", 46),
    // 15년 파이프 스트렝스 (캐스크 스트렝스)
    D("다프트밀 2006 15년 파이프 스트렝스", "Daftmill 2006 15 Year Old Fife Strength", 55.7, SMS + " 캐스크 스트렝스"),
    D("다프트밀 2007 15년 파이프 스트렝스", "Daftmill 2007 15 Year Old Fife Strength", 56.3, SMS + " 캐스크 스트렝스"),
    D("다프트밀 2009 15년 파이프 스트렝스", "Daftmill 2009 15 Year Old Fife Strength", 56.3, SMS + " 캐스크 스트렝스"),
    D("다프트밀 2010 15년 파이프 스트렝스", "Daftmill 2010 15 Year Old Fife Strength", 56.3, SMS + " 캐스크 스트렝스"),
  ];
  rows("whisky", "scotchLight", list);
})();
