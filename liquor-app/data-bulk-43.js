/* 술이 먼저야 대량 DB (43) — 이탈리아 화이트 품종 · 프로방스(코트 드 프로방스·방돌) 와인 추가 (사용자 요청)
 * 이미 수록된 술은 BULK.add 가 걸러 건너뛴다.
 * 도수는 대표값, 참고가(₩)는 국내 시판 근사치(추정)이며 퀴베명·가격은 실제 라인업과 다를 수 있다.
 */
(() => {
  const { rows } = window.BULK;
  // 이탈리아 화이트 — 품종별 대표 생산자
  rows("wine", "whiteCrisp", [
    ["가로폴리 마크리나 베르디키오","Garofoli Macrina Verdicchio","화이트 · 베르디키오",13,"이탈리아","마르케","Garofoli",35000,"Verdicchio","whiteCrisp"],
    ["파지 바타글리아 베르디키오 클라시코","Fazi Battaglia Verdicchio Classico","화이트 · 베르디키오",13,"이탈리아","마르케","Fazi Battaglia",25000,"Verdicchio","whiteCrisp"],
    ["움브리 론키 카잘 디 세라 베르디키오","Umani Ronchi Casal di Serra Verdicchio","화이트 · 베르디키오",13,"이탈리아","마르케","Umani Ronchi",28000,"Verdicchio","whiteCrisp"],
    ["아르지올라스 코스타몰리노 베르멘티노 디 사르데냐","Argiolas Costamolino Vermentino di Sardegna","화이트 · 베르멘티노",13,"이탈리아","사르데냐","Argiolas",30000,"Vermentino","whiteCrisp"],
    ["마스토베라르디노 피아노 디 아벨리노","Mastroberardino Fiano di Avellino","화이트 · 피아노",13,"이탈리아","캄파니아 피아노 디 아벨리노","Mastroberardino",45000,"Fiano","whiteCrisp"],
    ["페우디 디 산 그레고리오 피아노 디 아벨리노","Feudi di San Gregorio Fiano di Avellino","화이트 · 피아노",13,"이탈리아","캄파니아 피아노 디 아벨리노","Feudi di San Gregorio",40000,"Fiano","whiteCrisp"],
    ["마스토베라르디노 그레코 디 투포","Mastroberardino Greco di Tufo","화이트 · 그레코",13,"이탈리아","캄파니아 그레코 디 투포","Mastroberardino",40000,"Greco","whiteCrisp"],
    ["페우디 디 산 그레고리오 팔란지나 델 산니오","Feudi di San Gregorio Falanghina del Sannio","화이트 · 팔랑기나",13,"이탈리아","캄파니아 산니오","Feudi di San Gregorio",28000,"Falanghina","whiteCrisp"],
    ["라 스콜카 가비 디 가비","La Scolca Gavi di Gavi","화이트 · 코르테제",12.5,"이탈리아","피에몬테 가비","La Scolca",65000,"Cortese","whiteCrisp"],
    ["브로글리아 가비","Broglia Gavi","화이트 · 코르테제",12.5,"이탈리아","피에몬테 가비","Broglia",30000,"Cortese","whiteCrisp"],
    ["빌라 스파리나 가비","Villa Sparina Gavi","화이트 · 코르테제",12.5,"이탈리아","피에몬테 가비","Villa Sparina",35000,"Cortese","whiteCrisp"],
    ["체레토 블랑제 로에로 아르네이스","Ceretto Blangé Roero Arneis","화이트 · 아르네이스",13,"이탈리아","피에몬테 로에로","Ceretto",45000,"Arneis","whiteCrisp"],
    ["비에티 카시네타 로에로 아르네이스","Vietti Cascinetta Roero Arneis","화이트 · 아르네이스",13,"이탈리아","피에몬테 로에로","Vietti",40000,"Arneis","whiteCrisp"],
    ["피에로판 소아베 클라시코","Pieropan Soave Classico","화이트 · 가르가네가",12.5,"이탈리아","베네토 소아베","Pieropan",35000,"Garganega","whiteCrisp"],
    ["지니 살바렌차 소아베","Gini Salvarenza Soave","화이트 · 가르가네가",12.5,"이탈리아","베네토 소아베","Gini",45000,"Garganega","whiteCrisp"],
    ["산타 마르게리타 피노 그리지오","Santa Margherita Pinot Grigio","화이트 · 피노 그리지오",12.5,"이탈리아","베네토","Santa Margherita",30000,"Pinot Grigio","whiteCrisp"],
    ["리비오 펠루가 프리울라노","Livio Felluga Friulano","화이트 · 프리울라노",13,"이탈리아","프리울리","Livio Felluga",40000,"Friulano","whiteCrisp"],
    ["발렌티니 트레비아노 다브루초","Valentini Trebbiano d'Abruzzo","화이트 · 트레비아노",13,"이탈리아","아브루초","Valentini",250000,"Trebbiano","whiteCrisp"],
    ["테루찌 앤 푸토드 베르나차 디 산 지미냐노","Teruzzi & Puthod Vernaccia di San Gimignano","화이트 · 베르나차",13,"이탈리아","토스카나 산 지미냐노","Teruzzi & Puthod",28000,"Vernaccia","whiteCrisp"],
    ["비녜티 마사 데르토나 티모라소","Vigneti Massa Derthona Timorasso","화이트 · 티모라소",13.5,"이탈리아","피에몬테","Vigneti Massa",50000,"Timorasso","whiteCrisp"],
  ]);
  // 프로방스 — 코트 드 프로방스 로제·화이트, 방돌(무르베드르·클레레트)
  rows("wine", "whiteCrisp", [
    ["샤토 미뉘티 281 로제","Château Minuty 281 Rosé","로제 · 그르나슈",13,"프랑스","프로방스 코트 드 프로방스","Château Minuty",45000,"Grenache","whiteCrisp"],
    ["샤토 데스클랑 위스퍼링 엔젤 로제","Château d'Esclans Whispering Angel Rosé","로제 · 그르나슈",13,"프랑스","프로방스 코트 드 프로방스","Château d'Esclans",35000,"Grenache","whiteCrisp"],
    ["도멘 오트 클로 미레유 로제","Domaines Ott Clos Mireille Rosé","로제 · 그르나슈",13,"프랑스","프로방스 코트 드 프로방스","Domaines Ott",90000,"Grenache","whiteCrisp"],
    ["도멘 오트 클로 미레유 블랑 드 블랑","Domaines Ott Clos Mireille Blanc de Blancs","화이트 · 롤",13,"프랑스","프로방스 코트 드 프로방스","Domaines Ott",95000,"Vermentino","whiteCrisp"],
    ["샤토 생트 마르그리트 로제","Château Sainte Marguerite Rosé","로제 · 그르나슈",13,"프랑스","프로방스 코트 드 프로방스","Château Sainte Marguerite",35000,"Grenache","whiteCrisp"],
    ["에스프리 드 가씨에 로제","Esprit de Gassier Rosé","로제 · 그르나슈",13,"프랑스","프로방스 코트 드 프로방스","Château Gassier",25000,"Grenache","whiteCrisp"],
    ["샤토 드 베른 로제","Château de Berne Rosé","로제 · 그르나슈",13,"프랑스","프로방스 코트 드 프로방스","Château de Berne",30000,"Grenache","whiteCrisp"],
    ["도멘 탕피에 방돌 로제","Domaine Tempier Bandol Rosé","로제 · 무르베드르",13.5,"프랑스","프로방스 방돌","Domaine Tempier",90000,"Mourvèdre","whiteCrisp"],
    ["도멘 탕피에 방돌 블랑","Domaine Tempier Bandol Blanc","화이트 · 클레레트",13,"프랑스","프로방스 방돌","Domaine Tempier",110000,"Clairette","whiteCrisp"],
    ["샤토 시모네 팔레트 블랑","Château Simone Palette Blanc","화이트 · 클레레트",12.5,"프랑스","프로방스 팔레트","Château Simone",60000,"Clairette","whiteCrisp"],
  ]);
  rows("wine", "redFull", [
    ["도멘 탕피에 방돌 루즈","Domaine Tempier Bandol Rouge","레드 · 무르베드르",13.5,"프랑스","프로방스 방돌","Domaine Tempier",110000,"Mourvèdre","redFull"],
  ]);
})();
