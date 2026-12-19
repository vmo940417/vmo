/* 술이 먼저야 대량 DB (42) — 시칠리아·에트나·판텔레리아 와인 추가 (사용자 요청: 이탈리아 품종·산지 보강)
 * 시칠리아 주요 와이너리 위주. 이미 수록된 술은 BULK.add 가 걸러 건너뛴다.
 * 도수는 대표값, 참고가(₩)는 국내 시판 근사치(추정)이며 퀴베명·가격은 실제 라인업과 다를 수 있다.
 */
(() => {
  const { rows } = window.BULK;
  rows("wine", "italian", [
    // 비토리아 (프라파토·네로 다볼라)
    ["코스 체라수올로 디 비토리아","COS Cerasuolo di Vittoria","레드 · 네로 다볼라",13.5,"이탈리아","시칠리아 비토리아","COS",65000,"Nero d'Avola","italian"],
    ["코스 프라파토","COS Frappato","레드 · 프라파토",12.5,"이탈리아","시칠리아 비토리아","COS",60000,"Frappato","italian"],
    ["아리아나 오키풀티 SP68 로쏘","Arianna Occhipinti SP68 Rosso","레드 · 네로 다볼라",13.5,"이탈리아","시칠리아 비토리아","Arianna Occhipinti",45000,"Nero d'Avola","italian"],
    ["아리아나 오키풀티 일 프라파토","Arianna Occhipinti Il Frappato","레드 · 프라파토",12.5,"이탈리아","시칠리아 비토리아","Arianna Occhipinti",60000,"Frappato","italian"],
    // 노토 (네로 다볼라)
    ["굴피 네로바로니오","Gulfi Nerobaronio","레드 · 네로 다볼라",14,"이탈리아","시칠리아 노토","Gulfi",70000,"Nero d'Avola","italian"],
    // 에트나 레드 (네렐로 마스칼레제)
    ["베난티 피에트라마리나 에트나 로소","Benanti Pietramarina Etna Rosso","레드 · 네렐로 마스칼레제",13.5,"이탈리아","시칠리아 에트나","Benanti",60000,"Nerello Mascalese","italian"],
    ["베난티 세라 델라 콘테사 에트나 로소","Benanti Serra della Contessa Etna Rosso","레드 · 네렐로 마스칼레제",13.5,"이탈리아","시칠리아 에트나","Benanti",90000,"Nerello Mascalese","italian"],
    ["파소피스카로 콘트라다 로쏘","Passopisciaro Contrada Rosso","레드 · 네렐로 마스칼레제",13.5,"이탈리아","시칠리아 에트나","Passopisciaro",110000,"Nerello Mascalese","italian"],
    ["피에트라돌체 비녜 베키에 에트나 로소","Pietradolce Vigne Vecchie Etna Rosso","레드 · 네렐로 마스칼레제",13.5,"이탈리아","시칠리아 에트나","Pietradolce",110000,"Nerello Mascalese","italian"],
    ["지로라모 루소 에트나 로소","Girolamo Russo Etna Rosso","레드 · 네렐로 마스칼레제",13.5,"이탈리아","시칠리아 에트나","Girolamo Russo",85000,"Nerello Mascalese","italian"],
    ["그라치 에트나 로소","Graci Etna Rosso","레드 · 네렐로 마스칼레제",13.5,"이탈리아","시칠리아 에트나","Graci",65000,"Nerello Mascalese","italian"],
    ["프랭크 코르넬리센 문예벨 로소","Frank Cornelissen Munjebel Rosso","레드 · 네렐로 마스칼레제",13,"이탈리아","시칠리아 에트나","Frank Cornelissen",120000,"Nerello Mascalese","italian"],
    // 에트나 화이트 (카리칸테)
    ["피에트라돌체 아르키네리 에트나 비앙코","Pietradolce Archineri Etna Bianco","화이트 · 카리칸테",13,"이탈리아","시칠리아 에트나","Pietradolce",85000,"Carricante","whiteCrisp"],
    ["그라치 에트나 비앙코","Graci Etna Bianco","화이트 · 카리칸테",13,"이탈리아","시칠리아 에트나","Graci",70000,"Carricante","whiteCrisp"],
    ["베난티 피에트라리초 에트나 비앙코","Benanti Pietrarizzo Etna Bianco","화이트 · 카리칸테",13,"이탈리아","시칠리아 에트나","Benanti",75000,"Carricante","whiteCrisp"],
    // 마르살라 (그릴로)
    ["마르코 데 바르톨리 그라폴리 델 그릴로","Marco De Bartoli Grappoli del Grillo","화이트 · 그릴로",12.5,"이탈리아","시칠리아 마르살라","Marco De Bartoli",50000,"Grillo","whiteCrisp"],
    // 판텔레리아 (지비보, 스위트)
    ["펠레그리노 파시토 디 판텔레리아","Pellegrino Passito di Pantelleria","스위트 · 지비보",15,"이탈리아","시칠리아 판텔레리아","Pellegrino",70000,"Zibibbo","sweet"],
    ["무라나 파시토 디 판텔레리아","Murana Passito di Pantelleria","스위트 · 지비보",15,"이탈리아","시칠리아 판텔레리아","Murana",80000,"Zibibbo","sweet"],
  ]);
})();
