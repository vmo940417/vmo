/* 술이 먼저야 대량 DB (10) — 와인 500 · 사케 500 · 위스키 100 · 꼬냑/브랜디 100 · 중국술 100 추가 (사용자 요청)
 * 이미 수록된 술은 BULK.add 가 영문명으로 걸러 건너뛴다. 도수는 대표값, 참고가(₩)는 국내 시판 근사치.
 * P(): 생산자 한 곳의 여러 퀴베를 한 번에 — [한글 퀴베, 영문 퀴베, 스타일, 도수, 참고가, 원료, 프리셋?, 산지?]
 * S(): 사케 양조장 한 곳의 여러 제품 — [한글 제품명, 영문 제품명, 일본어 제품명, 등급, 도수, 참고가, 쌀, 프리셋(g/j/n)?]
 */
(() => {
  const { rows } = window.BULK;
  const P = (cat, preset, pk, pe, country, region, producer, list) =>
    rows(cat, preset, list.map(([k, e, style, abv, krw, ing, pr, reg]) => [`${pk} ${k}`.trim(), `${pe} ${e}`.trim(), style, abv, country, reg || region, producer, krw, ing, pr]));
  const F = "프랑스", I = "이탈리아", E = "스페인", PT = "포르투갈", US = "미국", DE = "독일", AT = "오스트리아", AU = "호주", NZ = "뉴질랜드", CL = "칠레", AR = "아르헨티나", ZA = "남아프리카공화국";
  const BDX = "Cabernet Sauvignon/Merlot/Cabernet Franc", RB = "Merlot/Cabernet Franc", LB = "Cabernet Sauvignon/Merlot";
  const PN = "Pinot Noir", CH = "Chardonnay", SB = "Sauvignon Blanc", RI = "Riesling", SY = "Syrah", CS = "Cabernet Sauvignon", ME = "Merlot", MA = "Malbec", CF = "Cabernet Franc", GR = "Grenache", CB = "Chenin Blanc", ZI = "Zinfandel", SH = "Shiraz";
  const CHAMP = "Chardonnay/Pinot Noir/Pinot Meunier", NEB = "Nebbiolo", SAN = "Sangiovese", TEM = "Tempranillo", GSM = "Grenache/Syrah/Mourvèdre", BAR = "Barbera", GV = "Grüner Veltliner";
  const J = "일본", PR = { g: "sakeGinjo", j: "sakeJunmai", n: "sakeNama" };
  const S = (pref, brewery, bk, be, bj, list) => rows("sake", "sakeGinjo", list.map(([ks, es, js, style, abv, krw, rice, p]) =>
    [`${bk} ${ks}`.trim(), `${be} ${es}`.trim() + "|" + `${bj} ${js}`.trim(), style, abv, J, pref, brewery, krw, rice, PR[p || "g"]]));
  const JD = "준마이 다이긴죠", JG = "준마이 긴죠", JM = "준마이", TJ = "토쿠베츠 준마이", DG = "다이긴죠", GJ = "긴죠", HJ = "혼죠조", TH = "토쿠베츠 혼죠조", KI = "키모토 준마이", YH = "야마하이 준마이", NG = "니고리", SP = "스파클링", KJ = "숙성 고슈", NA = "준마이 나마겐슈";
  const YN = "야마다니시키", OM = "오마치", GH = "고햐쿠만고쿠", MY = "미야마니시키", OY = "오야마니시키", HN = "하치탄니시키", AY = "아이야마", DS = "데와산산";

  /* ═════════ 와인 ═════════ */
  // ── 샹파뉴 그로워 · 메종
  P("wine", "bubbly", "자크 셀로스", "Jacques Selosse", F, "샹파뉴 아비즈", "Jacques Selosse", [
    ["이니셜", "Initial Blanc de Blancs Grand Cru", "샴페인 · 블랑 드 블랑", 12.5, 900000, CH],
    ["V.O.", "V.O. Version Originale", "샴페인 · 블랑 드 블랑", 12.5, 1300000, CH],
    ["쉬브스탕스", "Substance", "샴페인 · 솔레라", 12.5, 2000000, CH],
  ]);
  P("wine", "bubbly", "율리스 콜랭", "Ulysse Collin", F, "샹파뉴 코토 뒤 프티 모랭", "Ulysse Collin", [
    ["레 마이용 블랑 드 누아", "Les Maillons Blanc de Noirs", "샴페인 · 블랑 드 누아", 12.5, 450000, "Pinot Noir"],
    ["레 피에리에르 블랑 드 블랑", "Les Pierrières Blanc de Blancs", "샴페인 · 블랑 드 블랑", 12.5, 450000, CH],
  ]);
  P("wine", "bubbly", "피에르 페테르스", "Pierre Péters", F, "샹파뉴 르 메닐 쉬르 오제", "Pierre Péters", [
    ["퀴베 드 레제르브 블랑 드 블랑", "Cuvée de Réserve Blanc de Blancs", "샴페인 · 블랑 드 블랑", 12, 120000, CH],
    ["레 셰티용", "Les Chétillons", "샴페인 · 블랑 드 블랑 그랑 크뤼", 12, 350000, CH],
  ]);
  P("wine", "bubbly", "라르망디에 베르니에", "Larmandier-Bernier", F, "샹파뉴 베르튀", "Larmandier-Bernier", [
    ["롱지튀드", "Longitude Blanc de Blancs Premier Cru", "샴페인 · 블랑 드 블랑", 12.5, 120000, CH],
    ["테르 드 베르튀", "Terre de Vertus Non Dosé", "샴페인 · 논 도제", 12.5, 170000, CH],
    ["로제 드 세니에", "Rosé de Saignée", "샴페인 · 로제", 12.5, 170000, "Pinot Noir"],
  ]);
  P("wine", "bubbly", "제롬 프레보", "Jérôme Prévost", F, "샹파뉴 그뤼", "La Closerie (Jérôme Prévost)", [
    ["라 클로즈리 레 베귄", "La Closerie Les Béguines", "샴페인 · 뫼니에", 12.5, 400000, "Pinot Meunier"],
  ]);
  P("wine", "bubbly", "가스통 시케", "Gaston Chiquet", F, "샹파뉴 디지", "Gaston Chiquet", [
    ["트라디시옹 프르미에 크뤼", "Tradition Premier Cru Brut", "샴페인 · 브뤼", 12, 80000, CHAMP],
    ["블랑 드 블랑 다이", "Blanc de Blancs d'Aÿ Grand Cru", "샴페인 · 블랑 드 블랑", 12, 120000, CH],
  ]);
  P("wine", "bubbly", "폴 바라", "Paul Bara", F, "샹파뉴 부지", "Paul Bara", [
    ["브뤼 레제르브 그랑 크뤼", "Brut Réserve Grand Cru", "샴페인 · 브뤼", 12, 80000, "Pinot Noir/Chardonnay"],
    ["스페셜 클럽", "Special Club Grand Cru", "샴페인 · 빈티지", 12, 180000, "Pinot Noir/Chardonnay"],
  ]);
  P("wine", "bubbly", "앙리오", "Henriot", F, "샹파뉴 랭스", "Champagne Henriot", [
    ["브뤼 수브랭", "Brut Souverain", "샴페인 · 브뤼", 12, 80000, CHAMP],
    ["블랑 드 블랑", "Blanc de Blancs", "샴페인 · 블랑 드 블랑", 12, 100000, CH],
    ["에메라", "Hemera", "샴페인 · 프레스티지", 12, 350000, "Chardonnay/Pinot Noir"],
  ]);
  P("wine", "bubbly", "필리포나", "Philipponnat", F, "샹파뉴 마뢰유 쉬르 아이", "Philipponnat", [
    ["로열 레제르브 브뤼", "Royale Réserve Brut", "샴페인 · 브뤼", 12, 90000, CHAMP],
    ["클로 데 고와스", "Clos des Goisses", "샴페인 · 모노폴 빈티지", 12.5, 500000, "Pinot Noir/Chardonnay"],
  ]);
  P("wine", "bubbly", "고세", "Gosset", F, "샹파뉴 아이", "Champagne Gosset", [
    ["그랑 레제르브", "Grande Réserve Brut", "샴페인 · 브뤼", 12, 110000, CHAMP],
    ["셀레브리스", "Celebris Extra Brut", "샴페인 · 프레스티지", 12, 400000, "Chardonnay/Pinot Noir"],
  ]);
  P("wine", "bubbly", "레클라파르", "Leclapart", F, "샹파뉴 트레퐁", "David Léclapart", [
    ["라마퇴르", "L'Amateur Blanc de Blancs", "샴페인 · 블랑 드 블랑", 12, 200000, CH],
  ]);
  P("wine", "bubbly", "바자르 코카르", "Vazart-Coquart", F, "샹파뉴 슈이", "Vazart-Coquart", [
    ["레제르브 블랑 드 블랑", "Réserve Blanc de Blancs Grand Cru", "샴페인 · 블랑 드 블랑", 12, 80000, CH],
  ]);
  P("wine", "bubbly", "마이 그랑 크뤼", "Mailly Grand Cru", F, "샹파뉴 마이", "Mailly Grand Cru", [
    ["브뤼 레제르브", "Brut Réserve", "샴페인 · 그랑 크뤼", 12, 80000, "Pinot Noir/Chardonnay"],
  ]);
  // ── 부르고뉴 생산자
  P("wine", "pinot", "도멘 드 라 부조레", "Domaine de la Vougeraie", F, "부르고뉴", "Domaine de la Vougeraie", [
    ["부르고뉴 테르 드 파미유", "Bourgogne Terres de Famille Rouge", "레드 · 부르고뉴", 13, 60000, PN],
    ["클로 블랑 드 부조", "Le Clos Blanc de Vougeot 1er Cru", "화이트 · 부조 1er Cru", 13.5, 250000, CH, "whiteCrisp"],
    ["뮈지니 그랑 크뤼", "Musigny Grand Cru", "레드 · 그랑 크뤼", 13.5, 1500000, PN],
  ]);
  P("wine", "pinot", "부샤르 에네 에 피스", "Bouchard Aîné & Fils", F, "부르고뉴 본", "Bouchard Aîné & Fils", [
    ["부르고뉴 피노 누아", "Bourgogne Pinot Noir", "레드 · 부르고뉴", 12.5, 35000, PN],
  ]);
  P("wine", "pinot", "루이 라투르", "Louis Latour", F, "부르고뉴 본", "Maison Louis Latour", [
    ["코르통 그랑시", "Corton Grancey Grand Cru", "레드 · 그랑 크뤼", 13.5, 180000, PN],
    ["코르통 샤를마뉴", "Corton-Charlemagne Grand Cru", "화이트 · 그랑 크뤼", 13.5, 250000, CH, "whiteCrisp"],
    ["본 1er 크뤼 비뉴 프랑슈", "Beaune 1er Cru Vignes Franches", "레드 · 본 1er Cru", 13, 100000, PN],
    ["푸이 퓌세", "Pouilly-Fuissé", "화이트 · 마코네", 13, 50000, CH, "whiteCrisp"],
  ]);
  P("wine", "pinot", "알베르 비쇼", "Albert Bichot", F, "부르고뉴 본", "Albert Bichot", [
    ["도멘 뒤 클로 프랑탱 리쉬부르", "Domaine du Clos Frantin Richebourg Grand Cru", "레드 · 그랑 크뤼", 13.5, 1000000, PN],
    ["샤블리 도멘 롱 데파키", "Chablis Domaine Long-Depaquit", "화이트 · 샤블리", 12.5, 45000, CH, "whiteCrisp"],
    ["샤블리 그랑 크뤼 라 무톤", "Chablis Grand Cru La Moutonne", "화이트 · 샤블리 그랑 크뤼", 13, 200000, CH, "whiteCrisp"],
  ]);
  P("wine", "pinot", "도멘 아르누 라쇼", "Domaine Arnoux-Lachaux", F, "부르고뉴 본 로마네", "Domaine Arnoux-Lachaux", [
    ["본 로마네 1er 크뤼 레 쇼므", "Vosne-Romanée 1er Cru Les Chaumes", "레드 · 본 로마네 1er Cru", 13, 700000, PN],
    ["뉘 생 조르주 1er 크뤼 레 프로세", "Nuits-Saint-Georges 1er Cru Les Procès", "레드 · 뉘 생 조르주 1er Cru", 13, 500000, PN],
  ]);
  P("wine", "pinot", "도멘 실뱅 카티아르", "Domaine Sylvain Cathiard", F, "부르고뉴 본 로마네", "Domaine Sylvain Cathiard", [
    ["본 로마네 1er 크뤼 오 말콩소르", "Vosne-Romanée 1er Cru Aux Malconsorts", "레드 · 본 로마네 1er Cru", 13, 1500000, PN],
  ]);
  P("wine", "pinot", "도멘 뒤가 피", "Domaine Dugat-Py", F, "부르고뉴 쥐브레 샹베르탱", "Domaine Dugat-Py", [
    ["쥐브레 샹베르탱 퀴베 쾨르 드 루아", "Gevrey-Chambertin Cœur de Roy Très Vieilles Vignes", "레드 · 빌라주", 13.5, 400000, PN],
    ["샤름 샹베르탱", "Charmes-Chambertin Grand Cru", "레드 · 그랑 크뤼", 13.5, 1200000, PN],
  ]);
  P("wine", "pinot", "도멘 클로드 뒤가", "Domaine Claude Dugat", F, "부르고뉴 쥐브레 샹베르탱", "Domaine Claude Dugat", [
    ["그리오트 샹베르탱", "Griotte-Chambertin Grand Cru", "레드 · 그랑 크뤼", 13.5, 1500000, PN],
  ]);
  P("wine", "pinot", "도멘 장테 팡시오", "Domaine Geantet-Pansiot", F, "부르고뉴 쥐브레 샹베르탱", "Domaine Geantet-Pansiot", [
    ["쥐브레 샹베르탱 비에유 비뉴", "Gevrey-Chambertin Vieilles Vignes", "레드 · 빌라주", 13, 120000, PN],
  ]);
  P("wine", "pinot", "도멘 앙리 구주", "Domaine Henri Gouges", F, "부르고뉴 뉘 생 조르주", "Domaine Henri Gouges", [
    ["뉘 생 조르주 1er 크뤼 레 생 조르주", "Nuits-Saint-Georges 1er Cru Les Saint-Georges", "레드 · 뉘 생 조르주 1er Cru", 13, 300000, PN],
    ["뉘 생 조르주 1er 크뤼 라 페리에르 블랑", "Nuits-Saint-Georges 1er Cru La Perrière Blanc", "화이트 · 뉘 생 조르주 1er Cru", 13, 180000, "Pinot Blanc", "whiteCrisp"],
  ]);
  P("wine", "pinot", "도멘 로베르 슈비용", "Domaine Robert Chevillon", F, "부르고뉴 뉘 생 조르주", "Domaine Robert Chevillon", [
    ["뉘 생 조르주 1er 크뤼 레 카이유", "Nuits-Saint-Georges 1er Cru Les Cailles", "레드 · 뉘 생 조르주 1er Cru", 13, 200000, PN],
    ["뉘 생 조르주 비에유 비뉴", "Nuits-Saint-Georges Vieilles Vignes", "레드 · 빌라주", 13, 100000, PN],
  ]);
  P("wine", "pinot", "도멘 드 라 로마네 콩티", "Domaine de la Romanée-Conti", F, "부르고뉴 본 로마네", "Domaine de la Romanée-Conti", [
    ["에셰조", "Échezeaux Grand Cru", "레드 · 그랑 크뤼", 13.5, 5000000, PN],
    ["그랑 에셰조", "Grands Échezeaux Grand Cru", "레드 · 그랑 크뤼", 13.5, 7000000, PN],
    ["코르통", "Corton Grand Cru", "레드 · 그랑 크뤼", 13.5, 4000000, PN],
    ["몽라셰", "Montrachet Grand Cru", "화이트 · 그랑 크뤼", 14, 15000000, CH, "whiteCrisp"],
  ]);
  P("wine", "pinot", "도멘 미셸 니엘롱", "Domaine Michel Niellon", F, "부르고뉴 샤샤뉴 몽라셰", "Domaine Michel Niellon", [
    ["샤샤뉴 몽라셰 1er 크뤼 레 쇼메", "Chassagne-Montrachet 1er Cru Les Chaumées", "화이트 · 샤샤뉴 몽라셰 1er Cru", 13.5, 300000, CH, "whiteCrisp"],
  ]);
  P("wine", "pinot", "도멘 피에르 이브 콜랭 모레", "Domaine Pierre-Yves Colin-Morey", F, "부르고뉴 샤샤뉴 몽라셰", "Domaine Pierre-Yves Colin-Morey", [
    ["생 오뱅 1er 크뤼 앙 레미이", "Saint-Aubin 1er Cru En Remilly", "화이트 · 생 오뱅 1er Cru", 13, 200000, CH, "whiteCrisp"],
    ["샤샤뉴 몽라셰 1er 크뤼 레 카이유레", "Chassagne-Montrachet 1er Cru Les Caillerets", "화이트 · 샤샤뉴 몽라셰 1er Cru", 13.5, 450000, CH, "whiteCrisp"],
  ]);
  P("wine", "pinot", "도멘 마르크 콜랭", "Domaine Marc Colin", F, "부르고뉴 생 오뱅", "Domaine Marc Colin", [
    ["생 오뱅 1er 크뤼 라 샤토니에르", "Saint-Aubin 1er Cru La Chatenière", "화이트 · 생 오뱅 1er Cru", 13, 100000, CH, "whiteCrisp"],
  ]);
  P("wine", "pinot", "도멘 장 마르크 부아요", "Domaine Jean-Marc Boillot", F, "부르고뉴 퓔리니 몽라셰", "Domaine Jean-Marc Boillot", [
    ["퓔리니 몽라셰 1er 크뤼 레 콩베트", "Puligny-Montrachet 1er Cru Les Combettes", "화이트 · 퓔리니 몽라셰 1er Cru", 13.5, 250000, CH, "whiteCrisp"],
  ]);
  P("wine", "pinot", "도멘 앙리 부아요", "Domaine Henri Boillot", F, "부르고뉴 뫼르소", "Domaine Henri Boillot", [
    ["퓔리니 몽라셰 1er 크뤼 클로 드 라 무셰르", "Puligny-Montrachet 1er Cru Clos de la Mouchère", "화이트 · 퓔리니 몽라셰 1er Cru 모노폴", 13.5, 350000, CH, "whiteCrisp"],
  ]);
  P("wine", "pinot", "도멘 뷔송 샤를", "Domaine Buisson-Charles", F, "부르고뉴 뫼르소", "Domaine Buisson-Charles", [
    ["뫼르소 1er 크뤼 레 구트 도르", "Meursault 1er Cru Les Gouttes d'Or", "화이트 · 뫼르소 1er Cru", 13.5, 200000, CH, "whiteCrisp"],
  ]);
  P("wine", "pinot", "도멘 이브 부아예 마르트노", "Domaine Yves Boyer-Martenot", F, "부르고뉴 뫼르소", "Domaine Yves Boyer-Martenot", [
    ["뫼르소 1er 크뤼 페리에르", "Meursault 1er Cru Perrières", "화이트 · 뫼르소 1er Cru", 13.5, 200000, CH, "whiteCrisp"],
  ]);
  P("wine", "pinot", "도멘 파트리크 자비예", "Domaine Patrick Javillier", F, "부르고뉴 뫼르소", "Domaine Patrick Javillier", [
    ["뫼르소 레 클루조", "Meursault Les Clousots", "화이트 · 뫼르소", 13, 120000, CH, "whiteCrisp"],
    ["부르고뉴 퀴베 올리고센", "Bourgogne Cuvée Oligocène", "화이트 · 부르고뉴", 13, 60000, CH, "whiteCrisp"],
  ]);
  P("wine", "pinot", "로슈 드 벨렌", "Domaine Roches de Bellene", F, "부르고뉴 본", "Maison Roche de Bellene (Nicolas Potel)", [
    ["부르고뉴 퀴베 비에유 비뉴 루주", "Bourgogne Cuvée Vieilles Vignes Rouge", "레드 · 부르고뉴", 13, 40000, PN],
  ]);
  P("wine", "pinot", "뤼시앵 르 무안", "Lucien Le Moine", F, "부르고뉴 본", "Lucien Le Moine", [
    ["샹볼 뮈지니 1er 크뤼 레 자무뢰즈", "Chambolle-Musigny 1er Cru Les Amoureuses", "레드 · 샹볼 뮈지니 1er Cru", 13, 900000, PN],
  ]);
  P("wine", "pinot", "도멘 샤를 오도앵", "Domaine Charles Audoin", F, "부르고뉴 마르사네", "Domaine Charles Audoin", [
    ["마르사네 레 롱주루아", "Marsannay Les Longeroies", "레드 · 마르사네", 13, 60000, PN],
  ]);
  P("wine", "pinot", "도멘 브뤼노 클라비에", "Domaine Bruno Clavelier", F, "부르고뉴 본 로마네", "Domaine Bruno Clavelier", [
    ["본 로마네 1er 크뤼 오 브륄레", "Vosne-Romanée 1er Cru Aux Brûlées", "레드 · 본 로마네 1er Cru", 13, 300000, PN],
  ]);
  P("wine", "pinot", "도멘 샹동 드 브리아유", "Domaine Chandon de Briailles", F, "부르고뉴 사비니 레 본", "Domaine Chandon de Briailles", [
    ["사비니 레 본 1er 크뤼 레 라비에르", "Savigny-lès-Beaune 1er Cru Les Lavières", "레드 · 사비니 레 본 1er Cru", 12.5, 100000, PN],
    ["코르통 클로 뒤 루아", "Corton Clos du Roi Grand Cru", "레드 · 그랑 크뤼", 13, 250000, PN],
  ]);
  P("wine", "pinot", "도멘 드 벨렌", "Domaine de Bellene", F, "부르고뉴 본", "Domaine de Bellene", [
    ["본 1er 크뤼 뒤 샤토", "Beaune 1er Cru Du Château", "레드 · 본 1er Cru", 13, 90000, PN],
  ]);
  P("wine", "pinot", "도멘 데 크루아", "Domaine des Croix", F, "부르고뉴 본", "Domaine des Croix", [
    ["본 1er 크뤼 레 그레브", "Beaune 1er Cru Les Grèves", "레드 · 본 1er Cru", 13, 150000, PN],
    ["코르통 그레브", "Corton Grèves Grand Cru", "레드 · 그랑 크뤼", 13, 300000, PN],
  ]);
  P("wine", "pinot", "도멘 세라팽", "Domaine Sérafin Père et Fils", F, "부르고뉴 쥐브레 샹베르탱", "Domaine Sérafin Père et Fils", [
    ["쥐브레 샹베르탱 비에유 비뉴", "Gevrey-Chambertin Vieilles Vignes", "레드 · 빌라주", 13.5, 200000, PN],
  ]);
  P("wine", "pinot", "도멘 몽티유", "Domaine de Montille", F, "부르고뉴 볼네", "Domaine de Montille", [
    ["볼네 1er 크뤼 레 타이유피에", "Volnay 1er Cru Les Taillepieds", "레드 · 볼네 1er Cru", 13, 250000, PN],
    ["포마르 1er 크뤼 레 뤼지앵", "Pommard 1er Cru Les Rugiens", "레드 · 포마르 1er Cru", 13, 300000, PN],
  ]);
  P("wine", "pinot", "도멘 드 쿠르셀", "Domaine de Courcel", F, "부르고뉴 포마르", "Domaine de Courcel", [
    ["포마르 1er 크뤼 그랑 클로 데 제프노", "Pommard 1er Cru Grand Clos des Épenots", "레드 · 포마르 1er Cru", 13, 220000, PN],
  ]);
  P("wine", "pinot", "도멘 콩트 아르망", "Domaine du Comte Armand", F, "부르고뉴 포마르", "Domaine du Comte Armand", [
    ["포마르 1er 크뤼 클로 데 제프노", "Pommard 1er Cru Clos des Epeneaux", "레드 · 포마르 1er Cru 모노폴", 13, 250000, PN],
  ]);
  // ── 샤블리 · 마코네 · 보졸레
  P("wine", "whiteCrisp", "도멘 프랑수아 라브노", "Domaine François Raveneau", F, "부르고뉴 샤블리", "Domaine François Raveneau", [
    ["샤블리 1er 크뤼 몽테 드 토네르", "Chablis 1er Cru Montée de Tonnerre", "화이트 · 샤블리 1er Cru", 13, 500000, CH],
    ["샤블리 그랑 크뤼 레 클로", "Chablis Grand Cru Les Clos", "화이트 · 샤블리 그랑 크뤼", 13, 900000, CH],
  ]);
  P("wine", "whiteCrisp", "도멘 뱅상 도비사", "Domaine Vincent Dauvissat", F, "부르고뉴 샤블리", "Domaine Vincent Dauvissat", [
    ["샤블리 1er 크뤼 라 포레", "Chablis 1er Cru La Forest", "화이트 · 샤블리 1er Cru", 13, 300000, CH],
    ["샤블리 그랑 크뤼 레 프뢰즈", "Chablis Grand Cru Les Preuses", "화이트 · 샤블리 그랑 크뤼", 13, 600000, CH],
  ]);
  P("wine", "whiteCrisp", "도멘 파트리크 피우즈", "Domaine Patrick Piuze", F, "부르고뉴 샤블리", "Patrick Piuze", [
    ["샤블리 테루아 드 쿠르지", "Chablis Terroir de Courgis", "화이트 · 샤블리", 12.5, 60000, CH],
  ]);
  P("wine", "whiteCrisp", "사뮈엘 비요", "Samuel Billaud", F, "부르고뉴 샤블리", "Samuel Billaud", [
    ["샤블리 1er 크뤼 몽 드 밀리외", "Chablis 1er Cru Mont de Milieu", "화이트 · 샤블리 1er Cru", 13, 100000, CH],
  ]);
  P("wine", "whiteCrisp", "뱅상 지라르댕", "Vincent Girardin", F, "부르고뉴 뫼르소", "Vincent Girardin", [
    ["뫼르소 비에유 비뉴", "Meursault Vieilles Vignes", "화이트 · 뫼르소", 13, 120000, CH],
  ]);
  P("wine", "whiteCrisp", "도멘 발레트", "Domaine Valette", F, "부르고뉴 마코네", "Domaine Valette", [
    ["마콩 샹테 비에유 비뉴", "Mâcon-Chaintré Vieilles Vignes", "화이트 · 마콩 빌라주", 13.5, 80000, CH],
  ]);
  P("wine", "whiteCrisp", "도멘 바레", "Domaine Barraud", F, "부르고뉴 마코네", "Domaine Daniel et Martine Barraud", [
    ["푸이 퓌세 앙 뷜랑 비에유 비뉴", "Pouilly-Fuissé En Buland Vieilles Vignes", "화이트 · 푸이 퓌세", 13.5, 90000, CH],
  ]);
  P("wine", "whiteCrisp", "샤토 드 보르가르", "Château de Beauregard", F, "부르고뉴 마코네", "Château de Beauregard", [
    ["푸이 퓌세 1er 크뤼 베르 크라", "Pouilly-Fuissé 1er Cru Vers Cras", "화이트 · 푸이 퓌세 1er Cru", 13.5, 90000, CH],
  ]);
  P("wine", "redMed", "장 푸아야르", "Jean Foillard", F, "보졸레 모르공", "Domaine Jean Foillard", [
    ["모르공 코트 뒤 피", "Morgon Côte du Py", "레드 · 보졸레 크뤼", 13, 70000, "Gamay"],
    ["플뢰리", "Fleurie", "레드 · 보졸레 크뤼", 13, 60000, "Gamay"],
  ]);
  P("wine", "redMed", "이봉 메트라", "Yvon Métras", F, "보졸레 플뢰리", "Yvon Métras", [
    ["플뢰리", "Fleurie", "레드 · 보졸레 크뤼", 12.5, 90000, "Gamay"],
  ]);
  P("wine", "redMed", "샤토 데 자크", "Château des Jacques", F, "보졸레 물랭 아 방", "Louis Jadot", [
    ["물랭 아 방", "Moulin-à-Vent", "레드 · 보졸레 크뤼", 13.5, 50000, "Gamay"],
  ]);
  P("wine", "redMed", "조르주 뒤뵈프", "Georges Duboeuf", F, "보졸레", "Georges Duboeuf", [
    ["보졸레 누보", "Beaujolais Nouveau", "레드 · 보졸레 누보", 12, 25000, "Gamay"],
    ["모르공", "Morgon", "레드 · 보졸레 크뤼", 13, 30000, "Gamay"],
  ]);
  P("wine", "redMed", "클로 드 라 루아이", "Clos de la Roilette", F, "보졸레 플뢰리", "Clos de la Roilette (Coudert)", [
    ["플뢰리 퀴베 타르댕", "Fleurie Cuvée Tardive", "레드 · 보졸레 크뤼", 13, 60000, "Gamay"],
  ]);
  // ── 루아르
  P("wine", "whiteCrisp", "도멘 위에", "Domaine Huet", F, "루아르 부브레", "Domaine Huet", [
    ["부브레 르 모 섹", "Vouvray Le Mont Sec", "화이트 · 부브레 섹", 13, 70000, CB],
    ["부브레 클로 뒤 부르 드미 섹", "Vouvray Clos du Bourg Demi-Sec", "화이트 · 부브레 드미 섹", 12.5, 80000, CB],
    ["부브레 르 오 리외 무엘뢰", "Vouvray Le Haut-Lieu Moelleux", "화이트 · 부브레 무엘뢰", 11.5, 90000, CB, "sweet"],
  ]);
  P("wine", "whiteCrisp", "도멘 프랑수아 시덴", "Domaine François Chidaine", F, "루아르 몽루이", "Domaine François Chidaine", [
    ["몽루이 레 슈아질", "Montlouis-sur-Loire Les Choisilles", "화이트 · 몽루이", 13, 60000, CB],
  ]);
  P("wine", "whiteCrisp", "니콜라 졸리", "Nicolas Joly", F, "루아르 사브니에르", "Nicolas Joly", [
    ["클로 드 라 쿨레 드 세랑", "Coulée de Serrant", "화이트 · 사브니에르", 14.5, 200000, CB],
    ["사브니에르 클로 드 라 베르주리", "Savennières Clos de la Bergerie", "화이트 · 사브니에르", 14.5, 120000, CB],
  ]);
  P("wine", "whiteCrisp", "도멘 데 보마르", "Domaine des Baumard", F, "루아르 앙주", "Domaine des Baumard", [
    ["카르 드 숌", "Quarts de Chaume", "화이트 · 스위트", 12, 120000, CB, "sweet"],
  ]);
  P("wine", "whiteCrisp", "도멘 프랑수아 코타", "Domaine François Cotat", F, "루아르 상세르", "Domaine François Cotat", [
    ["상세르 레 퀼 드 보죄", "Sancerre Les Culs de Beaujeu", "화이트 · 상세르", 13.5, 150000, SB],
  ]);
  P("wine", "whiteCrisp", "앙리 부르주아", "Henri Bourgeois", F, "루아르 상세르", "Henri Bourgeois", [
    ["상세르 레 바론", "Sancerre Les Baronnes", "화이트 · 상세르", 13, 50000, SB],
    ["상세르 라 코트 데 몽 다네", "Sancerre La Côte des Monts Damnés", "화이트 · 상세르", 13, 70000, SB],
    ["푸이 퓌메 앙 트라베르탱", "Pouilly-Fumé En Travertin", "화이트 · 푸이 퓌메", 13, 50000, SB],
  ]);
  P("wine", "whiteCrisp", "파스칼 졸리베", "Pascal Jolivet", F, "루아르 상세르", "Pascal Jolivet", [
    ["상세르", "Sancerre", "화이트 · 상세르", 13, 45000, SB],
    ["푸이 퓌메", "Pouilly-Fumé", "화이트 · 푸이 퓌메", 13, 45000, SB],
  ]);
  P("wine", "whiteCrisp", "도멘 바슈롱", "Domaine Vacheron", F, "루아르 상세르", "Domaine Vacheron", [
    ["상세르 레 로망", "Sancerre Les Romains", "화이트 · 상세르", 13, 100000, SB],
  ]);
  P("wine", "redMed", "도멘 베르나르 보드리", "Domaine Bernard Baudry", F, "루아르 시농", "Domaine Bernard Baudry", [
    ["시농 레 그레조", "Chinon Les Grézeaux", "레드 · 시농", 13, 50000, CF],
    ["시농 라 크루아 부아세", "Chinon La Croix Boissée", "레드 · 시농", 13, 70000, CF],
  ]);
  P("wine", "redMed", "샤를 조게", "Domaine Charles Joguet", F, "루아르 시농", "Domaine Charles Joguet", [
    ["시농 클로 드 라 디오트리", "Chinon Clos de la Dioterie", "레드 · 시농", 13, 70000, CF],
  ]);
  P("wine", "redMed", "클로 루가르", "Clos Rougeard", F, "루아르 소뮈르 샹피니", "Clos Rougeard (Foucault)", [
    ["소뮈르 샹피니 르 부르", "Saumur-Champigny Le Bourg", "레드 · 소뮈르 샹피니", 13, 600000, CF],
  ]);
  P("wine", "whiteCrisp", "도멘 드 라 페피에르", "Domaine de la Pépière", F, "루아르 뮈스카데", "Domaine de la Pépière", [
    ["뮈스카데 세브르 에 멘 클로스 데 브리오", "Muscadet Sèvre et Maine Clos des Briords", "화이트 · 뮈스카데", 12, 35000, "Melon de Bourgogne"],
  ]);
  // ── 알자스 · 쥐라
  P("wine", "whiteCrisp", "도멘 친트 훔브레히트", "Domaine Zind-Humbrecht", F, "알자스", "Domaine Zind-Humbrecht", [
    ["리슬링 클로 윈스뷔르", "Riesling Clos Windsbuhl", "화이트 · 리슬링", 13, 130000, RI],
    ["게뷔르츠트라미너 헨스트", "Gewurztraminer Grand Cru Hengst", "화이트 · 게뷔르츠트라미너", 13.5, 120000, "Gewürztraminer", "sweet"],
    ["피노 그리 로텐베르크", "Pinot Gris Rotenberg", "화이트 · 피노 그리", 13.5, 90000, "Pinot Gris"],
  ]);
  P("wine", "whiteCrisp", "트랭바크", "Trimbach", F, "알자스", "Maison Trimbach", [
    ["리슬링 클로 생 퀸", "Riesling Clos Sainte Hune", "화이트 · 리슬링", 13, 400000, RI],
    ["리슬링 퀴베 프레데리크 에밀", "Riesling Cuvée Frédéric Emile", "화이트 · 리슬링", 13, 120000, RI],
    ["게뷔르츠트라미너", "Gewurztraminer", "화이트 · 게뷔르츠트라미너", 13, 50000, "Gewürztraminer"],
  ]);
  P("wine", "whiteCrisp", "도멘 바인바크", "Domaine Weinbach", F, "알자스", "Domaine Weinbach", [
    ["리슬링 슐로스베르크", "Riesling Grand Cru Schlossberg", "화이트 · 리슬링", 13, 130000, RI],
  ]);
  P("wine", "whiteCrisp", "마르셀 다이스", "Marcel Deiss", F, "알자스", "Domaine Marcel Deiss", [
    ["알텐베르크 드 베르그하임", "Altenberg de Bergheim Grand Cru", "화이트 · 필드 블렌드", 13, 150000, "Riesling/Gewürztraminer/Pinot Gris"],
  ]);
  P("wine", "whiteCrisp", "도멘 티소", "Domaine Tissot", F, "쥐라 아르부아", "Domaine André et Mireille Tissot", [
    ["뱅 존", "Vin Jaune", "화이트 · 뱅 존", 14, 150000, "Savagnin"],
    ["크레망 뒤 쥐라 BBF", "Crémant du Jura BBF", "스파클링 · 크레망", 12, 50000, CH, "bubbly"],
  ]);
  P("wine", "whiteCrisp", "도멘 가네바", "Domaine Ganevat", F, "쥐라", "Domaine Ganevat", [
    ["코트 뒤 쥐라 레 샬라스 비에유 비뉴", "Côtes du Jura Les Chalasses Vieilles Vignes", "화이트 · 코트 뒤 쥐라", 13, 200000, CH],
  ]);
  // ── 론 · 남프랑스
  P("wine", "redFull", "E. 기갈", "E. Guigal", F, "론", "E. Guigal", [
    ["코트 로티 브륀 에 블롱드", "Côte-Rôtie Brune et Blonde", "레드 · 코트 로티", 13.5, 120000, "Syrah/Viognier"],
    ["코트 로티 라 랑돈", "Côte-Rôtie La Landonne", "레드 · 코트 로티", 13.5, 700000, SY],
    ["콩드리외 라 도리안", "Condrieu La Doriane", "화이트 · 콩드리외", 14, 150000, "Viognier", "whiteCrisp"],
    ["샤토뇌프 뒤 파프", "Châteauneuf-du-Pape", "레드 · 샤토뇌프 뒤 파프", 14.5, 80000, GSM],
    ["에르미타주 엑스 보토 루주", "Ermitage Ex-Voto Rouge", "레드 · 에르미타주", 14, 500000, SY],
  ]);
  P("wine", "redFull", "들라스 프레르", "Delas Frères", F, "론", "Delas Frères", [
    ["에르미타주 레 베수", "Hermitage Les Bessards", "레드 · 에르미타주", 14, 250000, SY],
    ["크로즈 에르미타주 레 도메네", "Crozes-Hermitage Domaine des Grands Chemins", "레드 · 크로즈 에르미타주", 13, 45000, SY],
  ]);
  P("wine", "redFull", "도멘 장 루이 샤브", "Domaine Jean-Louis Chave", F, "론 에르미타주", "Domaine Jean-Louis Chave", [
    ["에르미타주 블랑", "Hermitage Blanc", "화이트 · 에르미타주", 14, 500000, "Marsanne/Roussanne", "whiteCrisp"],
    ["생 조제프 클로 플로랑탱", "Saint-Joseph Clos Florentin", "레드 · 생 조제프", 13.5, 200000, SY],
  ]);
  P("wine", "redFull", "피에르 가이야르", "Pierre Gaillard", F, "론 노르", "Domaine Pierre Gaillard", [
    ["콩드리외", "Condrieu", "화이트 · 콩드리외", 14, 90000, "Viognier", "whiteCrisp"],
    ["생 조제프", "Saint-Joseph Rouge", "레드 · 생 조제프", 13, 50000, SY],
  ]);
  P("wine", "redFull", "도멘 드 보카스텔", "Château de Beaucastel", F, "론 샤토뇌프 뒤 파프", "Famille Perrin", [
    ["샤토뇌프 뒤 파프 블랑 로마 비에유 비뉴", "Châteauneuf-du-Pape Roussanne Vieilles Vignes", "화이트 · 샤토뇌프 뒤 파프", 14, 300000, "Roussanne", "whiteCrisp"],
    ["옴마주 아 자크 페랭", "Hommage à Jacques Perrin", "레드 · 샤토뇌프 뒤 파프", 14.5, 600000, "Mourvèdre/Grenache"],
  ]);
  P("wine", "redFull", "도멘 드 라 비에유 쥘리엔", "Domaine de la Vieille Julienne", F, "론 샤토뇌프 뒤 파프", "Domaine de la Vieille Julienne", [
    ["샤토뇌프 뒤 파프 레제르베", "Châteauneuf-du-Pape Réservé", "레드 · 샤토뇌프 뒤 파프", 15, 250000, GR],
  ]);
  P("wine", "redFull", "샤토 드 생 코슴", "Château de Saint Cosme", F, "론 지공다스", "Château de Saint Cosme", [
    ["지공다스 발벨", "Gigondas Valbelle", "레드 · 지공다스", 14.5, 90000, "Grenache/Syrah"],
  ]);
  P("wine", "redFull", "도멘 생 프레페르", "Domaine Saint Préfert", F, "론 샤토뇌프 뒤 파프", "Domaine Saint Préfert", [
    ["샤토뇌프 뒤 파프 레제르브 오귀스트 파비에", "Châteauneuf-du-Pape Réserve Auguste Favier", "레드 · 샤토뇌프 뒤 파프", 15, 150000, GSM],
  ]);
  P("wine", "redFull", "마스 드 도마 가삭", "Mas de Daumas Gassac", F, "랑그도크", "Mas de Daumas Gassac", [
    ["루주", "Rouge", "레드 · 페이 데로", 13.5, 100000, "Cabernet Sauvignon 위주"],
    ["블랑", "Blanc", "화이트 · 페이 데로", 13, 100000, "Viognier/Chardonnay/Petit Manseng", "whiteCrisp"],
  ]);
  P("wine", "redFull", "도멘 드 라 그랑주 데 페르", "Domaine de la Grange des Pères", F, "랑그도크", "Domaine de la Grange des Pères", [
    ["루주", "Rouge", "레드 · 페이 데로", 14, 300000, "Syrah/Mourvèdre/Cabernet Sauvignon"],
  ]);
  P("wine", "redFull", "제라르 베르트랑", "Gérard Bertrand", F, "랑그도크", "Gérard Bertrand", [
    ["클로 도라", "Clos d'Ora", "레드 · 미네르부아 라 리비니에르", 14.5, 300000, "Syrah/Grenache/Mourvèdre/Carignan"],
    ["코트 데 로즈 로제", "Côte des Roses Rosé", "로제 · 랑그도크", 13, 30000, "Grenache/Syrah/Cinsault", "whiteCrisp"],
    ["샤토 로스피탈레 그랑 뱅", "Château l'Hospitalet Grand Vin Rouge", "레드 · 라 클라프", 14, 70000, "Syrah/Mourvèdre/Grenache"],
  ]);
  P("wine", "redFull", "도멘 고비", "Domaine Gauby", F, "루시용", "Domaine Gauby", [
    ["뮌타다", "Muntada", "레드 · 코트 카탈란", 13.5, 150000, "Syrah/Grenache/Carignan"],
  ]);
  P("wine", "redFull", "도멘 탕피에", "Domaine Tempier", F, "프로방스 방돌", "Domaine Tempier", [
    ["방돌 루주 라 투르틴", "Bandol La Tourtine", "레드 · 방돌", 14, 120000, "Mourvèdre"],
    ["방돌 로제", "Bandol Rosé", "로제 · 방돌", 13.5, 70000, "Mourvèdre/Grenache/Cinsault", "whiteCrisp"],
  ]);
  P("wine", "redFull", "샤토 피바르농", "Château de Pibarnon", F, "프로방스 방돌", "Château de Pibarnon", [
    ["방돌 루주", "Bandol Rouge", "레드 · 방돌", 14, 80000, "Mourvèdre"],
  ]);
  P("wine", "redFull", "샤토 몽투스", "Château Montus", F, "남서부 마디랑", "Alain Brumont", [
    ["마디랑", "Madiran", "레드 · 마디랑", 14.5, 60000, "Tannat"],
  ]);
  P("wine", "redFull", "샤토 뒤 세드르", "Château du Cèdre", F, "남서부 카오르", "Château du Cèdre", [
    ["카오르 르 세드르", "Cahors Le Cèdre", "레드 · 카오르", 14, 80000, MA],
  ]);


  // ── 이탈리아 · 피에몬테
  P("wine", "italian", "자코모 콘테르노", "Giacomo Conterno", I, "피에몬테 바롤로", "Giacomo Conterno", [
    ["바롤로 몬포르티노 리제르바", "Barolo Monfortino Riserva", "레드 · 바롤로 리제르바", 14.5, 2500000, NEB],
    ["바롤로 프란챠", "Barolo Francia", "레드 · 바롤로", 14.5, 700000, NEB],
    ["바르베라 달바 체레타", "Barbera d'Alba Cerretta", "레드 · 바르베라 달바", 14.5, 120000, BAR],
  ]);
  P("wine", "italian", "바르톨로 마스카렐로", "Bartolo Mascarello", I, "피에몬테 바롤로", "Bartolo Mascarello", [
    ["바롤로", "Barolo", "레드 · 바롤로", 14, 450000, NEB],
    ["돌체토 달바", "Dolcetto d'Alba", "레드 · 돌체토", 13, 60000, "Dolcetto"],
  ]);
  P("wine", "italian", "주세페 마스카렐로", "Giuseppe Mascarello", I, "피에몬테 바롤로", "Giuseppe Mascarello e Figlio", [
    ["바롤로 몬프리바토", "Barolo Monprivato", "레드 · 바롤로", 14, 450000, NEB],
  ]);
  P("wine", "italian", "엘리오 알타레", "Elio Altare", I, "피에몬테 바롤로 라모라", "Elio Altare", [
    ["바롤로 아르보리나", "Barolo Arborina", "레드 · 바롤로", 14.5, 250000, NEB],
    ["랑게 라 빌라", "Langhe La Villa", "레드 · 랑게", 14, 150000, "Barbera/Nebbiolo"],
  ]);
  P("wine", "italian", "도메니코 클레리코", "Domenico Clerico", I, "피에몬테 바롤로 몬포르테", "Domenico Clerico", [
    ["바롤로 치아봇 멘틴", "Barolo Ciabot Mentin", "레드 · 바롤로", 14.5, 180000, NEB],
    ["바롤로 파야나", "Barolo Pajana", "레드 · 바롤로", 14.5, 200000, NEB],
  ]);
  P("wine", "italian", "파올로 콘테르노", "Paolo Conterno", I, "피에몬테 바롤로 몬포르테", "Paolo Conterno", [
    ["바롤로 지네스트라", "Barolo Ginestra", "레드 · 바롤로", 14.5, 150000, NEB],
  ]);
  P("wine", "italian", "체레토", "Ceretto", I, "피에몬테 알바", "Ceretto", [
    ["바롤로 브리코 로케", "Barolo Bricco Rocche", "레드 · 바롤로", 14.5, 600000, NEB],
    ["바르바레스코 아실리", "Barbaresco Asili", "레드 · 바르바레스코", 14, 200000, NEB],
    ["랑게 아르네이스 블랑제", "Langhe Arneis Blangé", "화이트 · 아르네이스", 13, 40000, "Arneis", "whiteCrisp"],
  ]);
  P("wine", "italian", "브라이다", "Braida", I, "피에몬테 아스티", "Braida (Giacomo Bologna)", [
    ["바르베라 다스티 브리코 델루첼로네", "Barbera d'Asti Bricco dell'Uccellone", "레드 · 바르베라 다스티", 15, 100000, BAR],
    ["브라키 에토 다퀴", "Brachetto d'Acqui", "스위트 스파클링 레드", 5.5, 35000, "Brachetto", "sweet"],
  ]);
  P("wine", "italian", "라 스피네타", "La Spinetta", I, "피에몬테", "La Spinetta", [
    ["바르바레스코 갈리나", "Barbaresco Gallina", "레드 · 바르바레스코", 14.5, 250000, NEB],
    ["모스카토 다스티 브리코 콰리오냐", "Moscato d'Asti Bricco Quaglia", "스위트 · 모스카토 다스티", 5.5, 35000, "Moscato Bianco", "sweet"],
  ]);
  P("wine", "italian", "마르케지 디 그레시", "Marchesi di Grésy", I, "피에몬테 바르바레스코", "Tenute Cisa Asinari dei Marchesi di Grésy", [
    ["바르바레스코 마르티넨가", "Barbaresco Martinenga", "레드 · 바르바레스코", 14, 120000, NEB],
  ]);
  P("wine", "italian", "프루노토", "Prunotto", I, "피에몬테 알바", "Prunotto (Antinori)", [
    ["바롤로 부시아", "Barolo Bussia", "레드 · 바롤로", 14, 150000, NEB],
    ["바르베라 달바", "Barbera d'Alba", "레드 · 바르베라 달바", 13.5, 35000, BAR],
  ]);
  P("wine", "italian", "카스텔로 디 네이베", "Castello di Neive", I, "피에몬테 바르바레스코", "Castello di Neive", [
    ["바르바레스코 산토 스테파노", "Barbaresco Santo Stefano", "레드 · 바르바레스코", 14, 100000, NEB],
  ]);
  // ── 베네토 · 프리울리 · 알토 아디제
  P("wine", "italian", "퀸타렐리", "Giuseppe Quintarelli", I, "베네토 발폴리첼라", "Giuseppe Quintarelli", [
    ["아마로네 델라 발폴리첼라 클라시코", "Amarone della Valpolicella Classico", "레드 · 아마로네", 16.5, 900000, "Corvina/Corvinone/Rondinella"],
    ["발폴리첼라 클라시코 수페리오레", "Valpolicella Classico Superiore", "레드 · 발폴리첼라", 15, 250000, "Corvina/Corvinone/Rondinella"],
  ]);
  P("wine", "italian", "마시", "Masi", I, "베네토 발폴리첼라", "Masi Agricola", [
    ["코스타제라 아마로네", "Costasera Amarone Classico", "레드 · 아마로네", 15, 80000, "Corvina/Rondinella/Molinara"],
    ["캄포피오린", "Campofiorin", "레드 · 리파소", 13, 35000, "Corvina/Rondinella/Molinara"],
  ]);
  P("wine", "italian", "토마시", "Tommasi", I, "베네토 발폴리첼라", "Tommasi", [
    ["아마로네 델라 발폴리첼라 클라시코", "Amarone della Valpolicella Classico", "레드 · 아마로네", 15, 80000, "Corvina/Rondinella"],
    ["라파엘 발폴리첼라 클라시코 수페리오레", "Rafael Valpolicella Classico Superiore", "레드 · 발폴리첼라", 13, 35000, "Corvina/Rondinella"],
  ]);
  P("wine", "italian", "체사리", "Cesari", I, "베네토", "Gerardo Cesari", [
    ["마라 리파소", "Mara Valpolicella Ripasso Superiore", "레드 · 리파소", 13.5, 35000, "Corvina/Rondinella"],
  ]);
  P("wine", "italian", "피에로판", "Pieropan", I, "베네토 소아베", "Pieropan", [
    ["소아베 클라시코 칼바리노", "Soave Classico Calvarino", "화이트 · 소아베", 12.5, 50000, "Garganega/Trebbiano di Soave", "whiteCrisp"],
    ["소아베 클라시코 라 로카", "Soave Classico La Rocca", "화이트 · 소아베", 13, 60000, "Garganega", "whiteCrisp"],
  ]);
  P("wine", "italian", "이나마", "Inama", I, "베네토 소아베", "Inama", [
    ["소아베 클라시코 비녜티 디 포스카리노", "Soave Classico Vigneti di Foscarino", "화이트 · 소아베", 13, 45000, "Garganega", "whiteCrisp"],
  ]);
  P("wine", "italian", "그라브너", "Gravner", I, "프리울리 오슬라비아", "Gravner", [
    ["리볼라", "Ribolla Gialla Anfora", "오렌지 · 암포라", 14, 200000, "Ribolla Gialla", "whiteCrisp"],
  ]);
  P("wine", "italian", "라디콘", "Radikon", I, "프리울리 오슬라비아", "Radikon", [
    ["오슬라비에", "Oslavje", "오렌지 · 스킨 콘택트", 13.5, 120000, "Chardonnay/Sauvignon/Pinot Grigio", "whiteCrisp"],
  ]);
  P("wine", "italian", "리비오 펠루가", "Livio Felluga", I, "프리울리 콜리 오리엔탈리", "Livio Felluga", [
    ["테레 알테", "Terre Alte", "화이트 · 블렌드", 13.5, 120000, "Friulano/Pinot Bianco/Sauvignon", "whiteCrisp"],
    ["피노 그리조", "Pinot Grigio", "화이트 · 피노 그리조", 13, 45000, "Pinot Grigio", "whiteCrisp"],
  ]);
  P("wine", "italian", "예르만", "Jermann", I, "프리울리", "Jermann", [
    ["빈티지 투니나", "Vintage Tunina", "화이트 · 블렌드", 13.5, 100000, "Sauvignon/Chardonnay/Ribolla/Malvasia/Picolit", "whiteCrisp"],
  ]);
  P("wine", "italian", "알로이스 라게더", "Alois Lageder", I, "알토 아디제", "Alois Lageder", [
    ["피노 그리조", "Pinot Grigio Porer", "화이트 · 피노 그리조", 13, 50000, "Pinot Grigio", "whiteCrisp"],
  ]);
  P("wine", "italian", "칸티나 테를라노", "Cantina Terlano", I, "알토 아디제", "Cantina Terlano", [
    ["피노 비앙코 포르베르크 리제르바", "Pinot Bianco Vorberg Riserva", "화이트 · 피노 비앙코", 14, 70000, "Pinot Bianco", "whiteCrisp"],
    ["노바 도무스", "Nova Domus Terlaner Riserva", "화이트 · 블렌드", 14, 90000, "Pinot Bianco/Chardonnay/Sauvignon", "whiteCrisp"],
  ]);
  // ── 토스카나 · 중남부 · 섬
  P("wine", "italian", "테누타 산 귀도", "Tenuta San Guido", I, "토스카나 볼게리", "Tenuta San Guido", [
    ["귀달베르토", "Guidalberto", "레드 · 토스카나 IGT", 14, 90000, "Cabernet Sauvignon/Merlot"],
    ["레 디페세", "Le Difese", "레드 · 토스카나 IGT", 13.5, 50000, "Cabernet Sauvignon/Sangiovese"],
  ]);
  P("wine", "italian", "테누타 델로르넬라이아", "Tenuta dell'Ornellaia", I, "토스카나 볼게리", "Tenuta dell'Ornellaia (Frescobaldi)", [
    ["레 세레 누오베", "Le Serre Nuove dell'Ornellaia", "레드 · 볼게리 DOC", 14.5, 110000, BDX],
    ["레 볼테", "Le Volte dell'Ornellaia", "레드 · 토스카나 IGT", 14, 50000, "Merlot/Sangiovese/Cabernet Sauvignon"],
    ["마세토", "Masseto", "레드 · 토스카나 IGT", 14.5, 1800000, ME],
  ]);
  P("wine", "italian", "레 마키올레", "Le Macchiole", I, "토스카나 볼게리", "Le Macchiole", [
    ["메소리오", "Messorio", "레드 · 토스카나 IGT", 14.5, 400000, ME],
    ["팔레오 로소", "Paleo Rosso", "레드 · 토스카나 IGT", 14.5, 180000, CF],
    ["볼게리 로소", "Bolgheri Rosso", "레드 · 볼게리 DOC", 14, 50000, "Merlot/Cabernet Franc/Syrah"],
  ]);
  P("wine", "italian", "그라타마코", "Grattamacco", I, "토스카나 볼게리", "Grattamacco", [
    ["볼게리 수페리오레", "Bolgheri Superiore", "레드 · 볼게리 수페리오레", 14.5, 150000, "Cabernet Sauvignon/Merlot/Sangiovese"],
  ]);
  P("wine", "italian", "포조 알 테소로", "Poggio al Tesoro", I, "토스카나 볼게리", "Poggio al Tesoro (Allegrini)", [
    ["솔로솔레 베르멘티노", "Solosole Vermentino", "화이트 · 베르멘티노", 13, 40000, "Vermentino", "whiteCrisp"],
  ]);
  P("wine", "italian", "이솔레 에 올레나", "Isole e Olena", I, "토스카나 키안티", "Isole e Olena", [
    ["체파렐로", "Cepparello", "레드 · 토스카나 IGT", 14, 150000, SAN],
    ["키안티 클라시코", "Chianti Classico", "레드 · 키안티 클라시코", 14, 50000, SAN],
  ]);
  P("wine", "italian", "마체이 폰테루톨리", "Mazzei Fonterutoli", I, "토스카나 키안티", "Marchesi Mazzei", [
    ["시에피", "Siepi", "레드 · 토스카나 IGT", 14.5, 180000, "Sangiovese/Merlot"],
    ["키안티 클라시코 폰테루톨리", "Chianti Classico Fonterutoli", "레드 · 키안티 클라시코", 13.5, 45000, SAN],
  ]);
  P("wine", "italian", "바디아 아 콜티부오노", "Badia a Coltibuono", I, "토스카나 키안티", "Badia a Coltibuono", [
    ["상지오베토", "Sangioveto", "레드 · 토스카나 IGT", 14, 120000, SAN],
  ]);
  P("wine", "italian", "카스텔라레 디 카스텔리나", "Castellare di Castellina", I, "토스카나 키안티", "Castellare di Castellina", [
    ["이 소드 디 산 니콜로", "I Sodi di San Niccolò", "레드 · 토스카나 IGT", 14, 130000, "Sangioveto/Malvasia Nera"],
  ]);
  P("wine", "italian", "산 펠리체", "San Felice", I, "토스카나 키안티", "San Felice", [
    ["비고렐로", "Vigorello", "레드 · 토스카나 IGT", 14, 80000, "Cabernet Sauvignon/Merlot/Pugnitello"],
    ["키안티 클라시코 리제르바 일 그리조", "Chianti Classico Riserva Il Grigio", "레드 · 키안티 클라시코 리제르바", 13.5, 45000, SAN],
  ]);
  P("wine", "italian", "솔데라", "Soldera", I, "토스카나 몬탈치노", "Case Basse (Gianfranco Soldera)", [
    ["카세 바세 토스카나", "Case Basse Toscana IGT", "레드 · 토스카나 IGT", 14, 1500000, SAN],
  ]);
  P("wine", "italian", "포지오 디 소토", "Poggio di Sotto", I, "토스카나 몬탈치노", "Poggio di Sotto", [
    ["브루넬로 디 몬탈치노", "Brunello di Montalcino", "레드 · 브루넬로", 14, 500000, SAN],
  ]);
  P("wine", "italian", "일 마르로네", "Il Marroneto", I, "토스카나 몬탈치노", "Il Marroneto", [
    ["브루넬로 마돈나 델레 그라치에", "Brunello di Montalcino Madonna delle Grazie", "레드 · 브루넬로", 14.5, 500000, SAN],
  ]);
  P("wine", "italian", "살비오니", "Salvioni", I, "토스카나 몬탈치노", "Salvioni (La Cerbaiola)", [
    ["브루넬로 디 몬탈치노", "Brunello di Montalcino", "레드 · 브루넬로", 14.5, 450000, SAN],
  ]);
  P("wine", "italian", "포지오 안티코", "Poggio Antico", I, "토스카나 몬탈치노", "Poggio Antico", [
    ["브루넬로 디 몬탈치노", "Brunello di Montalcino", "레드 · 브루넬로", 14.5, 120000, SAN],
  ]);
  P("wine", "italian", "아비뇨네지", "Avignonesi", I, "토스카나 몬테풀차노", "Avignonesi", [
    ["비노 노빌레 디 몬테풀차노", "Vino Nobile di Montepulciano", "레드 · 비노 노빌레", 14, 50000, SAN],
    ["빈 산토 디 몬테풀차노", "Vin Santo di Montepulciano", "스위트 · 빈 산토", 15, 500000, "Malvasia/Trebbiano", "sweet"],
  ]);
  P("wine", "italian", "폴리치아노", "Poliziano", I, "토스카나 몬테풀차노", "Poliziano", [
    ["비노 노빌레 아시노네", "Vino Nobile di Montepulciano Asinone", "레드 · 비노 노빌레", 14.5, 90000, SAN],
  ]);
  P("wine", "italian", "발렌티니", "Valentini", I, "아브루초", "Edoardo Valentini", [
    ["트레비아노 다브루초", "Trebbiano d'Abruzzo", "화이트 · 트레비아노 다브루초", 12.5, 350000, "Trebbiano Abruzzese", "whiteCrisp"],
    ["몬테풀차노 다브루초", "Montepulciano d'Abruzzo", "레드 · 몬테풀차노 다브루초", 13.5, 450000, "Montepulciano"],
  ]);
  P("wine", "italian", "마스치아렐리", "Masciarelli", I, "아브루초", "Masciarelli", [
    ["빌라 젬마 몬테풀차노 다브루초", "Villa Gemma Montepulciano d'Abruzzo Riserva", "레드 · 몬테풀차노 다브루초", 14.5, 120000, "Montepulciano"],
  ]);
  P("wine", "italian", "마스트로베라르디노", "Mastroberardino", I, "캄파니아 이르피니아", "Mastroberardino", [
    ["타우라지 라디치", "Taurasi Radici", "레드 · 타우라지", 13.5, 80000, "Aglianico"],
    ["피아노 디 아벨리노", "Fiano di Avellino Radici", "화이트 · 피아노 디 아벨리노", 13, 45000, "Fiano", "whiteCrisp"],
    ["그레코 디 투포", "Greco di Tufo Nova Serra", "화이트 · 그레코 디 투포", 13, 40000, "Greco", "whiteCrisp"],
  ]);
  P("wine", "italian", "갈라르디", "Galardi", I, "캄파니아", "Galardi", [
    ["테라 디 라보로", "Terra di Lavoro", "레드 · 로카몬피나", 13.5, 150000, "Aglianico/Piedirosso"],
  ]);
  P("wine", "italian", "파테르노스테르", "Paternoster", I, "바실리카타 불투레", "Paternoster", [
    ["알리아니코 델 불투레 돈 안셀모", "Aglianico del Vulture Don Anselmo", "레드 · 알리아니코 델 불투레", 14, 80000, "Aglianico"],
  ]);
  P("wine", "italian", "타우리노", "Cosimo Taurino", I, "풀리아 살렌토", "Cosimo Taurino", [
    ["파트리글리오네", "Patriglione", "레드 · 살렌토", 15, 100000, "Negroamaro/Malvasia Nera"],
  ]);
  P("wine", "italian", "테누타 델레 테레 네레", "Tenuta delle Terre Nere", I, "시칠리아 에트나", "Tenuta delle Terre Nere", [
    ["에트나 로소", "Etna Rosso", "레드 · 에트나 로소", 14, 50000, "Nerello Mascalese/Nerello Cappuccio"],
    ["에트나 로소 칼데라라 소타나", "Etna Rosso Calderara Sottana", "레드 · 에트나 로소", 14, 100000, "Nerello Mascalese"],
  ]);
  P("wine", "italian", "파소피시아로", "Passopisciaro", I, "시칠리아 에트나", "Passopisciaro (Andrea Franchetti)", [
    ["콘트라다 R", "Contrada R", "레드 · 에트나", 14.5, 150000, "Nerello Mascalese"],
  ]);
  P("wine", "italian", "그라치", "Graci", I, "시칠리아 에트나", "Graci", [
    ["에트나 비앙코", "Etna Bianco", "화이트 · 에트나 비앙코", 12.5, 50000, "Carricante/Catarratto", "whiteCrisp"],
  ]);
  P("wine", "italian", "플라네타", "Planeta", I, "시칠리아", "Planeta", [
    ["샤르도네", "Chardonnay", "화이트 · 샤르도네", 13.5, 60000, CH, "whiteCrisp"],
    ["체라수올로 디 비토리아", "Cerasuolo di Vittoria", "레드 · 체라수올로 디 비토리아", 13, 40000, "Nero d'Avola/Frappato"],
  ]);
  P("wine", "italian", "COS", "COS", I, "시칠리아 비토리아", "COS", [
    ["프라파토", "Frappato", "레드 · 프라파토", 12.5, 50000, "Frappato"],
    ["피토스 로소", "Pithos Rosso", "레드 · 암포라", 13, 60000, "Nero d'Avola/Frappato"],
  ]);
  P("wine", "italian", "타스카 달메리타", "Tasca d'Almerita", I, "시칠리아", "Tasca d'Almerita", [
    ["로소 델 콘테", "Rosso del Conte", "레드 · 콘테아 디 스클라파니", 14, 100000, "Nero d'Avola/Perricone"],
  ]);
  P("wine", "italian", "아르졸라스", "Argiolas", I, "사르데냐", "Argiolas", [
    ["투리가", "Turriga", "레드 · 사르데냐 IGT", 14.5, 120000, "Cannonau/Carignano/Bovale"],
  ]);
  P("wine", "italian", "칸티나 산타디", "Cantina Santadi", I, "사르데냐", "Cantina Santadi", [
    ["테레 브루네", "Terre Brune", "레드 · 카리냐노 델 술치스", 14.5, 90000, "Carignano/Bovaleddu"],
  ]);
  P("wine", "bubbly", "벨라비스타", "Bellavista", I, "롬바르디아 프란차코르타", "Bellavista", [
    ["알마 그랑 퀴베 브뤼", "Alma Gran Cuvée Brut", "스파클링 · 프란차코르타", 12.5, 60000, "Chardonnay/Pinot Nero"],
  ]);
  P("wine", "bubbly", "까 델 보스코", "Ca' del Bosco", I, "롬바르디아 프란차코르타", "Ca' del Bosco", [
    ["퀴베 프레스티지", "Cuvée Prestige Franciacorta", "스파클링 · 프란차코르타", 12.5, 70000, "Chardonnay/Pinot Nero/Pinot Bianco"],
    ["안나마리아 클레멘티", "Annamaria Clementi Riserva", "스파클링 · 프란차코르타 리제르바", 12.5, 250000, "Chardonnay/Pinot Nero"],
  ]);
  P("wine", "bubbly", "니노 프랑코", "Nino Franco", I, "베네토 발도비아데네", "Nino Franco", [
    ["루스티코 프로세코", "Rustico Prosecco Superiore", "스파클링 · 프로세코", 11, 35000, "Glera"],
  ]);
  // ── 스페인
  P("wine", "spanish", "알바로 팔라시오스", "Alvaro Palacios", E, "카탈루냐 프리오랏", "Alvaro Palacios", [
    ["레르미타", "L'Ermita", "레드 · 프리오랏", 15, 1500000, "Garnacha"],
    ["핀카 도피", "Finca Dofí", "레드 · 프리오랏", 15, 200000, "Garnacha/Cariñena"],
    ["레스 테라세스", "Les Terrasses Velles Vinyes", "레드 · 프리오랏", 14.5, 70000, "Garnacha/Cariñena"],
  ]);
  P("wine", "spanish", "데센디엔테스 데 J. 팔라시오스", "Descendientes de J. Palacios", E, "카스티야 이 레온 비에르소", "Descendientes de J. Palacios", [
    ["페탈로스", "Pétalos", "레드 · 비에르소", 14, 40000, "Mencía"],
    ["라스 라마스", "Las Lamas", "레드 · 비에르소", 14, 200000, "Mencía"],
  ]);
  P("wine", "spanish", "라울 페레스", "Raúl Pérez", E, "카스티야 이 레온 비에르소", "Raúl Pérez", [
    ["울트레이아 생 자크", "Ultreia Saint Jacques", "레드 · 비에르소", 13.5, 50000, "Mencía"],
  ]);
  P("wine", "spanish", "코만도 G", "Comando G", E, "마드리드 시에라 데 그레도스", "Comando G", [
    ["라 브루하 데 로자스", "La Bruja de Rozas", "레드 · 그레도스 가르나차", 14, 50000, "Garnacha"],
  ]);
  P("wine", "spanish", "보데가스 아르타디", "Artadi", E, "리오하 알라베사", "Bodegas Artadi", [
    ["비냐스 데 가인", "Viñas de Gain", "레드 · 리오하", 14, 50000, TEM],
    ["엘 카레틸", "El Carretil", "레드 · 리오하", 14.5, 250000, TEM],
  ]);
  P("wine", "spanish", "콘티노", "Contino", E, "리오하 알라베사", "Viñedos del Contino (CVNE)", [
    ["레세르바", "Reserva", "레드 · 리오하 레세르바", 14, 70000, "Tempranillo/Graciano/Mazuelo"],
    ["그라시아노", "Graciano", "레드 · 리오하", 14, 150000, "Graciano"],
  ]);
  P("wine", "spanish", "마르케스 데 리스칼", "Marqués de Riscal", E, "리오하", "Marqués de Riscal", [
    ["레세르바", "Reserva", "레드 · 리오하 레세르바", 14, 35000, TEM],
    ["바론 데 치렐", "Barón de Chirel", "레드 · 리오하", 14.5, 120000, "Tempranillo/Graciano"],
    ["루에다 베르데호", "Rueda Verdejo", "화이트 · 루에다", 13, 20000, "Verdejo", "whiteCrisp"],
  ]);
  P("wine", "spanish", "마르케스 데 무리에타", "Marqués de Murrieta", E, "리오하", "Marqués de Murrieta", [
    ["레세르바", "Reserva", "레드 · 리오하 레세르바", 14, 50000, "Tempranillo/Garnacha/Mazuelo/Graciano"],
    ["카스티요 이가이", "Castillo Ygay Gran Reserva Especial", "레드 · 리오하 그란 레세르바", 14, 250000, "Tempranillo/Mazuelo"],
    ["달마우", "Dalmau", "레드 · 리오하", 14.5, 180000, "Tempranillo/Cabernet Sauvignon/Graciano"],
  ]);
  P("wine", "spanish", "로페스 데 에레디아", "R. López de Heredia", E, "리오하", "R. López de Heredia", [
    ["비냐 보스코니아 레세르바", "Viña Bosconia Reserva", "레드 · 리오하 레세르바", 13.5, 80000, "Tempranillo/Garnacha"],
    ["비냐 톤도니아 블랑코 레세르바", "Viña Tondonia Blanco Reserva", "화이트 · 리오하 레세르바", 12.5, 90000, "Viura/Malvasía", "whiteCrisp"],
  ]);
  P("wine", "spanish", "라 리오하 알타", "La Rioja Alta", E, "리오하", "La Rioja Alta", [
    ["비냐 아르단사 레세르바", "Viña Ardanza Reserva", "레드 · 리오하 레세르바", 14, 60000, "Tempranillo/Garnacha"],
    ["그란 레세르바 904", "Gran Reserva 904", "레드 · 리오하 그란 레세르바", 13.5, 150000, "Tempranillo/Graciano"],
  ]);
  P("wine", "spanish", "보데가스 빌바이나스", "Bodegas Bilbaínas", E, "리오하", "Bodegas Bilbaínas", [
    ["비냐 폼할", "Viña Pomal Reserva", "레드 · 리오하 레세르바", 14, 35000, TEM],
  ]);
  P("wine", "spanish", "페스케라", "Pesquera", E, "카스티야 이 레온 리베라 델 두에로", "Familia Fernández Rivera", [
    ["크리안사", "Crianza", "레드 · 리베라 델 두에로", 14, 50000, "Tinto Fino"],
    ["레세르바", "Reserva", "레드 · 리베라 델 두에로 레세르바", 14, 80000, "Tinto Fino"],
  ]);
  P("wine", "spanish", "알리온", "Alión", E, "카스티야 이 레온 리베라 델 두에로", "Bodegas y Viñedos Alión (Vega Sicilia)", [
    ["알리온", "", "레드 · 리베라 델 두에로", 14.5, 150000, "Tinto Fino"],
  ]);
  P("wine", "spanish", "핀티아", "Pintia", E, "카스티야 이 레온 토로", "Bodegas Pintia (Vega Sicilia)", [
    ["핀티아", "", "레드 · 토로", 15, 120000, "Tinta de Toro"],
  ]);
  P("wine", "spanish", "아바디아 레투에르타", "Abadía Retuerta", E, "카스티야 이 레온", "Abadía Retuerta", [
    ["셀렉시온 에스페시알", "Selección Especial", "레드 · 카스티야 이 레온", 14.5, 60000, "Tempranillo/Cabernet Sauvignon/Syrah"],
  ]);
  P("wine", "spanish", "보데가스 보르사오", "Bodegas Borsao", E, "아라곤 캄포 데 보르하", "Bodegas Borsao", [
    ["트레스 피코스", "Tres Picos Garnacha", "레드 · 캄포 데 보르하", 15, 35000, "Garnacha"],
  ]);
  P("wine", "spanish", "후안 힐", "Bodegas Juan Gil", E, "무르시아 후미야", "Bodegas Juan Gil", [
    ["실버 라벨 모나스트렐", "Silver Label Monastrell", "레드 · 후미야", 15, 30000, "Monastrell"],
  ]);
  P("wine", "spanish", "카사 카스티요", "Casa Castillo", E, "무르시아 후미야", "Casa Castillo", [
    ["피 데 프랑코", "Pie Franco", "레드 · 후미야", 15, 200000, "Monastrell"],
  ]);
  P("wine", "spanish", "파소 데 세뇨란스", "Pazo de Señorans", E, "갈리시아 리아스 바이사스", "Pazo de Señorans", [
    ["알바리뇨", "Albariño", "화이트 · 리아스 바이사스", 13, 40000, "Albariño", "whiteCrisp"],
    ["셀렉시온 데 아냐다", "Selección de Añada", "화이트 · 리아스 바이사스", 13, 90000, "Albariño", "whiteCrisp"],
  ]);
  P("wine", "spanish", "마르 데 프라데스", "Mar de Frades", E, "갈리시아 리아스 바이사스", "Mar de Frades", [
    ["알바리뇨", "Albariño", "화이트 · 리아스 바이사스", 12.5, 35000, "Albariño", "whiteCrisp"],
  ]);
  P("wine", "spanish", "라파엘 팔라시오스", "Rafael Palacios", E, "갈리시아 발데오라스", "Rafael Palacios", [
    ["아스 소르테스", "As Sortes", "화이트 · 발데오라스", 13.5, 100000, "Godello", "whiteCrisp"],
    ["로우로 도 볼로", "Louro do Bolo", "화이트 · 발데오라스", 13, 40000, "Godello", "whiteCrisp"],
  ]);
  P("wine", "spanish", "곤살레스 비아스", "González Byass", E, "안달루시아 헤레스", "González Byass", [
    ["티오 페페 피노", "Tío Pepe Fino", "주정강화 · 피노 셰리", 15, 25000, "Palomino", "whiteCrisp"],
    ["델 두케 VORS 아몬티야도", "Del Duque Amontillado VORS 30 Years", "주정강화 · 아몬티야도 셰리", 21.5, 120000, "Palomino", "sweet"],
    ["노에 PX VORS", "Noé Pedro Ximénez VORS 30 Years", "주정강화 · PX 셰리", 15.5, 120000, "Pedro Ximénez", "sweet"],
  ]);
  P("wine", "spanish", "에밀리오 루스타우", "Emilio Lustau", E, "안달루시아 헤레스", "Emilio Lustau", [
    ["푸에르토 피노", "Puerto Fino", "주정강화 · 피노 셰리", 15, 30000, "Palomino", "whiteCrisp"],
    ["이스트 인디아 솔레라", "East India Solera", "주정강화 · 크림 셰리", 20, 40000, "Palomino/Pedro Ximénez", "sweet"],
  ]);
  P("wine", "bubbly", "그라모나", "Gramona", E, "카탈루냐 페네데스", "Gramona", [
    ["임페리알 그란 레세르바", "Imperial Gran Reserva Brut", "스파클링 · 코르피낫", 12, 50000, "Xarel·lo/Macabeo/Chardonnay"],
  ]);
  P("wine", "bubbly", "레카레도", "Recaredo", E, "카탈루냐 페네데스", "Recaredo", [
    ["테레르스 브뤼 나투레", "Terrers Brut Nature Gran Reserva", "스파클링 · 코르피낫", 12, 50000, "Xarel·lo/Macabeo/Parellada"],
  ]);
  // ── 포르투갈
  P("wine", "redFull", "킨타 두 크라스투", "Quinta do Crasto", PT, "도우루", "Quinta do Crasto", [
    ["도우루 티누", "Douro Tinto", "레드 · 도우루", 14, 35000, "Touriga Nacional/Tinta Roriz"],
    ["비냐 마리아 테레자", "Vinha Maria Teresa", "레드 · 도우루", 14.5, 250000, "필드 블렌드"],
  ]);
  P("wine", "redFull", "킨타 두 발레 메앙", "Quinta do Vale Meão", PT, "도우루", "Quinta do Vale Meão", [
    ["킨타 두 발레 메앙", "", "레드 · 도우루", 14.5, 150000, "Touriga Nacional/Touriga Franca"],
    ["메안드루", "Meandro", "레드 · 도우루", 14, 45000, "Touriga Nacional/Touriga Franca"],
  ]);
  P("wine", "redFull", "니포트", "Niepoort", PT, "도우루", "Niepoort", [
    ["바타우타", "Batuta", "레드 · 도우루", 14, 150000, "필드 블렌드"],
    ["레두마", "Redoma Tinto", "레드 · 도우루", 13.5, 70000, "Touriga Franca/Tinta Amarela"],
    ["디알로구 티누", "Diálogo Tinto", "레드 · 도우루", 13, 30000, "Touriga Franca/Tinta Roriz"],
  ]);
  P("wine", "redFull", "프라트스 앤 시밍턴", "Prats & Symington", PT, "도우루", "Prats & Symington", [
    ["크리세아", "Chryseia", "레드 · 도우루", 14, 120000, "Touriga Nacional/Touriga Franca"],
    ["포스트 스크립툼", "Post Scriptum de Chryseia", "레드 · 도우루", 14, 50000, "Touriga Nacional/Touriga Franca"],
  ]);
  P("wine", "redFull", "에스포랑", "Esporão", PT, "알렌테주", "Esporão", [
    ["레세르바 티누", "Reserva Tinto", "레드 · 알렌테주", 14.5, 40000, "Aragonez/Trincadeira/Cabernet Sauvignon"],
  ]);
  P("wine", "whiteCrisp", "소알례이루", "Soalheiro", PT, "비뉴 베르드 몬상", "Quinta de Soalheiro", [
    ["알바리뉴", "Alvarinho", "화이트 · 비뉴 베르드", 12.5, 40000, "Alvarinho"],
  ]);
  P("wine", "sweet", "블랜디스", "Blandy's", PT, "마데이라", "Madeira Wine Company", [
    ["말름지 10년", "10 Year Old Malmsey", "주정강화 · 마데이라", 19, 70000, "Malvasia"],
    ["세르시알 10년", "10 Year Old Sercial", "주정강화 · 마데이라", 19, 70000, "Sercial"],
  ]);
  P("wine", "sweet", "테일러스", "Taylor's", PT, "도우루", "Taylor's", [
    ["20년 토니 포트", "20 Year Old Tawny Port", "주정강화 · 토니 포트 20년", 20, 100000, "Touriga Nacional/Touriga Franca"],
    ["레이트 보틀드 빈티지", "Late Bottled Vintage Port", "주정강화 · LBV 포트", 20, 40000, "Touriga Nacional/Touriga Franca"],
  ]);
  P("wine", "sweet", "폰세카", "Fonseca", PT, "도우루", "Fonseca", [
    ["빈티지 포트", "Vintage Port", "주정강화 · 빈티지 포트", 20.5, 180000, "Touriga Nacional/Touriga Franca"],
    ["빈 27", "Bin 27 Reserve Port", "주정강화 · 리저브 루비 포트", 20, 30000, "Touriga Nacional/Touriga Franca"],
  ]);


  // ── 미국 캘리포니아
  P("wine", "redIcon", "릿지", "Ridge Vineyards", US, "캘리포니아 산타크루즈 마운틴스", "Ridge Vineyards", [
    ["몬테 벨로", "Monte Bello", "레드 · 보르도 블렌드", 13.5, 400000, BDX],
    ["에스테이트 까베르네 소비뇽", "Estate Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 13.5, 120000, CS],
    ["가이저빌", "Geyserville", "레드 · 진판델 블렌드", 14.5, 70000, "Zinfandel/Carignane/Petite Sirah", "redFull"],
    ["리튼 스프링스", "Lytton Springs", "레드 · 진판델 블렌드", 14.5, 70000, "Zinfandel/Petite Sirah/Carignane", "redFull"],
  ]);
  P("wine", "redIcon", "스태그스 립 와인 셀러스", "Stag's Leap Wine Cellars", US, "캘리포니아 나파 밸리", "Stag's Leap Wine Cellars", [
    ["캐스크 23", "Cask 23", "레드 · 까베르네 소비뇽", 14.5, 450000, CS],
    ["S.L.V.", "S.L.V. Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14.5, 250000, CS],
    ["아르테미스", "Artemis Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14.5, 100000, CS],
  ]);
  P("wine", "redIcon", "하이츠 셀러", "Heitz Cellar", US, "캘리포니아 나파 밸리", "Heitz Wine Cellars", [
    ["마서스 빈야드", "Martha's Vineyard Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14, 350000, CS],
  ]);
  P("wine", "redIcon", "조셉 펠프스", "Joseph Phelps", US, "캘리포니아 나파 밸리", "Joseph Phelps Vineyards", [
    ["인시그니아", "Insignia", "레드 · 보르도 블렌드", 14.5, 450000, BDX],
    ["까베르네 소비뇽", "Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14.5, 130000, CS],
  ]);
  P("wine", "redIcon", "스포츠우드", "Spottswoode", US, "캘리포니아 나파 밸리 세인트 헬레나", "Spottswoode Estate", [
    ["에스테이트 까베르네 소비뇽", "Estate Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14.5, 350000, CS],
    ["소비뇽 블랑", "Sauvignon Blanc", "화이트 · 소비뇽 블랑", 13.5, 80000, SB, "whiteCrisp"],
  ]);
  P("wine", "redIcon", "셰이퍼", "Shafer Vineyards", US, "캘리포니아 나파 밸리 스태그스 립", "Shafer Vineyards", [
    ["힐사이드 셀렉트", "Hillside Select Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 15, 500000, CS],
    ["원 포인트 파이브", "One Point Five Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 15, 150000, CS],
    ["레드 숄더 랜치 샤르도네", "Red Shoulder Ranch Chardonnay", "화이트 · 샤르도네", 14.5, 90000, CH, "whiteCrisp"],
  ]);
  P("wine", "redIcon", "케이크브레드", "Cakebread Cellars", US, "캘리포니아 나파 밸리", "Cakebread Cellars", [
    ["까베르네 소비뇽", "Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14.5, 120000, CS],
    ["샤르도네", "Chardonnay", "화이트 · 샤르도네", 14, 70000, CH, "whiteCrisp"],
  ]);
  P("wine", "redIcon", "실버 오크", "Silver Oak", US, "캘리포니아", "Silver Oak Cellars", [
    ["알렉산더 밸리 까베르네 소비뇽", "Alexander Valley Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14, 120000, CS],
    ["나파 밸리 까베르네 소비뇽", "Napa Valley Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14, 200000, CS],
  ]);
  P("wine", "redIcon", "조던", "Jordan Vineyard", US, "캘리포니아 소노마 알렉산더 밸리", "Jordan Vineyard & Winery", [
    ["까베르네 소비뇽", "Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 13.8, 90000, CS],
    ["샤르도네", "Chardonnay", "화이트 · 샤르도네", 13.5, 60000, CH, "whiteCrisp"],
  ]);
  P("wine", "redIcon", "클로 페가스", "Clos Pegase", US, "캘리포니아 나파 밸리 캘리스토가", "Clos Pegase", [
    ["까베르네 소비뇽", "Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14.5, 70000, CS],
  ]);
  P("wine", "redIcon", "파인 리지", "Pine Ridge", US, "캘리포니아 나파 밸리", "Pine Ridge Vineyards", [
    ["슈냉 블랑 비오니에", "Chenin Blanc + Viognier", "화이트 · 블렌드", 12.5, 30000, "Chenin Blanc/Viognier", "whiteCrisp"],
    ["스태그스 립 디스트릭트 까베르네 소비뇽", "Stags Leap District Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14.5, 150000, CS],
  ]);
  P("wine", "redIcon", "로버트 몬다비", "Robert Mondavi", US, "캘리포니아 나파 밸리 오크빌", "Robert Mondavi Winery", [
    ["토 칼론 리저브 까베르네 소비뇽", "To Kalon Vineyard Reserve Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14.5, 250000, CS],
    ["퓌메 블랑", "Fumé Blanc", "화이트 · 소비뇽 블랑", 14, 35000, SB, "whiteCrisp"],
    ["나파 밸리 까베르네 소비뇽", "Napa Valley Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14.5, 60000, CS],
  ]);
  P("wine", "redIcon", "프로그스 립", "Frog's Leap", US, "캘리포니아 나파 밸리 러더퍼드", "Frog's Leap Winery", [
    ["까베르네 소비뇽", "Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 13.5, 80000, CS],
    ["진판델", "Zinfandel", "레드 · 진판델", 13.5, 50000, ZI, "redFull"],
  ]);
  P("wine", "redFull", "턴리", "Turley Wine Cellars", US, "캘리포니아", "Turley Wine Cellars", [
    ["주버나일 진판델", "Juvenile Zinfandel", "레드 · 진판델", 15, 50000, ZI],
    ["우버로스 빈야드 진판델", "Ueberroth Vineyard Zinfandel", "레드 · 진판델", 15.5, 100000, ZI],
  ]);
  P("wine", "redFull", "세게시오", "Seghesio", US, "캘리포니아 소노마", "Seghesio Family Vineyards", [
    ["소노마 진판델", "Sonoma Zinfandel", "레드 · 진판델", 14.8, 40000, ZI],
  ]);
  P("wine", "redFull", "레이븐스우드", "Ravenswood", US, "캘리포니아", "Ravenswood", [
    ["올드 바인 진판델", "Lodi Old Vine Zinfandel", "레드 · 진판델", 14.5, 25000, ZI],
  ]);
  P("wine", "redFull", "오린 스위프트", "Orin Swift", US, "캘리포니아", "Orin Swift Cellars", [
    ["에이트 이어스 인 더 데저트", "8 Years in the Desert", "레드 · 진판델 블렌드", 15.9, 70000, "Zinfandel/Petite Sirah/Syrah"],
    ["팔레르모", "Palermo Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 15, 80000, CS],
    ["앱스트랙트", "Abstract", "레드 · 그르나슈 블렌드", 15.5, 50000, "Grenache/Petite Sirah/Syrah"],
  ]);
  P("wine", "redFull", "시 큐 논", "Sine Qua Non", US, "캘리포니아 벤투라", "Sine Qua Non", [
    ["그르나슈", "Grenache", "레드 · 그르나슈", 15.5, 800000, GR],
  ]);
  P("wine", "pinot", "키슬러", "Kistler Vineyards", US, "캘리포니아 소노마", "Kistler Vineyards", [
    ["레 누아제티에 샤르도네", "Les Noisetiers Chardonnay", "화이트 · 샤르도네", 14, 120000, CH, "whiteCrisp"],
    ["소노마 코스트 피노 누아", "Sonoma Coast Pinot Noir", "레드 · 피노 누아", 14, 130000, PN],
  ]);
  P("wine", "pinot", "리틀레이", "Littorai", US, "캘리포니아 소노마 코스트", "Littorai Wines", [
    ["소노마 코스트 피노 누아", "Sonoma Coast Pinot Noir", "레드 · 피노 누아", 13, 120000, PN],
  ]);
  P("wine", "pinot", "윌리엄스 셀리엄", "Williams Selyem", US, "캘리포니아 소노마 러시안 리버 밸리", "Williams Selyem", [
    ["러시안 리버 밸리 피노 누아", "Russian River Valley Pinot Noir", "레드 · 피노 누아", 14, 150000, PN],
  ]);
  P("wine", "pinot", "코스타 브라운", "Kosta Browne", US, "캘리포니아 소노마", "Kosta Browne", [
    ["소노마 코스트 피노 누아", "Sonoma Coast Pinot Noir", "레드 · 피노 누아", 14.1, 150000, PN],
    ["러시안 리버 밸리 피노 누아", "Russian River Valley Pinot Noir", "레드 · 피노 누아", 14.1, 150000, PN],
  ]);
  P("wine", "pinot", "라 크레마", "La Crema", US, "캘리포니아 소노마", "La Crema (Jackson Family)", [
    ["소노마 코스트 피노 누아", "Sonoma Coast Pinot Noir", "레드 · 피노 누아", 13.5, 40000, PN],
    ["소노마 코스트 샤르도네", "Sonoma Coast Chardonnay", "화이트 · 샤르도네", 13.5, 35000, CH, "whiteCrisp"],
  ]);
  P("wine", "pinot", "산포드", "Sanford", US, "캘리포니아 산타 리타 힐스", "Sanford Winery", [
    ["산타 리타 힐스 피노 누아", "Sta. Rita Hills Pinot Noir", "레드 · 피노 누아", 14, 60000, PN],
  ]);
  P("wine", "pinot", "칼레라", "Calera", US, "캘리포니아 마운트 할란", "Calera Wine Company", [
    ["젠슨 피노 누아", "Jensen Vineyard Pinot Noir", "레드 · 피노 누아", 14, 150000, PN],
    ["센트럴 코스트 피노 누아", "Central Coast Pinot Noir", "레드 · 피노 누아", 14, 40000, PN],
  ]);
  P("wine", "whiteCrisp", "롬바우어", "Rombauer", US, "캘리포니아 카르네로스", "Rombauer Vineyards", [
    ["카르네로스 샤르도네", "Carneros Chardonnay", "화이트 · 샤르도네", 14.5, 70000, CH],
  ]);
  P("wine", "whiteCrisp", "파 니엔테", "Far Niente", US, "캘리포니아 나파 밸리", "Far Niente", [
    ["에스테이트 샤르도네", "Estate Bottled Chardonnay", "화이트 · 샤르도네", 14.5, 100000, CH],
  ]);
  P("wine", "whiteCrisp", "메르 솔레이", "Mer Soleil", US, "캘리포니아 산타 루시아 하이랜즈", "Mer Soleil (Wagner Family)", [
    ["리저브 샤르도네", "Reserve Chardonnay", "화이트 · 샤르도네", 14.5, 50000, CH],
  ]);
  P("wine", "whiteCrisp", "켄달 잭슨", "Kendall-Jackson", US, "캘리포니아", "Kendall-Jackson", [
    ["빈트너스 리저브 샤르도네", "Vintner's Reserve Chardonnay", "화이트 · 샤르도네", 13.5, 30000, CH],
    ["빈트너스 리저브 까베르네 소비뇽", "Vintner's Reserve Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 13.5, 35000, CS, "redFull"],
  ]);
  P("wine", "redFull", "조시 셀러스", "Josh Cellars", US, "캘리포니아", "Josh Cellars", [
    ["까베르네 소비뇽", "Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 13.5, 25000, CS],
  ]);
  P("wine", "redFull", "19 크라임스", "19 Crimes", AU, "사우스 이스턴 오스트레일리아", "Treasury Wine Estates", [
    ["레드 블렌드", "Red Blend", "레드 · 블렌드", 13.5, 20000, "Shiraz/Cabernet Sauvignon"],
    ["스누프 독 칼리 레드", "Snoop Cali Red", "레드 · 블렌드", 13.5, 25000, "Petite Sirah/Zinfandel/Merlot"],
  ]);
  // ── 오리건 · 워싱턴
  P("wine", "pinot", "보 프레르", "Beaux Frères", US, "오리건 윌래밋 밸리", "Beaux Frères", [
    ["더 빈야드 피노 누아", "The Beaux Frères Vineyard Pinot Noir", "레드 · 피노 누아", 13.5, 150000, PN],
  ]);
  P("wine", "pinot", "에이리", "The Eyrie Vineyards", US, "오리건 윌래밋 밸리", "The Eyrie Vineyards", [
    ["오리지널 바인스 피노 누아", "Original Vines Pinot Noir", "레드 · 피노 누아", 13, 120000, PN],
    ["피노 그리", "Pinot Gris", "화이트 · 피노 그리", 13, 45000, "Pinot Gris", "whiteCrisp"],
  ]);
  P("wine", "pinot", "버그스트롬", "Bergström Wines", US, "오리건 윌래밋 밸리", "Bergström Wines", [
    ["컴벌랜드 리저브 피노 누아", "Cumberland Reserve Pinot Noir", "레드 · 피노 누아", 13.5, 80000, PN],
  ]);
  P("wine", "pinot", "켄 라이트 셀러스", "Ken Wright Cellars", US, "오리건 윌래밋 밸리", "Ken Wright Cellars", [
    ["윌래밋 밸리 피노 누아", "Willamette Valley Pinot Noir", "레드 · 피노 누아", 13.5, 60000, PN],
  ]);
  P("wine", "redFull", "레오네티", "Leonetti Cellar", US, "워싱턴 왈라 왈라", "Leonetti Cellar", [
    ["까베르네 소비뇽", "Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14.5, 200000, CS],
  ]);
  P("wine", "redFull", "퀼세다 크릭", "Quilceda Creek", US, "워싱턴 컬럼비아 밸리", "Quilceda Creek Vintners", [
    ["까베르네 소비뇽", "Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 15, 350000, CS],
  ]);
  P("wine", "redFull", "카유스", "Cayuse Vineyards", US, "워싱턴 왈라 왈라", "Cayuse Vineyards", [
    ["카이유 빈야드 시라", "Cailloux Vineyard Syrah", "레드 · 시라", 14.5, 400000, SY],
  ]);
  P("wine", "redFull", "L'에콜 No.41", "L'Ecole No 41", US, "워싱턴 왈라 왈라", "L'Ecole No 41", [
    ["퍼거슨 빈야드", "Ferguson Vineyard", "레드 · 보르도 블렌드", 14.5, 100000, BDX],
  ]);
  // ── 호주
  P("wine", "redFull", "투 핸즈", "Two Hands", AU, "바로사 밸리", "Two Hands Wines", [
    ["벨라스 가든 시라즈", "Bella's Garden Shiraz", "레드 · 시라즈", 14.8, 90000, SH],
    ["에인절스 셰어 시라즈", "Angels' Share Shiraz", "레드 · 시라즈", 14.5, 40000, SH],
    ["날리 듀드 시라즈", "Gnarly Dudes Shiraz", "레드 · 시라즈", 14.5, 40000, SH],
  ]);
  P("wine", "redFull", "몰리두커", "Mollydooker", AU, "맥라렌 베일", "Mollydooker Wines", [
    ["더 박서 시라즈", "The Boxer Shiraz", "레드 · 시라즈", 16, 45000, SH],
    ["카니발 오브 러브", "Carnival of Love Shiraz", "레드 · 시라즈", 16.5, 150000, SH],
    ["벨벳 글로브", "Velvet Glove Shiraz", "레드 · 시라즈", 16.5, 300000, SH],
  ]);
  P("wine", "redFull", "다렌버그", "d'Arenberg", AU, "맥라렌 베일", "d'Arenberg", [
    ["더 데드 아름 시라즈", "The Dead Arm Shiraz", "레드 · 시라즈", 14.5, 70000, SH],
    ["더 스텀프 점프 레드", "The Stump Jump Red", "레드 · GSM", 14, 20000, "Grenache/Shiraz/Mourvèdre"],
    ["더 풋볼트 시라즈", "The Footbolt Shiraz", "레드 · 시라즈", 14.5, 30000, SH],
  ]);
  P("wine", "redFull", "야라 예링", "Yarra Yering", AU, "야라 밸리", "Yarra Yering", [
    ["드라이 레드 No.1", "Dry Red No. 1", "레드 · 보르도 블렌드", 13.5, 180000, BDX],
    ["드라이 레드 No.2", "Dry Red No. 2", "레드 · 시라즈 블렌드", 13.5, 180000, "Shiraz/Mataro/Viognier"],
  ]);
  P("wine", "redFull", "모스 우드", "Moss Wood", AU, "마거릿 리버", "Moss Wood", [
    ["까베르네 소비뇽", "Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14, 150000, CS],
  ]);
  P("wine", "redFull", "컬렌", "Cullen Wines", AU, "마거릿 리버", "Cullen Wines", [
    ["다이애나 매들린", "Diana Madeline", "레드 · 보르도 블렌드", 13.5, 150000, BDX],
    ["케빈 존 샤르도네", "Kevin John Chardonnay", "화이트 · 샤르도네", 13.5, 130000, CH, "whiteCrisp"],
  ]);
  P("wine", "redFull", "울프 블라스", "Wolf Blass", AU, "사우스 오스트레일리아", "Wolf Blass (Treasury)", [
    ["블랙 라벨", "Black Label Cabernet Sauvignon Shiraz", "레드 · 블렌드", 14.5, 150000, "Cabernet Sauvignon/Shiraz"],
    ["옐로 라벨 까베르네 소비뇽", "Yellow Label Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14, 20000, CS],
  ]);
  P("wine", "redFull", "윈즈", "Wynns Coonawarra Estate", AU, "쿠나와라", "Wynns Coonawarra Estate", [
    ["존 리독 까베르네 소비뇽", "John Riddoch Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14, 150000, CS],
    ["블랙 라벨 까베르네 소비뇽", "Black Label Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 13.5, 50000, CS],
  ]);
  P("wine", "redFull", "티렐스", "Tyrrell's Wines", AU, "헌터 밸리", "Tyrrell's Wines", [
    ["바트 1 세미용", "Vat 1 Hunter Semillon", "화이트 · 세미용", 11, 80000, "Sémillon", "whiteCrisp"],
  ]);
  P("wine", "whiteCrisp", "그로셋", "Grosset", AU, "클레어 밸리", "Grosset Wines", [
    ["폴리시 힐 리슬링", "Polish Hill Riesling", "화이트 · 리슬링", 12.5, 70000, RI],
    ["스프링베일 리슬링", "Springvale Riesling", "화이트 · 리슬링", 12.5, 55000, RI],
  ]);
  P("wine", "redFull", "퓨지 베일", "Pewsey Vale", AU, "이든 밸리", "Pewsey Vale", [
    ["리슬링", "Riesling", "화이트 · 리슬링", 12.5, 30000, RI, "whiteCrisp"],
  ]);
  P("wine", "redFull", "제이콥스 크릭", "Jacob's Creek", AU, "바로사", "Jacob's Creek (Pernod Ricard)", [
    ["리저브 바로사 시라즈", "Reserve Barossa Shiraz", "레드 · 시라즈", 14.5, 25000, SH],
    ["더블 배럴 시라즈", "Double Barrel Shiraz", "레드 · 시라즈", 14.5, 35000, SH],
  ]);
  P("wine", "redFull", "옐로 테일", "Yellow Tail", AU, "사우스 이스턴 오스트레일리아", "Casella Family Brands", [
    ["시라즈", "Shiraz", "레드 · 시라즈", 13.5, 15000, SH],
    ["샤르도네", "Chardonnay", "화이트 · 샤르도네", 13, 15000, CH, "whiteCrisp"],
    ["버블스 로제", "Bubbles Rosé", "스파클링 · 로제", 11.5, 15000, "포도", "bubbly"],
  ]);
  // ── 뉴질랜드
  P("wine", "whiteCrisp", "그레이왁", "Greywacke", NZ, "말보로", "Greywacke", [
    ["소비뇽 블랑", "Sauvignon Blanc", "화이트 · 소비뇽 블랑", 13.5, 50000, SB],
    ["와일드 소비뇽", "Wild Sauvignon", "화이트 · 소비뇽 블랑", 14, 70000, SB],
  ]);
  P("wine", "whiteCrisp", "빌라 마리아", "Villa Maria", NZ, "말보로", "Villa Maria Estate", [
    ["프라이빗 빈 소비뇽 블랑", "Private Bin Sauvignon Blanc", "화이트 · 소비뇽 블랑", 13, 25000, SB],
    ["셀러 셀렉션 피노 누아", "Cellar Selection Pinot Noir", "레드 · 피노 누아", 13.5, 40000, PN, "pinot"],
  ]);
  P("wine", "whiteCrisp", "오이스터 베이", "Oyster Bay", NZ, "말보로", "Oyster Bay Wines (Delegat)", [
    ["소비뇽 블랑", "Sauvignon Blanc", "화이트 · 소비뇽 블랑", 13, 25000, SB],
    ["피노 누아", "Pinot Noir", "레드 · 피노 누아", 13.5, 30000, PN, "pinot"],
  ]);
  P("wine", "whiteCrisp", "킴 크로퍼드", "Kim Crawford", NZ, "말보로", "Kim Crawford (Constellation)", [
    ["소비뇽 블랑", "Sauvignon Blanc", "화이트 · 소비뇽 블랑", 12.5, 30000, SB],
  ]);
  P("wine", "whiteCrisp", "세인트 클레어", "Saint Clair", NZ, "말보로", "Saint Clair Family Estate", [
    ["와이라우 리저브 소비뇽 블랑", "Wairau Reserve Sauvignon Blanc", "화이트 · 소비뇽 블랑", 13.5, 50000, SB],
  ]);
  P("wine", "pinot", "리폰", "Rippon", NZ, "센트럴 오타고", "Rippon Vineyard", [
    ["매추어 바인 피노 누아", "Mature Vine Pinot Noir", "레드 · 피노 누아", 13.5, 90000, PN],
  ]);
  P("wine", "pinot", "아타 랑기", "Ata Rangi", NZ, "마틴버러", "Ata Rangi", [
    ["피노 누아", "Pinot Noir", "레드 · 피노 누아", 13.5, 110000, PN],
    ["크림슨 피노 누아", "Crimson Pinot Noir", "레드 · 피노 누아", 13.5, 50000, PN],
  ]);
  P("wine", "pinot", "피라미드 밸리", "Pyramid Valley", NZ, "노스 캔터베리", "Pyramid Valley Vineyards", [
    ["노스 캔터베리 피노 누아", "North Canterbury Pinot Noir", "레드 · 피노 누아", 13, 80000, PN],
  ]);
  P("wine", "redFull", "크래기 레인지", "Craggy Range", NZ, "호크스 베이", "Craggy Range", [
    ["소피아", "Sophia", "레드 · 보르도 블렌드", 14, 120000, "Merlot/Cabernet Franc/Cabernet Sauvignon"],
    ["르 솔 시라", "Le Sol Syrah", "레드 · 시라", 13.5, 120000, SY],
  ]);
  // ── 칠레 · 아르헨티나 · 우루과이
  P("wine", "redFull", "몬테스", "Montes", CL, "콜차과 밸리", "Viña Montes", [
    ["폴리 시라", "Folly Syrah", "레드 · 시라", 14.5, 130000, SY],
    ["퍼플 엔젤", "Purple Angel", "레드 · 카르메네르", 14.5, 100000, "Carmenère/Petit Verdot"],
    ["몬테스 알파 까베르네 소비뇽", "Alpha Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14.5, 30000, CS],
    ["몬테스 알파 샤르도네", "Alpha Chardonnay", "화이트 · 샤르도네", 14, 30000, CH, "whiteCrisp"],
  ]);
  P("wine", "redFull", "카사 라포스톨", "Casa Lapostolle", CL, "콜차과 밸리", "Lapostolle", [
    ["클로 아팔타", "Clos Apalta", "레드 · 카르메네르 블렌드", 15, 250000, "Carmenère/Merlot/Cabernet Sauvignon"],
    ["퀴베 알렉상드르 메를로", "Cuvée Alexandre Merlot", "레드 · 메를로", 14.5, 40000, ME],
  ]);
  P("wine", "redFull", "산타 리타", "Santa Rita", CL, "마이포 밸리", "Viña Santa Rita", [
    ["카사 레알 까베르네 소비뇽", "Casa Real Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14, 150000, CS],
    ["120 까베르네 소비뇽", "120 Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 13.5, 12000, CS],
  ]);
  P("wine", "redFull", "산타 카롤리나", "Santa Carolina", CL, "센트럴 밸리", "Viña Santa Carolina", [
    ["레세르바 데 파밀리아 까베르네 소비뇽", "Reserva de Familia Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14, 30000, CS],
  ]);
  P("wine", "redFull", "에라수리스", "Viña Errázuriz", CL, "아콩카과 밸리", "Viña Errázuriz", [
    ["돈 막시미아노", "Don Maximiano Founder's Reserve", "레드 · 보르도 블렌드", 14.5, 150000, "Cabernet Sauvignon/Carmenère/Malbec"],
    ["맥스 까베르네 소비뇽", "Max Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14, 30000, CS],
  ]);
  P("wine", "redFull", "콘차 이 토로", "Concha y Toro", CL, "센트럴 밸리", "Concha y Toro", [
    ["마르케스 데 카사 콘차 까베르네 소비뇽", "Marques de Casa Concha Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14, 35000, CS],
    ["그란 레세르바 까베르네 소비뇽", "Gran Reserva Serie Riberas Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14, 25000, CS],
    ["카사예로 델 디아블로 까베르네 소비뇽", "Casillero del Diablo Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 13.5, 12000, CS],
    ["카사예로 델 디아블로 메를로", "Casillero del Diablo Merlot", "레드 · 메를로", 13.5, 12000, ME],
  ]);
  P("wine", "redFull", "알마비바", "Almaviva", CL, "마이포 밸리 푸엔테 알토", "Viña Almaviva", [
    ["에푸", "EPU", "레드 · 보르도 블렌드", 14, 120000, "Cabernet Sauvignon/Carmenère"],
  ]);
  P("wine", "redFull", "세냐", "Seña", CL, "아콩카과 밸리", "Viña Seña (Chadwick)", [
    ["로카스 데 세냐", "Rocas de Seña", "레드 · 블렌드", 14, 90000, "Cabernet Sauvignon/Malbec/Carmenère"],
  ]);
  P("wine", "redFull", "비녜도 채드윅", "Viñedo Chadwick", CL, "마이포 밸리 푸엔테 알토", "Viñedo Chadwick", [
    ["비녜도 채드윅", "", "레드 · 까베르네 소비뇽", 14, 500000, CS],
  ]);
  P("wine", "redFull", "카테나 자파타", "Catena Zapata", AR, "멘도사", "Bodega Catena Zapata", [
    ["니카시아 빈야드 말벡", "Nicasia Vineyard Malbec", "레드 · 말벡", 14, 150000, MA],
    ["카테나 알타 말벡", "Catena Alta Malbec", "레드 · 말벡", 14, 70000, MA],
    ["카테나 말벡", "Catena Malbec", "레드 · 말벡", 13.5, 35000, MA],
    ["화이트 스톤스 샤르도네", "White Stones Chardonnay", "화이트 · 샤르도네", 13.5, 200000, CH, "whiteCrisp"],
  ]);
  P("wine", "redFull", "아차발 페레르", "Achaval-Ferrer", AR, "멘도사", "Achaval-Ferrer", [
    ["핀카 알타미라", "Finca Altamira Malbec", "레드 · 말벡", 14.5, 180000, MA],
    ["키메라", "Quimera", "레드 · 블렌드", 14.5, 80000, "Malbec/Cabernet Franc/Merlot/Cabernet Sauvignon"],
  ]);
  P("wine", "redFull", "주카르디", "Zuccardi", AR, "멘도사 우코 밸리", "Familia Zuccardi", [
    ["핀카 피에드라 인피니타", "Finca Piedra Infinita Malbec", "레드 · 말벡", 14, 250000, MA],
    ["콘크레토 말벡", "Concreto Malbec", "레드 · 말벡", 14, 90000, MA],
    ["Q 말벡", "Q Malbec", "레드 · 말벡", 14, 40000, MA],
  ]);
  P("wine", "redFull", "보데가 노르톤", "Bodega Norton", AR, "멘도사", "Bodega Norton", [
    ["레세르바 말벡", "Reserva Malbec", "레드 · 말벡", 14, 25000, MA],
  ]);
  P("wine", "redFull", "트라피체", "Trapiche", AR, "멘도사", "Trapiche", [
    ["브로켈 말벡", "Broquel Malbec", "레드 · 말벡", 14, 25000, MA],
    ["이스카이", "Iscay Malbec Cabernet Franc", "레드 · 블렌드", 14.5, 100000, "Malbec/Cabernet Franc"],
  ]);
  P("wine", "redFull", "엘 에네미고", "El Enemigo", AR, "멘도사", "Aleanna (El Enemigo)", [
    ["말벡", "Malbec", "레드 · 말벡", 13.8, 50000, MA],
    ["까베르네 프랑", "Cabernet Franc", "레드 · 까베르네 프랑", 13.5, 50000, CF],
  ]);
  P("wine", "redFull", "보데가 가르손", "Bodega Garzón", "우루과이", "말도나도", "Bodega Garzón", [
    ["타나트 레세르바", "Reserva Tannat", "레드 · 타나트", 14, 40000, "Tannat"],
    ["알바리뇨 레세르바", "Reserva Albariño", "화이트 · 알바리뇨", 13, 40000, "Albariño", "whiteCrisp"],
  ]);
  // ── 남아공
  P("wine", "redFull", "카논코프", "Kanonkop", ZA, "스텔렌보스", "Kanonkop Wine Estate", [
    ["피노타지", "Pinotage", "레드 · 피노타지", 14.5, 70000, "Pinotage"],
    ["폴 사우어", "Paul Sauer", "레드 · 보르도 블렌드", 14.5, 150000, BDX],
  ]);
  P("wine", "whiteCrisp", "멀리뉴", "Mullineux", ZA, "스바르틀란트", "Mullineux & Leeu", [
    ["올드 바인즈 화이트", "Old Vines White", "화이트 · 슈냉 블랑 블렌드", 13, 60000, "Chenin Blanc/Clairette/Viognier"],
    ["시라", "Syrah", "레드 · 시라", 14, 70000, SY, "redFull"],
  ]);
  P("wine", "whiteCrisp", "사디 패밀리", "Sadie Family Wines", ZA, "스바르틀란트", "Sadie Family Wines", [
    ["팔라디우스", "Palladius", "화이트 · 블렌드", 13, 150000, "Chenin Blanc/Grenache Blanc/Roussanne 등"],
    ["콜루멜라", "Columella", "레드 · 시라 블렌드", 14, 180000, "Syrah/Mourvèdre", "redFull"],
  ]);
  P("wine", "whiteCrisp", "해밀턴 러셀", "Hamilton Russell Vineyards", ZA, "헤멜 엔 아르데 밸리", "Hamilton Russell Vineyards", [
    ["샤르도네", "Chardonnay", "화이트 · 샤르도네", 13.5, 70000, CH],
    ["피노 누아", "Pinot Noir", "레드 · 피노 누아", 13.5, 80000, PN, "pinot"],
  ]);
  P("wine", "whiteCrisp", "켄 포레스터", "Ken Forrester", ZA, "스텔렌보스", "Ken Forrester Wines", [
    ["올드 바인 레세르바 슈냉 블랑", "Old Vine Reserve Chenin Blanc", "화이트 · 슈냉 블랑", 14, 30000, CB],
    ["FMC 슈냉 블랑", "The FMC Chenin Blanc", "화이트 · 슈냉 블랑", 14, 90000, CB],
  ]);
  // ── 독일 · 오스트리아
  P("wine", "whiteCrisp", "J.J. 프륌", "Joh. Jos. Prüm", DE, "모젤", "Joh. Jos. Prüm", [
    ["벨레너 존넨우어 슈패트레제", "Wehlener Sonnenuhr Riesling Spätlese", "화이트 · 리슬링 슈패트레제", 8, 90000, RI, "sweet"],
    ["그라아허 힘멜라이히 카비네트", "Graacher Himmelreich Riesling Kabinett", "화이트 · 리슬링 카비네트", 8, 60000, RI, "sweet"],
  ]);
  P("wine", "whiteCrisp", "닥터 루젠", "Dr. Loosen", DE, "모젤", "Dr. Loosen", [
    ["닥터 L 리슬링", "Dr. L Riesling", "화이트 · 리슬링", 8.5, 25000, RI],
    ["에르데너 트레프헨 카비네트", "Erdener Treppchen Riesling Kabinett", "화이트 · 리슬링 카비네트", 8, 50000, RI, "sweet"],
  ]);
  P("wine", "whiteCrisp", "마르쿠스 몰리토르", "Markus Molitor", DE, "모젤", "Markus Molitor", [
    ["젤팅거 존넨우어 슈패트레제", "Zeltinger Sonnenuhr Riesling Spätlese", "화이트 · 리슬링 슈패트레제", 8, 80000, RI, "sweet"],
    ["하우스 클로스터베르크 리슬링", "Haus Klosterberg Riesling", "화이트 · 리슬링", 11.5, 35000, RI],
  ]);
  P("wine", "whiteCrisp", "프리츠 하크", "Fritz Haag", DE, "모젤", "Weingut Fritz Haag", [
    ["브라우네베르거 유퍼 존넨우어 슈패트레제", "Brauneberger Juffer Sonnenuhr Riesling Spätlese", "화이트 · 리슬링 슈패트레제", 7.5, 80000, RI, "sweet"],
  ]);
  P("wine", "whiteCrisp", "로베르트 바일", "Robert Weil", DE, "라인가우", "Weingut Robert Weil", [
    ["키드리히 그레펜베르크 GG", "Kiedrich Gräfenberg Riesling GG", "화이트 · 리슬링 그로세스 게베흐스", 13, 150000, RI],
    ["리슬링 트로켄", "Riesling Trocken", "화이트 · 리슬링", 12, 40000, RI],
  ]);
  P("wine", "whiteCrisp", "슐로스 요하니스베르크", "Schloss Johannisberg", DE, "라인가우", "Schloss Johannisberg", [
    ["겔브락 리슬링 트로켄", "Gelblack Riesling Trocken", "화이트 · 리슬링", 12, 45000, RI],
  ]);
  P("wine", "whiteCrisp", "켈러", "Keller", DE, "라인헤센", "Weingut Keller", [
    ["리슬링 폰 데어 펠스", "Riesling von der Fels", "화이트 · 리슬링", 12.5, 90000, RI],
  ]);
  P("wine", "whiteCrisp", "뷔르클린 볼프", "Dr. Bürklin-Wolf", DE, "팔츠", "Dr. Bürklin-Wolf", [
    ["바헨하이머 리슬링", "Wachenheimer Riesling", "화이트 · 리슬링", 12, 40000, RI],
  ]);
  P("wine", "pinot", "프리드리히 베커", "Friedrich Becker", DE, "팔츠", "Weingut Friedrich Becker", [
    ["슈패트부르군더", "Spätburgunder", "레드 · 피노 누아", 13, 50000, PN],
  ]);
  P("wine", "whiteCrisp", "F.X. 피힐러", "F.X. Pichler", AT, "바하우", "F.X. Pichler", [
    ["그뤼너 펠틀리너 스마라그트 로이벤베르크", "Grüner Veltliner Smaragd Loibner Loibenberg", "화이트 · 그뤼너 펠틀리너", 14, 100000, GV],
  ]);
  P("wine", "whiteCrisp", "프라거", "Prager", AT, "바하우", "Weingut Prager", [
    ["리슬링 스마라그트 아흐라이텐", "Riesling Smaragd Achleiten", "화이트 · 리슬링", 13.5, 100000, RI],
  ]);
  P("wine", "whiteCrisp", "브륀들마이어", "Bründlmayer", AT, "캄프탈", "Weingut Bründlmayer", [
    ["그뤼너 펠틀리너 람", "Grüner Veltliner Lamm", "화이트 · 그뤼너 펠틀리너", 13.5, 90000, GV],
    ["브뤼 로제", "Brut Rosé", "스파클링 · 로제", 12, 60000, "Pinot Noir/Zweigelt", "bubbly"],
  ]);
  P("wine", "whiteCrisp", "니콜라이호프", "Nikolaihof", AT, "바하우", "Nikolaihof", [
    ["바하우 그뤼너 펠틀리너 헤페아브추크", "Grüner Veltliner Hefeabzug", "화이트 · 그뤼너 펠틀리너", 12, 50000, GV],
  ]);
  P("wine", "whiteCrisp", "도멘 바하우", "Domäne Wachau", AT, "바하우", "Domäne Wachau", [
    ["그뤼너 펠틀리너 페더슈필 테라센", "Grüner Veltliner Federspiel Terrassen", "화이트 · 그뤼너 펠틀리너", 12.5, 30000, GV],
  ]);
  P("wine", "redMed", "모릭", "Moric", AT, "부르겐란트", "Moric (Roland Velich)", [
    ["블라우프랭키슈", "Blaufränkisch", "레드 · 블라우프랭키슈", 13, 50000, "Blaufränkisch"],
  ]);
  // ── 헝가리 · 그리스 · 레바논 · 일본 등
  P("wine", "sweet", "로열 토카이", "Royal Tokaji", "헝가리", "토카이", "Royal Tokaji Wine Company", [
    ["5 푸토뇨시 아수", "Tokaji Aszú 5 Puttonyos Red Label", "스위트 · 토카이 아수", 11, 70000, "Furmint/Hárslevelű"],
  ]);
  P("wine", "sweet", "오레무스", "Oremus", "헝가리", "토카이", "Tokaj Oremus (Vega Sicilia)", [
    ["토카이 아수 5 푸토뇨시", "Tokaji Aszú 5 Puttonyos", "스위트 · 토카이 아수", 11, 100000, "Furmint/Hárslevelű"],
    ["만달라스 퍼민트", "Mandolás Dry Furmint", "화이트 · 퍼민트", 13.5, 50000, "Furmint", "whiteCrisp"],
  ]);
  P("wine", "whiteCrisp", "가이아", "Gaia Wines", "그리스", "산토리니", "Gaia Wines", [
    ["아시르티코 와일드 퍼멘트", "Assyrtiko Wild Ferment", "화이트 · 아시르티코", 13.5, 60000, "Assyrtiko"],
  ]);
  P("wine", "whiteCrisp", "도멘 시갈라스", "Domaine Sigalas", "그리스", "산토리니", "Domaine Sigalas", [
    ["산토리니 아시르티코", "Santorini Assyrtiko", "화이트 · 아시르티코", 14, 55000, "Assyrtiko"],
  ]);
  P("wine", "redFull", "샤토 무사르", "Château Musar", "레바논", "베카 밸리", "Château Musar", [
    ["무사르 죈 루주", "Musar Jeune Rouge", "레드 · 블렌드", 13.5, 35000, "Cinsault/Syrah/Cabernet Sauvignon"],
    ["샤토 무사르 블랑", "Château Musar Blanc", "화이트 · 오베이데/메르와", 12, 90000, "Obaideh/Merwah", "whiteCrisp"],
  ]);
  P("wine", "whiteCrisp", "그레이스 와인", "Grace Wine", J, "야마나시 가쓰누마", "Chuo Budoshu (Grace Wine)", [
    ["그레이스 고슈", "Grace Koshu", "화이트 · 고슈", 11.5, 40000, "Koshu"],
    ["그레이스 가야가타케 고슈", "Grace Kayagatake Koshu", "화이트 · 고슈", 12, 50000, "Koshu"],
  ]);
  P("wine", "redMed", "샤토 메르시앙", "Château Mercian", J, "야마나시", "Château Mercian", [
    ["기쿄가하라 메를로", "Kikyogahara Merlot", "레드 · 메를로", 13.5, 120000, ME],
  ]);


  // ── 보르도 세컨드 · 서드 와인
  rows("wine", "redIcon", [
    ["르 프티 무통 드 무통 로칠드", "Le Petit Mouton de Mouton Rothschild", "레드 · 세컨드 와인", 13.5, F, "보르도 포이야크", "Château Mouton Rothschild", 500000, LB],
    ["레 포르 드 라투르", "Les Forts de Latour", "레드 · 세컨드 와인", 13.5, F, "보르도 포이야크", "Château Latour", 500000, LB],
    ["파비용 루주 뒤 샤토 마고", "Pavillon Rouge du Château Margaux", "레드 · 세컨드 와인", 13.5, F, "보르도 마고", "Château Margaux", 450000, LB],
    ["파비용 블랑 뒤 샤토 마고", "Pavillon Blanc du Château Margaux", "화이트 · 보르도", 14, F, "보르도 마고", "Château Margaux", 400000, SB, "whiteCrisp"],
    ["르 클라랑스 드 오브리옹", "Le Clarence de Haut-Brion", "레드 · 세컨드 와인", 14, F, "보르도 페삭 레오냥", "Domaine Clarence Dillon", 300000, BDX],
    ["르 프티 슈발", "Le Petit Cheval", "레드 · 세컨드 와인", 14, F, "보르도 생테밀리옹", "Château Cheval Blanc", 400000, "Merlot/Cabernet Franc"],
    ["르 프티 슈발 블랑", "Le Petit Cheval Blanc", "화이트 · 보르도", 13.5, F, "보르도", "Château Cheval Blanc", 300000, "Sauvignon Blanc/Sémillon", "whiteCrisp"],
    ["알터 에고 드 팔메", "Alter Ego de Palmer", "레드 · 세컨드 와인", 13.5, F, "보르도 마고", "Château Palmer", 200000, LB],
    ["레제르브 드 라 콩테스", "Réserve de la Comtesse", "레드 · 세컨드 와인", 13.5, F, "보르도 포이야크", "Château Pichon Longueville Comtesse de Lalande", 130000, LB],
    ["레 투렐 드 롱그빌", "Les Tourelles de Longueville", "레드 · 세컨드 와인", 13.5, F, "보르도 포이야크", "Château Pichon Baron", 100000, LB],
    ["클로 뒤 마르키", "Clos du Marquis", "레드 · 보르도 생쥘리앵", 13.5, F, "보르도 생쥘리앵", "Domaines Delon", 150000, LB],
    ["라 담 드 몽로즈", "La Dame de Montrose", "레드 · 세컨드 와인", 13.5, F, "보르도 생테스테프", "Château Montrose", 110000, LB],
    ["페베 드 코스", "Pagodes de Cos", "레드 · 세컨드 와인", 13.5, F, "보르도 생테스테프", "Château Cos d'Estournel", 120000, LB],
    ["르 마르키 드 칼롱 세귀르", "Le Marquis de Calon Ségur", "레드 · 세컨드 와인", 13.5, F, "보르도 생테스테프", "Château Calon-Ségur", 90000, LB],
    ["사르제 드 그뤼오 라로즈", "Sarget de Gruaud Larose", "레드 · 세컨드 와인", 13.5, F, "보르도 생쥘리앵", "Château Gruaud-Larose", 70000, LB],
    ["르 프티 리옹 뒤 마르키 드 라스카스", "Le Petit Lion du Marquis de Las Cases", "레드 · 서드 와인", 13.5, F, "보르도 생쥘리앵", "Domaines Delon", 100000, LB],
    ["레 피에프 드 라그랑주", "Les Fiefs de Lagrange", "레드 · 세컨드 와인", 13.5, F, "보르도 생쥘리앵", "Château Lagrange (Suntory)", 50000, LB],
    ["라 레제르브 드 레오빌 바르통", "La Réserve de Léoville Barton", "레드 · 세컨드 와인", 13.5, F, "보르도 생쥘리앵", "Famille Barton", 70000, LB],
    ["라 샤펠 드 라 미시옹 오브리옹", "La Chapelle de la Mission Haut-Brion", "레드 · 세컨드 와인", 14, F, "보르도 페삭 레오냥", "Domaine Clarence Dillon", 150000, BDX],
    ["르 프티 오 라피트", "Le Petit Haut Lafitte", "레드 · 세컨드 와인", 13.5, F, "보르도 페삭 레오냥", "Château Smith Haut Lafitte", 60000, BDX],
    ["라 클라르테 드 오브리옹", "La Clarté de Haut-Brion Blanc", "화이트 · 페삭 레오냥", 14, F, "보르도 페삭 레오냥", "Domaine Clarence Dillon", 200000, "Sémillon/Sauvignon Blanc", "whiteCrisp"],
    ["샤토 클리네", "Château Clinet", "레드 · 포므롤", 14.5, F, "보르도 포므롤", "Château Clinet", 200000, RB],
    ["샤토 가쟁", "Château Gazin", "레드 · 포므롤", 14, F, "보르도 포므롤", "Château Gazin", 150000, RB],
    ["샤토 네냉", "Château Nénin", "레드 · 포므롤", 14, F, "보르도 포므롤", "Domaines Delon", 120000, RB],
    ["샤토 라 콩세이양트", "Château La Conseillante", "레드 · 포므롤", 14, F, "보르도 포므롤", "Château La Conseillante", 350000, RB],
    ["샤토 오존", "Château Ausone", "레드 · 생테밀리옹 프르미에 그랑 크뤼 클라세", 14, F, "보르도 생테밀리옹", "Famille Vauthier", 2500000, "Cabernet Franc/Merlot"],
    ["샤펠 도존", "Chapelle d'Ausone", "레드 · 세컨드 와인", 14, F, "보르도 생테밀리옹", "Famille Vauthier", 500000, "Cabernet Franc/Merlot"],
    ["샤토 카농", "Château Canon", "레드 · 생테밀리옹 그랑 크뤼 클라세", 14, F, "보르도 생테밀리옹", "Chanel (Wertheimer)", 250000, RB],
    ["샤토 트로롱 몽도", "Château Troplong Mondot", "레드 · 생테밀리옹 그랑 크뤼 클라세", 14.5, F, "보르도 생테밀리옹", "SCOR", 180000, RB],
    ["샤토 파비 마캥", "Château Pavie Macquin", "레드 · 생테밀리옹 그랑 크뤼 클라세", 14.5, F, "보르도 생테밀리옹", "Famille Corre-Macquin", 130000, RB],
    ["샤토 클로 푸르테", "Château Clos Fourtet", "레드 · 생테밀리옹 그랑 크뤼 클라세", 14, F, "보르도 생테밀리옹", "Famille Cuvelier", 180000, RB],
    ["샤토 라르시 뒤카스", "Château Larcis Ducasse", "레드 · 생테밀리옹 그랑 크뤼 클라세", 14, F, "보르도 생테밀리옹", "Famille Gratiot", 120000, RB],
    ["샤토 발랑드로", "Château Valandraud", "레드 · 생테밀리옹 그랑 크뤼 클라세", 14.5, F, "보르도 생테밀리옹", "Château Valandraud (Thunevin)", 300000, RB],
    ["샤토 라 몽도트", "Château La Mondotte", "레드 · 생테밀리옹 그랑 크뤼 클라세", 14.5, F, "보르도 생테밀리옹", "Comtes von Neipperg", 400000, RB],
    ["샤토 캉트나크 브라운", "Château Cantenac Brown", "레드 · 마고 그랑 크뤼 클라세", 13.5, F, "보르도 마고", "Château Cantenac Brown", 80000, LB],
    ["샤토 프리외레 리쉰", "Château Prieuré-Lichine", "레드 · 마고 그랑 크뤼 클라세", 13.5, F, "보르도 마고", "Château Prieuré-Lichine", 70000, LB],
    ["샤토 마르키 드 테름", "Château Marquis de Terme", "레드 · 마고 그랑 크뤼 클라세", 13.5, F, "보르도 마고", "Château Marquis de Terme", 70000, LB],
    ["샤토 키르완", "Château Kirwan", "레드 · 마고 그랑 크뤼 클라세", 13.5, F, "보르도 마고", "Famille Schÿler", 70000, LB],
    ["샤토 페리에르", "Château Ferrière", "레드 · 마고 그랑 크뤼 클라세", 13.5, F, "보르도 마고", "Château Ferrière", 80000, LB],
    ["샤토 라 라귄", "Château La Lagune", "레드 · 오메독 그랑 크뤼 클라세", 13.5, F, "보르도 오메독", "Famille Frey", 80000, LB],
    ["샤토 뒤아르 밀롱", "Château Duhart-Milon", "레드 · 포이야크 그랑 크뤼 클라세", 13.5, F, "보르도 포이야크", "Domaines Barons de Rothschild (Lafite)", 150000, LB],
    ["샤토 클레르 밀롱", "Château Clerc Milon", "레드 · 포이야크 그랑 크뤼 클라세", 13.5, F, "보르도 포이야크", "Baron Philippe de Rothschild", 130000, LB],
    ["샤토 다르마이야크", "Château d'Armailhac", "레드 · 포이야크 그랑 크뤼 클라세", 13.5, F, "보르도 포이야크", "Baron Philippe de Rothschild", 90000, LB],
    ["샤토 오 바타이예", "Château Haut-Batailley", "레드 · 포이야크 그랑 크뤼 클라세", 13.5, F, "보르도 포이야크", "Famille Cazes", 90000, LB],
    ["샤토 바타이예", "Château Batailley", "레드 · 포이야크 그랑 크뤼 클라세", 13.5, F, "보르도 포이야크", "Famille Castéja", 70000, LB],
    ["샤토 랭슈 바주", "Château Lynch-Bages", "레드 · 포이야크 그랑 크뤼 클라세", 13.5, F, "보르도 포이야크", "Famille Cazes", 250000, LB],
    ["에코 드 랭슈 바주", "Echo de Lynch-Bages", "레드 · 세컨드 와인", 13.5, F, "보르도 포이야크", "Famille Cazes", 80000, LB],
    ["블랑 드 랭슈 바주", "Blanc de Lynch-Bages", "화이트 · 보르도", 13.5, F, "보르도", "Famille Cazes", 100000, "Sauvignon Blanc/Sémillon/Muscadelle", "whiteCrisp"],
    ["샤토 퐁테 카네", "Château Pontet-Canet", "레드 · 포이야크 그랑 크뤼 클라세", 13.5, F, "보르도 포이야크", "Famille Tesseron", 250000, LB],
    ["샤토 그랑 퓌 라코스트", "Château Grand-Puy-Lacoste", "레드 · 포이야크 그랑 크뤼 클라세", 13.5, F, "보르도 포이야크", "Famille Borie", 130000, LB],
    ["샤토 랑고아 바르통", "Château Langoa Barton", "레드 · 생쥘리앵 그랑 크뤼 클라세", 13.5, F, "보르도 생쥘리앵", "Famille Barton", 90000, LB],
    ["샤토 생 피에르", "Château Saint-Pierre", "레드 · 생쥘리앵 그랑 크뤼 클라세", 13.5, F, "보르도 생쥘리앵", "Domaines Henri Martin", 100000, LB],
    ["샤토 브라네르 뒤크뤼", "Château Branaire-Ducru", "레드 · 생쥘리앵 그랑 크뤼 클라세", 13.5, F, "보르도 생쥘리앵", "Famille Maroteaux", 100000, LB],
    ["샤토 코스 라보리", "Château Cos Labory", "레드 · 생테스테프 그랑 크뤼 클라세", 13.5, F, "보르도 생테스테프", "Famille Audoy", 60000, LB],
    ["샤토 라퐁 로셰", "Château Lafon-Rochet", "레드 · 생테스테프 그랑 크뤼 클라세", 13.5, F, "보르도 생테스테프", "Famille Tesseron", 80000, LB],
    ["샤토 스미스 오 라피트 블랑", "Château Smith Haut Lafitte Blanc", "화이트 · 페삭 레오냥", 13.5, F, "보르도 페삭 레오냥", "Château Smith Haut Lafitte", 200000, "Sauvignon Blanc/Sémillon", "whiteCrisp"],
    ["도멘 드 슈발리에 블랑", "Domaine de Chevalier Blanc", "화이트 · 페삭 레오냥", 13.5, F, "보르도 페삭 레오냥", "Famille Bernard", 250000, "Sauvignon Blanc/Sémillon", "whiteCrisp"],
    ["도멘 드 슈발리에 루주", "Domaine de Chevalier Rouge", "레드 · 페삭 레오냥", 13.5, F, "보르도 페삭 레오냥", "Famille Bernard", 120000, BDX],
    ["샤토 클리망스", "Château Climens", "스위트 · 바르삭", 13.5, F, "보르도 바르삭", "Château Climens", 200000, "Sémillon", "sweet"],
    ["샤토 쿠테", "Château Coutet", "스위트 · 바르삭", 13.5, F, "보르도 바르삭", "Famille Baly", 100000, "Sémillon/Sauvignon Blanc", "sweet"],
    ["샤토 리외섹", "Château Rieussec", "스위트 · 소테른", 14, F, "보르도 소테른", "Domaines Barons de Rothschild (Lafite)", 120000, "Sémillon/Sauvignon Blanc", "sweet"],
    ["샤토 쉬뒤로", "Château Suduiraut", "스위트 · 소테른", 14, F, "보르도 소테른", "AXA Millésimes", 120000, "Sémillon/Sauvignon Blanc", "sweet"],
    ["무통 카데 루주", "Mouton Cadet Rouge", "레드 · 보르도", 13, F, "보르도", "Baron Philippe de Rothschild", 25000, LB, "redMed"],
    ["무통 카데 블랑", "Mouton Cadet Blanc", "화이트 · 보르도", 12.5, F, "보르도", "Baron Philippe de Rothschild", 25000, "Sauvignon Blanc/Sémillon", "whiteCrisp"],
    ["레장드 보르도 루주", "Légende Bordeaux Rouge", "레드 · 보르도", 13, F, "보르도", "Domaines Barons de Rothschild (Lafite)", 40000, LB, "redMed"],
    ["샤토 몽페라 루주", "Château Mont-Pérat Rouge", "레드 · 보르도", 13.5, F, "보르도 앙트르 되 메르", "Château Mont-Pérat", 30000, LB, "redMed"],
    ["샤토 보네 루주", "Château Bonnet Rouge", "레드 · 보르도", 13, F, "보르도 앙트르 되 메르", "André Lurton", 25000, LB, "redMed"],
    ["샤토 보네 블랑", "Château Bonnet Blanc", "화이트 · 보르도", 12.5, F, "보르도 앙트르 되 메르", "André Lurton", 25000, "Sauvignon Blanc/Sémillon", "whiteCrisp"],
    ["칼베 레제르브 보르도", "Calvet Réserve Bordeaux", "레드 · 보르도", 13, F, "보르도", "Calvet", 15000, LB, "redMed"],
  ]);
  // ── 이탈리아 데일리 · 지역 명품
  rows("wine", "italian", [
    ["안티노리 빌라 안티노리 로소", "Antinori Villa Antinori Rosso", "레드 · 토스카나 IGT", 13.5, I, "토스카나", "Marchesi Antinori", 35000, "Sangiovese/Cabernet/Merlot/Syrah"],
    ["안티노리 페포리 키안티 클라시코", "Antinori Peppoli Chianti Classico", "레드 · 키안티 클라시코", 13.5, I, "토스카나 키안티", "Marchesi Antinori", 35000, SAN],
    ["안티노리 피안 델레 비녜 브루넬로", "Antinori Pian delle Vigne Brunello di Montalcino", "레드 · 브루넬로", 14, I, "토스카나 몬탈치노", "Marchesi Antinori", 110000, SAN],
    ["안티노리 구아도 알 타소", "Antinori Guado al Tasso", "레드 · 볼게리 수페리오레", 14, I, "토스카나 볼게리", "Marchesi Antinori", 180000, "Cabernet Sauvignon/Merlot/Cabernet Franc"],
    ["안티노리 체르바로 델라 살라", "Antinori Cervaro della Sala", "화이트 · 움브리아 IGT", 13, I, "움브리아", "Marchesi Antinori (Castello della Sala)", 90000, "Chardonnay/Grechetto", "whiteCrisp"],
    ["일 비숑", "Antinori Il Bruciato", "레드 · 볼게리 DOC", 14, I, "토스카나 볼게리", "Marchesi Antinori", 45000, "Cabernet Sauvignon/Merlot/Syrah"],
    ["프레스코발디 니포차노 리제르바", "Frescobaldi Nipozzano Riserva Chianti Rufina", "레드 · 키안티 루피나 리제르바", 13.5, I, "토스카나 루피나", "Frescobaldi", 40000, SAN],
    ["프레스코발디 모르모레토", "Frescobaldi Mormoreto", "레드 · 토스카나 IGT", 14, I, "토스카나 루피나", "Frescobaldi", 100000, "Cabernet Sauvignon/Cabernet Franc/Merlot"],
    ["프레스코발디 카스텔지오콘도 브루넬로", "Frescobaldi Castelgiocondo Brunello di Montalcino", "레드 · 브루넬로", 14, I, "토스카나 몬탈치노", "Frescobaldi", 100000, SAN],
    ["루피노 리제르바 두칼레 오로", "Ruffino Riserva Ducale Oro Chianti Classico Gran Selezione", "레드 · 키안티 클라시코 그란 셀레치오네", 14, I, "토스카나 키안티", "Ruffino", 60000, SAN],
    ["루피노 일 두칼레", "Ruffino Il Ducale", "레드 · 토스카나 IGT", 13.5, I, "토스카나", "Ruffino", 30000, "Sangiovese/Merlot/Syrah"],
    ["반피 카스텔로 반피 브루넬로", "Castello Banfi Brunello di Montalcino", "레드 · 브루넬로", 14, I, "토스카나 몬탈치노", "Castello Banfi", 80000, SAN],
    ["반피 숨무스", "Banfi Summus", "레드 · 토스카나 IGT", 14, I, "토스카나 몬탈치노", "Castello Banfi", 90000, "Sangiovese/Cabernet Sauvignon/Syrah"],
    ["반피 로사 레갈레", "Banfi Rosa Regale", "스위트 스파클링 레드", 7, I, "피에몬테 아퀴", "Castello Banfi", 35000, "Brachetto", "sweet"],
    ["카스텔로 디 아마 키안티 클라시코", "Castello di Ama Chianti Classico Ama", "레드 · 키안티 클라시코", 13.5, I, "토스카나 가이올레", "Castello di Ama", 50000, SAN],
    ["카스텔로 디 아마 라파리타", "Castello di Ama L'Apparita", "레드 · 토스카나 IGT", 14, I, "토스카나 가이올레", "Castello di Ama", 400000, ME],
    ["볼파이아 키안티 클라시코 리제르바", "Castello di Volpaia Chianti Classico Riserva", "레드 · 키안티 클라시코 리제르바", 14, I, "토스카나 라다", "Castello di Volpaia", 50000, SAN],
    ["폰토디 비냐 델 소르보", "Fontodi Vigna del Sorbo Chianti Classico Gran Selezione", "레드 · 키안티 클라시코 그란 셀레치오네", 14.5, I, "토스카나 판차노", "Fontodi", 130000, SAN],
    ["콜 도르차 브루넬로 디 몬탈치노", "Col d'Orcia Brunello di Montalcino", "레드 · 브루넬로", 14, I, "토스카나 몬탈치노", "Col d'Orcia", 80000, SAN],
    ["카파르초 브루넬로 디 몬탈치노", "Caparzo Brunello di Montalcino", "레드 · 브루넬로", 14, I, "토스카나 몬탈치노", "Caparzo", 70000, SAN],
    ["카사노바 디 네리 테누타 누오바", "Casanova di Neri Tenuta Nuova Brunello di Montalcino", "레드 · 브루넬로", 14.5, I, "토스카나 몬탈치노", "Casanova di Neri", 180000, SAN],
    ["알레그리니 라 그롤라", "Allegrini La Grola", "레드 · 베로네제 IGT", 13.5, I, "베네토 발폴리첼라", "Allegrini", 45000, "Corvina/Syrah"],
    ["알레그리니 팔라치오 델라 토레", "Allegrini Palazzo della Torre", "레드 · 베로네제 IGT", 13.5, I, "베네토 발폴리첼라", "Allegrini", 40000, "Corvina/Rondinella/Sangiovese"],
    ["알레그리니 아마로네 클라시코", "Allegrini Amarone della Valpolicella Classico", "레드 · 아마로네", 15.5, I, "베네토 발폴리첼라", "Allegrini", 110000, "Corvina/Rondinella/Oseleta"],
    ["제나토 아마로네 클라시코", "Zenato Amarone della Valpolicella Classico", "레드 · 아마로네", 16, I, "베네토 발폴리첼라", "Zenato", 90000, "Corvina/Rondinella"],
    ["제나토 리파사", "Zenato Ripassa Valpolicella Superiore", "레드 · 리파소", 14, I, "베네토 발폴리첼라", "Zenato", 45000, "Corvina/Rondinella"],
    ["베르타니 아마로네 클라시코", "Bertani Amarone della Valpolicella Classico", "레드 · 아마로네", 15.5, I, "베네토 발폴리첼라", "Bertani", 200000, "Corvina/Rondinella"],
    ["산타 마르게리타 피노 그리조", "Santa Margherita Pinot Grigio Valdadige", "화이트 · 피노 그리조", 12.5, I, "알토 아디제/트렌티노", "Santa Margherita", 35000, "Pinot Grigio", "whiteCrisp"],
    ["산타 마르게리타 프로세코 수페리오레", "Santa Margherita Prosecco Superiore Brut", "스파클링 · 프로세코", 11.5, I, "베네토 발도비아데네", "Santa Margherita", 35000, "Glera", "bubbly"],
    ["미오네토 프레스티지 프로세코", "Mionetto Prestige Prosecco Brut", "스파클링 · 프로세코", 11, I, "베네토", "Mionetto", 25000, "Glera", "bubbly"],
    ["라 마르카 프로세코", "La Marca Prosecco", "스파클링 · 프로세코", 11, I, "베네토", "La Marca", 25000, "Glera", "bubbly"],
    ["마르티니 아스티", "Martini Asti Spumante", "스위트 스파클링 · 아스티", 7.5, I, "피에몬테 아스티", "Martini & Rossi", 20000, "Moscato Bianco", "sweet"],
    ["간치아 모스카토 다스티", "Gancia Moscato d'Asti", "스위트 · 모스카토 다스티", 5.5, I, "피에몬테 아스티", "Gancia", 20000, "Moscato Bianco", "sweet"],
    ["사라코 모스카토 다스티", "Saracco Moscato d'Asti", "스위트 · 모스카토 다스티", 5.5, I, "피에몬테 아스티", "Paolo Saracco", 35000, "Moscato Bianco", "sweet"],
    ["비에티 페르베르토 아르네이스", "Vietti Roero Arneis", "화이트 · 로에로 아르네이스", 13, I, "피에몬테 로에로", "Vietti", 45000, "Arneis", "whiteCrisp"],
    ["폰타나프레다 바롤로 세라룽가", "Fontanafredda Barolo Serralunga d'Alba", "레드 · 바롤로", 14, I, "피에몬테 바롤로", "Fontanafredda", 70000, NEB],
    ["다밀라노 바롤로 리스테", "Damilano Barolo Lecinquevigne", "레드 · 바롤로", 14, I, "피에몬테 바롤로", "Damilano", 60000, NEB],
    ["피오 체사레 바롤로", "Pio Cesare Barolo", "레드 · 바롤로", 14, I, "피에몬테 바롤로", "Pio Cesare", 120000, NEB],
    ["피오 체사레 바르바레스코", "Pio Cesare Barbaresco", "레드 · 바르바레스코", 14, I, "피에몬테 바르바레스코", "Pio Cesare", 110000, NEB],
    ["미켈레 키아를로 바르베라 다스티 라 코르테", "Michele Chiarlo Barbera d'Asti Le Orme", "레드 · 바르베라 다스티", 13.5, I, "피에몬테 아스티", "Michele Chiarlo", 30000, BAR],
    ["판티니 산지오베제", "Fantini Sangiovese Terre di Chieti", "레드 · 아브루초", 13, I, "아브루초", "Farnese Vini", 15000, SAN],
    ["파르네세 에디치오네 친퀘 아우토크토니", "Farnese Edizione Cinque Autoctoni", "레드 · 블렌드", 14.5, I, "아브루초/풀리아", "Farnese Vini", 70000, "Montepulciano/Primitivo/Sangiovese/Negroamaro/Malvasia Nera"],
    ["산 마르차노 세산티 아니 프리미티보", "San Marzano Sessantanni Primitivo di Manduria", "레드 · 프리미티보 디 만두리아", 14.5, I, "풀리아", "San Marzano", 45000, "Primitivo"],
    ["펠레그리노 마르살라 수페리오레", "Pellegrino Marsala Superiore Dolce", "주정강화 · 마르살라", 18, I, "시칠리아 마르살라", "Carlo Pellegrino", 30000, "Grillo/Catarratto", "sweet"],
    ["돈나푸가타 밀레 에 우나 노테", "Donnafugata Mille e una Notte", "레드 · 시칠리아", 14, I, "시칠리아", "Donnafugata", 110000, "Nero d'Avola"],
    ["돈나푸가타 벤 리에", "Donnafugata Ben Ryé Passito di Pantelleria", "스위트 · 파시토", 14.5, I, "시칠리아 판텔레리아", "Donnafugata", 80000, "Zibibbo", "sweet"],
    ["돈나푸가타 탄크레디", "Donnafugata Tancredi", "레드 · 시칠리아", 14, I, "시칠리아", "Donnafugata", 50000, "Nero d'Avola/Cabernet Sauvignon"],
    ["쿠수마노 사가나", "Cusumano Sàgana Nero d'Avola", "레드 · 네로 다볼라", 14, I, "시칠리아", "Cusumano", 45000, "Nero d'Avola"],
    ["페우디 디 산 그레고리오 세르피코", "Feudi di San Gregorio Serpico", "레드 · 이르피니아 알리아니코", 14, I, "캄파니아", "Feudi di San Gregorio", 90000, "Aglianico"],
    ["그레코 디 투포", "Feudi di San Gregorio Greco di Tufo", "화이트 · 그레코 디 투포", 13, I, "캄파니아", "Feudi di San Gregorio", 40000, "Greco", "whiteCrisp"],
    ["아르날도 카프라이 사그란티노 디 몬테팔코 25 안니", "Arnaldo Caprai Sagrantino di Montefalco 25 Anni", "레드 · 사그란티노", 15, I, "움브리아 몬테팔코", "Arnaldo Caprai", 120000, "Sagrantino"],
    ["룽가로티 루베스코 리제르바", "Lungarotti Rubesco Vigna Monticchio Riserva", "레드 · 토르자노 로소 리제르바", 13.5, I, "움브리아", "Lungarotti", 70000, "Sangiovese/Canaiolo"],
    ["우마니 론키 쿠메로", "Umani Ronchi Cùmaro Rosso Conero Riserva", "레드 · 코네로 리제르바", 14, I, "마르케", "Umani Ronchi", 50000, "Montepulciano"],
    ["부치 베르디키오", "Bucci Verdicchio dei Castelli di Jesi Classico Superiore", "화이트 · 베르디키오", 13, I, "마르케", "Bucci", 45000, "Verdicchio", "whiteCrisp"],
    ["클레토 키아를리 람브루스코 그라스파로사", "Cleto Chiarli Lambrusco Grasparossa di Castelvetro", "스파클링 레드 · 람브루스코", 11, I, "에밀리아로마냐", "Cleto Chiarli", 25000, "Lambrusco Grasparossa", "bubbly"],
  ]);
  // ── 스페인 · 포르투갈 데일리
  rows("wine", "spanish", [
    ["캄포 비에호 그란 레세르바", "Campo Viejo Gran Reserva", "레드 · 리오하 그란 레세르바", 13.5, E, "리오하", "Campo Viejo (Pernod Ricard)", 35000, "Tempranillo/Graciano/Mazuelo"],
    ["캄포 비에호 레세르바", "Campo Viejo Reserva", "레드 · 리오하 레세르바", 13.5, E, "리오하", "Campo Viejo (Pernod Ricard)", 25000, "Tempranillo/Graciano/Mazuelo"],
    ["파우스티노 I 그란 레세르바", "Faustino I Gran Reserva", "레드 · 리오하 그란 레세르바", 13.5, E, "리오하", "Bodegas Faustino", 40000, "Tempranillo/Graciano/Mazuelo"],
    ["CVNE 임페리알 레세르바", "CVNE Imperial Reserva", "레드 · 리오하 레세르바", 14, E, "리오하 알타", "CVNE", 70000, "Tempranillo/Graciano/Mazuelo"],
    ["CVNE 비냐 레알 크리안사", "CVNE Viña Real Crianza", "레드 · 리오하 크리안사", 13.5, E, "리오하 알라베사", "CVNE", 30000, TEM],
    ["베로니아 레세르바", "Beronia Reserva", "레드 · 리오하 레세르바", 14, E, "리오하", "Bodegas Beronia", 30000, "Tempranillo/Graciano/Mazuelo"],
    ["몬테시요 그란 레세르바", "Montecillo Gran Reserva", "레드 · 리오하 그란 레세르바", 13.5, E, "리오하", "Bodegas Montecillo", 35000, TEM],
    ["엘 코토 크리안사", "El Coto Crianza", "레드 · 리오하 크리안사", 13.5, E, "리오하", "El Coto de Rioja", 20000, TEM],
    ["란 레세르바", "LAN Reserva", "레드 · 리오하 레세르바", 14, E, "리오하", "Bodegas LAN", 30000, "Tempranillo/Mazuelo/Garnacha"],
    ["에밀리오 모로", "Emilio Moro", "레드 · 리베라 델 두에로", 14.5, E, "카스티야 이 레온 리베라 델 두에로", "Bodegas Emilio Moro", 45000, "Tinto Fino"],
    ["프로토스 크리안사", "Protos Crianza", "레드 · 리베라 델 두에로 크리안사", 14, E, "카스티야 이 레온 리베라 델 두에로", "Bodegas Protos", 35000, "Tinto Fino"],
    ["아르수아가 크리안사", "Arzuaga Crianza", "레드 · 리베라 델 두에로 크리안사", 14.5, E, "카스티야 이 레온 리베라 델 두에로", "Arzuaga Navarro", 40000, "Tinto Fino/Cabernet Sauvignon/Merlot"],
    ["토레스 상그레 데 토로", "Torres Sangre de Toro", "레드 · 카탈루냐", 13.5, E, "카탈루냐", "Familia Torres", 15000, "Garnacha/Cariñena"],
    ["토레스 그란 코로나스", "Torres Gran Coronas Reserva", "레드 · 페네데스 레세르바", 14, E, "카탈루냐 페네데스", "Familia Torres", 30000, "Cabernet Sauvignon/Tempranillo"],
    ["토레스 마스 라 플라나", "Torres Mas La Plana", "레드 · 페네데스", 14.5, E, "카탈루냐 페네데스", "Familia Torres", 90000, CS],
    ["토레스 비냐 에스메랄다", "Torres Viña Esmeralda", "화이트 · 카탈루냐", 11.5, E, "카탈루냐", "Familia Torres", 20000, "Moscatel/Gewürztraminer", "whiteCrisp"],
    ["토레스 셀레스테 크리안사", "Torres Celeste Crianza", "레드 · 리베라 델 두에로 크리안사", 14, E, "카스티야 이 레온 리베라 델 두에로", "Familia Torres", 35000, "Tinto Fino"],
    ["프레시넷 코르돈 네그로", "Freixenet Cordon Negro Brut", "스파클링 · 카바", 11.5, E, "카탈루냐 페네데스", "Freixenet", 20000, "Macabeo/Xarel·lo/Parellada", "bubbly"],
    ["프레시넷 이탈리안 프로세코", "Freixenet Prosecco DOC", "스파클링 · 프로세코", 11, I, "베네토", "Freixenet", 20000, "Glera", "bubbly"],
    ["코도르니우 아나 데 코도르니우", "Codorníu Anna de Codorníu Blanc de Blancs", "스파클링 · 카바", 11.5, E, "카탈루냐 페네데스", "Codorníu", 25000, "Chardonnay/Macabeo/Xarel·lo/Parellada", "bubbly"],
    ["오스보르네 피노 키나", "Osborne Fino Quinta", "주정강화 · 피노 셰리", 15, E, "안달루시아 엘 푸에르토 데 산타 마리아", "Bodegas Osborne", 25000, "Palomino", "whiteCrisp"],
    ["하비 브리스톨 크림", "Harveys Bristol Cream", "주정강화 · 크림 셰리", 17.5, E, "안달루시아 헤레스", "Harveys (Bodegas Fundador)", 25000, "Palomino/Pedro Ximénez", "sweet"],
    ["가토 네그로 까베르네 소비뇽", "Gato Negro Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 13, CL, "센트럴 밸리", "Viña San Pedro", 10000, CS, "redFull"],
    ["마테우스 로제", "Mateus Rosé", "로제 · 세미 스파클링", 11, PT, "비뉴 베르드/도우루", "Sogrape", 15000, "Baga/Rufete/Tinta Barroca", "whiteCrisp"],
    ["가잘라 비뉴 베르드", "Gazela Vinho Verde", "화이트 · 비뉴 베르드", 9, PT, "비뉴 베르드", "Sogrape", 15000, "Loureiro/Trajadura/Pedernã", "whiteCrisp"],
    ["바르카 벨랴", "Barca Velha", "레드 · 도우루", 14, PT, "도우루", "Casa Ferreirinha (Sogrape)", 700000, "Touriga Franca/Touriga Nacional/Tinta Roriz", "redFull"],
    ["카사 페헤이리냐 에스테바", "Casa Ferreirinha Esteva", "레드 · 도우루", 13, PT, "도우루", "Casa Ferreirinha (Sogrape)", 20000, "Touriga Franca/Tinta Roriz", "redFull"],
    ["그레이엄스 식스 그레이프스", "Graham's Six Grapes Reserve Port", "주정강화 · 리저브 루비 포트", 20, PT, "도우루", "Graham's (Symington)", 40000, "Touriga Nacional/Touriga Franca", "sweet"],
    ["샌드맨 파운더스 리저브", "Sandeman Founders Reserve Port", "주정강화 · 리저브 루비 포트", 20, PT, "도우루", "Sandeman (Sogrape)", 30000, "Touriga Nacional/Touriga Franca", "sweet"],
    ["샌드맨 20년 토니", "Sandeman 20 Year Old Tawny Port", "주정강화 · 토니 포트 20년", 20, PT, "도우루", "Sandeman (Sogrape)", 90000, "Touriga Nacional/Touriga Franca", "sweet"],
  ]);
  // ── 신대륙 데일리 · 인기 브랜드
  rows("wine", "redFull", [
    ["메이오미 피노 누아", "Meiomi Pinot Noir", "레드 · 피노 누아", 13.7, US, "캘리포니아 코스트", "Meiomi (Constellation)", 35000, PN, "pinot"],
    ["아포틱 레드", "Apothic Red", "레드 · 블렌드", 13.5, US, "캘리포니아", "E. & J. Gallo", 20000, "Zinfandel/Syrah/Cabernet Sauvignon/Merlot"],
    ["보글 올드 바인 진판델", "Bogle Old Vine Zinfandel", "레드 · 진판델", 14.5, US, "캘리포니아", "Bogle Vineyards", 25000, ZI],
    ["보글 페티트 시라", "Bogle Petite Sirah", "레드 · 프티트 시라", 13.5, US, "캘리포니아", "Bogle Vineyards", 25000, "Petite Sirah"],
    ["더 프리즈너", "The Prisoner Red Blend", "레드 · 진판델 블렌드", 15.2, US, "캘리포니아 나파 밸리", "The Prisoner Wine Company", 80000, "Zinfandel/Cabernet Sauvignon/Petite Sirah/Syrah"],
    ["언쇼클드 레드", "Unshackled Red Blend", "레드 · 블렌드", 14.8, US, "캘리포니아", "The Prisoner Wine Company", 40000, "Zinfandel/Syrah/Petite Sirah"],
    ["베링거 파운더스 에스테이트 까베르네 소비뇽", "Beringer Founders' Estate Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 13.9, US, "캘리포니아", "Beringer Vineyards", 25000, CS],
    ["베링거 프라이빗 리저브 까베르네 소비뇽", "Beringer Private Reserve Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14.5, US, "캘리포니아 나파 밸리", "Beringer Vineyards", 200000, CS],
    ["스털링 빈트너스 컬렉션 까베르네 소비뇽", "Sterling Vintner's Collection Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 13.5, US, "캘리포니아", "Sterling Vineyards", 20000, CS],
    ["보리우 빈야드 BV 조르주 드 라투르", "Beaulieu Vineyard Georges de Latour Private Reserve", "레드 · 까베르네 소비뇽", 14.5, US, "캘리포니아 나파 밸리 러더퍼드", "Beaulieu Vineyard", 200000, CS],
    ["클로 뒤 발 까베르네 소비뇽", "Clos du Val Napa Valley Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14.5, US, "캘리포니아 나파 밸리", "Clos du Val", 80000, CS],
    ["프랜시스칸 까베르네 소비뇽", "Franciscan Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 13.5, US, "캘리포니아", "Franciscan Estate", 30000, CS],
    ["오퍼스 원 오버추어", "Overture by Opus One", "레드 · 보르도 블렌드", 14.5, US, "캘리포니아 나파 밸리 오크빌", "Opus One Winery", 300000, BDX, "redIcon"],
    ["데코이 까베르네 소비뇽", "Decoy Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 13.9, US, "캘리포니아 소노마", "Duckhorn (Decoy)", 40000, CS],
    ["덕혼 나파 밸리 메를로", "Duckhorn Napa Valley Merlot", "레드 · 메를로", 14.5, US, "캘리포니아 나파 밸리", "Duckhorn Vineyards", 90000, ME],
    ["J. 로르 세븐 오크스 까베르네 소비뇽", "J. Lohr Seven Oaks Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 13.9, US, "캘리포니아 파소 로블레스", "J. Lohr Vineyards", 30000, CS],
    ["다우 리저브 까베르네 소비뇽", "DAOU Reserve Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14.5, US, "캘리포니아 파소 로블레스", "DAOU Vineyards", 60000, CS],
    ["다우 소울 오브 어 라이언", "DAOU Soul of a Lion", "레드 · 까베르네 소비뇽", 14.5, US, "캘리포니아 파소 로블레스", "DAOU Vineyards", 200000, CS],
    ["14 핸즈 까베르네 소비뇽", "14 Hands Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 13.5, US, "워싱턴", "Ste. Michelle Wine Estates", 20000, CS],
    ["샤토 생 미셸 콜럼비아 밸리 리슬링", "Chateau Ste. Michelle Columbia Valley Riesling", "화이트 · 리슬링", 12, US, "워싱턴 컬럼비아 밸리", "Chateau Ste. Michelle", 20000, RI, "whiteCrisp"],
    ["컬럼비아 크레스트 그랜드 에스테이트 메를로", "Columbia Crest Grand Estates Merlot", "레드 · 메를로", 13.5, US, "워싱턴 컬럼비아 밸리", "Columbia Crest", 20000, ME],
    ["펜폴즈 쿠눙가 힐 시라즈 까베르네", "Penfolds Koonunga Hill Shiraz Cabernet", "레드 · 블렌드", 14, AU, "사우스 오스트레일리아", "Penfolds", 25000, "Shiraz/Cabernet Sauvignon"],
    ["펜폴즈 맥스 시라즈", "Penfolds Max's Shiraz", "레드 · 시라즈", 14.5, AU, "사우스 오스트레일리아", "Penfolds", 40000, SH],
    ["펜폴즈 빈 128 쿠나와라 시라즈", "Penfolds Bin 128 Coonawarra Shiraz", "레드 · 시라즈", 14.5, AU, "쿠나와라", "Penfolds", 70000, SH],
    ["펜폴즈 빈 138 GSM", "Penfolds Bin 138 Grenache Shiraz Mataro", "레드 · GSM", 14.5, AU, "바로사 밸리", "Penfolds", 70000, "Grenache/Shiraz/Mataro"],
    ["펜폴즈 빈 51 리슬링", "Penfolds Bin 51 Eden Valley Riesling", "화이트 · 리슬링", 11.5, AU, "이든 밸리", "Penfolds", 45000, RI, "whiteCrisp"],
    ["린드만 빈 65 샤르도네", "Lindeman's Bin 65 Chardonnay", "화이트 · 샤르도네", 13, AU, "사우스 이스턴 오스트레일리아", "Lindeman's (Treasury)", 15000, CH, "whiteCrisp"],
    ["하디스 아일린 하디 시라즈", "Hardys Eileen Hardy Shiraz", "레드 · 시라즈", 14.5, AU, "맥라렌 베일", "Hardys (Accolade)", 120000, SH],
    ["테 마타 콜레레인", "Te Mata Coleraine", "레드 · 보르도 블렌드", 13.5, NZ, "호크스 베이", "Te Mata Estate", 100000, BDX],
    ["마투아 소비뇽 블랑", "Matua Marlborough Sauvignon Blanc", "화이트 · 소비뇽 블랑", 12.5, NZ, "말보로", "Matua (Treasury)", 20000, SB, "whiteCrisp"],
    ["스톤리 소비뇽 블랑", "Stoneleigh Sauvignon Blanc", "화이트 · 소비뇽 블랑", 13, NZ, "말보로", "Stoneleigh (Pernod Ricard)", 25000, SB, "whiteCrisp"],
    ["몬테스 클래식 시리즈 메를로", "Montes Classic Series Merlot", "레드 · 메를로", 14, CL, "콜차과 밸리", "Viña Montes", 20000, ME],
    ["코노 수르 비시클레타 피노 누아", "Cono Sur Bicicleta Pinot Noir", "레드 · 피노 누아", 13.5, CL, "센트럴 밸리", "Viña Cono Sur", 12000, PN, "pinot"],
    ["코노 수르 20 배럴 피노 누아", "Cono Sur 20 Barrels Pinot Noir", "레드 · 피노 누아", 14, CL, "카사블랑카 밸리", "Viña Cono Sur", 50000, PN, "pinot"],
    ["운두라가 알리웬 레세르바 까베르네 소비뇽", "Undurraga Aliwen Reserva Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 13.5, CL, "센트럴 밸리", "Viña Undurraga", 15000, CS],
    ["루이스 펠리페 에드워즈 LFE 900", "Luis Felipe Edwards LFE 900", "레드 · 블렌드", 14.5, CL, "콜차과 밸리", "Luis Felipe Edwards", 70000, "Syrah/Cabernet Sauvignon/Carmenère"],
    ["알타비스타 알토", "Altavista Alto", "레드 · 말벡 블렌드", 14.5, AR, "멘도사", "Bodega Altavista", 100000, "Malbec/Cabernet Sauvignon"],
    ["알라모스 말벡", "Alamos Malbec", "레드 · 말벡", 13.5, AR, "멘도사", "Bodega Catena Zapata", 20000, MA],
    ["트리벤토 리저브 말벡", "Trivento Reserve Malbec", "레드 · 말벡", 13.5, AR, "멘도사", "Trivento (Concha y Toro)", 15000, MA],
    ["트리벤토 골든 리저브 말벡", "Trivento Golden Reserve Malbec", "레드 · 말벡", 14, AR, "멘도사 루한 데 쿠요", "Trivento (Concha y Toro)", 35000, MA],
    ["클로 데 로스 시에테", "Clos de los Siete", "레드 · 말벡 블렌드", 14.5, AR, "멘도사 우코 밸리", "Clos de los Siete", 40000, "Malbec/Merlot/Syrah/Cabernet Sauvignon"],
    ["테라사스 레세르바 말벡", "Terrazas de los Andes Reserva Malbec", "레드 · 말벡", 14, AR, "멘도사", "Terrazas de los Andes (LVMH)", 35000, MA],
    ["슈발 데 안데스", "Cheval des Andes", "레드 · 말벡 블렌드", 14.5, AR, "멘도사", "Terrazas de los Andes × Cheval Blanc", 200000, "Malbec/Cabernet Sauvignon/Petit Verdot"],
    ["콜로메 에스테이트 말벡", "Colomé Estate Malbec", "레드 · 말벡", 14.5, AR, "살타 칼차키 밸리", "Bodega Colomé", 45000, MA],
    ["콜로메 토론테스", "Colomé Torrontés", "화이트 · 토론테스", 13.5, AR, "살타 칼차키 밸리", "Bodega Colomé", 30000, "Torrontés", "whiteCrisp"],
    ["니더버그 에스테이트 까베르네 소비뇽", "Nederburg Estate Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14, ZA, "웨스턴 케이프", "Nederburg", 20000, CS],
    ["메어러스트 루비콘", "Meerlust Rubicon", "레드 · 보르도 블렌드", 14.5, ZA, "스텔렌보스", "Meerlust Estate", 70000, BDX],
    ["바이어스클루프 피노타지", "Beyerskloof Pinotage", "레드 · 피노타지", 14, ZA, "스텔렌보스", "Beyerskloof", 20000, "Pinotage"],
    ["클라인 콘스탄시아 빈 드 콘스탕스", "Klein Constantia Vin de Constance", "스위트 · 뮈스카 내추럴 스위트", 14, ZA, "콘스탄시아", "Klein Constantia", 120000, "Muscat de Frontignan", "sweet"],
  ]);


  // ── 샹파뉴 그로워 심화
  rows("wine", "bubbly", [
    ["에글리 우리에 브뤼 트라디시옹 그랑 크뤼", "Egly-Ouriet Brut Tradition Grand Cru", "샴페인 · 그랑 크뤼", 12.5, F, "샹파뉴 앙보네", "Egly-Ouriet", 180000, "Pinot Noir/Chardonnay"],
    ["에글리 우리에 블랑 드 누아 레 크레예르", "Egly-Ouriet Blanc de Noirs Les Crayères", "샴페인 · 블랑 드 누아", 12.5, F, "샹파뉴 앙보네", "Egly-Ouriet", 450000, "Pinot Noir"],
    ["샤르토뉴 타이에 생 앙", "Chartogne-Taillet Sainte Anne Brut", "샴페인 · 브뤼", 12, F, "샹파뉴 메르피", "Chartogne-Taillet", 90000, "Pinot Noir/Chardonnay"],
    ["아그라파 미네랄", "Agrapart Minéral Blanc de Blancs Extra Brut", "샴페인 · 블랑 드 블랑", 12, F, "샹파뉴 아비즈", "Agrapart & Fils", 200000, CH],
    ["아그라파 7 크뤼", "Agrapart 7 Crus Brut", "샴페인 · 블랑 드 블랑", 12, F, "샹파뉴 아비즈", "Agrapart & Fils", 100000, CH],
    ["베레슈 에 피스 브뤼 레제르브", "Bérêche et Fils Brut Réserve", "샴페인 · 브뤼", 12, F, "샹파뉴 뤼드", "Bérêche et Fils", 90000, CHAMP],
    ["조르주 라발 퀴미에르 브뤼 나튀르", "Georges Laval Cumières Brut Nature", "샴페인 · 브뤼 나튀르", 12.5, F, "샹파뉴 퀴미에르", "Georges Laval", 200000, CHAMP],
    ["마리 쿠르탱 레조낭스", "Marie Courtin Résonance Extra Brut", "샴페인 · 블랑 드 누아", 12, F, "샹파뉴 코트 데 바르", "Marie Courtin", 120000, "Pinot Noir"],
    ["로즈 드 잔 코트 드 발 빌렌", "Roses de Jeanne Côte de Val Vilaine", "샴페인 · 블랑 드 누아", 12, F, "샹파뉴 코트 데 바르", "Cédric Bouchard", 250000, "Pinot Noir"],
    ["플뢰리 로제 드 세니에", "Fleury Rosé de Saignée Brut", "샴페인 · 로제", 12, F, "샹파뉴 쿠르테롱", "Champagne Fleury", 90000, "Pinot Noir"],
    ["드 수자 퀴베 데 코달리", "De Sousa Cuvée des Caudalies Blanc de Blancs", "샴페인 · 블랑 드 블랑", 12, F, "샹파뉴 아비즈", "De Sousa", 200000, CH],
    ["앙드레 클루에 그랑 레제르브", "André Clouet Grande Réserve Brut", "샴페인 · 그랑 크뤼", 12, F, "샹파뉴 부지", "André Clouet", 70000, "Pinot Noir"],
    ["앙드레 클루에 실버 브뤼 나튀르", "André Clouet Silver Brut Nature", "샴페인 · 브뤼 나튀르", 12, F, "샹파뉴 부지", "André Clouet", 70000, "Pinot Noir"],
    ["피에르 지모네 퀴 1er 크뤼", "Pierre Gimonnet Cuis 1er Cru Blanc de Blancs", "샴페인 · 블랑 드 블랑", 12, F, "샹파뉴 퀴", "Pierre Gimonnet & Fils", 80000, CH],
    ["J. 라살 프르미에 크뤼 퀴베 프레페랑스", "J. Lassalle Cuvée Préférence Premier Cru", "샴페인 · 1er 크뤼", 12, F, "샹파뉴 시니 레 로즈", "J. Lassalle", 80000, CHAMP],
    ["폴 로제 브뤼 레제르브", "Pol Roger Brut Réserve", "샴페인 · 브뤼", 12.5, F, "샹파뉴 에페르네", "Pol Roger", 90000, CHAMP],
    ["폴 로제 퀴베 서 윈스턴 처칠", "Pol Roger Cuvée Sir Winston Churchill", "샴페인 · 프레스티지", 12.5, F, "샹파뉴 에페르네", "Pol Roger", 450000, "Pinot Noir/Chardonnay"],
    ["폴 로제 블랑 드 블랑", "Pol Roger Blanc de Blancs", "샴페인 · 블랑 드 블랑 빈티지", 12.5, F, "샹파뉴 에페르네", "Pol Roger", 180000, CH],
    ["루이 로드레 콜렉시옹 245", "Louis Roederer Collection 245", "샴페인 · 브뤼", 12.5, F, "샹파뉴 랭스", "Louis Roederer", 90000, CHAMP],
    ["루이 로드레 블랑 드 블랑", "Louis Roederer Blanc de Blancs", "샴페인 · 블랑 드 블랑 빈티지", 12, F, "샹파뉴 랭스", "Louis Roederer", 180000, CH],
    ["루이나르 R 드 루이나르", "R de Ruinart Brut", "샴페인 · 브뤼", 12, F, "샹파뉴 랭스", "Ruinart (LVMH)", 90000, CHAMP],
    ["돔 루이나르 블랑 드 블랑", "Dom Ruinart Blanc de Blancs", "샴페인 · 프레스티지", 12.5, F, "샹파뉴 랭스", "Ruinart (LVMH)", 400000, CH],
    ["테탱저 녹튀른 섹", "Taittinger Nocturne Sec", "샴페인 · 섹", 12, F, "샹파뉴 랭스", "Taittinger", 90000, CHAMP],
    ["테탱저 프렐뤼드 그랑 크뤼", "Taittinger Prélude Grands Crus", "샴페인 · 그랑 크뤼", 12.5, F, "샹파뉴 랭스", "Taittinger", 120000, "Chardonnay/Pinot Noir"],
    ["뵈브 클리코 엑스트라 브뤼 엑스트라 올드", "Veuve Clicquot Extra Brut Extra Old", "샴페인 · 엑스트라 브뤼", 12, F, "샹파뉴 랭스", "Veuve Clicquot (LVMH)", 130000, CHAMP],
    ["뵈브 클리코 라 그랑 담", "Veuve Clicquot La Grande Dame", "샴페인 · 프레스티지", 12.5, F, "샹파뉴 랭스", "Veuve Clicquot (LVMH)", 300000, "Pinot Noir/Chardonnay"],
    ["모엣 샹동 그랑 빈티지", "Moët & Chandon Grand Vintage", "샴페인 · 빈티지", 12.5, F, "샹파뉴 에페르네", "Moët & Chandon (LVMH)", 120000, CHAMP],
    ["모엣 샹동 앙페리알 네크타르", "Moët & Chandon Nectar Impérial", "샴페인 · 드미 섹", 12, F, "샹파뉴 에페르네", "Moët & Chandon (LVMH)", 80000, CHAMP],
    ["멈 코르동 루주", "G.H. Mumm Cordon Rouge Brut", "샴페인 · 브뤼", 12, F, "샹파뉴 랭스", "G.H. Mumm (Pernod Ricard)", 70000, CHAMP],
    ["레어 샴페인 밀레짐", "Rare Champagne Millésime", "샴페인 · 프레스티지", 12, F, "샹파뉴 랭스", "Rare Champagne", 300000, "Chardonnay/Pinot Noir"],
    ["로랑 페리에 그랑 시에클", "Laurent-Perrier Grand Siècle Itération", "샴페인 · 프레스티지", 12, F, "샹파뉴 투르 쉬르 마른", "Laurent-Perrier", 300000, "Chardonnay/Pinot Noir"],
    ["로랑 페리에 울트라 브뤼", "Laurent-Perrier Ultra Brut", "샴페인 · 브뤼 나튀르", 12, F, "샹파뉴 투르 쉬르 마른", "Laurent-Perrier", 100000, "Chardonnay/Pinot Noir"],
    ["니콜라 푀이야트 팔메 도르", "Nicolas Feuillatte Palmes d'Or", "샴페인 · 프레스티지", 12, F, "샹파뉴 슈이", "Nicolas Feuillatte", 200000, "Pinot Noir/Chardonnay"],
    ["드라피에 브뤼 나튀르 제로 도사주", "Drappier Brut Nature Zéro Dosage", "샴페인 · 브뤼 나튀르", 12, F, "샹파뉴 위르빌", "Drappier", 80000, "Pinot Noir"],
    ["드라피에 그랑드 상드레", "Drappier Grande Sendrée", "샴페인 · 프레스티지", 12, F, "샹파뉴 위르빌", "Drappier", 200000, "Pinot Noir/Chardonnay"],
    ["드츠 아무르 드 드츠", "Deutz Amour de Deutz Blanc de Blancs", "샴페인 · 프레스티지", 12, F, "샹파뉴 아이", "Deutz", 300000, CH],
    ["아야라 블랑 드 블랑", "Ayala Blanc de Blancs", "샴페인 · 블랑 드 블랑", 12, F, "샹파뉴 아이", "Ayala", 100000, CH],
    ["자크송 퀴베 740", "Jacquesson Cuvée 740", "샴페인 · 엑스트라 브뤼", 12.5, F, "샹파뉴 디지", "Jacquesson", 130000, CHAMP],
    ["샤를 에드시크 블랑 데 밀레네르", "Charles Heidsieck Blanc des Millénaires", "샴페인 · 프레스티지", 12, F, "샹파뉴 랭스", "Charles Heidsieck", 350000, CH],
    ["크레망 드 부르고뉴 루이 부요 페를 다리안", "Louis Bouillot Perle d'Aurore Crémant de Bourgogne Rosé", "스파클링 · 크레망 드 부르고뉴", 12, F, "부르고뉴", "Louis Bouillot", 30000, "Pinot Noir/Gamay"],
    ["크레망 드 루아르 부베 라뒤배 소뮈르 브뤼", "Bouvet-Ladubay Saphir Saumur Brut", "스파클링 · 소뮈르", 12.5, F, "루아르 소뮈르", "Bouvet-Ladubay", 25000, "Chenin Blanc/Chardonnay"],
    ["크레망 달자스 뤼시앵 알브레히트", "Lucien Albrecht Crémant d'Alsace Brut Rosé", "스파클링 · 크레망 달자스", 12, F, "알자스", "Lucien Albrecht", 30000, "Pinot Noir"],
    ["블랑케트 드 리무 시외르 다르크", "Sieur d'Arques Blanquette de Limoux", "스파클링 · 블랑케트 드 리무", 12, F, "랑그도크 리무", "Sieur d'Arques", 25000, "Mauzac/Chardonnay/Chenin Blanc"],
  ]);
  // ── 프랑스 지방 · 숨은 산지
  rows("wine", "whiteCrisp", [
    ["도멘 코아페 쥐랑송 섹 샹 데 비뉴", "Domaine Cauhapé Jurançon Sec Chant des Vignes", "화이트 · 쥐랑송 섹", 13, F, "남서부 쥐랑송", "Domaine Cauhapé", 35000, "Gros Manseng/Camaralet"],
    ["도멘 코아페 쥐랑송 심포니 드 노방브르", "Domaine Cauhapé Jurançon Symphonie de Novembre", "스위트 · 쥐랑송", 13, F, "남서부 쥐랑송", "Domaine Cauhapé", 50000, "Petit Manseng", "sweet"],
    ["샤토 몽투스 파슈랑 뒤 빅 빌", "Château Montus Pacherenc du Vic-Bilh Sec", "화이트 · 파슈랑 뒤 빅 빌", 14, F, "남서부 마디랑", "Alain Brumont", 60000, "Petit Courbu/Petit Manseng"],
    ["샤토 부스카세 마디랑", "Château Bouscassé Madiran", "레드 · 마디랑", 14.5, F, "남서부 마디랑", "Alain Brumont", 40000, "Tannat/Cabernet Sauvignon", "redFull"],
    ["샤토 라그레제트 카오르", "Château Lagrézette Cahors", "레드 · 카오르", 14, F, "남서부 카오르", "Château Lagrézette", 50000, MA, "redFull"],
    ["샤토 티르퀼 라 그라비에르 몽바지야크", "Château Tirecul La Gravière Monbazillac", "스위트 · 몽바지야크", 13.5, F, "남서부 베르주라크", "Château Tirecul La Gravière", 60000, "Sémillon/Muscadelle", "sweet"],
    ["도멘 플라주올 가이야크", "Domaine Plageoles Gaillac Mauzac Nature", "스파클링 · 가이야크 메토드 앙세스트랄", 11, F, "남서부 가이야크", "Domaine Plageoles", 40000, "Mauzac", "bubbly"],
    ["앙드레 에 미셸 케나르 쉬냉 몽되즈", "André et Michel Quenard Chignin Mondeuse", "레드 · 사부아", 12.5, F, "사부아", "André et Michel Quenard", 40000, "Mondeuse", "redMed"],
    ["도멘 데 아르두아지에르 아르질", "Domaine des Ardoisières Argile Blanc", "화이트 · 사부아", 12, F, "사부아", "Domaine des Ardoisières", 70000, "Jacquère/Chardonnay/Mondeuse Blanche"],
    ["도멘 루이 마냉 루세트 드 사부아", "Domaine Louis Magnin Roussette de Savoie", "화이트 · 사부아", 12.5, F, "사부아", "Domaine Louis Magnin", 50000, "Altesse"],
    ["도멘 콩트 아바투치 파우스티네 블랑", "Domaine Comte Abbatucci Faustine Blanc", "화이트 · 코르시카", 13, F, "코르시카 아작시오", "Domaine Comte Abbatucci", 70000, "Vermentino"],
    ["클로 카나렐리 피가리 루주", "Clos Canarelli Corse Figari Rouge", "레드 · 코르시카", 13.5, F, "코르시카 피가리", "Clos Canarelli", 80000, "Niellucciu/Sciaccarellu", "redMed"],
    ["도멘 앙투안 아레나 파트리모니오 블랑", "Domaine Antoine Arena Patrimonio Carco Blanc", "화이트 · 파트리모니오", 13.5, F, "코르시카 파트리모니오", "Domaine Antoine Arena", 70000, "Vermentino"],
    ["샤토 시몬 팔레트 블랑", "Château Simone Palette Blanc", "화이트 · 팔레트", 13.5, F, "프로방스 팔레트", "Château Simone", 100000, "Clairette/Grenache Blanc/Ugni Blanc"],
    ["도멘 드 트레발롱 블랑", "Domaine de Trévallon Blanc", "화이트 · 알피유", 13.5, F, "프로방스", "Domaine de Trévallon", 150000, "Marsanne/Roussanne/Chardonnay"],
    ["클로 생트 마그들렌 카시스 블랑", "Clos Sainte Magdeleine Cassis Blanc", "화이트 · 카시스", 13, F, "프로방스 카시스", "Clos Sainte Magdeleine", 60000, "Marsanne/Ugni Blanc/Clairette"],
    ["록 엔젤 로제", "Rock Angel Rosé", "로제 · 코트 드 프로방스", 13.5, F, "프로방스", "Château d'Esclans", 50000, "Grenache/Rolle/Cinsault"],
    ["샤토 데스클랑 레 클랑", "Château d'Esclans Les Clans Rosé", "로제 · 코트 드 프로방스", 13.5, F, "프로방스", "Château d'Esclans", 100000, "Grenache/Rolle"],
    ["도멘 오트 클로 미레유 로제", "Domaines Ott Clos Mireille Rosé", "로제 · 코트 드 프로방스", 13, F, "프로방스", "Domaines Ott", 70000, "Grenache/Cinsault/Syrah"],
    ["샤토 미뉘티 로즈 에 오르", "Château Minuty Rose et Or", "로제 · 코트 드 프로방스", 13, F, "프로방스", "Château Minuty", 70000, "Grenache/Tibouren"],
    ["생트 로즐린 퀴베 프리외레", "Château Sainte Roseline Cuvée Prieuré Rosé", "로제 · 코트 드 프로방스", 13, F, "프로방스", "Château Sainte Roseline", 60000, "Cinsault/Grenache/Syrah"],
    ["마스 쥘리앵 테라스 뒤 라르자크", "Mas Jullien Terrasses du Larzac Rouge", "레드 · 테라스 뒤 라르자크", 14, F, "랑그도크", "Mas Jullien", 80000, "Carignan/Mourvèdre/Syrah/Grenache", "redFull"],
    ["도멘 레옹 바랄 포제르", "Domaine Léon Barral Faugères", "레드 · 포제르", 14, F, "랑그도크", "Domaine Léon Barral", 70000, "Carignan/Grenache/Cinsault", "redFull"],
    ["도멘 드 로르튀스 그랑드 퀴베 루주", "Domaine de l'Hortus Grande Cuvée Rouge", "레드 · 픽 생 루", 14, F, "랑그도크", "Domaine de l'Hortus", 60000, "Syrah/Mourvèdre/Grenache", "redFull"],
    ["도멘 드 라 렉토리 바뉼스 퀴베 레옹 파르세", "Domaine de la Rectorie Banyuls Cuvée Léon Parcé", "스위트 · 바뉼스", 16, F, "루시용", "Domaine de la Rectorie", 60000, "Grenache Noir", "sweet"],
    ["도멘 뒤 마스 블랑 바뉼스 그랑 크뤼", "Domaine du Mas Blanc Banyuls Grand Cru", "스위트 · 바뉼스", 17, F, "루시용", "Domaine du Mas Blanc", 90000, "Grenache Noir", "sweet"],
    ["도멘 드 뒤르방 뮈스카 드 봄 드 브니즈", "Domaine de Durban Muscat de Beaumes-de-Venise", "스위트 · 뱅 두 나튀렐", 15, F, "론 봄 드 브니즈", "Domaine de Durban", 40000, "Muscat à Petits Grains", "sweet"],
    ["도멘 드 라 자나스 샤토뇌프 뒤 파프 비에유 비뉴", "Domaine de la Janasse Châteauneuf-du-Pape Vieilles Vignes", "레드 · 샤토뇌프 뒤 파프", 15, F, "론 샤토뇌프 뒤 파프", "Domaine de la Janasse", 180000, GSM, "redFull"],
    ["도멘 드 라 모르도레 타벨 라 담 루스", "Domaine de la Mordorée Tavel La Dame Rousse", "로제 · 타벨", 14, F, "론 타벨", "Domaine de la Mordorée", 40000, "Grenache/Cinsault/Syrah"],
    ["도멘 산타 뒥 지공다스 오트 가리그", "Domaine Santa Duc Gigondas Hautes Garrigues", "레드 · 지공다스", 15, F, "론 지공다스", "Domaine Santa Duc", 90000, "Grenache/Mourvèdre", "redFull"],
    ["도멘 레 팔리에르 테라스 뒤 디아블", "Domaine Les Pallières Gigondas Terrasse du Diable", "레드 · 지공다스", 14.5, F, "론 지공다스", "Famille Brunier", 70000, "Grenache/Syrah/Mourvèdre", "redFull"],
    ["도멘 스테판 오지에 코트 로티 레제르브", "Domaine Stéphane Ogier Côte-Rôtie Réserve", "레드 · 코트 로티", 13.5, F, "론 코트 로티", "Domaine Stéphane Ogier", 150000, "Syrah/Viognier", "redFull"],
    ["도멘 이브 퀴유롱 콩드리외 라 프티트 코트", "Domaine Yves Cuilleron Condrieu La Petite Côte", "화이트 · 콩드리외", 14, F, "론 콩드리외", "Domaine Yves Cuilleron", 90000, "Viognier"],
    ["도멘 조르주 베르네 콩드리외 코토 뒤 베르농", "Domaine Georges Vernay Condrieu Coteau de Vernon", "화이트 · 콩드리외", 14, F, "론 콩드리외", "Domaine Georges Vernay", 200000, "Viognier"],
    ["도멘 앙드레 페레 콩드리외 셰리", "Domaine André Perret Condrieu Chéry", "화이트 · 콩드리외", 14, F, "론 콩드리외", "Domaine André Perret", 120000, "Viognier"],
    ["도멘 르네 로스탱 코트 로티 코트 블롱드", "Domaine René Rostaing Côte-Rôtie Côte Blonde", "레드 · 코트 로티", 13, F, "론 코트 로티", "Domaine René Rostaing", 350000, "Syrah/Viognier", "redFull"],
    ["도멘 장 미셸 제랭 코트 로티 그랑드 플라스", "Domaine Jean-Michel Gerin Côte-Rôtie Les Grandes Places", "레드 · 코트 로티", 13.5, F, "론 코트 로티", "Domaine Jean-Michel Gerin", 150000, SY, "redFull"],
    ["도멘 드 라 샤르보니에르 샤토뇌프 뒤 파프 모르 데 페르드리", "Domaine de la Charbonnière Châteauneuf-du-Pape Mourre des Perdrix", "레드 · 샤토뇌프 뒤 파프", 15, F, "론 샤토뇌프 뒤 파프", "Domaine de la Charbonnière", 100000, GSM, "redFull"],
    ["샤토 데 투르 바케라스", "Château des Tours Vacqueyras", "레드 · 바케라스", 14.5, F, "론 바케라스", "Château Rayas", 120000, GR, "redFull"],
    ["샤토 드 퐁살레트 코트 뒤 론 루주", "Château de Fonsalette Côtes du Rhône Rouge", "레드 · 코트 뒤 론", 14, F, "론", "Château Rayas", 200000, "Grenache/Cinsault/Syrah", "redFull"],
  ]);
  // ── 독일 · 오스트리아 심화
  rows("wine", "whiteCrisp", [
    ["에곤 뮐러 샤르츠호프 리슬링", "Egon Müller Scharzhof Riesling", "화이트 · 리슬링", 9, DE, "모젤 자르", "Egon Müller", 90000, RI],
    ["에곤 뮐러 샤르츠호프베르거 카비네트", "Egon Müller Scharzhofberger Riesling Kabinett", "화이트 · 리슬링 카비네트", 8, DE, "모젤 자르", "Egon Müller", 200000, RI, "sweet"],
    ["마이어 네켈 슈패트부르군더 블라우시퍼", "Meyer-Näkel Spätburgunder Blauschiefer", "레드 · 피노 누아", 13, DE, "아르", "Weingut Meyer-Näkel", 80000, PN, "pinot"],
    ["후버 말터딩어 슈패트부르군더", "Bernhard Huber Malterdinger Spätburgunder", "레드 · 피노 누아", 13, DE, "바덴", "Weingut Bernhard Huber", 70000, PN, "pinot"],
    ["페터 야콥 퀸 도스베르크 리슬링 GG", "Peter Jakob Kühn Doosberg Riesling GG", "화이트 · 리슬링 그로세스 게베흐스", 13, DE, "라인가우", "Weingut Peter Jakob Kühn", 100000, RI],
    ["클라우스 페터 켈러 키르히슈피엘 GG", "Keller Kirchspiel Riesling GG", "화이트 · 리슬링 그로세스 게베흐스", 12.5, DE, "라인헤센", "Weingut Keller", 300000, RI],
    ["비트만 리슬링 트로켄", "Wittmann Riesling Trocken", "화이트 · 리슬링", 12, DE, "라인헤센", "Weingut Wittmann", 40000, RI],
    ["군더로흐 니어슈타이너 로텐베르크 GG", "Gunderloch Nackenheim Rothenberg Riesling GG", "화이트 · 리슬링 그로세스 게베흐스", 13, DE, "라인헤센", "Weingut Gunderloch", 90000, RI],
    ["된호프 리슬링 트로켄", "Dönnhoff Riesling Trocken", "화이트 · 리슬링", 12, DE, "나에", "Weingut Dönnhoff", 45000, RI],
    ["된호프 헤르만스횔레 GG", "Dönnhoff Niederhäuser Hermannshöhle Riesling GG", "화이트 · 리슬링 그로세스 게베흐스", 13, DE, "나에", "Weingut Dönnhoff", 150000, RI],
    ["엠리히 쇤레버 할렌베르크 GG", "Emrich-Schönleber Halenberg Riesling GG", "화이트 · 리슬링 그로세스 게베흐스", 13, DE, "나에", "Weingut Emrich-Schönleber", 120000, RI],
    ["쇠퍼 프뢸리히 펠젠에크 GG", "Schäfer-Fröhlich Felseneck Riesling GG", "화이트 · 리슬링 그로세스 게베흐스", 13, DE, "나에", "Weingut Schäfer-Fröhlich", 120000, RI],
    ["조 요스 프륌 벨레너 존넨우어 아우스레제", "Joh. Jos. Prüm Wehlener Sonnenuhr Riesling Auslese", "스위트 · 리슬링 아우스레제", 7.5, DE, "모젤", "Joh. Jos. Prüm", 150000, RI, "sweet"],
    ["S.A. 프륌 블루 리슬링", "S.A. Prüm Blue Riesling Kabinett", "화이트 · 리슬링 카비네트", 9, DE, "모젤", "S.A. Prüm", 30000, RI, "sweet"],
    ["셀바흐 오스터 젤팅어 슐로스베르크 카비네트", "Selbach-Oster Zeltinger Schlossberg Riesling Kabinett", "화이트 · 리슬링 카비네트", 9, DE, "모젤", "Selbach-Oster", 50000, RI, "sweet"],
    ["클레멘스 부슈 마리엔부르크 GG", "Clemens Busch Marienburg Riesling GG", "화이트 · 리슬링 그로세스 게베흐스", 12.5, DE, "모젤", "Weingut Clemens Busch", 100000, RI],
    ["하이만 뢰벤슈타인 쉬퍼테라센 리슬링", "Heymann-Löwenstein Schieferterrassen Riesling", "화이트 · 리슬링", 12.5, DE, "모젤", "Heymann-Löwenstein", 60000, RI],
    ["반 폴크센 자르 리슬링", "Van Volxem Saar Riesling", "화이트 · 리슬링", 11.5, DE, "모젤 자르", "Van Volxem", 40000, RI],
    ["칼 뢰엔 리슬링 알테 레벤", "Carl Loewen Riesling Alte Reben", "화이트 · 리슬링", 11.5, DE, "모젤", "Weingut Carl Loewen", 40000, RI],
    ["퓌르스트 슈패트부르군더 트라디시온", "Rudolf Fürst Spätburgunder Tradition", "레드 · 피노 누아", 13, DE, "프랑켄", "Weingut Rudolf Fürst", 60000, PN, "pinot"],
    ["율리우스슈피탈 실바너 트로켄", "Juliusspital Würzburger Stein Silvaner Trocken", "화이트 · 실바너", 12.5, DE, "프랑켄", "Juliusspital", 40000, "Silvaner"],
    ["크네벨 리슬링 트로켄", "Knebel Riesling Trocken", "화이트 · 리슬링", 12, DE, "모젤", "Weingut Knebel", 40000, RI],
    ["히르시 하이리겐슈타인", "Hirsch Heiligenstein Riesling", "화이트 · 리슬링", 13, AT, "캄프탈", "Weingut Hirsch", 80000, RI],
    ["히르시 그뤼너 펠틀리너 렌너", "Hirsch Grüner Veltliner Renner", "화이트 · 그뤼너 펠틀리너", 13, AT, "캄프탈", "Weingut Hirsch", 70000, GV],
    ["에머리히 크놀 리슬링 스마라그트 쉬트", "Emmerich Knoll Riesling Smaragd Schütt", "화이트 · 리슬링", 13.5, AT, "바하우", "Weingut Emmerich Knoll", 120000, RI],
    ["에머리히 크놀 그뤼너 펠틀리너 페더슈필", "Emmerich Knoll Grüner Veltliner Federspiel Loibner", "화이트 · 그뤼너 펠틀리너", 12.5, AT, "바하우", "Weingut Emmerich Knoll", 50000, GV],
    ["루디 피힐러 그뤼너 펠틀리너 스마라그트", "Rudi Pichler Grüner Veltliner Smaragd", "화이트 · 그뤼너 펠틀리너", 13.5, AT, "바하우", "Weingut Rudi Pichler", 80000, GV],
    ["프란츠 히르츠베르거 싱어리델 리슬링", "Franz Hirtzberger Riesling Smaragd Singerriedel", "화이트 · 리슬링", 13.5, AT, "바하우", "Franz Hirtzberger", 150000, RI],
    ["알로이스 크라허 트로켄베렌아우스레제 No.7", "Kracher Trockenbeerenauslese No. 7 Nouvelle Vague", "스위트 · TBA", 11, AT, "부르겐란트", "Weinlaubenhof Kracher", 120000, "Welschriesling/Chardonnay", "sweet"],
    ["슐로스 고벨스부르크 그뤼너 펠틀리너", "Schloss Gobelsburg Grüner Veltliner Gobelsburger", "화이트 · 그뤼너 펠틀리너", 12.5, AT, "캄프탈", "Schloss Gobelsburg", 30000, GV],
    ["사틀러호프 소비뇽 블랑", "Sattlerhof Sauvignon Blanc Südsteiermark", "화이트 · 소비뇽 블랑", 12.5, AT, "슈타이어마르크", "Weingut Sattlerhof", 45000, SB],
    ["테멘트 소비뇽 블랑 그라스니츠베르크", "Tement Sauvignon Blanc Grassnitzberg", "화이트 · 소비뇽 블랑", 13, AT, "슈타이어마르크", "Weingut Tement", 70000, SB],
    ["우마툼 츠바이겔트", "Umathum Zweigelt", "레드 · 츠바이겔트", 13, AT, "부르겐란트", "Weingut Umathum", 40000, "Zweigelt", "redMed"],
    ["에른스트 트리바우머 블라우프랭키슈 마리엔탈", "Ernst Triebaumer Blaufränkisch Mariental", "레드 · 블라우프랭키슈", 13.5, AT, "부르겐란트", "Weingut Ernst Triebaumer", 120000, "Blaufränkisch", "redMed"],
  ]);
  // ── 동유럽 · 지중해 · 신흥 산지
  rows("wine", "redMed", [
    ["디즈노코 토카이 아수 6 푸토뇨시", "Disznókő Tokaji Aszú 6 Puttonyos", "스위트 · 토카이 아수", 11, "헝가리", "토카이", "Disznókő", 100000, "Furmint/Zéta", "sweet"],
    ["샤토 파조스 토카이 아수 6 푸토뇨시", "Château Pajzos Tokaji Aszú 6 Puttonyos", "스위트 · 토카이 아수", 11, "헝가리", "토카이", "Château Pajzos", 100000, "Furmint/Hárslevelű", "sweet"],
    ["셰페시 퍼민트", "Szepsy Furmint", "화이트 · 퍼민트", 13.5, "헝가리", "토카이", "Szepsy", 120000, "Furmint", "whiteCrisp"],
    ["세인트 안드레아 에그리 비카베르 메렝외", "St. Andrea Egri Bikavér Merengő", "레드 · 에게르 비카베르", 14, "헝가리", "에게르", "St. Andrea", 50000, "Kékfrankos/Merlot/Cabernet Franc"],
    ["텔리아니 밸리 사페라비", "Teliani Valley Saperavi", "레드 · 사페라비", 13, "조지아", "카헤티", "Teliani Valley", 25000, "Saperavi", "redFull"],
    ["페산츠 티어스 르카치텔리 크베브리", "Pheasant's Tears Rkatsiteli Qvevri", "오렌지 · 크베브리", 12.5, "조지아", "카헤티", "Pheasant's Tears", 50000, "Rkatsiteli", "whiteCrisp"],
    ["킨즈마라울리 마라니", "Marani Kindzmarauli", "레드 · 세미 스위트", 11.5, "조지아", "카헤티", "Telavi Wine Cellar (Marani)", 25000, "Saperavi", "sweet"],
    ["샤토 크사라", "Château Ksara Château Ksara", "레드 · 보르도 블렌드", 14, "레바논", "베카 밸리", "Château Ksara", 40000, "Cabernet Sauvignon/Merlot/Petit Verdot"],
    ["샤토 케프라야 콩트 드 M", "Château Kefraya Comte de M", "레드 · 블렌드", 14.5, "레바논", "베카 밸리", "Château Kefraya", 90000, "Cabernet Sauvignon/Syrah"],
    ["도멘 뒤 카스텔 그랑 뱅", "Domaine du Castel Grand Vin", "레드 · 보르도 블렌드", 14, "이스라엘", "유대 언덕", "Domaine du Castel", 120000, BDX, "redFull"],
    ["야르덴 까베르네 소비뇽", "Yarden Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14.5, "이스라엘", "골란 고원", "Golan Heights Winery", 50000, CS, "redFull"],
    ["부타리 나우사 그랑드 레제르브", "Boutari Naoussa Grande Reserve", "레드 · 시노마브로", 13, "그리스", "나우사", "Boutari", 40000, "Xinomavro"],
    ["티미오풀로스 우라노스", "Thymiopoulos Uranos Naoussa", "레드 · 시노마브로", 13.5, "그리스", "나우사", "Thymiopoulos Vineyards", 50000, "Xinomavro"],
    ["알파 에스테이트 시노마브로 레세르바 비에유 비뉴", "Alpha Estate Xinomavro Reserve Vieilles Vignes", "레드 · 시노마브로", 14, "그리스", "아민데오", "Alpha Estate", 60000, "Xinomavro"],
    ["가이아 아지오르기티코 네메아", "Gaia Estate Agiorgitiko", "레드 · 네메아", 14, "그리스", "네메아", "Gaia Wines", 60000, "Agiorgitiko", "redFull"],
    ["하치다키스 니크테리", "Hatzidakis Nykteri", "화이트 · 아시르티코", 15, "그리스", "산토리니", "Hatzidakis", 70000, "Assyrtiko", "whiteCrisp"],
    ["이닉스킬린 비달 아이스와인", "Inniskillin Vidal Icewine", "스위트 · 아이스와인", 9.5, "캐나다", "온타리오 나이아가라", "Inniskillin", 80000, "Vidal", "sweet"],
    ["이닉스킬린 카베르네 프랑 아이스와인", "Inniskillin Cabernet Franc Icewine", "스위트 · 아이스와인", 9.5, "캐나다", "온타리오 나이아가라", "Inniskillin", 120000, CF, "sweet"],
    ["필리터리 비달 아이스와인", "Pillitteri Vidal Icewine", "스위트 · 아이스와인", 10, "캐나다", "온타리오 나이아가라", "Pillitteri Estates", 60000, "Vidal", "sweet"],
    ["미션 힐 오큘러스", "Mission Hill Oculus", "레드 · 보르도 블렌드", 14.5, "캐나다", "브리티시컬럼비아 오카나간", "Mission Hill Family Estate", 120000, BDX, "redFull"],
    ["나이팀버 클래식 퀴베", "Nyetimber Classic Cuvée", "스파클링 · 잉글리시", 12, "잉글랜드", "웨스트 서식스", "Nyetimber", 70000, CHAMP, "bubbly"],
    ["리지뷰 블룸즈버리", "Ridgeview Bloomsbury Brut", "스파클링 · 잉글리시", 12, "잉글랜드", "이스트 서식스", "Ridgeview", 60000, CHAMP, "bubbly"],
    ["거스본 블랑 드 블랑", "Gusbourne Blanc de Blancs", "스파클링 · 잉글리시", 12, "잉글랜드", "켄트", "Gusbourne", 90000, CH, "bubbly"],
    ["채플 다운 브뤼", "Chapel Down Brut", "스파클링 · 잉글리시", 12, "잉글랜드", "켄트", "Chapel Down", 50000, CHAMP, "bubbly"],
    ["라빈스 드라이 리슬링", "Ravines Dry Riesling", "화이트 · 리슬링", 12, US, "뉴욕 핑거 레이크스", "Ravines Wine Cellars", 40000, RI, "whiteCrisp"],
    ["헤르만 J. 위머 드라이 리슬링", "Hermann J. Wiemer Dry Riesling", "화이트 · 리슬링", 12, US, "뉴욕 핑거 레이크스", "Hermann J. Wiemer", 45000, RI, "whiteCrisp"],
    ["바부르스빌 옥타곤", "Barboursville Octagon", "레드 · 보르도 블렌드", 13.5, US, "버지니아", "Barboursville Vineyards", 80000, BDX, "redFull"],
    ["그레이스 와인 큐베 미사와 아케노", "Grace Wine Cuvée Misawa Akeno", "레드 · 보르도 블렌드", 13, J, "야마나시 메이호", "Chuo Budoshu (Grace Wine)", 200000, "Cabernet Sauvignon/Merlot/Petit Verdot"],
    ["도멘 다카히코 나나쓰모리 피노 누아", "Domaine Takahiko Nana-Tsu-Mori Pinot Noir", "레드 · 피노 누아", 11.5, J, "홋카이도 요이치", "Domaine Takahiko", 250000, PN, "pinot"],
    ["산토리 토미 노 오카 루주", "Suntory Tomi no Oka Rouge", "레드 · 보르도 블렌드", 13, J, "야마나시", "Suntory Tomi no Oka Winery", 120000, "Merlot/Cabernet Sauvignon/Petit Verdot"],
    ["마주앙 레드", "Majuang Red", "레드 · 데일리", 12, "한국", "—", "롯데칠성음료", 10000, "Cabernet Sauvignon/Merlot"],
    ["그랑꼬또 청수 화이트", "Grand Coteau Cheongsoo White", "화이트 · 청수", 12, "한국", "경북 영천", "그랑꼬또 (한국와인)", 30000, "청수", "whiteCrisp"],
    ["샤토 미소 로제", "Chateau Miso Rosé", "로제 · 캠벨 얼리", 12, "한국", "충북 영동", "도란원 (샤토 미소)", 30000, "Campbell Early", "whiteCrisp"],
  ]);


  // ── 보강: 각국 생산자 대표 퀴베
  rows("wine", "redFull", [
    ["타블라스 크릭 에스프리 드 타블라스", "Tablas Creek Esprit de Tablas", "레드 · 론 블렌드", 14, US, "캘리포니아 파소 로블레스", "Tablas Creek Vineyard", 90000, "Mourvèdre/Grenache/Syrah/Counoise"],
    ["타블라스 크릭 코트 드 타블라스 블랑", "Tablas Creek Côtes de Tablas Blanc", "화이트 · 론 블렌드", 13, US, "캘리포니아 파소 로블레스", "Tablas Creek Vineyard", 50000, "Viognier/Grenache Blanc/Marsanne/Roussanne", "whiteCrisp"],
    ["저스틴 아이소셀레스", "Justin Isosceles", "레드 · 보르도 블렌드", 14.5, US, "캘리포니아 파소 로블레스", "Justin Vineyards & Winery", 120000, BDX],
    ["저스틴 까베르네 소비뇽", "Justin Cabernet Sauvignon Paso Robles", "레드 · 까베르네 소비뇽", 14.5, US, "캘리포니아 파소 로블레스", "Justin Vineyards & Winery", 45000, CS],
    ["브루어 클리프턴 산타 리타 힐스 피노 누아", "Brewer-Clifton Sta. Rita Hills Pinot Noir", "레드 · 피노 누아", 14, US, "캘리포니아 산타 리타 힐스", "Brewer-Clifton", 80000, PN, "pinot"],
    ["오 봉 클리마 산타 바버라 피노 누아", "Au Bon Climat Santa Barbara County Pinot Noir", "레드 · 피노 누아", 13.5, US, "캘리포니아 산타 바버라", "Au Bon Climat", 45000, PN, "pinot"],
    ["오 봉 클리마 샤르도네", "Au Bon Climat Santa Barbara County Chardonnay", "화이트 · 샤르도네", 13.5, US, "캘리포니아 산타 바버라", "Au Bon Climat", 40000, CH, "whiteCrisp"],
    ["샌드하이 피노 누아", "Sandhi Sta. Rita Hills Pinot Noir", "레드 · 피노 누아", 13, US, "캘리포니아 산타 리타 힐스", "Sandhi Wines", 70000, PN, "pinot"],
    ["도멘 드 라 코트 블룸스 필드 피노 누아", "Domaine de la Côte Bloom's Field Pinot Noir", "레드 · 피노 누아", 13, US, "캘리포니아 산타 리타 힐스", "Domaine de la Côte", 150000, PN, "pinot"],
    ["플라워스 소노마 코스트 피노 누아", "Flowers Sonoma Coast Pinot Noir", "레드 · 피노 누아", 13.5, US, "캘리포니아 소노마 코스트", "Flowers Vineyards", 80000, PN, "pinot"],
    ["마티아송 화이트", "Matthiasson White Wine", "화이트 · 블렌드", 12.5, US, "캘리포니아 나파 밸리", "Matthiasson", 70000, "Ribolla Gialla/Sauvignon Blanc/Sémillon", "whiteCrisp"],
    ["코리슨 까베르네 소비뇽", "Corison Napa Valley Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 13.8, US, "캘리포니아 나파 밸리", "Corison Winery", 180000, CS],
    ["채펠렛 프리처드 힐 까베르네 소비뇽", "Chappellet Pritchard Hill Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14.9, US, "캘리포니아 나파 밸리 프리처드 힐", "Chappellet", 300000, CS],
    ["채펠렛 시그니처 까베르네 소비뇽", "Chappellet Signature Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14.8, US, "캘리포니아 나파 밸리", "Chappellet", 100000, CS],
    ["프리마크 애비 까베르네 소비뇽", "Freemark Abbey Napa Valley Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14.5, US, "캘리포니아 나파 밸리", "Freemark Abbey", 70000, CS],
    ["치미 록 스태그스 립 까베르네 소비뇽", "Chimney Rock Stags Leap District Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14.5, US, "캘리포니아 나파 밸리 스태그스 립", "Chimney Rock", 120000, CS],
    ["스태그스 립 와이너리 까베르네 소비뇽", "Stags' Leap Winery Napa Valley Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14.5, US, "캘리포니아 나파 밸리", "Stags' Leap Winery", 70000, CS],
    ["그르기치 힐스 샤르도네", "Grgich Hills Estate Chardonnay", "화이트 · 샤르도네", 14, US, "캘리포니아 나파 밸리", "Grgich Hills Estate", 80000, CH, "whiteCrisp"],
    ["샤토 몬텔레나 샤르도네", "Chateau Montelena Napa Valley Chardonnay", "화이트 · 샤르도네", 13.5, US, "캘리포니아 나파 밸리", "Chateau Montelena", 90000, CH, "whiteCrisp"],
    ["샤토 몬텔레나 에스테이트 까베르네 소비뇽", "Chateau Montelena Estate Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14, US, "캘리포니아 나파 밸리 캘리스토가", "Chateau Montelena", 250000, CS],
    ["니켈 앤 니켈 존 C 설리번 까베르네 소비뇽", "Nickel & Nickel John C. Sullenger Vineyard Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14.5, US, "캘리포니아 나파 밸리 오크빌", "Nickel & Nickel", 200000, CS],
    ["트레페선 오크 놀 까베르네 소비뇽", "Trefethen Oak Knoll Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14.2, US, "캘리포니아 나파 밸리 오크 놀", "Trefethen Family Vineyards", 80000, CS],
    ["슈래머스버그 블랑 드 블랑", "Schramsberg Blanc de Blancs", "스파클링 · 캘리포니아", 12.5, US, "캘리포니아 노스 코스트", "Schramsberg Vineyards", 60000, CH, "bubbly"],
    ["로더러 에스테이트 브뤼", "Roederer Estate Brut", "스파클링 · 캘리포니아", 12, US, "캘리포니아 앤더슨 밸리", "Roederer Estate", 45000, "Chardonnay/Pinot Noir", "bubbly"],
    ["도멘 카르네로스 르 레브", "Domaine Carneros Le Rêve Blanc de Blancs", "스파클링 · 캘리포니아", 12, US, "캘리포니아 카르네로스", "Domaine Carneros (Taittinger)", 120000, CH, "bubbly"],
    ["토르브렉 런릭", "Torbreck RunRig", "레드 · 시라즈", 15, AU, "바로사 밸리", "Torbreck Vintners", 300000, "Shiraz/Viognier"],
    ["토르브렉 우드커터스 시라즈", "Torbreck Woodcutter's Shiraz", "레드 · 시라즈", 15, AU, "바로사 밸리", "Torbreck Vintners", 45000, SH],
    ["헨쉬키 마운트 에덜스톤", "Henschke Mount Edelstone Shiraz", "레드 · 시라즈", 14.5, AU, "이든 밸리", "Henschke", 250000, SH],
    ["헨쉬키 줄리어스 리슬링", "Henschke Julius Eden Valley Riesling", "화이트 · 리슬링", 12, AU, "이든 밸리", "Henschke", 50000, RI, "whiteCrisp"],
    ["로크포드 바스킷 프레스 시라즈", "Rockford Basket Press Shiraz", "레드 · 시라즈", 14.5, AU, "바로사 밸리", "Rockford Wines", 150000, SH],
    ["그리녹 크릭 세븐 에이커 시라즈", "Greenock Creek Seven Acre Shiraz", "레드 · 시라즈", 15, AU, "바로사 밸리", "Greenock Creek Wines", 150000, SH],
    ["킬리카눈 오러클 시라즈", "Kilikanoon Oracle Shiraz", "레드 · 시라즈", 14.5, AU, "클레어 밸리", "Kilikanoon Wines", 100000, SH],
    ["존 듀발 엔티티 시라즈", "John Duval Entity Shiraz", "레드 · 시라즈", 14.5, AU, "바로사 밸리", "John Duval Wines", 80000, SH],
    ["글레처 비숍 시라즈", "Glaetzer Bishop Shiraz", "레드 · 시라즈", 14.5, AU, "바로사 밸리", "Glaetzer Wines", 70000, SH],
    ["찰스 멜턴 나인 팝스", "Charles Melton Nine Popes", "레드 · GSM", 14.5, AU, "바로사 밸리", "Charles Melton Wines", 90000, "Grenache/Shiraz/Mourvèdre"],
    ["얄룸바 더 시그니처", "Yalumba The Signature Cabernet Shiraz", "레드 · 블렌드", 14, AU, "바로사", "Yalumba", 90000, "Cabernet Sauvignon/Shiraz"],
    ["얄룸바 Y 시리즈 비오니에", "Yalumba Y Series Viognier", "화이트 · 비오니에", 13.5, AU, "사우스 오스트레일리아", "Yalumba", 20000, "Viognier", "whiteCrisp"],
    ["피터 레만 스톤웰 시라즈", "Peter Lehmann Stonewell Shiraz", "레드 · 시라즈", 14.5, AU, "바로사 밸리", "Peter Lehmann Wines", 120000, SH],
    ["세인트 할렛 올드 블록 시라즈", "St Hallett Old Block Shiraz", "레드 · 시라즈", 14.5, AU, "바로사", "St Hallett", 100000, SH],
    ["콜드스트림 힐스 리저브 피노 누아", "Coldstream Hills Reserve Pinot Noir", "레드 · 피노 누아", 13.5, AU, "야라 밸리", "Coldstream Hills", 70000, PN, "pinot"],
    ["바스 필립 리저브 피노 누아", "Bass Phillip Reserve Pinot Noir", "레드 · 피노 누아", 13, AU, "깁스랜드", "Bass Phillip", 300000, PN, "pinot"],
    ["바이 파 소르시에르 피노 누아", "By Farr Sangreal Pinot Noir", "레드 · 피노 누아", 13.5, AU, "질롱", "By Farr", 150000, PN, "pinot"],
    ["클로나킬라 시라즈 비오니에", "Clonakilla Shiraz Viognier", "레드 · 시라즈", 13.5, AU, "캔버라 디스트릭트", "Clonakilla", 150000, "Shiraz/Viognier"],
    ["브로큰우드 그레이브야드 시라즈", "Brokenwood Graveyard Vineyard Shiraz", "레드 · 시라즈", 13.5, AU, "헌터 밸리", "Brokenwood", 200000, SH],
    ["데블스 레어 샤르도네", "Devil's Lair Margaret River Chardonnay", "화이트 · 샤르도네", 13, AU, "마거릿 리버", "Devil's Lair", 60000, CH, "whiteCrisp"],
    ["케이프 멘텔 까베르네 소비뇽", "Cape Mentelle Cabernet Sauvignon", "레드 · 까베르네 소비뇽", 14, AU, "마거릿 리버", "Cape Mentelle", 80000, CS],
    ["세레신 에스테이트 소비뇽 블랑", "Seresin Estate Sauvignon Blanc", "화이트 · 소비뇽 블랑", 13, NZ, "말보로", "Seresin Estate", 45000, SB, "whiteCrisp"],
    ["테 파 소비뇽 블랑", "Te Pā Sauvignon Blanc", "화이트 · 소비뇽 블랑", 13, NZ, "말보로", "Te Pā Wines", 30000, SB, "whiteCrisp"],
    ["마운트 디피컬티 배녹번 피노 누아", "Mt. Difficulty Bannockburn Pinot Noir", "레드 · 피노 누아", 14, NZ, "센트럴 오타고", "Mt. Difficulty Wines", 70000, PN, "pinot"],
    ["프롬 클레이빈 빈야드 피노 누아", "Fromm Clayvin Vineyard Pinot Noir", "레드 · 피노 누아", 13.5, NZ, "말보로", "Fromm Winery", 120000, PN, "pinot"],
    ["비냐 VIK", "Viña VIK", "레드 · 보르도 블렌드", 14.5, CL, "카차포알 밸리", "Viña VIK", 200000, "Cabernet Sauvignon/Carmenère/Cabernet Franc"],
    ["몬테스 알파 M", "Montes Alpha M", "레드 · 보르도 블렌드", 14.5, CL, "콜차과 밸리", "Viña Montes", 150000, BDX],
    ["데 마르티노 비에하스 티나하스 신소", "De Martino Viejas Tinajas Cinsault", "레드 · 암포라", 13, CL, "이타타", "De Martino", 50000, "Cinsault"],
    ["카사스 델 보스케 그란 레세르바 시라", "Casas del Bosque Gran Reserva Syrah", "레드 · 시라", 14, CL, "카사블랑카 밸리", "Casas del Bosque", 30000, SY],
    ["에밀리아나 코얌", "Emiliana Coyam", "레드 · 블렌드", 14.5, CL, "콜차과 밸리", "Emiliana Organic Vineyards", 50000, "Syrah/Carmenère/Cabernet Sauvignon/Merlot"],
    ["에밀리아나 G", "Emiliana Gê", "레드 · 블렌드", 14.5, CL, "콜차과 밸리", "Emiliana Organic Vineyards", 120000, "Syrah/Carmenère/Cabernet Sauvignon"],
    ["마테틱 EQ 시라", "Matetic EQ Syrah", "레드 · 시라", 14, CL, "산 안토니오 밸리", "Matetic Vineyards", 50000, SY],
    ["비냐 레이다 싱글 빈야드 가루마 소비뇽 블랑", "Viña Leyda Single Vineyard Garuma Sauvignon Blanc", "화이트 · 소비뇽 블랑", 13, CL, "레이다 밸리", "Viña Leyda", 30000, SB, "whiteCrisp"],
    ["노에미아 A 리사", "Bodega Noemía A Lisa", "레드 · 말벡", 14, AR, "파타고니아 리오 네그로", "Bodega Noemía", 50000, MA],
    ["보데가 차크라 바르다 피노 누아", "Bodega Chacra Barda Pinot Noir", "레드 · 피노 누아", 13, AR, "파타고니아 리오 네그로", "Bodega Chacra", 70000, PN, "pinot"],
    ["엘 에스테코 올드 바인 토론테스", "El Esteco Old Vines Torrontés", "화이트 · 토론테스", 13.5, AR, "살타 카파야테", "El Esteco", 35000, "Torrontés", "whiteCrisp"],
    ["살렌테인 누미나 말벡", "Salentein Numina Malbec", "레드 · 말벡", 14, AR, "멘도사 우코 밸리", "Bodegas Salentein", 45000, MA],
    ["도냐 파울라 에스테이트 말벡", "Doña Paula Estate Malbec", "레드 · 말벡", 14, AR, "멘도사", "Doña Paula", 25000, MA],
    ["알토스 라스 오르미가스 테루아르 말벡", "Altos Las Hormigas Terroir Malbec", "레드 · 말벡", 14, AR, "멘도사 우코 밸리", "Altos Las Hormigas", 40000, MA],
    ["루카 말벡", "Luca Malbec", "레드 · 말벡", 14, AR, "멘도사 우코 밸리", "Luca Wines (Laura Catena)", 60000, MA],
    ["루스텐버그 존 X 메리먼", "Rustenberg John X Merriman", "레드 · 보르도 블렌드", 14.5, ZA, "스텔렌보스", "Rustenberg", 45000, BDX],
    ["보셴달 1685 샤르도네", "Boschendal 1685 Chardonnay", "화이트 · 샤르도네", 13.5, ZA, "프란슈후크", "Boschendal", 30000, CH, "whiteCrisp"],
    ["디메르스달 소비뇽 블랑", "Diemersdal Sauvignon Blanc", "화이트 · 소비뇽 블랑", 13, ZA, "더반빌", "Diemersdal", 25000, SB, "whiteCrisp"],
    ["드 트라포드 슈냉 블랑", "De Trafford Chenin Blanc", "화이트 · 슈냉 블랑", 14, ZA, "스텔렌보스", "De Trafford Wines", 50000, CB, "whiteCrisp"],
    ["스톰 리지 피노 누아", "Storm Ridge Pinot Noir", "레드 · 피노 누아", 13.5, ZA, "헤멜 엔 아르데", "Storm Wines", 70000, PN, "pinot"],
  ]);
  rows("wine", "italian", [
    ["로베르토 보에르치오 바롤로 라 세라", "Roberto Voerzio Barolo La Serra", "레드 · 바롤로", 14.5, I, "피에몬테 바롤로 라모라", "Roberto Voerzio", 500000, NEB],
    ["G.D. 바이라 바롤로 브리코 델레 비올레", "G.D. Vajra Barolo Bricco delle Viole", "레드 · 바롤로", 14.5, I, "피에몬테 바롤로", "G.D. Vajra", 150000, NEB],
    ["G.D. 바이라 랑게 리슬링", "G.D. Vajra Langhe Riesling", "화이트 · 리슬링", 12.5, I, "피에몬테 랑게", "G.D. Vajra", 50000, RI, "whiteCrisp"],
    ["카발로토 바롤로 브리코 보스키스", "Cavallotto Barolo Bricco Boschis", "레드 · 바롤로", 14.5, I, "피에몬테 바롤로", "Cavallotto", 120000, NEB],
    ["엘리오 그라소 바롤로 지네스트라 카사 마테", "Elio Grasso Barolo Ginestra Casa Matè", "레드 · 바롤로", 14.5, I, "피에몬테 바롤로", "Elio Grasso", 130000, NEB],
    ["포데리 루이지 에이나우디 바롤로 칸누비", "Poderi Luigi Einaudi Barolo Cannubi", "레드 · 바롤로", 14.5, I, "피에몬테 바롤로", "Poderi Luigi Einaudi", 150000, NEB],
    ["알도 콘테르노 바르베라 달바 콘카 트레 필레", "Aldo Conterno Barbera d'Alba Conca Tre Pile", "레드 · 바르베라 달바", 14.5, I, "피에몬테 바롤로", "Poderi Aldo Conterno", 80000, BAR],
    ["아르페페 사셀라 로체 로세 리제르바", "Ar.Pe.Pe. Sassella Rocce Rosse Riserva", "레드 · 발텔리나 수페리오레", 13.5, I, "롬바르디아 발텔리나", "Ar.Pe.Pe.", 120000, "Chiavennasca (Nebbiolo)"],
    ["니노 네그리 스푸르사트 친퀘 스텔레", "Nino Negri Sfursat 5 Stelle", "레드 · 스포르차토 디 발텔리나", 15.5, I, "롬바르디아 발텔리나", "Nino Negri", 120000, "Chiavennasca (Nebbiolo)"],
    ["오텔라 루가나 레 크레테", "Ottella Lugana Le Creete", "화이트 · 루가나", 13, I, "롬바르디아/베네토 루가나", "Ottella", 40000, "Turbiana", "whiteCrisp"],
    ["카 데이 프라티 루가나 브롤레티노", "Ca' dei Frati Lugana Brolettino", "화이트 · 루가나", 13.5, I, "롬바르디아 루가나", "Ca' dei Frati", 50000, "Turbiana", "whiteCrisp"],
    ["레 비녜 디 차모 프리울라노 비녜 친콴탄니", "Le Vigne di Zamò Friulano Vigne Cinquantanni", "화이트 · 프리울라노", 13.5, I, "프리울리 콜리 오리엔탈리", "Le Vigne di Zamò", 60000, "Friulano", "whiteCrisp"],
    ["비에 디 로만스 데시미스 피노 그리조", "Vie di Romans Dessimis Pinot Grigio", "화이트 · 피노 그리조", 14, I, "프리울리 이손초", "Vie di Romans", 70000, "Pinot Grigio", "whiteCrisp"],
    ["스키오페토 리볼라 잘라", "Schiopetto Ribolla Gialla", "화이트 · 리볼라 잘라", 13, I, "프리울리 콜리오", "Schiopetto", 50000, "Ribolla Gialla", "whiteCrisp"],
    ["칸티나 트라민 누스바우머 게뷔르츠트라미너", "Cantina Tramin Nussbaumer Gewürztraminer", "화이트 · 게뷔르츠트라미너", 14.5, I, "알토 아디제", "Cantina Tramin", 70000, "Gewürztraminer", "whiteCrisp"],
    ["엘레나 발치 게뷔르츠트라미너 카스텔라츠", "Elena Walch Gewürztraminer Kastelaz", "화이트 · 게뷔르츠트라미너", 14.5, I, "알토 아디제", "Elena Walch", 70000, "Gewürztraminer", "whiteCrisp"],
    ["칸티나 산 미켈레 아피아노 상크트 발렌틴 소비뇽", "St. Michael-Eppan Sanct Valentin Sauvignon", "화이트 · 소비뇽", 14, I, "알토 아디제", "Cantina St. Michael-Eppan", 70000, SB, "whiteCrisp"],
    ["페라리 줄리오 페라리 리제르바 델 폰다토레", "Ferrari Giulio Ferrari Riserva del Fondatore", "스파클링 · 트렌토 DOC", 12.5, I, "트렌티노", "Ferrari Trento", 250000, CH, "bubbly"],
    ["페라리 막시뭄 브뤼", "Ferrari Maximum Brut", "스파클링 · 트렌토 DOC", 12.5, I, "트렌티노", "Ferrari Trento", 50000, CH, "bubbly"],
    ["엠미디오 페페 몬테풀차노 다브루초", "Emidio Pepe Montepulciano d'Abruzzo", "레드 · 몬테풀차노 다브루초", 13, I, "아브루초", "Emidio Pepe", 200000, "Montepulciano"],
    ["벤난티 에트나 비앙코 수페리오레 피에트라 마리나", "Benanti Pietra Marina Etna Bianco Superiore", "화이트 · 에트나 비앙코", 12.5, I, "시칠리아 에트나", "Benanti", 80000, "Carricante", "whiteCrisp"],
    ["프랭크 코넬리센 수수카루", "Frank Cornelissen Susucaru Rosso", "레드 · 시칠리아 내추럴", 13, I, "시칠리아 에트나", "Frank Cornelissen", 60000, "Nerello Mascalese 외"],
    ["피리아토 하르모니움 네로 다볼라", "Firriato Harmonium Nero d'Avola", "레드 · 네로 다볼라", 14.5, I, "시칠리아", "Firriato", 70000, "Nero d'Avola"],
    ["카페차나 빌라 디 카페차나 카르미냐노", "Capezzana Villa di Capezzana Carmignano", "레드 · 카르미냐노", 14, I, "토스카나 카르미냐노", "Tenuta di Capezzana", 60000, "Sangiovese/Cabernet Sauvignon"],
  ]);
  rows("wine", "spanish", [
    ["보데가스 로다 로다 I 레세르바", "Bodegas Roda Roda I Reserva", "레드 · 리오하 레세르바", 14, E, "리오하", "Bodegas Roda", 100000, TEM],
    ["보데가스 로다 시르시온", "Bodegas Roda Cirsion", "레드 · 리오하", 14.5, E, "리오하", "Bodegas Roda", 400000, TEM],
    ["텔모 로드리게스 LZ 리오하", "Telmo Rodríguez LZ Rioja", "레드 · 리오하", 14, E, "리오하", "Compañía de Vinos Telmo Rodríguez", 30000, TEM],
    ["텔모 로드리게스 몰리노 레알", "Telmo Rodríguez MR Molino Real Mountain Wine", "스위트 · 말라가", 13, E, "안달루시아 말라가", "Compañía de Vinos Telmo Rodríguez", 50000, "Moscatel", "sweet"],
    ["에르마노스 사스트레 레히나 비데스", "Hermanos Sastre Regina Vides", "레드 · 리베라 델 두에로", 14.5, E, "카스티야 이 레온 리베라 델 두에로", "Bodegas Hermanos Sastre", 200000, "Tinto Fino"],
    ["아알토 PS", "Aalto PS", "레드 · 리베라 델 두에로", 14.5, E, "카스티야 이 레온 리베라 델 두에로", "Bodegas Aalto", 200000, "Tinto Fino"],
    ["호세 파리엔테 베르데호", "José Pariente Verdejo", "화이트 · 루에다", 13, E, "카스티야 이 레온 루에다", "Bodegas José Pariente", 30000, "Verdejo", "whiteCrisp"],
    ["엔비나테 타가난 틴토", "Envínate Táganan Tinto", "레드 · 카나리아 제도", 12, E, "카나리아 테네리페", "Envínate", 70000, "Listán Negro 외"],
    ["수에르테스 델 마르케스 라 솔레아", "Suertes del Marqués La Solana", "레드 · 카나리아 제도", 13, E, "카나리아 테네리페", "Suertes del Marqués", 70000, "Listán Negro"],
    ["보데가 엘 그리포 말바시아 볼카니카 세코", "El Grifo Malvasía Volcánica Seco", "화이트 · 란사로테", 13, E, "카나리아 란사로테", "Bodegas El Grifo", 40000, "Malvasía Volcánica", "whiteCrisp"],
    ["보데가스 카스타뇨 솔라네라", "Castaño Solanera Viñas Viejas", "레드 · 예클라", 14.5, E, "무르시아 예클라", "Bodegas Castaño", 25000, "Monastrell/Cabernet Sauvignon/Garnacha Tintorera"],
    ["엘 니도 클리오", "Bodegas El Nido Clio", "레드 · 후미야", 15.5, E, "무르시아 후미야", "Bodegas El Nido", 90000, "Monastrell/Cabernet Sauvignon"],
    ["메스트레스 비솔 브뤼 나투레", "Mestres Visol Brut Nature Gran Reserva", "스파클링 · 카바", 12, E, "카탈루냐 페네데스", "Mestres", 60000, "Macabeo/Xarel·lo/Parellada", "bubbly"],
    ["바르바디요 솔레아르 만사니야", "Barbadillo Solear Manzanilla", "주정강화 · 만사니야 셰리", 15, E, "안달루시아 산루카르 데 바라메다", "Bodegas Barbadillo", 20000, "Palomino", "whiteCrisp"],
    ["이달고 라 히타나 만사니야", "Hidalgo La Gitana Manzanilla", "주정강화 · 만사니야 셰리", 15, E, "안달루시아 산루카르 데 바라메다", "Bodegas Hidalgo-La Gitana", 20000, "Palomino", "whiteCrisp"],
    ["발데스피노 이노센테 피노", "Valdespino Fino Inocente", "주정강화 · 피노 셰리", 15, E, "안달루시아 헤레스", "Bodegas Valdespino", 35000, "Palomino", "whiteCrisp"],
    ["에키포 나바소스 라 보타 데 만사니야", "Equipo Navazos La Bota de Manzanilla", "주정강화 · 만사니야 셰리", 15, E, "안달루시아 산루카르 데 바라메다", "Equipo Navazos", 70000, "Palomino", "whiteCrisp"],
  ]);

  rows("wine", "redFull", [
    ["샤토 드 보카스텔 쿠드레 드 보카스텔 코트 뒤 론", "Coudoulet de Beaucastel Côtes du Rhône Rouge", "레드 · 코트 뒤 론", 14, F, "론", "Famille Perrin", 50000, GSM],
    ["페랭 리저브 코트 뒤 론 루주", "Perrin Réserve Côtes du Rhône Rouge", "레드 · 코트 뒤 론", 14, F, "론", "Famille Perrin", 25000, GSM],
    ["M. 샤푸티에 벨르뤼슈 코트 뒤 론", "M. Chapoutier Belleruche Côtes du Rhône Rouge", "레드 · 코트 뒤 론", 14, F, "론", "M. Chapoutier", 25000, "Grenache/Syrah"],
    ["M. 샤푸티에 라 베르나르딘 샤토뇌프 뒤 파프", "M. Chapoutier La Bernardine Châteauneuf-du-Pape", "레드 · 샤토뇌프 뒤 파프", 14.5, F, "론 샤토뇌프 뒤 파프", "M. Chapoutier", 70000, GR],
    ["폴 자불레 에네 파랄렐 45 루주", "Paul Jaboulet Aîné Parallèle 45 Rouge", "레드 · 코트 뒤 론", 13.5, F, "론", "Paul Jaboulet Aîné", 25000, "Grenache/Syrah"],
    ["폴 자불레 에네 에르미타주 라 샤펠", "Paul Jaboulet Aîné Hermitage La Chapelle", "레드 · 에르미타주", 14, F, "론 에르미타주", "Paul Jaboulet Aîné", 350000, SY],
    ["이 기갈 코트 뒤 론 블랑", "E. Guigal Côtes du Rhône Blanc", "화이트 · 코트 뒤 론", 13.5, F, "론", "E. Guigal", 30000, "Viognier/Roussanne/Marsanne", "whiteCrisp"],
    ["이 기갈 크로즈 에르미타주 루주", "E. Guigal Crozes-Hermitage Rouge", "레드 · 크로즈 에르미타주", 13, F, "론 크로즈 에르미타주", "E. Guigal", 45000, SY],
    ["이 기갈 지공다스", "E. Guigal Gigondas", "레드 · 지공다스", 14.5, F, "론 지공다스", "E. Guigal", 55000, "Grenache/Syrah/Mourvèdre"],
    ["이 기갈 타벨 로제", "E. Guigal Tavel Rosé", "로제 · 타벨", 14, F, "론 타벨", "E. Guigal", 35000, "Grenache/Cinsault", "whiteCrisp"],
    ["루이 자도 부르고뉴 쿠방 데 자코뱅 루주", "Louis Jadot Bourgogne Couvent des Jacobins Rouge", "레드 · 부르고뉴", 12.5, F, "부르고뉴", "Maison Louis Jadot", 35000, PN, "pinot"],
    ["루이 자도 부르고뉴 쿠방 데 자코뱅 블랑", "Louis Jadot Bourgogne Couvent des Jacobins Blanc", "화이트 · 부르고뉴", 12.5, F, "부르고뉴", "Maison Louis Jadot", 35000, CH, "whiteCrisp"],
    ["루이 자도 샤블리", "Louis Jadot Chablis", "화이트 · 샤블리", 12.5, F, "부르고뉴 샤블리", "Maison Louis Jadot", 40000, CH, "whiteCrisp"],
    ["루이 자도 쥐브레 샹베르탱", "Louis Jadot Gevrey-Chambertin", "레드 · 빌라주", 13, F, "부르고뉴 쥐브레 샹베르탱", "Maison Louis Jadot", 90000, PN, "pinot"],
    ["조셉 드루앵 라포레 부르고뉴 피노 누아", "Joseph Drouhin Laforêt Bourgogne Pinot Noir", "레드 · 부르고뉴", 12.5, F, "부르고뉴", "Maison Joseph Drouhin", 30000, PN, "pinot"],
    ["조셉 드루앵 본 클로 데 무슈", "Joseph Drouhin Beaune 1er Cru Clos des Mouches Rouge", "레드 · 본 1er Cru", 13, F, "부르고뉴 본", "Maison Joseph Drouhin", 150000, PN, "pinot"],
    ["조셉 드루앵 본 클로 데 무슈 블랑", "Joseph Drouhin Beaune 1er Cru Clos des Mouches Blanc", "화이트 · 본 1er Cru", 13.5, F, "부르고뉴 본", "Maison Joseph Drouhin", 180000, CH, "whiteCrisp"],
    ["부샤르 페르 에 피스 본 그레브 비뉴 드 랑팡 제쥐", "Bouchard Père & Fils Beaune Grèves Vigne de l'Enfant Jésus", "레드 · 본 1er Cru", 13, F, "부르고뉴 본", "Bouchard Père & Fils", 150000, PN, "pinot"],
    ["페블레 본 1er 크뤼 클로 드 레퀴", "Faiveley Beaune 1er Cru Clos de l'Écu", "레드 · 본 1er Cru", 13, F, "부르고뉴 본", "Domaine Faiveley", 100000, PN, "pinot"],
    ["페블레 메르퀴레 클로 데 미글랑", "Faiveley Mercurey Clos des Myglands", "레드 · 메르퀴레 1er Cru", 13, F, "부르고뉴 코트 샬로네즈", "Domaine Faiveley", 60000, PN, "pinot"],
    ["도멘 드 빌렌 부즈롱", "Domaine de Villaine Bouzeron", "화이트 · 부즈롱", 12.5, F, "부르고뉴 코트 샬로네즈", "Domaine de Villaine", 60000, "Aligoté", "whiteCrisp"],
    ["샤토 퓌세 푸이 퓌세 테트 드 퀴베", "Château-Fuissé Pouilly-Fuissé Tête de Cru", "화이트 · 푸이 퓌세", 13.5, F, "부르고뉴 마코네", "Château-Fuissé", 70000, CH, "whiteCrisp"],
    ["윌리엄 페브르 샤블리 그랑 크뤼 부그로", "William Fèvre Chablis Grand Cru Bougros", "화이트 · 샤블리 그랑 크뤼", 13, F, "부르고뉴 샤블리", "Domaine William Fèvre", 150000, CH, "whiteCrisp"],
    ["도멘 라로슈 샤블리 1er 크뤼 레 보드베", "Domaine Laroche Chablis 1er Cru Les Vaudevey", "화이트 · 샤블리 1er Cru", 12.5, F, "부르고뉴 샤블리", "Domaine Laroche", 70000, CH, "whiteCrisp"],
    ["장 마르크 브로카르 샤블리 생 클레르", "Jean-Marc Brocard Chablis Domaine Sainte Claire", "화이트 · 샤블리", 12.5, F, "부르고뉴 샤블리", "Domaine Jean-Marc Brocard", 35000, CH, "whiteCrisp"],
    ["위겔 리슬링 클라시크", "Hugel Riesling Classic", "화이트 · 리슬링", 12.5, F, "알자스", "Famille Hugel", 35000, RI, "whiteCrisp"],
    ["위겔 게뷔르츠트라미너 그로시 라위", "Hugel Gewurztraminer Grossi Laüe", "화이트 · 게뷔르츠트라미너", 14, F, "알자스", "Famille Hugel", 120000, "Gewürztraminer", "whiteCrisp"],
    ["알베르 만 리슬링 슐로스베르크", "Albert Mann Riesling Grand Cru Schlossberg", "화이트 · 리슬링", 13, F, "알자스", "Domaine Albert Mann", 80000, RI, "whiteCrisp"],
    ["도프 앤 이리옹 크레망 달자스", "Dopff & Irion Crémant d'Alsace Brut", "스파클링 · 크레망 달자스", 12, F, "알자스", "Dopff & Irion", 25000, "Pinot Blanc/Auxerrois", "bubbly"],
    ["알퐁스 멜로 상세르 라 무시에르", "Alphonse Mellot Sancerre La Moussière Blanc", "화이트 · 상세르", 13, F, "루아르 상세르", "Domaine Alphonse Mellot", 60000, SB, "whiteCrisp"],
    ["디디에 다그노 블랑 퓌메 드 푸이", "Didier Dagueneau Blanc Fumé de Pouilly", "화이트 · 푸이 퓌메", 13, F, "루아르 푸이", "Domaine Didier Dagueneau", 180000, SB, "whiteCrisp"],
    ["도멘 샹팔루 부브레", "Domaine Champalou Vouvray", "화이트 · 부브레", 12.5, F, "루아르 부브레", "Domaine Champalou", 40000, CB, "whiteCrisp"],
  ]);
  rows("wine", "redMed", [
    ["마르셀 라피에르 모르공", "Marcel Lapierre Morgon", "레드 · 보졸레 크뤼", 13, F, "보졸레 모르공", "Domaine Marcel Lapierre", 60000, "Gamay"],
    ["기 브르통 모르공 비에유 비뉴", "Guy Breton Morgon Vieilles Vignes", "레드 · 보졸레 크뤼", 13, F, "보졸레 모르공", "Domaine Guy Breton", 60000, "Gamay"],
    ["장 폴 테브네 모르공 비에유 비뉴", "Jean-Paul Thévenet Morgon Vieilles Vignes", "레드 · 보졸레 크뤼", 13, F, "보졸레 모르공", "Domaine Jean-Paul Thévenet", 60000, "Gamay"],
    ["샤토 티뱅 코트 드 브루이", "Château Thivin Côte de Brouilly", "레드 · 보졸레 크뤼", 13, F, "보졸레 코트 드 브루이", "Château Thivin", 45000, "Gamay"],
    ["루이 자도 물랭 아 방 샤토 데 자크 클로 드 로셰그레", "Château des Jacques Moulin-à-Vent Clos de Rochegrès", "레드 · 보졸레 크뤼", 13.5, F, "보졸레 물랭 아 방", "Louis Jadot", 70000, "Gamay"],
    ["도멘 시냐르 플뢰리 레 모리에", "Domaine Chignard Fleurie Les Moriers", "레드 · 보졸레 크뤼", 13, F, "보졸레 플뢰리", "Domaine Chignard", 45000, "Gamay"],
    ["필리프 알리에 시농 비에유 비뉴", "Philippe Alliet Chinon Vieilles Vignes", "레드 · 시농", 13, F, "루아르 시농", "Domaine Philippe Alliet", 60000, CF],
    ["티에리 제르맹 소뮈르 샹피니 로슈 뇌브", "Thierry Germain Saumur-Champigny Domaine des Roches Neuves", "레드 · 소뮈르 샹피니", 13, F, "루아르 소뮈르 샹피니", "Domaine des Roches Neuves", 45000, CF],
  ]);

  /* ═════════ 사케 ═════════ */
  // ── 도호쿠
  S("아오모리현", "西田酒造店", "덴슈", "Denshu", "田酒", [
    ["도쿠베츠 준마이 야마하이", "Tokubetsu Junmai Yamahai", "特別純米 山廃", "야마하이 토쿠베츠 준마이", 16, 70000, "하나후부키", "j"],
    ["준마이 긴죠 하나오모이", "Junmai Ginjo Hanaomoi", "純米吟醸 華想い", JG, 16, 90000, "하나오모이", "g"],
    ["준마이 긴죠 시로", "Junmai Ginjo Shiro", "純米吟醸 白", JG, 16, 90000, "하나후부키", "g"],
    ["준마이 다이긴죠 반슈 야마다니시키", "Junmai Daiginjo Banshu Yamadanishiki", "純米大吟醸 播州山田錦", JD, 16, 150000, YN, "g"],
  ]);
  S("아오모리현", "八戸酒造", "무츠 오토코야마", "Mutsu Otokoyama", "陸奥男山", [
    ["초카라 준마이", "Chokara Junmai", "超辛純米", "준마이 (초가라쿠치)", 15, 35000, "마시로", "j"],
    ["클래식", "Classic", "クラシック", "준마이", 15, 35000, "아오모리산 쌀", "j"],
  ]);
  S("아오모리현", "鳩正宗", "핫토마사무네", "Hatomasamune", "鳩正宗", [
    ["준마이 긴죠 하나후부키", "Junmai Ginjo Hanafubuki", "純米吟醸 華吹雪", JG, 15, 40000, "하나후부키", "g"],
    ["도와다코 준마이", "Towadako Junmai", "十和田湖 純米", JM, 15, 30000, "하나후부키", "j"],
  ]);
  S("아오모리현", "桃川", "모모카와", "Momokawa", "桃川", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 35000, "하나후부키", "g"],
    ["스기다마", "Sugidama Junmai", "杉玉 純米", JM, 15, 30000, "마시로", "j"],
  ]);
  S("아오모리현", "西田酒造店", "기쿠이즈미", "Kikuizumi", "喜久泉", [
    ["긴죠", "Ginjo", "吟醸", GJ, 15, 40000, "하나후부키", "g"],
  ]);
  S("이와테현", "南部美人", "난부비진", "Nanbu Bijin", "南部美人", [
    ["준마이 긴죠 긴오토메", "Junmai Ginjo Gin Otome", "純米吟醸 吟乙女", JG, 15, 50000, "긴오토메", "g"],
    ["준마이 다이긴죠 야마다니시키", "Junmai Daiginjo Yamadanishiki", "純米大吟醸 山田錦", JD, 16, 100000, YN, "g"],
    ["아와 사케 스파클링", "Awa Sake Sparkling", "あわさけ スパークリング", SP, 13, 60000, "긴긴가", "n"],
  ]);
  S("이와테현", "酔仙酒造", "스이센", "Suisen", "酔仙", [
    ["도쿠베츠 준마이", "Tokubetsu Junmai", "特別純米", TJ, 15, 30000, "긴오토메", "j"],
    ["다이긴죠", "Daiginjo", "大吟醸", DG, 16, 70000, YN, "g"],
  ]);
  S("이와테현", "菊の司酒造", "기쿠노쓰카사", "Kikunotsukasa", "菊の司", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, "긴긴가", "g"],
    ["준마이", "Junmai", "純米", JM, 15, 30000, "긴긴가", "j"],
  ]);
  S("이와테현", "わしの尾", "와시노오", "Washinoo", "鷲の尾", [
    ["준마이 긴죠 긴긴가", "Junmai Ginjo Gin Ginga", "純米吟醸 吟ぎんが", JG, 15, 40000, "긴긴가", "g"],
    ["다이긴죠", "Daiginjo", "大吟醸", DG, 16, 70000, YN, "g"],
  ]);
  S("이와테현", "浜千鳥", "하마치도리", "Hamachidori", "浜千鳥", [
    ["준마이 긴죠 긴오토메", "Junmai Ginjo Gin Otome", "純米吟醸 吟乙女", JG, 15, 40000, "긴오토메", "g"],
    ["준마이 다이긴죠 유이노카", "Junmai Daiginjo Yui no Ka", "純米大吟醸 結の香", JD, 16, 80000, "유이노카", "g"],
  ]);
  S("미야기현", "新澤醸造店", "아타고노마쓰", "Atago no Matsu", "愛宕の松", [
    ["도쿠베츠 준마이", "Tokubetsu Junmai", "特別純米", TJ, 15, 40000, "구라노하나", "j"],
    ["준마이 긴죠 히토나쓰노 코이", "Junmai Ginjo Hitonatsu no Koi", "純米吟醸 ひと夏の恋", JG, 15, 45000, "구라노하나", "g"],
  ]);
  S("미야기현", "浦霞醸造元 佐浦", "우라카스미", "Urakasumi", "浦霞", [
    ["혼죠조 가라쿠치", "Honjozo Karakuchi", "本仕込 本醸造 からくち", HJ, 15, 25000, "사사니시키", "j"],
    ["기모토 준마이", "Kimoto Junmai", "生一本 純米 生酛", KI, 15, 40000, "사사니시키", "j"],
    ["다이긴죠 야마다니시키", "Daiginjo Yamadanishiki", "大吟醸 山田錦", DG, 16, 80000, YN, "g"],
    ["준마이 긴죠 No.12", "Junmai Ginjo No.12", "純米吟醸 No.12", JG, 15, 50000, "구라노하나", "g"],
  ]);
  S("미야기현", "一ノ蔵", "이치노쿠라", "Ichinokura", "一ノ蔵", [
    ["무감사 혼죠조 아마구치", "Mukansa Honjozo Amakuchi", "無鑑査 本醸造 甘口", HJ, 15, 25000, "사사니시키", "j"],
    ["준마이 긴죠 겐", "Junmai Ginjo Gen", "純米吟醸 玄", JG, 15, 40000, "구라노하나", "g"],
    ["쇼코 준마이 다이긴죠", "Shoko Junmai Daiginjo", "笙鼓 純米大吟醸", JD, 16, 90000, "구라노하나", "g"],
    ["히메젠", "Himezen", "ひめぜん", "준마이 (저알코올·단맛)", 8, 25000, "도요니시키", "j"],
  ]);
  S("미야기현", "墨廼江酒造", "스미노에", "Suminoe", "墨廼江", [
    ["도쿠베츠 준마이 핫탄니시키", "Tokubetsu Junmai Hattannishiki", "特別純米 八反錦", TJ, 15, 40000, HN, "j"],
    ["준마이 긴죠 야마다니시키", "Junmai Ginjo Yamadanishiki", "純米吟醸 山田錦", JG, 16, 55000, YN, "g"],
    ["준마이 긴죠 구라노하나", "Junmai Ginjo Kura no Hana", "純米吟醸 蔵の華", JG, 16, 50000, "구라노하나", "g"],
  ]);
  S("미야기현", "萩野酒造", "하기노쓰루", "Hagi no Tsuru", "萩の鶴", [
    ["준마이 긴죠 메가네 센요", "Junmai Ginjo Megane Senyo", "純米吟醸 メガネ専用", JG, 16, 50000, "구라노하나", "g"],
  ]);
  S("미야기현", "平孝酒造", "히타카미", "Hitakami", "日高見", [
    ["준마이 긴죠 스케로쿠 하쓰자쿠라", "Junmai Ginjo Sukeroku Hatsuzakura", "純米吟醸 助六初桜", JG, 16, 70000, YN, "g"],
    ["준마이 다이긴죠 야마다니시키", "Junmai Daiginjo Yamadanishiki", "純米大吟醸 山田錦", JD, 16, 120000, YN, "g"],
    ["호준 가라쿠치 준마이 야스케", "Hojun Karakuchi Junmai Yasuke", "芳醇辛口純米 弥助", TJ, 16, 45000, "히토메보레", "j"],
  ]);
  S("미야기현", "大沼酒造店", "겐코니치", "Kenkonichi", "乾坤一", [
    ["도쿠베츠 준마이 가라쿠치", "Tokubetsu Junmai Karakuchi", "特別純米 辛口", TJ, 16, 45000, "사사니시키", "j"],
    ["준마이 긴죠 오마치", "Junmai Ginjo Omachi", "純米吟醸 雄町", JG, 16, 60000, OM, "g"],
  ]);
  S("미야기현", "寒梅酒造", "미야칸바이", "Miyakanbai", "宮寒梅", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 16, 50000, "미야마니시키", "g"],
    ["준마이 다이긴죠 45", "Junmai Daiginjo 45", "純米大吟醸 45%", JD, 16, 80000, "구라노하나", "g"],
  ]);
  S("미야기현", "仙台伊澤家 勝山酒造", "가쓰야마", "Katsuyama", "勝山", [
    ["준마이 긴죠 준", "Junmai Ginjo Jun", "純米吟醸 純", JG, 15, 50000, "구라노하나", "g"],
  ]);
  S("아키타현", "新政酒造", "아라마사", "Aramasa", "新政", [
    ["No.6 A-type", "No.6 A-type", "No.6 A-type", "키모토 준마이 (생주)", 13, 80000, "아키타산 쌀", "n"],
  ]);
  S("아키타현", "秋田清酒", "야마토시즈쿠", "Yamato Shizuku", "やまとしずく", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 16, 55000, "미야마니시키", "g"],
    ["준마이", "Junmai", "純米", JM, 15, 40000, "아키타산 쌀", "j"],
  ]);
  S("아키타현", "福禄寿酒造", "잇파쿠스이세이", "Ippaku Suisei", "一白水成", [
    ["준마이 긴죠 료신", "Junmai Ginjo Ryoshin", "純米吟醸 良心", JG, 16, 60000, YN, "g"],
  ]);
  S("아키타현", "栗林酒造店", "하루카스미", "Harukasumi", "春霞", [
    ["미도리 라벨", "Midori Label Junmai Ginjo", "緑ラベル 純米吟醸", JG, 16, 50000, "미사토니시키", "g"],
    ["준마이 아카 라벨", "Aka Label Junmai", "赤ラベル 純米", JM, 16, 40000, "미사토니시키", "j"],
  ]);
  S("아키타현", "齋彌酒造店", "유키노보샤", "Yuki no Bosha", "雪の茅舎", [
    ["히덴 야마하이", "Hiden Yamahai Junmai Ginjo", "秘伝山廃 純米吟醸", "야마하이 준마이 긴죠", 16, 60000, "아키타사케코마치", "j"],
    ["준마이 다이긴죠 아키타 사케코마치", "Junmai Daiginjo Akita Sakekomachi", "純米大吟醸 秋田酒こまち", JD, 16, 80000, "아키타사케코마치", "g"],
  ]);
  S("아키타현", "日の丸醸造", "만사쿠노하나", "Mansaku no Hana", "まんさくの花", [
    ["준마이 긴죠 나마즈메", "Junmai Ginjo Namazume", "純米吟醸 吟醸生詰", JG, 16, 55000, "아키타사케코마치", "g"],
    ["도쿠베츠 준마이 가라쿠치", "Tokubetsu Junmai Karakuchi", "特別純米 辛口", TJ, 16, 40000, "아키타산 쌀", "j"],
  ]);
  S("아키타현", "両関酒造", "료제키", "Ryozeki", "両関", [
    ["하나무라 준마이 긴죠", "Hanamura Junmai Ginjo", "花邑 純米吟醸", JG, 16, 90000, "긴노세이", "g"],
    ["혼죠조", "Honjozo", "本醸造", HJ, 15, 25000, "아키타산 쌀", "j"],
  ]);
  S("아키타현", "高清水 秋田酒類製造", "다카시미즈", "Takashimizu", "高清水", [
    ["다이긴죠", "Daiginjo", "大吟醸", DG, 16, 60000, YN, "g"],
    ["가라쿠치 혼죠조", "Karakuchi Honjozo", "辛口 本醸造", HJ, 15, 20000, "아키타산 쌀", "j"],
  ]);
  S("아키타현", "天寿酒造", "덴주", "Tenju", "天寿", [
    ["준마이 다이긴죠 덴주", "Junmai Daiginjo Tenju", "純米大吟醸 天寿", JD, 16, 80000, "미야마니시키", "g"],
    ["준마이 긴죠 조카이산", "Junmai Ginjo Chokai", "純米吟醸 鳥海山", JG, 15, 50000, "미야마니시키", "g"],
  ]);
  S("야마가타현", "髙木酒造", "아사히타카", "Asahitaka", "朝日鷹", [
    ["도쿠센 혼죠조", "Tokusen Honjozo", "特撰 本醸造", HJ, 15, 100000, "야마가타산 쌀", "j"],
  ]);
  S("야마가타현", "亀の井酒造", "구도키조즈", "Kudoki Jozu", "くどき上手", [
    ["준마이 긴죠 미야마니시키", "Junmai Ginjo Miyamanishiki", "純米吟醸 美山錦", JG, 16, 55000, MY, "g"],
    ["준마이 다이긴죠 아이야마", "Junmai Daiginjo Aiyama", "純米大吟醸 愛山", JD, 16, 90000, AY, "g"],
    ["준마이 다이긴죠 야마다니시키 44", "Junmai Daiginjo Yamadanishiki 44", "純米大吟醸 山田錦44", JD, 16, 80000, YN, "g"],
  ]);
  S("야마가타현", "出羽桜酒造", "데와자쿠라", "Dewazakura", "出羽桜", [
    ["다이긴죠 유키만만", "Daiginjo Yukimanman Aged 5 Years", "大吟醸 雪漫々 5年熟成", "숙성 다이긴죠", 17, 120000, YN, "j"],
    ["준마이 긴죠 데와산산 나마즈메", "Junmai Ginjo Dewasansan Namazume", "純米吟醸 出羽燦々 生詰", JG, 15, 50000, DS, "n"],
  ]);
  S("야마가타현", "楯の川酒造", "다테노카와", "Tatenokawa", "楯野川", [
    ["혼류 가라쿠치 준마이 다이긴죠", "Honryu Karakuchi Junmai Daiginjo", "本流辛口 純米大吟醸", JD, 15, 55000, DS, "g"],
    ["준마이 다이긴죠 나카도리", "Junmai Daiginjo Nakadori", "純米大吟醸 中取り", JD, 15, 90000, DS, "g"],
    ["세이류 나마 준마이 다이긴죠", "Seiryu Nama Junmai Daiginjo", "清流 純米大吟醸 生", JD, 15, 55000, DS, "n"],
  ]);
  S("야마가타현", "東北銘醸", "하쓰마고", "Hatsumago", "初孫", [
    ["기모토 준마이", "Kimoto Junmai", "生酛純米", KI, 15, 35000, "미야마니시키", "j"],
    ["기모토 준마이 다이긴죠 쇼", "Kimoto Junmai Daiginjo Sho", "生酛純米大吟醸 祥", JD, 16, 80000, DS, "g"],
  ]);
  S("야마가타현", "米鶴酒造", "요네쓰루", "Yonetsuru", "米鶴", [
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 70000, DS, "g"],
    ["초 가라쿠치 준마이", "Chokarakuchi Junmai", "超辛純米", "준마이 (초가라쿠치)", 15, 35000, "데와노사토", "j"],
  ]);
  S("야마가타현", "千代寿虎屋", "지요코토부키", "Chiyokotobuki", "千代寿", [
    ["준마이 긴죠 데와산산", "Junmai Ginjo Dewasansan", "純米吟醸 出羽燦々", JG, 15, 40000, DS, "g"],
  ]);
  S("야마가타현", "水戸部酒造", "야마가타 마사무네", "Yamagata Masamune", "山形正宗", [
    ["준마이 긴죠 오마치", "Junmai Ginjo Omachi", "純米吟醸 雄町", JG, 16, 50000, OM, "g"],
    ["가라쿠치 준마이", "Karakuchi Junmai", "辛口純米", JM, 16, 40000, "데와노사토", "j"],
  ]);
  S("야마가타현", "六歌仙", "로카센", "Rokkasen", "六歌仙", [
    ["야마보시 준마이 다이긴죠", "Yamaboshi Junmai Daiginjo", "山法師 純米大吟醸", JD, 16, 70000, DS, "g"],
  ]);
  S("야마가타현", "麓井酒造", "후모토이", "Fumotoi", "麓井", [
    ["기모토 준마이 가라쿠치", "Kimoto Junmai Karakuchi", "生酛純米 辛口", KI, 16, 40000, "미야마니시키", "j"],
  ]);
  S("후쿠시마현", "大七酒造", "다이시치", "Daishichi", "大七", [
    ["기모토 준마이 긴죠", "Kimoto Junmai Ginjo", "生酛 純米吟醸", "키모토 준마이 긴죠", 15, 60000, "고햐쿠만고쿠", "j"],
    ["기모토 혼죠조", "Kimoto Honjozo", "生酛 本醸造", "키모토 혼죠조", 15, 30000, "후쿠시마산 쌀", "j"],
  ]);
  S("후쿠시마현", "宮泉銘醸", "아이즈 미야이즈미", "Aizu Miyaizumi", "會津宮泉", [
    ["준마이", "Junmai", "純米", JM, 16, 40000, "유메노카", "j"],
    ["준마이 긴죠 오마치", "Junmai Ginjo Omachi", "純米吟醸 雄町", JG, 16, 60000, OM, "g"],
  ]);
  S("후쿠시마현", "曙酒造", "덴메이", "Tenmei", "天明", [
    ["준마이 긴죠 나카도리 야마다니시키", "Junmai Ginjo Nakadori Yamadanishiki", "純米吟醸 中取り 山田錦", JG, 16, 60000, YN, "g"],
    ["혼나마 준마이 오마치", "Honnama Junmai Omachi", "本生 純米 雄町", NA, 17, 55000, OM, "n"],
  ]);
  S("후쿠시마현", "鶴乃江酒造", "유리", "Yuri", "ゆり", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 16, 50000, "유메노카", "g"],
  ]);
  S("후쿠시마현", "豊国酒造", "잇푸키", "Ippuki", "一歩己", [
    ["준마이 나마겐슈", "Junmai Nama Genshu", "純米 生原酒", NA, 17, 50000, "유메노카", "n"],
  ]);
  S("후쿠시마현", "廣木酒造本店", "히로키", "Hiroki", "飛露喜", [
    ["준마이 긴죠 아이야마", "Junmai Ginjo Aiyama", "純米吟醸 愛山", JG, 16, 150000, AY, "g"],
    ["준마이 다이긴죠 아이야마", "Junmai Daiginjo Aiyama", "純米大吟醸 愛山", JD, 16, 250000, AY, "g"],
  ]);
  S("후쿠시마현", "奥の松酒造", "오쿠노마쓰", "Okunomatsu", "奥の松", [
    ["아다타라 긴죠", "Adatara Ginjo", "あだたら吟醸", GJ, 15, 35000, "유메노카", "g"],
    ["준마이 다이긴죠 스파클링", "Junmai Daiginjo Sparkling", "純米大吟醸 スパークリング", SP, 12, 50000, "유메노카", "n"],
  ]);
  S("후쿠시마현", "末廣酒造", "스에히로", "Suehiro", "末廣", [
    ["야마하이 준마이 다이긴죠", "Yamahai Junmai Daiginjo", "山廃純米大吟醸", "야마하이 준마이 다이긴죠", 16, 60000, YN, "j"],
    ["야마하이 준마이", "Yamahai Junmai", "山廃純米", YH, 15, 35000, "유메노카", "j"],
  ]);
  S("후쿠시마현", "大和川酒造店", "야에몬", "Yaemon", "弥右衛門", [
    ["준마이 가라쿠치", "Junmai Karakuchi", "純米 辛口", JM, 15, 35000, "유메노카", "j"],
  ]);
  S("후쿠시마현", "寫樂", "샤라쿠", "Sharaku", "寫樂", [
    ["준마이 긴죠 미야마니시키", "Junmai Ginjo Miyamanishiki", "純米吟醸 美山錦", JG, 16, 70000, MY, "g"],
  ]);
  S("후쿠시마현", "人気酒造", "닌키이치", "Ninki-Ichi", "人気一", [
    ["준마이 다이긴죠 스파클링", "Sparkling Junmai Daiginjo", "スパークリング純米大吟醸", SP, 12, 50000, "고햐쿠만고쿠", "n"],
    ["준마이 다이긴죠 구로 닌키", "Kuro Ninki Junmai Daiginjo", "黒人気 純米大吟醸", JD, 16, 70000, "유메노카", "g"],
  ]);
  S("후쿠시마현", "榮川酒造", "에이센", "Eisen", "榮川", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, "유메노카", "g"],
  ]);

  // ── 간토
  S("도치기현", "せんきん", "센킨", "Senkin", "仙禽", [
    ["오가닉 내추럴", "Organic Natural", "オーガニックナチュール", "키모토 준마이", 14, 60000, YN, "j"],
    ["세키레이", "Sekirei", "鶺鴒", "키모토 준마이 다이긴죠", 14, 70000, YN, "g"],
    ["도멘 사쿠라", "Domaine Sakura", "ドメーヌ・さくら", "키모토 준마이", 14, 60000, YN, "j"],
  ]);
  S("도치기현", "小林酒造", "호오비덴", "Hououbiden", "鳳凰美田", [
    ["준마이 긴죠 쓰루기", "Junmai Ginjo Tsurugi", "純米吟醸 剱", JG, 16, 60000, YN, "g"],
    ["준마이 다이긴죠 비젠 오마치", "Junmai Daiginjo Bizen Omachi", "純米大吟醸 備前雄町", JD, 16, 100000, OM, "g"],
    ["모모", "Momo Liqueur", "桃", "복숭아 리큐어 (사케 베이스)", 8, 40000, "복숭아/사케", "j"],
  ]);
  S("도치기현", "島崎酒造", "아즈마리키시", "Azumarikishi", "東力士", [
    ["도쿠츠 초조 준마이 긴죠", "Dokutsu Junmai Ginjo", "洞窟熟成 純米吟醸", "숙성 준마이 긴죠", 16, 60000, "고햐쿠만고쿠", "j"],
  ]);
  S("도치기현", "天鷹酒造", "덴타카", "Tentaka", "天鷹", [
    ["고코로 유키 준마이", "Kokoro Organic Junmai", "心 有機純米", JM, 15, 40000, "유기농 쌀", "j"],
    ["가라쿠치 준마이", "Karakuchi Junmai", "辛口純米", JM, 15, 30000, "도치기산 쌀", "j"],
  ]);
  S("도치기현", "外池酒造店", "보", "Bô", "望", [
    ["준마이 긴죠 오마치", "Junmai Ginjo Omachi", "純米吟醸 雄町", JG, 16, 50000, OM, "g"],
    ["준마이 긴죠 야마다니시키", "Junmai Ginjo Yamadanishiki", "純米吟醸 山田錦", JG, 16, 50000, YN, "g"],
  ]);
  S("이바라키현", "来福酒造", "라이후쿠", "Raifuku", "来福", [
    ["준마이 다이긴죠 야마다니시키", "Junmai Daiginjo Yamadanishiki", "純米大吟醸 山田錦", JD, 16, 70000, YN, "g"],
    ["준마이 긴죠 오마치", "Junmai Ginjo Omachi", "純米吟醸 雄町", JG, 16, 55000, OM, "g"],
  ]);
  S("이바라키현", "須藤本家", "사토 노 호마레", "Sato no Homare", "郷乃誉", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 50000, YN, "g"],
    ["준마이 다이긴죠 무로카 나마", "Junmai Daiginjo Muroka Nama", "純米大吟醸 無濾過生", JD, 16, 80000, YN, "n"],
  ]);
  S("이바라키현", "府中誉", "와타리부네", "Watarebune", "渡舟", [
    ["준마이 긴죠 55", "Junmai Ginjo 55", "純米吟醸 55", JG, 16, 60000, "와타리부네", "g"],
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 90000, "와타리부네", "g"],
  ]);
  S("이바라키현", "木内酒造", "기쿠사카리", "Kikusakari", "菊盛", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, "이바라키산 쌀", "g"],
  ]);
  S("군마현", "永井酒造", "다니가와다케", "Tanigawadake", "谷川岳", [
    ["초카라 준마이", "Chokara Junmai", "超辛純米", "준마이 (초가라쿠치)", 15, 35000, "군마산 쌀", "j"],
  ]);
  S("군마현", "土田酒造", "쓰치다", "Tsuchida", "土田", [
    ["기모토", "Kimoto", "生酛", KI, 15, 45000, "군마산 쌀", "j"],
    ["99", "99", "99", "저정미 키모토 준마이", 15, 50000, "군마산 쌀", "j"],
  ]);
  S("군마현", "町田酒造店", "마치다 주조", "Machida Shuzo", "町田酒造", [
    ["준마이 긴죠 나마 고햐쿠만고쿠", "Junmai Ginjo Nama Gohyakumangoku", "純米吟醸 五百万石 生", JG, 16, 50000, GH, "n"],
    ["도쿠베츠 준마이 오마치", "Tokubetsu Junmai Omachi", "特別純米 雄町", TJ, 16, 45000, OM, "j"],
  ]);
  S("사이타마현", "石井酒造", "하쓰미도리", "Hatsumidori", "初緑", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 16, 45000, "사이타마산 쌀", "g"],
  ]);
  S("사이타마현", "釜屋", "리키시", "Rikishi", "力士", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, YN, "g"],
  ]);
  S("사이타마현", "神亀酒造", "신카메", "Shinkame", "神亀", [
    ["준마이 가라쿠치", "Junmai Karakuchi", "純米辛口", "숙성 준마이", 15, 40000, YN, "j"],
  ]);
  S("지바현", "飯沼本家", "기노에네", "Kinoene", "甲子", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, "지바산 쌀", "g"],
  ]);
  S("지바현", "寒菊銘醸", "간기쿠", "Kangiku", "寒菊", [
    ["오션 99 긴카이", "Ocean99 Ginkai", "OCEAN99 銀海", "준마이 긴죠 무로카 나마", 16, 50000, YN, "n"],
    ["오션 99 소라", "Ocean99 Sora", "OCEAN99 空海", "준마이 긴죠 무로카 나마", 16, 50000, OM, "n"],
  ]);
  S("지바현", "木戸泉酒造", "기도이즈미", "Kidoizumi", "木戸泉", [
    ["AFS 고슈", "AFS Koshu", "AFS 古酒", KJ, 16, 80000, "쌀", "j"],
  ]);
  S("도쿄도", "小澤酒造", "사와노이", "Sawanoi", "澤乃井", [
  ]);
  S("도쿄도", "石川酒造", "다마지만", "Tamajiman", "多満自慢", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, YN, "g"],
    ["준마이 무로카", "Junmai Muroka", "純米 無濾過", JM, 16, 35000, "쌀", "j"],
  ]);
  S("도쿄도", "東京港醸造", "에도카이조", "Edo Kaijo", "江戸開城", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 16, 70000, YN, "g"],
  ]);
  S("가나가와현", "熊澤酒造", "덴세이", "Tensei", "天青", [
    ["센포 준마이 긴죠", "Senpo Junmai Ginjo", "千峰 純米吟醸", JG, 16, 50000, YN, "g"],
  ]);
  S("가나가와현", "黄金井酒造", "사가미나다", "Sagaminada", "相模灘", [
    ["도쿠베츠 준마이", "Tokubetsu Junmai", "特別純米", TJ, 16, 40000, MY, "j"],
    ["준마이 긴죠 오마치", "Junmai Ginjo Omachi", "純米吟醸 雄町", JG, 16, 50000, OM, "g"],
  ]);
  S("가나가와현", "井上酒造", "하코네 야마", "Hakone Yama", "箱根山", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, YN, "g"],
  ]);
  // ── 니가타
  S("니가타현", "八海醸造", "핫카이산", "Hakkaisan", "八海山", [
    ["준마이 긴죠 유키무로 차조 3년", "Junmai Ginjo Yukimuro Chozo 3 Years", "純米吟醸 雪室瓶貯蔵三年", "숙성 준마이 긴죠", 17, 60000, GH, "j"],
    ["도쿠베츠 준마이 겐슈", "Tokubetsu Junmai Genshu", "特別純米原酒", TJ, 17, 40000, GH, "j"],
  ]);
  S("니가타현", "朝日酒造", "아사히야마", "Asahiyama", "朝日山", [
    ["센주하이", "Senjuhai", "千寿盃", JM, 15, 25000, GH, "j"],
  ]);
  S("니가타현", "菊水酒造", "기쿠스이", "Kikusui", "菊水", [
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 15, 50000, "고시탄레이", "g"],
    ["가라쿠치", "Karakuchi Honjozo", "辛口", HJ, 15, 20000, "니가타산 쌀", "j"],
    ["무칸테이 긴죠", "Mukantei Ginjo", "無冠帝 吟醸", GJ, 15, 30000, GH, "g"],
  ]);
  S("니가타현", "石本酒造", "고시노칸바이", "Koshi no Kanbai", "越乃寒梅", [
    ["조토쿠센 다이긴죠", "Chotokusen Daiginjo", "超特撰 大吟醸", DG, 16, 120000, YN, "g"],
  ]);
  S("니가타현", "青木酒造", "가쿠레이", "Kakurei", "鶴齢", [
    ["준마이 긴죠 야마다니시키", "Junmai Ginjo Yamadanishiki", "純米吟醸 山田錦", JG, 16, 50000, YN, "g"],
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 80000, YN, "g"],
  ]);
  S("니가타현", "加茂錦酒造", "가모니시키", "Kamonishiki", "加茂錦", [
    ["니후다자케 쿠로 라벨", "Nifudazake Kuro Label", "荷札酒 黒ラベル", JD, 15, 60000, GH, "n"],
    ["니후다자케 아이야마", "Nifudazake Aiyama", "荷札酒 愛山", JD, 15, 70000, AY, "n"],
  ]);
  S("니가타현", "麒麟山酒造", "기린잔", "Kirinzan", "麒麟山", [
    ["준마이 다이긴죠 브라운", "Brown Junmai Daiginjo", "ブラウン 純米大吟醸", JD, 15, 60000, "고시탄레이", "g"],
    ["준마이 긴죠 그린", "Green Junmai Ginjo", "グリーン 純米吟醸", JG, 15, 45000, GH, "g"],
  ]);
  S("니가타현", "宮尾酒造", "시메하리쓰루", "Shimeharitsuru", "〆張鶴", [
    ["하나", "Hana Futsushu", "花", "후쓰슈", 15, 25000, "니가타산 쌀", "j"],
    ["유키", "Yuki Tokubetsu Honjozo", "雪", TH, 15, 35000, GH, "j"],
  ]);
  S("니가타현", "北雪酒造", "홋세쓰", "Hokusetsu", "北雪", [
    ["다이긴죠 YK35", "Daiginjo YK35", "大吟醸 YK35", DG, 17, 100000, YN, "g"],
    ["사도 준마이 긴죠", "Sado Junmai Ginjo", "佐渡 純米吟醸", JG, 16, 50000, GH, "g"],
  ]);
  S("니가타현", "尾畑酒造", "마노쓰루", "Manotsuru", "真野鶴", [
    ["만스이 준마이 다이긴죠", "Mansui Junmai Daiginjo", "萬穂 純米大吟醸", JD, 16, 100000, YN, "g"],
    ["미라이 준마이 긴죠", "Mirai Junmai Ginjo", "実来 純米吟醸", JG, 16, 50000, GH, "g"],
  ]);
  S("니가타현", "渡辺酒造店", "네치", "Nechi", "根知男山", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 16, 50000, GH, "g"],
  ]);
  S("니가타현", "千代の光酒造", "지요노히카리", "Chiyonohikari", "千代の光", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, GH, "g"],
  ]);
  S("니가타현", "君の井酒造", "기미노이", "Kiminoi", "君の井", [
    ["야마하이 준마이 긴죠", "Yamahai Junmai Ginjo", "山廃仕込 純米吟醸", "야마하이 준마이 긴죠", 15, 45000, GH, "j"],
  ]);
  S("니가타현", "峰乃白梅酒造", "미네노하쿠바이", "Minenohakubai", "峰乃白梅", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 45000, GH, "g"],
  ]);
  S("니가타현", "高千代酒造", "다카치요", "Takachiyo", "高千代", [
    ["준마이 긴죠 잇폰지메", "Junmai Ginjo Ippon Jime", "純米吟醸 一本〆", JG, 16, 50000, "잇폰지메", "n"],
    ["가라쿠치 준마이", "Karakuchi Junmai", "辛口純米", JM, 16, 35000, "니가타산 쌀", "j"],
  ]);
  S("니가타현", "今代司酒造", "이마요쓰카사", "Imayotsukasa", "今代司", [
    ["니시키고이", "Nishikigoi Junmai Daiginjo", "錦鯉 純米大吟醸", JD, 15, 80000, "고시탄레이", "g"],
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, GH, "g"],
  ]);
  S("니가타현", "吉乃川", "요시노가와", "Yoshinogawa", "吉乃川", [
    ["고쿠조 긴죠", "Gokujo Ginjo", "極上吉乃川 吟醸", GJ, 15, 30000, GH, "g"],
  ]);
  S("니가타현", "笹祝酒造", "사사이와이", "Sasaiwai", "笹祝", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, GH, "g"],
  ]);
  S("니가타현", "白瀧酒造", "조젠미즈노고토시", "Jozen Mizunogotoshi", "上善如水", [
    ["스파클링", "Sparkling", "スパークリング", SP, 11, 40000, "니가타산 쌀", "n"],
    ["준마이 긴죠 우오누마", "Junmai Ginjo Uonuma", "魚沼 純米吟醸", JG, 15, 45000, "고시탄레이", "g"],
  ]);
  // ── 나가노 · 야마나시
  S("나가노현", "宮坂醸造", "마스미", "Masumi", "真澄", [
    ["오쿠덴 간즈쿠리", "Okuden Kantsukuri Junmai", "奥伝寒造り 純米", JM, 15, 40000, MY, "j"],
    ["준마이 긴죠 오리가라미", "Origarami Junmai Ginjo", "純米吟醸 おりがらみ", JG, 16, 45000, MY, "n"],
  ]);
  S("나가노현", "大信州酒造", "다이신슈", "Daishinshu", "大信州", [
    ["가즈키 준마이 다이긴죠", "Kazuki Junmai Daiginjo", "香月 純米大吟醸", JD, 16, 70000, "히토고코치", "g"],
  ]);
  S("나가노현", "湯川酒造店", "기소지", "Kisoji", "木曽路", [
    ["도쿠베츠 준마이", "Tokubetsu Junmai", "特別純米", TJ, 15, 35000, MY, "j"],
  ]);
  S("나가노현", "酒千蔵野", "가와나카지마", "Kawanakajima", "川中島", [
    ["겐부 준마이", "Genbu Junmai", "幻舞 純米", JM, 16, 50000, "히토고코치", "j"],
    ["겐부 준마이 긴죠", "Genbu Junmai Ginjo", "幻舞 純米吟醸", JG, 16, 60000, MY, "g"],
  ]);
  S("나가노현", "佐久の花酒造", "사쿠노하나", "Sakunohana", "佐久乃花", [
    ["준마이 긴죠 무로카 나마", "Junmai Ginjo Muroka Nama", "純米吟醸 無濾過生", JG, 16, 50000, "히토고코치", "n"],
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 80000, YN, "g"],
  ]);
  S("나가노현", "伴野酒造", "사와노하나", "Sawanohana", "澤の花", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 16, 45000, "히토고코치", "g"],
  ]);
  S("나가노현", "黒澤酒造", "구로사와", "Kurosawa", "黒澤", [
    ["기모토 준마이", "Kimoto Junmai", "生酛 純米", KI, 15, 35000, MY, "j"],
    ["기모토 준마이 긴죠", "Kimoto Junmai Ginjo", "生酛 純米吟醸", "키모토 준마이 긴죠", 15, 45000, MY, "j"],
  ]);
  S("나가노현", "岡崎酒造", "기레이", "Kirei", "亀齢", [
    ["준마이 긴죠 무로카 나마", "Junmai Ginjo Muroka Nama", "純米吟醸 無濾過生", JG, 16, 50000, MY, "n"],
  ]);
  S("나가노현", "舞姫", "마이히메", "Maihime", "舞姫", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, MY, "g"],
  ]);
  S("나가노현", "遠藤酒造場", "게이류", "Keiryu", "渓流", [
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 70000, MY, "g"],
  ]);
  S("나가노현", "諏訪御湖鶴酒造場", "미코쓰루", "Mikotsuru", "御湖鶴", [
    ["준마이 긴죠 긴몬니시키", "Junmai Ginjo Kinmonnishiki", "純米吟醸 金紋錦", JG, 16, 60000, "긴몬니시키", "g"],
  ]);
  S("야마나시현", "山梨銘醸", "시치켄", "Shichiken", "七賢", [
    ["후린비잔 준마이 긴죠", "Furin Bizan Junmai Ginjo", "風凛美山 純米吟醸", JG, 15, 45000, MY, "g"],
    ["오나카야 준마이 다이긴죠", "Onakaya Junmai Daiginjo", "大中屋 純米大吟醸", JD, 16, 120000, YN, "g"],
    ["야마노카스미 스파클링", "Yama no Kasumi Sparkling", "山ノ霞 スパークリング", SP, 11, 50000, MY, "n"],
  ]);
  S("야마나시현", "笹一酒造", "사사이치", "Sasaichi", "笹一", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, MY, "g"],
  ]);
  S("야마나시현", "萬屋醸造店", "슌노텐", "Shunnoten", "春鶯囀", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, YN, "g"],
  ]);
  // ── 호쿠리쿠
  S("도야마현", "桝田酒造店", "마스이즈미", "Masuizumi", "満寿泉", [
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 80000, YN, "g"],
    ["준마이", "Junmai", "純米", JM, 15, 35000, GH, "j"],
  ]);
  S("도야마현", "皇国晴酒造", "마보로시노타키", "Maboroshi no Taki", "幻の瀧", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, YN, "g"],
  ]);
  S("도야마현", "立山酒造", "다테야마", "Tateyama", "立山", [
    ["긴죠", "Ginjo", "吟醸", GJ, 15, 30000, GH, "g"],
    ["도쿠베츠 혼죠조", "Tokubetsu Honjozo", "特別本醸造", TH, 15, 25000, GH, "j"],
  ]);
  S("도야마현", "若鶴酒造", "와카쓰루", "Wakatsuru", "若鶴", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 35000, GH, "g"],
  ]);
  S("도야마현", "林酒造場", "구로베쿄", "Kurobekyo", "黒部峡", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, YN, "g"],
  ]);
  S("이시카와현", "車多酒造", "덴구마이", "Tengumai", "天狗舞", [
    ["준마이 다이긴죠 50", "Junmai Daiginjo 50", "純米大吟醸 50", JD, 16, 60000, YN, "g"],
  ]);
  S("이시카와현", "菊姫合資", "기쿠히메", "Kikuhime", "菊姫", [
    ["야마하이 긴죠 겐슈", "Yamahai Ginjo Genshu", "山廃吟醸 原酒", "야마하이 긴죠", 17, 80000, YN, "j"],
    ["다이긴죠", "Daiginjo", "大吟醸", DG, 16, 120000, YN, "g"],
  ]);
  S("이시카와현", "福光屋", "가가토비", "Kagatobi", "加賀鳶", [
    ["준마이 가라쿠치", "Junmai Karakuchi", "純米 辛口", JM, 16, 35000, YN, "j"],
  ]);
  S("이시카와현", "吉田酒造店", "데도리가와", "Tedorigawa", "手取川", [
    ["야마하이 준마이", "Yamahai Junmai", "山廃仕込純米", YH, 16, 40000, GH, "j"],
    ["다이긴죠 메이류", "Meiryu Daiginjo", "名流 大吟醸", DG, 16, 70000, YN, "g"],
  ]);
  S("이시카와현", "宗玄酒造", "소겐", "Sogen", "宗玄", [
    ["준마이 이시카와몬", "Junmai Ishikawamon", "純米 石川門", JM, 16, 40000, "이시카와몬", "j"],
  ]);
  S("이시카와현", "松浦酒造", "시시노사토", "Shishi no Sato", "獅子の里", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 16, 50000, GH, "g"],
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 80000, YN, "g"],
  ]);
  S("이시카와현", "数馬酒造", "지쿠하", "Chikuha", "竹葉", [
    ["노토 준마이", "Noto Junmai", "能登純米", JM, 15, 35000, "이시카와산 쌀", "j"],
  ]);
  S("후쿠이현", "黒龍酒造", "고쿠류", "Kokuryu", "黒龍", [
  ]);
  S("후쿠이현", "加藤吉平商店", "본", "Born", "梵", [
  ]);
  S("후쿠이현", "常山酒造", "조잔", "Jozan", "常山", [
    ["준마이 초카라", "Junmai Chokara", "純米 超辛", "준마이 (초가라쿠치)", 16, 40000, GH, "j"],
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 16, 50000, GH, "g"],
  ]);
  S("후쿠이현", "一本義久保本店", "잇폰기", "Ippongi", "一本義", [
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 70000, YN, "g"],
  ]);
  S("후쿠이현", "南部酒造場", "하나가키", "Hanagaki", "花垣", [
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 70000, YN, "g"],
    ["야마하이 준마이", "Yamahai Junmai", "山廃純米", YH, 16, 40000, GH, "j"],
  ]);
  S("후쿠이현", "真名鶴酒造", "마나쓰루", "Manazuru", "真名鶴", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, GH, "g"],
  ]);

  // ── 시즈오카 · 아이치 · 기후 · 미에
  S("시즈오카현", "磯自慢酒造", "이소지만", "Isojiman", "磯自慢", [
    ["준마이 긴죠 오마치", "Junmai Ginjo Omachi", "純米吟醸 雄町", JG, 16, 120000, OM, "g"],
    ["준마이 다이긴죠 아이야마", "Junmai Daiginjo Aiyama", "純米大吟醸 愛山", JD, 16, 200000, AY, "g"],
  ]);
  S("시즈오카현", "土井酒造場", "가이운", "Kaiun", "開運", [
    ["준마이 긴죠 이와이자케", "Junmai Ginjo Iwai Sake", "純米吟醸 祝酒", JG, 16, 60000, YN, "g"],
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 100000, YN, "g"],
    ["무로카 나마겐슈", "Muroka Nama Genshu", "無濾過 生原酒", "혼죠조 나마겐슈", 18, 40000, YN, "n"],
  ]);
  S("시즈오카현", "初亀醸造", "하쓰카메", "Hatsukame", "初亀", [
    ["혼죠조", "Honjozo", "本醸造", HJ, 15, 25000, YN, "j"],
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 16, 50000, YN, "g"],
  ]);
  S("시즈오카현", "富士高砂酒造", "다카사고", "Takasago", "高砂", [
    ["야마하이 준마이 다이긴죠", "Yamahai Junmai Daiginjo", "山廃純米大吟醸", "야마하이 준마이 다이긴죠", 16, 70000, YN, "j"],
  ]);
  S("시즈오카현", "青島酒造", "기쿠요이", "Kikuyoi", "喜久醉", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 60000, YN, "g"],
    ["도쿠베츠 혼죠조", "Tokubetsu Honjozo", "特別本醸造", TH, 15, 40000, YN, "j"],
    ["준마이 다이긴죠 마쓰시타마이", "Junmai Daiginjo Matsushita Mai", "純米大吟醸 松下米", JD, 16, 120000, YN, "g"],
  ]);
  S("시즈오카현", "英君酒造", "에이쿤", "Eikun", "英君", [
    ["도쿠베츠 준마이 가라쿠치", "Tokubetsu Junmai Karakuchi", "特別純米 辛口", TJ, 15, 35000, "시즈오카산 쌀", "j"],
  ]);
  S("시즈오카현", "臥龍梅 三和酒造", "가류바이", "Garyubai", "臥龍梅", [
    ["준마이 긴죠 고햐쿠만고쿠 무로카 나마", "Junmai Ginjo Gohyakumangoku Muroka Nama", "純米吟醸 五百万石 無濾過生原酒", JG, 17, 50000, GH, "n"],
    ["준마이 다이긴죠 야마다니시키", "Junmai Daiginjo Yamadanishiki", "純米大吟醸 山田錦", JD, 16, 80000, YN, "g"],
  ]);
  S("시즈오카현", "志太泉酒造", "시다이즈미", "Shidaizumi", "志太泉", [
    ["준마이 긴죠 오마치", "Junmai Ginjo Omachi", "純米吟醸 雄町", JG, 16, 50000, OM, "g"],
  ]);
  S("시즈오카현", "萩錦酒造", "하기니시키", "Haginishiki", "萩錦", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, YN, "g"],
  ]);
  S("시즈오카현", "正雪 神沢川酒造場", "쇼세쓰", "Shosetsu", "正雪", [
    ["준마이 긴죠 비젠 오마치", "Junmai Ginjo Bizen Omachi", "純米吟醸 備前雄町", JG, 16, 60000, OM, "g"],
    ["도쿠베츠 혼죠조", "Tokubetsu Honjozo", "特別本醸造", TH, 15, 30000, YN, "j"],
  ]);
  S("아이치현", "萬乗醸造", "가모시비토 쿠헤이지", "Kuheiji", "醸し人九平次", [
    ["준마이 다이긴죠 오마치", "Junmai Daiginjo Omachi", "純米大吟醸 雄町", JD, 16, 70000, OM, "g"],
    ["사토노 우타", "Sato no Uta", "里の詩", JG, 16, 60000, YN, "g"],
  ]);
  S("아이치현", "関谷醸造", "호라이센", "Horaisen", "蓬莱泉", [
    ["구", "Ku", "空", JD, 15, 150000, YN, "g"],
    ["와", "Wa", "和", "준마이 긴죠 (숙성)", 15, 50000, YN, "g"],
    ["비", "Bi", "美", "준마이 다이긴죠", 15, 80000, YN, "g"],
  ]);
  S("아이치현", "山崎合資", "손노", "Sonno", "尊皇", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, YN, "g"],
  ]);
  S("아이치현", "神杉酒造", "가미스기", "Kamisugi", "神杉", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, "와카미즈", "g"],
  ]);
  S("아이치현", "盛田", "네노히", "Nenohi", "ねのひ", [
    ["다이긴죠", "Daiginjo", "大吟醸", DG, 15, 50000, YN, "g"],
  ]);
  S("기후현", "三千盛", "미치사카리", "Michisakari", "三千盛", [
    ["초도쿠", "Chotoku Junmai Daiginjo", "超特 純米大吟醸", JD, 15, 60000, YN, "g"],
    ["가라쿠치 준마이", "Karakuchi Junmai", "辛口純米", JM, 15, 40000, "쌀", "j"],
  ]);
  S("기후현", "渡辺酒造店", "호라이", "Horai", "蓬莱", [
    ["가덴테즈쿠리 준마이 긴죠", "Kaden Tezukuri Junmai Ginjo", "家伝手造り 純米吟醸", JG, 15, 40000, "히다호마레", "g"],
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 70000, YN, "g"],
  ]);
  S("기후현", "小町酒造", "나가라가와", "Nagaragawa", "長良川", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, "기후산 쌀", "g"],
  ]);
  S("기후현", "天領酒造", "덴료", "Tenryo", "天領", [
    ["준마이 긴죠 히다호마레", "Junmai Ginjo Hidahomare", "純米吟醸 ひだほまれ", JG, 15, 40000, "히다호마레", "g"],
  ]);
  S("기후현", "千代菊", "지요기쿠", "Chiyogiku", "千代菊", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, "기후산 쌀", "g"],
  ]);
  S("기후현", "林本店", "하쿠주로", "Hyakujuro", "百十郎", [
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 60000, YN, "g"],
  ]);
  S("미에현", "清水清三郎商店", "사쿠", "Zaku", "作", [
    ["미야비노 도모", "Miyabi no Tomo Nakadori", "雅乃智 中取り", JD, 16, 80000, YN, "g"],
    ["가나데노 도모", "Kanade no Tomo", "奏乃智", JG, 16, 60000, YN, "g"],
    ["메구미노 도모", "Megumi no Tomo", "恵乃智", JG, 16, 60000, YN, "g"],
  ]);
  S("미에현", "大田酒造", "한자", "Hanzo", "半蔵", [
    ["준마이 긴죠 이세니시키", "Junmai Ginjo Isenishiki", "純米吟醸 伊勢錦", JG, 15, 50000, "이세니시키", "g"],
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 70000, YN, "g"],
  ]);
  S("미에현", "宮崎本店", "미야노유키", "Miyanoyuki", "宮の雪", [
    ["다이긴죠", "Daiginjo", "大吟醸", DG, 16, 60000, YN, "g"],
  ]);
  S("미에현", "瀧自慢酒造", "다키지만", "Takijiman", "瀧自慢", [
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 70000, YN, "g"],
  ]);
  S("미에현", "伊藤酒造", "스즈카가와", "Suzukagawa", "鈴鹿川", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, YN, "g"],
  ]);
  // ── 간사이
  S("시가현", "冨田酒造", "시치혼야리", "Shichi Hon Yari", "七本鎗", [
    ["준마이 와타후네", "Junmai Watafune", "純米 渡船", JM, 15, 45000, "와타부네", "j"],
    ["준마이 긴죠 긴후부키", "Junmai Ginjo Ginfubuki", "純米吟醸 吟吹雪", JG, 16, 50000, "긴후부키", "g"],
  ]);
  S("시가현", "上原酒造", "후로센", "Furosen", "不老泉", [
    ["야마하이 지코미 준마이 아카 라벨", "Yamahai Junmai Aka Label", "山廃仕込 純米 赤ラベル", YH, 16, 45000, "다마사카에", "j"],
  ]);
  S("시가현", "松瀬酒造", "마쓰노쓰카사", "Matsunotsukasa", "松の司", [
    ["아졸라 준마이 긴죠", "Azolla Junmai Ginjo", "AZOLLA 純米吟醸", JG, 16, 60000, YN, "g"],
    ["라쿠", "Raku Junmai Ginjo", "楽 純米吟醸", JG, 16, 50000, YN, "g"],
  ]);
  S("시가현", "北島酒造", "기타지마", "Kitajima", "北島", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 16, 45000, "긴후부키", "g"],
  ]);
  S("시가현", "喜多酒造", "기라쿠초", "Kirakucho", "喜楽長", [
    ["노토 토지 게이 준마이 긴죠", "Noto Toji Junmai Ginjo", "能登杜氏芸 純米吟醸", JG, 16, 50000, YN, "g"],
  ]);
  S("시가현", "福井弥平商店", "하기노쓰유", "Hagi no Tsuyu", "萩乃露", [
    ["도쿠베츠 준마이", "Tokubetsu Junmai", "特別純米", TJ, 15, 40000, "다마사카에", "j"],
  ]);
  S("교토부", "木下酒造", "다마가와", "Tamagawa", "玉川", [
    ["준마이 긴죠 기타니시키", "Junmai Ginjo Kitanishiki", "純米吟醸 北錦", JG, 16, 50000, "기타니시키", "g"],
    ["고슈", "Koshu", "古酒", KJ, 17, 80000, "쌀", "j"],
  ]);
  S("교토부", "佐々木酒造", "주라쿠다이", "Jurakudai", "聚楽第", [
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 80000, "이와이", "g"],
  ]);
  S("교토부", "齊藤酒造", "에이코후지", "Eikofuji", "英勲", [
    ["준마이 긴죠 이와이", "Junmai Ginjo Iwai", "純米吟醸 祝", JG, 15, 45000, "이와이", "g"],
  ]);
  S("교토부", "招德酒造", "쇼토쿠", "Shotoku", "招德", [
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 15, 60000, "이와이", "g"],
  ]);
  S("교토부", "玉乃光酒造", "다마노히카리", "Tamanohikari", "玉乃光", [
    ["준마이 다이긴죠 비젠 오마치", "Junmai Daiginjo Bizen Omachi", "純米大吟醸 備前雄町", JD, 16, 60000, OM, "g"],
    ["준마이 긴죠 슈콘", "Junmai Ginjo Shukon", "純米吟醸 酒魂", JG, 15, 35000, "쌀", "g"],
  ]);
  S("교토부", "月桂冠", "겟케이칸", "Gekkeikan", "月桂冠", [
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 15, 40000, YN, "g"],
    ["혼죠조 가라쿠치", "Honjozo Karakuchi", "本醸造 辛口", HJ, 15, 15000, "쌀", "j"],
  ]);
  S("교토부", "黄桜", "기자쿠라", "Kizakura", "黄桜", [
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 15, 35000, YN, "g"],
  ]);
  S("나라현", "今西酒造", "미무로스기", "Mimurosugi", "みむろ杉", [
    ["도쿠베츠 준마이 쓰유하카제", "Tokubetsu Junmai Tsuyuhakaze", "特別純米 露葉風", TJ, 15, 45000, "쓰유하카제", "j"],
    ["준마이 다이긴죠 야마다니시키", "Junmai Daiginjo Yamadanishiki", "純米大吟醸 山田錦", JD, 16, 70000, YN, "g"],
  ]);
  S("나라현", "油長酒造", "가제노모리", "Kaze no Mori", "風の森", [
    ["아키쓰호 507", "Akitsuho 507", "秋津穂 507", "준마이 다이긴죠 무로카 나마겐슈", 16, 55000, "아키쓰호", "n"],
  ]);
  S("나라현", "千代酒造", "시노미네", "Shinomine", "篠峯", [
    ["준마이 다이긴죠 야마다니시키", "Junmai Daiginjo Yamadanishiki", "純米大吟醸 山田錦", JD, 16, 70000, YN, "g"],
  ]);
  S("나라현", "梅乃宿酒造", "우메노야도", "Umenoyado", "梅乃宿", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, YN, "g"],
    ["아라고시 우메슈", "Aragoshi Umeshu", "あらごし梅酒", "우메슈 (사케 베이스)", 12, 35000, "청매/사케", "j"],
  ]);
  S("나라현", "久保本家酒造", "기모토노도부", "Kimoto no Dobu", "生酛のどぶ", [
    ["준마이 니고리", "Junmai Nigori", "純米にごり", "키모토 준마이 니고리", 16, 45000, "쌀", "n"],
  ]);
  S("나라현", "八木酒造", "요시노스기", "Yoshinosugi", "吉野杉", [
    ["다루자케", "Taruzake", "樽酒", "다루자케 (삼나무 통)", 15, 35000, "쌀", "j"],
  ]);
  S("나라현", "美吉野醸造", "하나토모에", "Hanatomoe", "花巴", [
    ["미즈모토 준마이", "Mizumoto Junmai", "水酛 純米", "보다이모토 준마이", 15, 45000, "쌀", "j"],
  ]);
  S("오사카부", "秋鹿酒造", "아키시카", "Akishika", "秋鹿", [
    ["야마하이 준마이 무로카 나마겐슈", "Yamahai Junmai Muroka Nama Genshu", "山廃 純米 無濾過生原酒", YH, 18, 50000, YN, "n"],
    ["준마이 긴죠 오마치", "Junmai Ginjo Omachi", "純米吟醸 雄町", JG, 17, 50000, OM, "g"],
  ]);
  S("오사카부", "山野酒造", "가타노자쿠라", "Katanozakura", "片野桜", [
    ["야마하이 준마이 무로카 나마겐슈", "Yamahai Junmai Muroka Nama Genshu", "山廃純米 無濾過生原酒", YH, 18, 45000, YN, "n"],
  ]);
  S("오사카부", "大門酒造", "리큐바이", "Rikyubai", "利休梅", [
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 60000, YN, "g"],
  ]);
  S("효고현", "剣菱酒造", "겐비시", "Kenbishi", "剣菱", [
  ]);
  S("효고현", "白鷹", "하쿠타카", "Hakutaka", "白鷹", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, YN, "g"],
    ["다이긴죠", "Daiginjo", "大吟醸", DG, 16, 60000, YN, "g"],
  ]);
  S("효고현", "沢の鶴", "사와노쓰루", "Sawanotsuru", "沢の鶴", [
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 15, 50000, YN, "g"],
    ["마루 혼죠조", "Maru Honjozo", "丸 本醸造", HJ, 15, 15000, "쌀", "j"],
  ]);
  S("효고현", "大関", "오제키", "Ozeki", "大関", [
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 15, 40000, YN, "g"],
    ["원 컵", "One Cup", "ワンカップ", "후쓰슈", 15, 5000, "쌀", "j"],
  ]);
  S("효고현", "菊正宗酒造", "기쿠마사무네", "Kiku-Masamune", "菊正宗", [
    ["조센 혼카라", "Josen Honkara", "上撰 本醸造 本辛", HJ, 15, 20000, YN, "j"],
    ["기모토 준마이 다이긴죠", "Kimoto Junmai Daiginjo", "生酛 純米大吟醸", JD, 16, 60000, YN, "g"],
  ]);
  S("효고현", "白鶴酒造", "하쿠쓰루", "Hakutsuru", "白鶴", [
    ["준마이 다이긴죠 하쿠쓰루니시키", "Junmai Daiginjo Hakutsuru Nishiki", "純米大吟醸 白鶴錦", JD, 15, 50000, "하쿠쓰루니시키", "g"],
    ["조센 다루자케", "Josen Taruzake", "上撰 樽酒", "다루자케 (삼나무 통)", 15, 20000, "쌀", "j"],
  ]);
  S("효고현", "日本盛", "니혼사카리", "Nihonsakari", "日本盛", [
    ["준마이 다이긴죠 생원주 보틀캔", "Junmai Daiginjo Nama Genshu Bottle Can", "純米大吟醸 生原酒 ボトル缶", JD, 17, 10000, YN, "n"],
  ]);
  S("효고현", "富久錦", "후쿠니시키", "Fukunishiki", "富久錦", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 45000, YN, "g"],
  ]);
  S("효고현", "本田商店", "다쓰리키", "Tatsuriki", "龍力", [
    ["준마이 다이긴죠 아키쓰", "Akitsu Junmai Daiginjo", "秋津 純米大吟醸", JD, 17, 400000, YN, "g"],
    ["도쿠베츠 준마이 야마다니시키", "Tokubetsu Junmai Yamadanishiki", "特別純米 山田錦", TJ, 15, 40000, YN, "j"],
  ]);
  S("효고현", "西山酒造場", "고쓰즈미", "Kotsuzumi", "小鼓", [
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 60000, YN, "g"],
  ]);
  S("효고현", "下村酒造店", "오쿠하리마", "Okuharima", "奥播磨", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 16, 50000, YN, "g"],
    ["야마하이 준마이", "Yamahai Junmai", "山廃純米", YH, 16, 45000, YN, "j"],
  ]);
  S("효고현", "岡田本家", "세이텐", "Seiten", "盛典", [
    ["다이긴죠", "Daiginjo", "大吟醸", DG, 16, 80000, YN, "g"],
  ]);
  S("효고현", "竹泉 田治米合名", "지쿠센", "Chikusen", "竹泉", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 16, 50000, YN, "g"],
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 80000, YN, "g"],
  ]);
  S("와카야마현", "名手酒造店", "구로우시", "Kuroushi", "黒牛", [
    ["준마이 긴죠 오마치", "Junmai Ginjo Omachi", "純米吟醸 雄町", JG, 16, 50000, OM, "g"],
  ]);
  S("와카야마현", "平和酒造", "기도", "Kid", "紀土", [
    ["나쓰노 하야테 준마이 긴죠", "Natsu no Hayate Junmai Ginjo", "純米吟醸 夏ノ疾風", JG, 15, 40000, YN, "n"],
    ["무료잔 준마이 긴죠", "Muryozan Junmai Ginjo", "無量山 純米吟醸", JG, 16, 50000, YN, "g"],
  ]);
  S("와카야마현", "世界一統", "세카이잇토", "Sekaiitto", "世界一統", [
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 15, 50000, YN, "g"],
  ]);
  S("와카야마현", "吉村秀雄商店", "구루마자카", "Kurumazaka", "車坂", [
    ["야마하이 준마이 긴죠", "Yamahai Junmai Ginjo", "山廃純米吟醸", "야마하이 준마이 긴죠", 16, 50000, YN, "j"],
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 70000, YN, "g"],
  ]);

  // ── 주고쿠
  S("오카야마현", "利守酒造", "사케이치스지", "Sakeichisuji", "酒一筋", [
    ["준마이 다이긴죠 아카이와 오마치", "Junmai Daiginjo Akaiwa Omachi", "純米大吟醸 赤磐雄町", JD, 16, 90000, OM, "g"],
  ]);
  S("오카야마현", "室町酒造", "사쿠라무로마치", "Sakuramuromachi", "櫻室町", [
    ["준마이 다이긴죠 오마치", "Junmai Daiginjo Omachi", "純米大吟醸 雄町", JD, 16, 70000, OM, "g"],
  ]);
  S("오카야마현", "菊池酒造", "산젠", "Sanzen", "燦然", [
    ["준마이 긴죠 오마치", "Junmai Ginjo Omachi", "純米吟醸 雄町", JG, 16, 50000, OM, "g"],
  ]);
  S("오카야마현", "白菊酒造", "다이텐시라기쿠", "Daiten Shiragiku", "大典白菊", [
    ["준마이 긴죠 오마치", "Junmai Ginjo Omachi", "純米吟醸 雄町", JG, 16, 45000, OM, "g"],
  ]);
  S("오카야마현", "辻本店", "고젠슈", "Gozenshu", "御前酒", [
    ["보다이모토 준마이", "Bodaimoto Junmai", "菩提酛 純米", "보다이모토 준마이", 15, 40000, OM, "j"],
    ["9 (나인)", "9 (Nine)", "9 NINE", "보다이모토 준마이", 15, 45000, OM, "j"],
  ]);
  S("오카야마현", "宮下酒造", "기와미히지리", "Kiwami Hijiri", "極聖", [
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 70000, OM, "g"],
  ]);
  S("오카야마현", "丸本酒造", "지쿠린", "Chikurin", "竹林", [
    ["후카마리 준마이 긴죠", "Fukamari Junmai Ginjo", "ふかまり 純米吟醸", JG, 16, 50000, YN, "g"],
  ]);
  S("히로시마현", "賀茂鶴酒造", "가모쓰루", "Kamotsuru", "賀茂鶴", [
    ["다이긴죠 도쿠세이 골드", "Tokusei Gold Daiginjo", "特製ゴールド 大吟醸", DG, 16, 50000, YN, "g"],
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, HN, "g"],
  ]);
  S("히로시마현", "竹鶴酒造", "다케쓰루", "Taketsuru", "竹鶴", [
    ["준마이 니고리", "Junmai Nigori", "純米にごり", NG, 17, 50000, "하치탄소", "n"],
  ]);
  S("히로시마현", "富久長 今田酒造本店", "후쿠초", "Fukucho", "富久長", [
  ]);
  S("히로시마현", "旭鳳酒造", "교쿠호", "Kyokuho", "旭鳳", [
    ["준마이 긴죠 핫탄니시키", "Junmai Ginjo Hattannishiki", "純米吟醸 八反錦", JG, 16, 45000, HN, "g"],
  ]);
  S("히로시마현", "相原酒造", "우고노쓰키", "Ugo no Tsuki", "雨後の月", [
    ["준마이 긴죠 핫탄니시키", "Junmai Ginjo Hattannishiki", "純米吟醸 八反錦", JG, 16, 55000, HN, "g"],
    ["준마이 다이긴죠 아이야마", "Junmai Daiginjo Aiyama", "純米大吟醸 愛山", JD, 16, 90000, AY, "g"],
  ]);
  S("히로시마현", "西條鶴醸造", "사이조쓰루", "Saijotsuru", "西條鶴", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, HN, "g"],
  ]);
  S("히로시마현", "白牡丹酒造", "하쿠보탄", "Hakubotan", "白牡丹", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, YN, "g"],
  ]);
  S("히로시마현", "亀齢酒造", "기레이", "Kirei", "亀齢", [
    ["가라쿠치 준마이 핫센", "Karakuchi Junmai Hassen", "辛口純米 八反錦", JM, 15, 40000, HN, "j"],
  ]);
  S("히로시마현", "醉心山根本店", "스이신", "Suishin", "醉心", [
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 60000, YN, "g"],
  ]);
  S("히로시마현", "宝剣酒造", "호켄", "Hoken", "宝剣", [
    ["준마이 가라쿠치", "Junmai Karakuchi", "純米 超辛口", "준마이 (초가라쿠치)", 16, 40000, HN, "j"],
    ["준마이 긴죠 핫탄니시키", "Junmai Ginjo Hattannishiki", "純米吟醸 八反錦", JG, 16, 50000, HN, "g"],
  ]);
  S("야마구치현", "旭酒造", "닷사이", "Dassai", "獺祭", [
    ["준마이 다이긴죠 45 니고리", "Junmai Daiginjo 45 Nigori", "純米大吟醸 45 にごり", NG, 16, 40000, YN, "n"],
    ["준마이 다이긴죠 39 엔신 분리", "Junmai Daiginjo 39 Enshin Bunri", "純米大吟醸 磨き三割九分 遠心分離", JD, 16, 90000, YN, "g"],
    ["준마이 다이긴죠 45 엔신 분리", "Junmai Daiginjo 45 Enshin Bunri", "純米大吟醸 45 遠心分離", JD, 16, 60000, YN, "g"],
  ]);
  S("야마구치현", "永山本家酒造場", "다카", "Taka", "貴", [
    ["준마이 긴죠 오마치", "Junmai Ginjo Omachi", "純米吟醸 雄町", JG, 16, 50000, OM, "g"],
  ]);
  S("야마구치현", "澄川酒造場", "도요비진", "Toyo Bijin", "東洋美人", [
    ["준마이 긴죠 이포", "Ippo Junmai Ginjo", "一歩 純米吟醸", JG, 16, 60000, "오마치", "g"],
    ["준도잇토 준마이 다이긴죠", "Jundo Itto Junmai Daiginjo", "純米大吟醸 醇道一途", JD, 16, 90000, YN, "g"],
  ]);
  S("야마구치현", "八百新酒造", "간기", "Gangi", "雁木", [
    ["준마이 긴죠 무로카 나마겐슈 히토쓰비", "Junmai Ginjo Muroka Nama Genshu", "純米吟醸 無濾過生原酒", JG, 17, 55000, YN, "n"],
  ]);
  S("야마구치현", "長州酒造", "덴비", "Tenbi", "天美", [
    ["도쿠베츠 준마이", "Tokubetsu Junmai", "特別純米", TJ, 15, 45000, "야마구치산 쌀", "j"],
    ["준마이 긴죠 무로카 나마겐슈", "Junmai Ginjo Muroka Nama Genshu", "純米吟醸 無濾過生原酒", JG, 16, 55000, YN, "n"],
  ]);
  S("시마네현", "李白酒造", "리하쿠", "Rihaku", "李白", [
    ["준마이 다이긴죠 야마다니시키", "Junmai Daiginjo Yamadanishiki", "純米大吟醸 山田錦", JD, 16, 70000, YN, "g"],
    ["도쿠베츠 준마이", "Tokubetsu Junmai", "特別純米", TJ, 15, 40000, "고햐쿠만고쿠", "j"],
  ]);
  S("시마네현", "王祿酒造", "오로쿠", "Oroku", "王祿", [
    ["준마이 긴죠 케이", "Junmai Ginjo Kei", "純米吟醸 渓", JG, 17, 60000, YN, "n"],
  ]);
  S("시마네현", "簸上清酒", "시치칸바", "Shichikanba", "七冠馬", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 45000, "사카미니시키", "g"],
  ]);
  S("시마네현", "旭日酒造", "주지아사히", "Jujiasahi", "十旭日", [
    ["준마이 긴죠 나마겐슈", "Junmai Ginjo Nama Genshu", "純米吟醸 生原酒", JG, 17, 50000, "사카미니시키", "n"],
  ]);
  S("시마네현", "富士酒造", "이즈모 후지", "Izumo Fuji", "出雲富士", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 16, 50000, "사카미니시키", "g"],
  ]);
  S("돗토리현", "山根酒造場", "히오키자쿠라", "Hiokizakura", "日置桜", [
    ["준마이 긴죠 야마다니시키", "Junmai Ginjo Yamadanishiki", "純米吟醸 山田錦", JG, 16, 50000, YN, "g"],
  ]);
  S("돗토리현", "梅津酒造", "우메쓰", "Umetsu", "梅津の生酛", [
    ["기모토 준마이 겐슈", "Kimoto Junmai Genshu", "生酛 純米 原酒", KI, 17, 50000, "다마사카에", "j"],
  ]);
  S("돗토리현", "千代むすび酒造", "지요무스비", "Chiyomusubi", "千代むすび", [
    ["준마이 긴죠 고우리키", "Junmai Ginjo Goriki", "純米吟醸 強力", JG, 16, 50000, "고리키", "g"],
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 70000, YN, "g"],
  ]);
  S("돗토리현", "諏訪酒造", "스와이즈미", "Suwaizumi", "諏訪泉", [
    ["다마사카에", "Junmai Ginjo Tamasakae", "純米吟醸 玉栄", JG, 16, 50000, "다마사카에", "g"],
  ]);
  // ── 시코쿠
  S("고치현", "酔鯨酒造", "스이게이", "Suigei", "酔鯨", [
    ["도쿠베츠 준마이", "Tokubetsu Junmai", "特別純米", TJ, 15, 35000, "마쓰야마미이", "j"],
    ["준마이 다이긴죠 야마다니시키", "Junmai Daiginjo Yamadanishiki", "純米大吟醸 山田錦", JD, 16, 70000, YN, "g"],
  ]);
  S("고치현", "亀泉酒造", "가메이즈미", "Kameizumi", "亀泉", [
    ["준마이 긴죠 나마겐슈 하치탄니시키", "Junmai Ginjo Nama Genshu Hattannishiki", "純米吟醸生原酒 八反錦", JG, 16, 55000, HN, "n"],
  ]);
  S("고치현", "高木酒造 (高知)", "도요노우메", "Toyonoume", "豊能梅", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 16, 45000, "긴노유메", "g"],
  ]);
  S("고치현", "南酒造場", "미나미", "Minami", "南", [
    ["도쿠베츠 준마이", "Tokubetsu Junmai", "特別純米", TJ, 16, 45000, "마쓰야마미이", "j"],
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 16, 50000, "마쓰야마미이", "g"],
  ]);
  S("고치현", "西岡酒造店", "구레", "Kure", "久礼", [
    ["준마이 가라쿠치", "Junmai Karakuchi", "純米 辛口", JM, 16, 40000, "쌀", "j"],
  ]);
  S("고치현", "無手無冠", "무테무칸", "Mutemukan", "無手無冠", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, "쌀", "g"],
  ]);
  S("고치현", "土佐鶴酒造", "도사쓰루", "Tosatsuru", "土佐鶴", [
    ["가라쿠치 준마이", "Karakuchi Junmai", "辛口純米", JM, 15, 30000, "쌀", "j"],
  ]);
  S("에히메현", "石鎚酒造", "이시즈치", "Ishizuchi", "石鎚", [
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 70000, YN, "g"],
    ["도쿠베츠 준마이", "Tokubetsu Junmai", "特別純米", TJ, 16, 40000, "마쓰야마미이", "j"],
  ]);
  S("에히메현", "梅錦山川", "우메니시키", "Umenishiki", "梅錦", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, YN, "g"],
  ]);
  S("에히메현", "成龍酒造", "이요 가기야", "Iyo Kagiya", "伊予賀儀屋", [
    ["무로카 준마이 구로 라벨", "Muroka Junmai Kuro Label", "無濾過 純米 黒ラベル", JM, 17, 45000, "마쓰야마미이", "n"],
  ]);
  S("에히메현", "協和酒造", "하쓰유키하이", "Hatsuyukihai", "初雪盃", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, "마쓰야마미이", "g"],
  ]);
  S("가가와현", "丸尾本店", "요로코비 가이진", "Yorokobi Gaijin", "悦凱陣", [
    ["준마이 무로카 나마겐슈 오마치", "Junmai Muroka Nama Genshu Omachi", "純米 無濾過生原酒 雄町", NA, 18, 50000, OM, "n"],
  ]);
  S("가가와현", "川鶴酒造", "가와쓰루", "Kawatsuru", "川鶴", [
    ["사누키 오마치", "Sanuki Omachi Junmai", "讃岐 雄町 純米", JM, 16, 45000, OM, "j"],
  ]);
  S("도쿠시마현", "三芳菊酒造", "미요시키쿠", "Miyoshikiku", "三芳菊", [
    ["준마이 긴죠 오마치", "Junmai Ginjo Omachi", "純米吟醸 雄町", JG, 16, 55000, OM, "n"],
  ]);
  S("도쿠시마현", "本家松浦酒造場", "나루토타이", "Narutotai", "鳴門鯛", [
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 60000, YN, "g"],
  ]);
  // ── 규슈
  S("후쿠오카현", "若竹屋酒造場", "와카타케야", "Wakatakeya", "若竹屋", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, YN, "g"],
  ]);
  S("후쿠오카현", "白糸酒造", "시라이토", "Shiraito", "白糸", [
    ["다나카 로쿠고 준마이", "Tanaka 65 Junmai", "田中六五", JM, 16, 40000, YN, "j"],
  ]);
  S("후쿠오카현", "喜多屋", "기타야", "Kitaya", "喜多屋", [
    ["다이긴죠 고쿠조", "Daiginjo Gokujo", "大吟醸 極醸", DG, 17, 80000, YN, "g"],
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, YN, "g"],
  ]);
  S("후쿠오카현", "杜の蔵", "고마구라", "Komagura", "独楽蔵", [
    ["겐", "Gen", "玄", "숙성 준마이", 16, 50000, YN, "j"],
  ]);
  S("후쿠오카현", "繁桝 高橋商店", "시게마스", "Shigemasu", "繁桝", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 16, 45000, YN, "g"],
  ]);
  S("사가현", "富久千代酒造", "나베시마", "Nabeshima", "鍋島", [
    ["도쿠베츠 혼죠조", "Tokubetsu Honjozo", "特別本醸造", TH, 16, 40000, "사가산 쌀", "j"],
    ["준마이 다이긴죠 야마다니시키", "Junmai Daiginjo Yamadanishiki", "純米大吟醸 山田錦", JD, 16, 120000, YN, "g"],
  ]);
  S("사가현", "天山酒造", "시치다", "Shichida", "七田", [
    ["준마이 75", "Junmai 75", "七割五分磨き 純米", JM, 17, 40000, YN, "j"],
    ["준마이 긴죠 오마치", "Junmai Ginjo Omachi", "純米吟醸 雄町", JG, 17, 50000, OM, "g"],
  ]);
  S("사가현", "東一 五町田酒造", "아즈마이치", "Azumaichi", "東一", [
    ["준마이 긴죠 야마다니시키", "Junmai Ginjo Yamadanishiki", "純米吟醸 山田錦", JG, 16, 50000, YN, "g"],
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 80000, YN, "g"],
  ]);
  S("사가현", "光武酒造場", "미쓰타케", "Mitsutake", "光武", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, YN, "g"],
  ]);
  S("사가현", "宗政酒造", "논노코", "Nonnoko", "のんのこ", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, YN, "g"],
  ]);
  S("나가사키현", "今里酒造", "로쿠주요슈", "Rokujuyoshu", "六十余洲", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 16, 50000, YN, "g"],
  ]);
  S("구마모토현", "熊本県酒造研究所", "고로", "Koro", "香露", [
    ["도쿠베츠 혼죠조", "Tokubetsu Honjozo", "特別本醸造", TH, 15, 35000, "쌀", "j"],
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 16, 50000, YN, "g"],
  ]);
  S("구마모토현", "千代の園酒造", "지요노소노", "Chiyonosono", "千代の園", [
    ["엑설 준마이 긴죠", "Excel Junmai Ginjo", "EXCEL 純米吟醸", JG, 15, 40000, YN, "g"],
  ]);
  S("구마모토현", "花の香酒造", "하나노카", "Hananoka", "花の香", [
    ["와호 준마이 다이긴죠", "Waho Junmai Daiginjo", "和穂 純米大吟醸", JD, 16, 70000, "쌀", "g"],
    ["우부스나", "Ubusuna", "産土 純米", JM, 14, 60000, "호가와", "j"],
  ]);
  S("오이타현", "八鹿酒造", "얏시카", "Yatsushika", "八鹿", [
    ["도쿠베츠 준마이", "Tokubetsu Junmai", "特別純米", TJ, 15, 35000, "쌀", "j"],
  ]);
  S("오이타현", "西の関", "니시노세키", "Nishinoseki", "西の関", [
    ["준마이", "Junmai", "純米", JM, 15, 30000, "쌀", "j"],
    ["다이긴죠", "Daiginjo", "大吟醸", DG, 16, 60000, YN, "g"],
  ]);
  S("미야자키현", "千徳酒造", "센토쿠", "Sentoku", "千徳", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, YN, "g"],
  ]);
  // ── 홋카이도
  S("홋카이도", "男山", "오토코야마", "Otokoyama", "男山", [
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 70000, YN, "g"],
    ["도쿠베츠 준마이", "Tokubetsu Junmai", "特別純米", TJ, 15, 35000, "쌀", "j"],
  ]);
  S("홋카이도", "高砂酒造", "고쿠시무소", "Kokushimuso", "国士無双", [
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 15, 60000, "기타시즈쿠", "g"],
    ["준마이", "Junmai", "純米", JM, 15, 30000, "홋카이도산 쌀", "j"],
  ]);
  S("홋카이도", "上川大雪酒造", "가미카와다이세쓰", "Kamikawa Taisetsu", "上川大雪", [
    ["도쿠베츠 준마이", "Tokubetsu Junmai", "特別純米", TJ, 15, 40000, "기타시즈쿠", "j"],
  ]);
  S("홋카이도", "二世古酒造", "니세코", "Niseko", "二世古", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 16, 45000, "긴푸", "g"],
  ]);
  S("홋카이도", "田中酒造", "다카라가와", "Takaragawa", "宝川", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, "긴푸", "g"],
  ]);
  S("홋카이도", "日本清酒", "지토세쓰루", "Chitosetsuru", "千歳鶴", [
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 15, 50000, "기타시즈쿠", "g"],
    ["다이긴죠", "Daiginjo", "大吟醸", DG, 15, 50000, YN, "g"],
  ]);
  S("홋카이도", "福司酒造", "후쿠쓰카사", "Fukutsukasa", "福司", [
    ["준마이", "Junmai", "純米", JM, 15, 30000, "홋카이도산 쌀", "j"],
  ]);
  S("홋카이도", "金滴酒造", "긴테키", "Kinteki", "金滴", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, "홋카이도산 쌀", "g"],
  ]);
  // ── 계절 한정 정례 제품 (가을 히야오로시 · 겨울 시보리타테 생주)
  S("니가타현", "八海醸造", "핫카이산", "Hakkaisan", "八海山", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 45000, "고햐쿠만고쿠", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 45000, "고햐쿠만고쿠", "n"],
  ]);
  S("니가타현", "朝日酒造", "구보타", "Kubota", "久保田", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 45000, "고햐쿠만고쿠", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 45000, "고햐쿠만고쿠", "n"],
  ]);
  S("니가타현", "菊水酒造", "기쿠스이", "Kikusui", "菊水", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 30000, "고햐쿠만고쿠", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 30000, "고햐쿠만고쿠", "n"],
  ]);
  S("니가타현", "麒麟山酒造", "기린잔", "Kirinzan", "麒麟山", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 35000, "고햐쿠만고쿠", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 35000, "고햐쿠만고쿠", "n"],
  ]);
  S("니가타현", "青木酒造", "가쿠레이", "Kakurei", "鶴齢", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 40000, "고햐쿠만고쿠", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 40000, "고햐쿠만고쿠", "n"],
  ]);
  S("야마가타현", "出羽桜酒造", "데와자쿠라", "Dewazakura", "出羽桜", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 40000, "데와산산", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 40000, "데와산산", "n"],
  ]);
  S("야마가타현", "楯の川酒造", "다테노카와", "Tatenokawa", "楯野川", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 45000, "데와산산", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 45000, "데와산산", "n"],
  ]);
  S("야마가타현", "亀の井酒造", "구도키조즈", "Kudoki Jozu", "くどき上手", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 45000, "미야마니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 45000, "미야마니시키", "n"],
  ]);
  S("야마가타현", "東北銘醸", "하쓰마고", "Hatsumago", "初孫", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 35000, "미야마니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 35000, "미야마니시키", "n"],
  ]);
  S("아키타현", "福禄寿酒造", "잇파쿠스이세이", "Ippaku Suisei", "一白水成", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 50000, "미야마니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 50000, "미야마니시키", "n"],
  ]);
  S("아키타현", "齋彌酒造店", "유키노보샤", "Yuki no Bosha", "雪の茅舎", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 50000, "아키타사케코마치", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 50000, "아키타사케코마치", "n"],
  ]);
  S("아키타현", "日の丸醸造", "만사쿠노하나", "Mansaku no Hana", "まんさくの花", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 45000, "아키타사케코마치", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 45000, "아키타사케코마치", "n"],
  ]);
  S("아키타현", "秋田清酒", "가리호", "Kariho", "刈穂", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 40000, "미야마니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 40000, "미야마니시키", "n"],
  ]);
  S("미야기현", "浦霞醸造元 佐浦", "우라카스미", "Urakasumi", "浦霞", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 40000, "사사니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 40000, "사사니시키", "n"],
  ]);
  S("미야기현", "一ノ蔵", "이치노쿠라", "Ichinokura", "一ノ蔵", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 35000, "구라노하나", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 35000, "구라노하나", "n"],
  ]);
  S("미야기현", "墨廼江酒造", "스미노에", "Suminoe", "墨廼江", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 40000, "구라노하나", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 40000, "구라노하나", "n"],
  ]);
  S("미야기현", "平孝酒造", "히타카미", "Hitakami", "日高見", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 45000, "히토메보레", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 45000, "히토메보레", "n"],
  ]);
  S("후쿠시마현", "大七酒造", "다이시치", "Daishichi", "大七", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 45000, "고햐쿠만고쿠", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 45000, "고햐쿠만고쿠", "n"],
  ]);
  S("후쿠시마현", "曙酒造", "덴메이", "Tenmei", "天明", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 45000, "유메노카", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 45000, "유메노카", "n"],
  ]);
  S("후쿠시마현", "奥の松酒造", "오쿠노마쓰", "Okunomatsu", "奥の松", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 35000, "유메노카", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 35000, "유메노카", "n"],
  ]);
  S("후쿠시마현", "末廣酒造", "스에히로", "Suehiro", "末廣", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 35000, "유메노카", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 35000, "유메노카", "n"],
  ]);
  S("이와테현", "南部美人", "난부비진", "Nanbu Bijin", "南部美人", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 45000, "긴오토메", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 45000, "긴오토메", "n"],
  ]);
  S("이와테현", "あさ開", "아사비라키", "Asabiraki", "あさ開", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 35000, "긴긴가", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 35000, "긴긴가", "n"],
  ]);
  S("아오모리현", "八戸酒造", "뭇쓰 핫센", "Mutsu Hassen", "陸奥八仙", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 45000, "하나후부키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 45000, "하나후부키", "n"],
  ]);
  S("도치기현", "せんきん", "센킨", "Senkin", "仙禽", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 50000, "야마다니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 50000, "야마다니시키", "n"],
  ]);
  S("나가노현", "宮坂醸造", "마스미", "Masumi", "真澄", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 40000, "미야마니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 40000, "미야마니시키", "n"],
  ]);
  S("나가노현", "大信州酒造", "다이신슈", "Daishinshu", "大信州", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 45000, "히토고코치", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 45000, "히토고코치", "n"],
  ]);
  S("나가노현", "湯川酒造店", "기소지", "Kisoji", "木曽路", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 40000, "미야마니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 40000, "미야마니시키", "n"],
  ]);
  S("야마나시현", "山梨銘醸", "시치켄", "Shichiken", "七賢", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 40000, "미야마니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 40000, "미야마니시키", "n"],
  ]);
  S("이시카와현", "車多酒造", "덴구마이", "Tengumai", "天狗舞", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 45000, "고햐쿠만고쿠", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 45000, "고햐쿠만고쿠", "n"],
  ]);
  S("이시카와현", "吉田酒造店", "데도리가와", "Tedorigawa", "手取川", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 45000, "고햐쿠만고쿠", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 45000, "고햐쿠만고쿠", "n"],
  ]);
  S("이시카와현", "福光屋", "가가토비", "Kagatobi", "加賀鳶", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 40000, "야마다니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 40000, "야마다니시키", "n"],
  ]);
  S("후쿠이현", "黒龍酒造", "고쿠류", "Kokuryu", "黒龍", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 50000, "고햐쿠만고쿠", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 50000, "고햐쿠만고쿠", "n"],
  ]);
  S("시즈오카현", "土井酒造場", "가이운", "Kaiun", "開運", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 45000, "야마다니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 45000, "야마다니시키", "n"],
  ]);
  S("시즈오카현", "磯自慢酒造", "이소지만", "Isojiman", "磯自慢", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 70000, "야마다니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 70000, "야마다니시키", "n"],
  ]);
  S("아이치현", "関谷醸造", "호라이센", "Horaisen", "蓬莱泉", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 40000, "유메긴가", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 40000, "유메긴가", "n"],
  ]);
  S("미에현", "清水清三郎商店", "사쿠", "Zaku", "作", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 50000, "야마다니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 50000, "야마다니시키", "n"],
  ]);
  S("시가현", "冨田酒造", "시치혼야리", "Shichi Hon Yari", "七本鎗", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 45000, "다마사카에", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 45000, "다마사카에", "n"],
  ]);
  S("교토부", "木下酒造", "다마가와", "Tamagawa", "玉川", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 45000, "기타니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 45000, "기타니시키", "n"],
  ]);
  S("나라현", "今西酒造", "미무로스기", "Mimurosugi", "みむろ杉", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 45000, "야마다니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 45000, "야마다니시키", "n"],
  ]);
  S("오사카부", "秋鹿酒造", "아키시카", "Akishika", "秋鹿", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 45000, "야마다니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 45000, "야마다니시키", "n"],
  ]);
  S("효고현", "剣菱酒造", "겐비시", "Kenbishi", "剣菱", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 40000, "야마다니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 40000, "야마다니시키", "n"],
  ]);
  S("와카야마현", "平和酒造", "기도", "Kid", "紀土", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 40000, "야마다니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 40000, "야마다니시키", "n"],
  ]);
  S("히로시마현", "相原酒造", "우고노쓰키", "Ugo no Tsuki", "雨後の月", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 50000, "하치탄니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 50000, "하치탄니시키", "n"],
  ]);
  S("히로시마현", "賀茂鶴酒造", "가모쓰루", "Kamotsuru", "賀茂鶴", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 35000, "하치탄니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 35000, "하치탄니시키", "n"],
  ]);
  S("히로시마현", "宝剣酒造", "호켄", "Hoken", "宝剣", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 45000, "하치탄니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 45000, "하치탄니시키", "n"],
  ]);
  S("야마구치현", "永山本家酒造場", "다카", "Taka", "貴", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 45000, "야마다니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 45000, "야마다니시키", "n"],
  ]);
  S("야마구치현", "八百新酒造", "간기", "Gangi", "雁木", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 50000, "야마다니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 50000, "야마다니시키", "n"],
  ]);
  S("고치현", "酔鯨酒造", "스이게이", "Suigei", "酔鯨", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 40000, "마쓰야마미이", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 40000, "마쓰야마미이", "n"],
  ]);
  S("고치현", "司牡丹酒造", "쓰카사보탄", "Tsukasabotan", "司牡丹", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 35000, "쌀", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 35000, "쌀", "n"],
  ]);
  S("에히메현", "石鎚酒造", "이시즈치", "Ishizuchi", "石鎚", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 45000, "마쓰야마미이", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 45000, "마쓰야마미이", "n"],
  ]);
  S("사가현", "富久千代酒造", "나베시마", "Nabeshima", "鍋島", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 50000, "야마다니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 50000, "야마다니시키", "n"],
  ]);
  S("사가현", "天山酒造", "시치다", "Shichida", "七田", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 45000, "야마다니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 45000, "야마다니시키", "n"],
  ]);
  S("사가현", "東一 五町田酒造", "아즈마이치", "Azumaichi", "東一", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 45000, "야마다니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 45000, "야마다니시키", "n"],
  ]);
  S("후쿠오카현", "喜多屋", "기타야", "Kitaya", "喜多屋", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 35000, "야마다니시키", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 35000, "야마다니시키", "n"],
  ]);
  S("구마모토현", "熊本県酒造研究所", "고로", "Koro", "香露", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 40000, "쌀", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 40000, "쌀", "n"],
  ]);
  S("홋카이도", "男山", "오토코야마", "Otokoyama", "男山", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 35000, "쌀", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 35000, "쌀", "n"],
  ]);
  S("홋카이도", "高砂酒造", "고쿠시무소", "Kokushimuso", "国士無双", [
    ["히야오로시", "Hiyaoroshi", "ひやおろし", "가을 한정 · 숙성 생쓰메", 16, 35000, "기타시즈쿠", "j"],
    ["시보리타테 나마겐슈", "Shiboritate Nama Genshu", "しぼりたて 生原酒", "겨울 한정 · 신주 생원주", 17, 35000, "기타시즈쿠", "n"],
  ]);
  // ── 미수록 양조장 대표 라인
  S("니가타현", "樋木酒造", "쓰루노토모", "Tsuru no Tomo", "鶴の友", [
    ["벳센", "Bessen", "別撰", HJ, 15, 40000, "고햐쿠만고쿠", "j"],
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 60000, "고햐쿠만고쿠", "g"],
  ]);
  S("니가타현", "原酒造", "고시노호마레", "Koshi no Homare", "越の誉", [
    ["준마이 다이긴죠 하쿠로", "Junmai Daiginjo Hakuro", "純米大吟醸 白籠", JD, 16, 60000, "야마다니시키", "g"],
    ["도쿠베츠 준마이", "Tokubetsu Junmai", "特別純米", TJ, 15, 30000, "고햐쿠만고쿠", "j"],
  ]);
  S("니가타현", "緑川酒造", "미도리카와", "Midorikawa", "緑川", [
    ["준마이 긴죠 미도리", "Junmai Ginjo Midori", "純米吟醸 緑", JG, 15, 50000, "고햐쿠만고쿠", "g"],
    ["유키", "Yuki Honjozo", "雪 本醸造", HJ, 15, 35000, "고햐쿠만고쿠", "j"],
  ]);
  S("니가타현", "苗場酒造", "가모스모리", "Kamosu Mori", "醸す森", [
    ["준마이 다이긴죠 나마", "Junmai Daiginjo Nama", "純米大吟醸 生酒", JD, 15, 60000, "고시탄레이", "n"],
  ]);
  S("니가타현", "村祐酒造", "무라스케", "Murayu", "村祐", [
    ["도키와 라벨 준마이 다이긴죠", "Tokiwa Label Junmai Daiginjo", "常盤ラベル 純米大吟醸", JD, 15, 60000, "고시탄레이", "g"],
    ["아카네 라벨 준마이 긴죠", "Akane Label Junmai Ginjo", "茜ラベル 純米吟醸", JG, 15, 50000, "고시탄레이", "g"],
  ]);
  S("니가타현", "越後鶴亀", "에치고쓰루카메", "Echigo Tsurukame", "越後鶴亀", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, "고햐쿠만고쿠", "g"],
  ]);
  S("후쿠시마현", "花泉酒造", "로만", "Roman", "ロ万", [
    ["준마이 긴죠 잇카이히이레", "Junmai Ginjo Ikkai Hiire", "純米吟醸 一回火入れ", JG, 16, 45000, "유메노카", "g"],
    ["가스미로만", "Kasumi Roman", "かすみロ万", JG, 16, 45000, "유메노카", "n"],
  ]);
  S("후쿠시마현", "国権酒造", "곳켄", "Kokken", "國権", [
    ["나쓰 오리가라미", "Natsu Origarami", "夏 おりがらみ", JG, 16, 45000, "유메노카", "n"],
  ]);
  S("미야기현", "川敬商店", "고가네사와", "Koganesawa", "黄金澤", [
    ["야마하이 준마이", "Yamahai Junmai", "山廃純米", YH, 15, 40000, "미야마니시키", "j"],
  ]);
  S("미야기현", "金の井酒造", "와타야", "Wataya", "綿屋", [
    ["도쿠베츠 준마이 미야마니시키", "Tokubetsu Junmai Miyamanishiki", "特別純米 美山錦", TJ, 16, 45000, "미야마니시키", "j"],
    ["준마이 다이긴죠 구라노하나", "Junmai Daiginjo Kurahana", "純米大吟醸 蔵の華", JD, 16, 80000, "구라노하나", "g"],
  ]);
  S("미야기현", "山和酒造店", "야마와", "Yamawa", "山和", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 16, 45000, "구라노하나", "g"],
  ]);
  S("아키타현", "山本酒造店", "시라타키", "Shirataki", "白瀑", [
    ["야마모토 퓨어 블랙", "Yamamoto Pure Black", "山本 ピュアブラック", JG, 16, 50000, "아키타사케코마치", "g"],
    ["야마모토 도카라", "Yamamoto Dokara", "山本 ド辛", JM, 15, 40000, "아키타사케코마치", "j"],
    ["야마모토 식스", "Yamamoto Six", "山本 シックス", JG, 16, 50000, "아키타사케코마치", "g"],
  ]);
  S("야마가타현", "酒田酒造", "조키겐", "Jokigen", "上喜元", [
    ["준마이 긴죠 오마치", "Junmai Ginjo Omachi", "純米吟醸 雄町", JG, 16, 50000, "오마치", "g"],
    ["준마이 긴죠 데와산산", "Junmai Ginjo Dewasansan", "純米吟醸 出羽燦々", JG, 16, 45000, "데와산산", "g"],
  ]);
  S("야마가타현", "冨士酒造", "에이코후지", "Eiko Fuji", "栄光冨士", [
    ["준마이 다이긴죠 나마 미야마니시키", "Junmai Daiginjo Nama Miyamanishiki", "純米大吟醸 無濾過生原酒 美山錦", JD, 16, 60000, "미야마니시키", "n"],
    ["호시마쓰리 준마이 긴죠", "Hoshimatsuri Junmai Ginjo", "星祭 純米吟醸", JG, 16, 50000, "데와산산", "n"],
  ]);
  S("도치기현", "井上清吉商店", "사와히메", "Sawahime", "澤姫", [
    ["신 지자케 센겐 다이긴죠", "Shin Jizake Sengen Daiginjo", "真・地酒宣言 大吟醸", DG, 16, 60000, "히토고코치", "g"],
  ]);
  S("도치기현", "松井酒造店", "마쓰노코토부키", "Matsunokotobuki", "松の寿", [
    ["준마이 긴죠 오마치", "Junmai Ginjo Omachi", "純米吟醸 雄町", JG, 16, 50000, "오마치", "g"],
  ]);
  S("도치기현", "飯沼銘醸", "스가타", "Sugata", "姿", [
    ["준마이 긴죠 무로카 나마겐슈", "Junmai Ginjo Muroka Nama Genshu", "純米吟醸 無濾過生原酒", JG, 17, 50000, "오마치", "n"],
  ]);
  S("이바라키현", "月の井酒造店", "쓰키노이", "Tsukinoi", "月の井", [
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 60000, "야마다니시키", "g"],
  ]);
  S("사이타마현", "小江戸鏡山酒造", "가가미야마", "Kagamiyama", "鏡山", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 16, 50000, "오마치", "g"],
  ]);
  S("지바현", "鍋店", "후도", "Fudo", "不動", [
    ["준마이 긴죠 나마겐슈 쓰루시 시보리", "Junmai Ginjo Tsurushi Shibori", "吊るし搾り 純米吟醸 生原酒", JG, 17, 60000, "야마다니시키", "n"],
  ]);
  S("도쿄도", "豊島屋本店", "야모리", "Yamori", "屋守", [
    ["준마이 무초세이 나마", "Junmai Muchosei Nama", "純米 無調整生", NA, 16, 50000, "하치탄니시키", "n"],
  ]);
  S("나가노현", "大澤酒造", "메이쿄시스이", "Meikyo Shisui", "明鏡止水", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 16, 50000, "미야마니시키", "g"],
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 80000, "야마다니시키", "g"],
  ]);
  S("나가노현", "高沢酒造", "호가", "Houka", "豊賀", [
    ["준마이 긴죠 나마겐슈", "Junmai Ginjo Nama Genshu", "純米吟醸 生原酒", JG, 17, 50000, "히토고코치", "n"],
  ]);
  S("나가노현", "若林醸造", "주로쿠다이 구로에몬", "Juroku-dai Kuroemon", "十六代九郎右衛門", [
    ["도쿠베츠 준마이 미야마니시키", "Tokubetsu Junmai Miyamanishiki", "特別純米 美山錦", TJ, 16, 45000, "미야마니시키", "j"],
  ]);
  S("기후현", "玉泉堂酒造", "레이센", "Reisen", "醴泉", [
    ["준마이 긴죠 아이야마", "Junmai Ginjo Aiyama", "純米吟醸 愛山", JG, 16, 70000, "아이야마", "g"],
  ]);
  S("기후현", "所酒造", "보지마야", "Bojimaya", "房島屋", [
    ["준마이 무로카 나마겐슈", "Junmai Muroka Nama Genshu", "純米 無濾過生原酒", NA, 17, 45000, "고햐쿠만고쿠", "n"],
  ]);
  S("기후현", "中島醸造", "고자에몬", "Kozaemon", "小左衛門", [
    ["준마이 긴죠 미야마니시키", "Junmai Ginjo Miyamanishiki", "純米吟醸 美山錦", JG, 16, 50000, "미야마니시키", "g"],
  ]);
  S("아이치현", "長珍酒造", "조친", "Chochin", "長珍", [
    ["도쿠베츠 준마이 무로카 나마겐슈", "Tokubetsu Junmai Muroka Nama Genshu", "特別純米 無濾過生原酒", TJ, 17, 45000, "쌀", "n"],
  ]);
  S("아이치현", "山忠本家酒造", "기쿄", "Gikyo", "義侠", [
    ["준마이 겐슈 60%", "Junmai Genshu 60%", "純米原酒 60%", JM, 17, 60000, "야마다니시키", "j"],
  ]);
  S("미에현", "寒紅梅酒造", "간코바이", "Kankobai", "寒紅梅", [
    ["준마이 긴죠 이세니시키", "Junmai Ginjo Isenishiki", "純米吟醸 伊勢錦", JG, 16, 45000, "이세니시키", "g"],
  ]);
  S("교토부", "藤岡酒造", "소쿠", "Sooku", "蒼空", [
    ["준마이 미야마니시키", "Junmai Miyamanishiki", "純米 美山錦", JM, 16, 45000, "미야마니시키", "j"],
    ["준마이 긴죠 야마다니시키", "Junmai Ginjo Yamadanishiki", "純米吟醸 山田錦", JG, 16, 55000, "야마다니시키", "g"],
  ]);
  S("히로시마현", "美和桜酒造", "미와자쿠라", "Miwazakura", "美和桜", [
    ["준마이 긴죠 핫탄니시키", "Junmai Ginjo Hattannishiki", "純米吟醸 八反錦", JG, 16, 45000, "하치탄니시키", "g"],
  ]);
  S("야마구치현", "はつもみぢ", "하라다", "Harada", "原田", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 16, 45000, "사이토노시즈쿠", "g"],
  ]);
  S("돗토리현", "大谷酒造", "다카이사미", "Takaisami", "鷹勇", [
    ["준마이 다이긴죠", "Junmai Daiginjo", "純米大吟醸", JD, 16, 70000, "야마다니시키", "g"],
    ["도쿠베츠 준마이 고리키", "Tokubetsu Junmai Goriki", "特別純米 強力", TJ, 16, 45000, "고리키", "j"],
  ]);
  S("시마네현", "米田酒造", "도요노아키", "Toyonoaki", "豊の秋", [
    ["준마이 긴죠 하나칸자시", "Junmai Ginjo Hanakanzashi", "純米吟醸 花かんざし", JG, 16, 45000, "사카미니시키", "g"],
  ]);
  S("후쿠오카현", "山口酒造場", "니와노우구이스", "Niwa no Uguisu", "庭のうぐいす", [
    ["도쿠베츠 준마이", "Tokubetsu Junmai", "特別純米", TJ, 15, 40000, "야마다니시키", "j"],
    ["우구이스 라벨 준마이 긴죠", "Uguisu Label Junmai Ginjo", "うぐいすラベル 純米吟醸", JG, 16, 50000, "야마다니시키", "g"],
  ]);
  S("후쿠오카현", "山の壽酒造", "야마노코토부키", "Yamanokotobuki", "山の壽", [
    ["준마이 긴죠 야마다니시키", "Junmai Ginjo Yamadanishiki", "純米吟醸 山田錦", JG, 16, 45000, "야마다니시키", "g"],
  ]);
  S("사가현", "小松酒造", "만레이", "Manrei", "万齢", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 45000, "야마다니시키", "g"],
  ]);
  S("구마모토현", "山村酒造", "레이잔", "Reizan", "れいざん", [
    ["준마이 긴죠", "Junmai Ginjo", "純米吟醸", JG, 15, 40000, "쌀", "g"],
  ]);

  /* ═════════ 위스키 ═════════ */
  {
    const SC = "스코틀랜드", SMS = "싱글 몰트 스카치", MALT = "맥아 보리";
    rows("whisky", "scotchLight", [
      ["글렌피딕 26년 그랑 쿠론", "Glenfiddich 26 Year Old Grande Couronne", SMS, 43.8, SC, "스페이사이드 더프타운", "William Grant & Sons", 900000, MALT, "scotchSherry"],
      ["글렌피딕 15년 솔레라", "Glenfiddich 15 Year Old Solera", SMS, 40, SC, "스페이사이드 더프타운", "William Grant & Sons", 110000, MALT],
      ["글렌피딕 25년 그랑 코르테스", "Glenfiddich Grand Cortes 25 Year Old", SMS, 40, SC, "스페이사이드 더프타운", "William Grant & Sons", 600000, MALT],
      ["글렌리벳 12년 일리싯 스틸", "The Glenlivet 12 Year Old Illicit Still", SMS, 48, SC, "스페이사이드", "Chivas Brothers (Pernod Ricard)", 90000, MALT],
      ["글렌리벳 25년", "The Glenlivet 25 Year Old", SMS, 43, SC, "스페이사이드", "Chivas Brothers (Pernod Ricard)", 800000, MALT],
      ["글렌리벳 나두라 퍼스트 필 셀렉션", "The Glenlivet Nàdurra First Fill Selection", SMS, 60, SC, "스페이사이드", "Chivas Brothers (Pernod Ricard)", 120000, MALT],
      ["글렌모렌지 19년", "Glenmorangie 19 Year Old", SMS, 43, SC, "하이랜드 테인", "Glenmorangie (LVMH)", 300000, MALT],
      ["글렌모렌지 A 테일 오브 케이크", "Glenmorangie A Tale of Cake", SMS, 46, SC, "하이랜드 테인", "Glenmorangie (LVMH)", 150000, MALT],
      ["글렌모렌지 스페셜 에디션 아스타르", "Glenmorangie Astar", SMS, 52.5, SC, "하이랜드 테인", "Glenmorangie (LVMH)", 140000, MALT],
      ["아드벡 25년", "Ardbeg 25 Year Old", SMS, 46, SC, "아일라", "Ardbeg (LVMH)", 1200000, MALT, "scotchPeat"],
      ["아드벡 19년 트레이그 바한", "Ardbeg Traigh Bhan 19 Year Old", SMS, 46.2, SC, "아일라", "Ardbeg (LVMH)", 500000, MALT, "scotchPeat"],
      ["아드벡 하이퍼노바", "Ardbeg Hypernova", SMS, 51.5, SC, "아일라", "Ardbeg (LVMH)", 250000, MALT, "scotchPeat"],
      ["라가불린 11년 오퍼맨 에디션", "Lagavulin 11 Year Old Offerman Edition", SMS, 46, SC, "아일라", "Diageo", 150000, MALT, "scotchPeat"],
      ["쿨일라 18년", "Caol Ila 18 Year Old", SMS, 43, SC, "아일라", "Diageo", 250000, MALT, "scotchPeat"],
      ["쿨일라 디스틸러스 에디션", "Caol Ila Distillers Edition", SMS, 43, SC, "아일라", "Diageo", 120000, MALT, "scotchPeat"],
      ["라프로익 25년", "Laphroaig 25 Year Old Cask Strength", SMS, 51.9, SC, "아일라", "Laphroaig (Suntory Global Spirits)", 900000, MALT, "scotchPeat"],
      ["라프로익 트리플 우드", "Laphroaig Triple Wood", SMS, 48, SC, "아일라", "Laphroaig (Suntory Global Spirits)", 110000, MALT, "scotchPeat"],
      ["보모어 25년", "Bowmore 25 Year Old", SMS, 43, SC, "아일라", "Bowmore (Suntory Global Spirits)", 700000, MALT, "scotchPeat"],
      ["보모어 10년 다크 앤 인텐스", "Bowmore 10 Year Old Dark & Intense", SMS, 40, SC, "아일라", "Bowmore (Suntory Global Spirits)", 90000, MALT, "scotchPeat"],
      ["부나하벤 25년", "Bunnahabhain 25 Year Old", SMS, 46.3, SC, "아일라", "Distell (Heaven Hill)", 700000, MALT, "scotchSherry"],
      ["브룩라디 아일라 발리", "Bruichladdich Islay Barley", SMS, 50, SC, "아일라", "Bruichladdich (Rémy Cointreau)", 100000, MALT],
      ["포트 샬롯 아일라 발리", "Port Charlotte Islay Barley", SMS, 50, SC, "아일라", "Bruichladdich (Rémy Cointreau)", 110000, MALT, "scotchPeat"],
      ["킬호만 로크 고름", "Kilchoman Loch Gorm", SMS, 46, SC, "아일라", "Kilchoman", 130000, MALT, "scotchPeat"],
      ["아드나호 이너규럴 릴리스", "Ardnahoe Inaugural Release", SMS, 50, SC, "아일라", "Hunter Laing", 150000, MALT, "scotchPeat"],
      ["탈리스커 25년", "Talisker 25 Year Old", SMS, 45.8, SC, "아일랜즈 스카이섬", "Diageo", 700000, MALT, "scotchPeat"],
      ["하이랜드 파크 21년", "Highland Park 21 Year Old", SMS, 46, SC, "아일랜즈 오크니", "Edrington", 450000, MALT],
      ["하이랜드 파크 25년", "Highland Park 25 Year Old", SMS, 46, SC, "아일랜즈 오크니", "Edrington", 900000, MALT],
      ["스카파 글란사", "Scapa Glansa", SMS, 40, SC, "아일랜즈 오크니", "Chivas Brothers (Pernod Ricard)", 80000, MALT],
      ["아란 18년", "Arran 18 Year Old", SMS, 46, SC, "아일랜즈 아란섬", "Isle of Arran Distillers", 180000, MALT],
      ["아란 셰리 캐스크", "Arran Sherry Cask The Bodega", SMS, 55.8, SC, "아일랜즈 아란섬", "Isle of Arran Distillers", 110000, MALT, "scotchSherry"],
      ["주라 18년", "Jura 18 Year Old", SMS, 44, SC, "아일랜즈 주라섬", "Whyte & Mackay", 150000, MALT],
      ["레작 18년", "Ledaig 18 Year Old", SMS, 46.3, SC, "아일랜즈 멀섬", "Distell (Heaven Hill)", 250000, MALT, "scotchPeat"],
      ["스프링뱅크 18년", "Springbank 18 Year Old", SMS, 46, SC, "캠벨타운", "J&A Mitchell", 700000, MALT],
      ["롱로 18년", "Longrow 18 Year Old", SMS, 46, SC, "캠벨타운", "J&A Mitchell", 600000, MALT, "scotchPeat"],
      ["킬커란 8년 캐스크 스트렝스", "Kilkerran 8 Year Old Cask Strength", SMS, 56.9, SC, "캠벨타운", "Mitchell's Glengyle", 150000, MALT],
      ["글렌 스코샤 15년", "Glen Scotia 15 Year Old", SMS, 46, SC, "캠벨타운", "Loch Lomond Group", 120000, MALT],
      ["글렌 스코샤 빅토리아나", "Glen Scotia Victoriana", SMS, 54.2, SC, "캠벨타운", "Loch Lomond Group", 110000, MALT],
      ["오켄토션 18년", "Auchentoshan 18 Year Old", SMS, 43, SC, "로우랜드", "Morrison Bowmore (Suntory)", 180000, MALT],
      ["글렌킨치 디스틸러스 에디션", "Glenkinchie Distillers Edition", SMS, 43, SC, "로우랜드", "Diageo", 110000, MALT],
      ["블라드녹 11년", "Bladnoch 11 Year Old", SMS, 46.7, SC, "로우랜드", "Bladnoch Distillery", 100000, MALT],
      ["달모어 25년", "The Dalmore 25 Year Old", SMS, 42, SC, "하이랜드", "Whyte & Mackay", 1000000, MALT, "scotchSherry"],
      ["달모어 14년", "The Dalmore 14 Year Old", SMS, 43, SC, "하이랜드", "Whyte & Mackay", 120000, MALT, "scotchSherry"],
      ["오반 18년", "Oban 18 Year Old", SMS, 43, SC, "웨스트 하이랜드", "Diageo", 300000, MALT],
      ["오반 디스틸러스 에디션", "Oban Distillers Edition", SMS, 43, SC, "웨스트 하이랜드", "Diageo", 150000, MALT],
      ["클라인리시 디스틸러스 에디션", "Clynelish Distillers Edition", SMS, 43, SC, "하이랜드", "Diageo", 130000, MALT],
      ["글렌드로낙 캐스크 스트렝스", "GlenDronach Cask Strength", SMS, 58.6, SC, "하이랜드", "Brown-Forman", 150000, MALT, "scotchSherry"],
      ["글렌드로낙 10년 포그", "GlenDronach 10 Year Old Forgue", SMS, 43, SC, "하이랜드", "Brown-Forman", 90000, MALT, "scotchSherry"],
      ["벤리악 21년", "BenRiach 21 Year Old Four Cask Matured", SMS, 46, SC, "스페이사이드", "Brown-Forman", 300000, MALT],
      ["벤리악 더 트웰브", "BenRiach The Twelve", SMS, 46, SC, "스페이사이드", "Brown-Forman", 90000, MALT, "scotchSherry"],
      ["글렌알라키 10년 캐스크 스트렝스", "GlenAllachie 10 Year Old Cask Strength", SMS, 57, SC, "스페이사이드", "The GlenAllachie Distillers", 130000, MALT, "scotchSherry"],
      ["글렌알라키 8년", "GlenAllachie 8 Year Old", SMS, 46, SC, "스페이사이드", "The GlenAllachie Distillers", 70000, MALT],
      ["크래겐모어 디스틸러스 에디션", "Cragganmore Distillers Edition", SMS, 40, SC, "스페이사이드", "Diageo", 110000, MALT],
      ["모틀락 20년 코위스 블루 실", "Mortlach 20 Year Old Cowie's Blue Seal", SMS, 43.4, SC, "스페이사이드 더프타운", "Diageo", 450000, MALT, "scotchSherry"],
      ["글렌로시스 25년", "The Glenrothes 25 Year Old", SMS, 43, SC, "스페이사이드", "Edrington", 700000, MALT, "scotchSherry"],
      ["글렌로시스 위스키 메이커스 컷", "The Glenrothes Whisky Maker's Cut", SMS, 48.8, SC, "스페이사이드", "Edrington", 110000, MALT, "scotchSherry"],
      ["탐두 15년", "Tamdhu 15 Year Old", SMS, 46, SC, "스페이사이드", "Ian Macleod Distillers", 150000, MALT, "scotchSherry"],
      ["탐두 배치 스트렝스", "Tamdhu Batch Strength", SMS, 58, SC, "스페이사이드", "Ian Macleod Distillers", 140000, MALT, "scotchSherry"],
      ["글렌고인 21년", "Glengoyne 21 Year Old", SMS, 43, SC, "하이랜드", "Ian Macleod Distillers", 350000, MALT, "scotchSherry"],
      ["글렌고인 캐스크 스트렝스", "Glengoyne Cask Strength", SMS, 59, SC, "하이랜드", "Ian Macleod Distillers", 130000, MALT, "scotchSherry"],
      ["토마틴 25년", "Tomatin 25 Year Old", SMS, 46, SC, "하이랜드", "Tomatin Distillery", 400000, MALT],
      ["토마틴 쿠 보칸", "Tomatin Cù Bòcan", SMS, 46, SC, "하이랜드", "Tomatin Distillery", 70000, MALT, "scotchPeat"],
      ["딘스턴 18년", "Deanston 18 Year Old", SMS, 46.3, SC, "하이랜드", "Distell (Heaven Hill)", 200000, MALT],
      ["애버펠디 21년", "Aberfeldy 21 Year Old", SMS, 40, SC, "하이랜드", "John Dewar & Sons (Bacardi)", 300000, MALT],
      ["로열 브라클라 18년", "Royal Brackla 18 Year Old", SMS, 46, SC, "하이랜드", "John Dewar & Sons (Bacardi)", 250000, MALT, "scotchSherry"],
      ["올드 풀트니 18년", "Old Pulteney 18 Year Old", SMS, 46, SC, "하이랜드 윅", "Inver House", 200000, MALT],
      ["발블레어 15년", "Balblair 15 Year Old", SMS, 46, SC, "하이랜드", "Inver House", 150000, MALT],
      ["안녹 18년", "anCnoc 18 Year Old", SMS, 46, SC, "하이랜드", "Inver House", 180000, MALT],
      ["글렌 그란트 15년 배치 스트렝스", "Glen Grant 15 Year Old Batch Strength", SMS, 50, SC, "스페이사이드", "Campari", 110000, MALT],
      ["카듀 15년", "Cardhu 15 Year Old", SMS, 40, SC, "스페이사이드", "Diageo", 110000, MALT],
      ["싱글톤 더프타운 18년", "The Singleton of Dufftown 18 Year Old", SMS, 40, SC, "스페이사이드 더프타운", "Diageo", 150000, MALT],
      ["롱몬 18년", "Longmorn 18 Year Old", SMS, 48, SC, "스페이사이드", "Chivas Brothers (Pernod Ricard)", 250000, MALT],
      ["아벨라워 12년 논 칠필터드", "Aberlour 12 Year Old Non Chill-Filtered", SMS, 48, SC, "스페이사이드", "Chivas Brothers (Pernod Ricard)", 100000, MALT, "scotchSherry"],
      ["발레친 10년", "Ballechin 10 Year Old", SMS, 46, SC, "하이랜드", "Signatory Vintage (Edradour)", 130000, MALT, "scotchPeat"],
      ["린도어스 애비 캐스크 스트렝스", "Lindores Abbey Casks of Lindores", SMS, 49.4, SC, "로우랜드 파이프", "Lindores Abbey Distillery", 100000, MALT],
      ["킹스반스 발코미", "Kingsbarns Balcomie", SMS, 46, SC, "로우랜드 파이프", "Wemyss Family", 90000, MALT, "scotchSherry"],
      ["토라바이그 올트 글란", "Torabhaig Allt Gleann", SMS, 46, SC, "아일랜즈 스카이섬", "Mossburn Distillers", 100000, MALT, "scotchPeat"],
      ["울프번 오로라", "Wolfburn Aurora", SMS, 46, SC, "하이랜드 서소", "Wolfburn Distillery", 80000, MALT, "scotchSherry"],
    ]);
    const US = "미국", KY = "켄터키", MB = "옥수수/호밀/맥아 보리", RM = "호밀/옥수수/맥아 보리";
    rows("whisky", "bourbon", [
      ["패피 반 윙클 패밀리 리저브 15년", "Old Rip Van Winkle Pappy Van Winkle's Family Reserve 15 Year", "켄터키 스트레이트 휘티드 버번", 53.5, US, KY, "Buffalo Trace (Van Winkle)", 3500000, "옥수수/밀/맥아 보리"],
      ["올드 리프 반 윙클 10년", "Old Rip Van Winkle 10 Year Old", "켄터키 스트레이트 휘티드 버번", 53.5, US, KY, "Buffalo Trace (Van Winkle)", 1500000, "옥수수/밀/맥아 보리"],
      ["버팔로 트레이스 콜로널 E.H. 테일러 배럴 프루프", "E.H. Taylor Jr. Barrel Proof", "켄터키 스트레이트 버번 · 배럴 프루프", 65, US, KY, "Buffalo Trace Distillery", 350000, MB],
      ["토마스 H. 핸디 사제락 라이", "Thomas H. Handy Sazerac Straight Rye", "스트레이트 라이 · 배럴 프루프", 64, US, KY, "Buffalo Trace Distillery", 500000, RM],
      ["사제락 18년", "Sazerac 18 Year Old Rye", "스트레이트 라이", 45, US, KY, "Buffalo Trace Distillery", 700000, RM],
      ["윌리엄 라루 웰러", "William Larue Weller", "켄터키 스트레이트 휘티드 버번 · 배럴 프루프", 64, US, KY, "Buffalo Trace Distillery", 1200000, "옥수수/밀/맥아 보리"],
      ["러셀스 리저브 13년", "Russell's Reserve 13 Year Old", "켄터키 스트레이트 버번 · 배럴 프루프", 57.4, US, KY, "Wild Turkey", 300000, MB],
      ["와일드 터키 마스터스 킵", "Wild Turkey Master's Keep", "켄터키 스트레이트 버번", 50, US, KY, "Wild Turkey", 250000, MB],
      ["포 로지스 리미티드 에디션 스몰 배치", "Four Roses Limited Edition Small Batch", "켄터키 스트레이트 버번 · 배럴 프루프", 55, US, KY, "Four Roses (Kirin)", 300000, MB],
      ["에반 윌리엄스 12년 레드 라벨", "Evan Williams 12 Year Old Red Label", "켄터키 스트레이트 버번", 50.5, US, KY, "Heaven Hill", 200000, MB],
      ["올드 포레스터 버스데이 버번", "Old Forester Birthday Bourbon", "켄터키 스트레이트 버번", 50, US, KY, "Brown-Forman", 400000, MB],
      ["올드 포레스터 킹 오브 켄터키", "Old Forester King of Kentucky", "켄터키 스트레이트 버번 · 배럴 프루프", 64, US, KY, "Brown-Forman", 800000, MB],
      ["우드포드 리저브 휘트", "Woodford Reserve Wheat Whiskey", "켄터키 스트레이트 휘트 위스키", 45.2, US, KY, "Brown-Forman", 80000, "밀/옥수수/맥아 보리"],
      ["메이커스 마크 프라이빗 셀렉션", "Maker's Mark Private Selection", "켄터키 스트레이트 휘티드 버번 · 캐스크 스트렝스", 55, US, KY, "Maker's Mark", 130000, "옥수수/밀/맥아 보리"],
      ["엘라이저 크레이그 토스티드 배럴", "Elijah Craig Toasted Barrel", "켄터키 스트레이트 버번", 47, US, KY, "Heaven Hill", 80000, MB],
      ["노브 크릭 12년", "Knob Creek 12 Year Old", "켄터키 스트레이트 버번", 50, US, KY, "Jim Beam (Suntory Global Spirits)", 120000, MB],
      ["짐 빔 라이", "Jim Beam Rye", "켄터키 스트레이트 라이", 45, US, KY, "Jim Beam (Suntory Global Spirits)", 35000, RM],
      ["미크터스 토스티드 배럴 버번", "Michter's US*1 Toasted Barrel Finish Bourbon", "켄터키 스트레이트 버번", 45.7, US, KY, "Michter's Distillery", 200000, MB],
      ["잭 다니엘 싱글 배럴 라이", "Jack Daniel's Single Barrel Rye", "테네시 라이 위스키", 47, US, "테네시 린치버그", "Jack Daniel Distillery", 80000, "호밀/옥수수/맥아 보리"],
      ["잭 다니엘 시나트라 셀렉트", "Jack Daniel's Sinatra Select", "테네시 위스키", 45, US, "테네시 린치버그", "Jack Daniel Distillery", 250000, "옥수수/호밀/맥아 보리"],
      ["넬슨스 그린 브라이어 테네시 위스키", "Nelson's Green Brier Tennessee Whiskey", "테네시 위스키", 45.5, US, "테네시 내슈빌", "Nelson's Green Brier Distillery", 60000, "옥수수/밀/맥아 보리"],
      ["우드인빌 스트레이트 버번", "Woodinville Straight Bourbon", "스트레이트 버번", 45, US, "워싱턴", "Woodinville Whiskey Co. (Moët Hennessy)", 70000, MB],
      ["바즈타운 버번 컴퍼니 디스커버리 시리즈", "Bardstown Bourbon Company Discovery Series", "블렌디드 스트레이트 버번", 55, US, KY, "Bardstown Bourbon Company", 150000, MB],
      ["레블 10년 싱글 배럴", "Rebel 10 Year Single Barrel", "켄터키 스트레이트 휘티드 버번", 50, US, KY, "Lux Row Distillers", 70000, "옥수수/밀/맥아 보리"],
      ["블러드 오스 팩트", "Blood Oath Pact", "켄터키 스트레이트 버번", 49.3, US, KY, "Lux Row Distillers", 150000, MB],
      ["휘슬피그 15년 에스테이트 오크 라이", "WhistlePig 15 Year Old Estate Oak Rye", "스트레이트 라이", 46, US, "버몬트", "WhistlePig", 300000, "호밀"],
      ["바질 헤이든 다크 라이", "Basil Hayden Dark Rye", "블렌디드 라이", 40, US, KY, "Jim Beam (Suntory Global Spirits)", 60000, "호밀"],
    ]);
    rows("whisky", "japanese", [
      ["야마자키 셰리 캐스크", "The Yamazaki Sherry Cask", "재패니즈 싱글 몰트", 48, "일본", "오사카 야마자키", "Suntory", 3000000, MALT, "scotchSherry"],
      ["하쿠슈 셰리 캐스크", "The Hakushu Sherry Cask", "재패니즈 싱글 몰트", 48, "일본", "야마나시 하쿠슈", "Suntory", 2500000, MALT],
      ["히비키 12년", "Hibiki 12 Year Old", "재패니즈 블렌디드", 43, "일본", "—", "Suntory", 400000, "맥아 보리/곡물"],
      ["산토리 스페셜 리저브", "Suntory Special Reserve", "재패니즈 블렌디드", 40, "일본", "—", "Suntory", 40000, "맥아 보리/곡물"],
      ["산토리 크레스트 12년", "Suntory Crest 12 Year Old", "재패니즈 블렌디드", 43, "일본", "—", "Suntory", 200000, "맥아 보리/곡물"],
      ["요이치 피티 앤 솔티", "Yoichi Peaty & Salty", "재패니즈 싱글 몰트", 55, "일본", "홋카이도 요이치", "Nikka", 300000, MALT, "scotchPeat"],
      ["미야기쿄 셰리 앤 스위트", "Miyagikyo Sherry & Sweet", "재패니즈 싱글 몰트", 55, "일본", "미야기 센다이", "Nikka", 300000, MALT, "scotchSherry"],
      ["다케쓰루 21년 퓨어 몰트", "Taketsuru 21 Year Old Pure Malt", "재패니즈 블렌디드 몰트", 43, "일본", "—", "Nikka", 1000000, MALT],
      ["닛카 퓨어 몰트 블랙", "Nikka Pure Malt Black", "재패니즈 블렌디드 몰트", 43, "일본", "—", "Nikka", 150000, MALT],
      ["치치부 더 피티드", "Chichibu The Peated", "재패니즈 싱글 몰트", 55, "일본", "사이타마 지치부", "Venture Whisky", 400000, MALT, "scotchPeat"],
      ["이치로즈 몰트 앤 그레인 재패니즈 블렌디드 리미티드", "Ichiro's Malt & Grain Japanese Blended Whisky Limited Edition", "재패니즈 블렌디드", 48, "일본", "사이타마 지치부", "Venture Whisky", 250000, "맥아 보리/곡물"],
      ["마르스 고마가타케 셰리 앤 아메리칸 화이트 오크", "Mars Komagatake Sherry & American White Oak", "재패니즈 싱글 몰트", 48, "일본", "나가노 고마가타케", "Hombo Shuzo", 200000, MALT, "scotchSherry"],
      ["가노스케 싱글 몰트 피티드", "Kanosuke Single Malt Peated", "재패니즈 싱글 몰트", 59, "일본", "가고시마 히오키", "Komasa Jyozo", 250000, MALT, "scotchPeat"],
      ["앗케시 싱글 몰트 다이세쓰", "Akkeshi Single Malt Taisetsu", "재패니즈 싱글 몰트", 55, "일본", "홋카이도 앗케시", "Kenten Jitsugyo", 300000, MALT, "scotchPeat"],
      ["사부로마루 I 더 매지션", "Saburomaru I The Magician", "재패니즈 싱글 몰트", 48, "일본", "도야마", "Wakatsuru Shuzo", 200000, MALT, "scotchPeat"],
    ]);
  }

  /* ═════════ 꼬냑 · 브랜디 ═════════ */
  {
    const C = "꼬냑", UB = "위니 블랑", AR = "아르마냑", ARG = "바코 블랑/위니 블랑/콜롱바르/폴 블랑슈", CAL = "사과(·배)";
    rows("cognac", "cognac", [
      ["헤네시 VS 리미티드 에디션", "Hennessy VS Limited Edition", "꼬냑 VS", 40, F, C, "Jas Hennessy & Co. (LVMH)", 60000, UB],
      ["헤네시 블랙", "Hennessy Black", "꼬냑", 43, F, C, "Jas Hennessy & Co. (LVMH)", 60000, UB],
      ["헤네시 파인 드 코냑", "Hennessy Fine de Cognac", "꼬냑 VSOP급", 40, F, C, "Jas Hennessy & Co. (LVMH)", 70000, UB],
      ["헤네시 프리베", "Hennessy Privé", "꼬냑", 40, F, C, "Jas Hennessy & Co. (LVMH)", 500000, UB],
      ["레미 마르탱 VSOP 마추어 캐스크 피니시", "Rémy Martin VSOP Mature Cask Finish", "꼬냑 VSOP · 핀 샹파뉴", 40, F, "꼬냑 핀 샹파뉴", "Rémy Martin", 80000, UB],
      ["레미 마르탱 엑스트라", "Rémy Martin Extra Perfection", "꼬냑 · 엑스트라", 40, F, "꼬냑 핀 샹파뉴", "Rémy Martin", 900000, UB],
      ["레미 마르탱 1898", "Rémy Martin 1898", "꼬냑 · 핀 샹파뉴", 40, F, "꼬냑 핀 샹파뉴", "Rémy Martin", 150000, UB],
      ["마르텔 VSOP 레드 배럴", "Martell VSOP Aged in Red Barrels", "꼬냑 VSOP", 40, F, C, "Martell", 70000, UB],
      ["마르텔 엑스트라", "Martell Extra", "꼬냑 · 엑스트라", 40, F, C, "Martell", 900000, UB],
      ["마르텔 코르동 블루 인텐스", "Martell Cordon Bleu Intense", "꼬냑", 40, F, "꼬냑 보르드리", "Martell", 250000, UB],
      ["쿠르부아지에 12년", "Courvoisier 12 Year Old", "꼬냑", 40, F, C, "Courvoisier", 100000, UB],
      ["쿠르부아지에 21년", "Courvoisier 21 Year Old", "꼬냑", 40, F, C, "Courvoisier", 350000, UB],
      ["쿠르부아지에 나폴레옹 파인 샹파뉴", "Courvoisier Napoléon Fine Champagne", "꼬냑 나폴레옹 · 핀 샹파뉴", 40, F, "꼬냑 핀 샹파뉴", "Courvoisier", 150000, UB],
      ["카뮈 VSOP 보르드리", "Camus VSOP Borderies", "꼬냑 VSOP · 보르드리", 40, F, "꼬냑 보르드리", "Camus", 80000, UB],
      ["카뮈 XO 일 드 레 클리프사이드 셀러", "Camus Île de Ré Cliffside Cellar XO", "꼬냑 XO · 일 드 레", 40, F, "꼬냑 봉 부아 (일 드 레)", "Camus", 250000, UB],
      ["카뮈 XO 엘레강스", "Camus XO Elegance", "꼬냑 XO", 40, F, C, "Camus", 200000, UB],
      ["오타르 XO 골드", "Otard XO Gold", "꼬냑 XO", 40, F, C, "Baron Otard (Bacardi)", 180000, UB],
      ["오타르 나폴레옹", "Otard Napoléon", "꼬냑 나폴레옹", 40, F, C, "Baron Otard (Bacardi)", 90000, UB],
      ["하인 빈티지 그랑드 샹파뉴", "Hine Grande Champagne Vintage", "꼬냑 · 빈티지 그랑드 샹파뉴", 40, F, "꼬냑 그랑드 샹파뉴", "Thomas Hine & Co", 350000, UB],
      ["델라맹 페일 앤 드라이 XO", "Delamain Pale & Dry XO", "꼬냑 XO", 40, F, "꼬냑 그랑드 샹파뉴", "Delamain", 180000, UB],
      ["델라맹 트레 브네라블", "Delamain Très Vénérable", "꼬냑 · 그랑드 샹파뉴", 40, F, "꼬냑 그랑드 샹파뉴", "Delamain", 500000, UB],
      ["프라팽 VS 그랑드 샹파뉴", "Frapin VS Luxe Grande Champagne", "꼬냑 VS · 그랑드 샹파뉴", 40, F, "꼬냑 그랑드 샹파뉴", "Frapin", 60000, UB],
      ["피에르 페랑 앙브르", "Pierre Ferrand Ambre Grande Champagne", "꼬냑 · 그랑드 샹파뉴", 40, F, "꼬냑 그랑드 샹파뉴", "Maison Ferrand", 60000, UB],
      ["피에르 페랑 앙세스트랄", "Pierre Ferrand Ancestrale", "꼬냑 · 그랑드 샹파뉴", 40, F, "꼬냑 그랑드 샹파뉴", "Maison Ferrand", 700000, UB],
      ["장 뤽 파스케 레 코냑 드 그랑드 샹파뉴 마리 폴린", "Jean-Luc Pasquet Marie Pauline", "꼬냑 · 그랑드 샹파뉴", 40, F, "꼬냑 그랑드 샹파뉴", "Jean-Luc Pasquet", 70000, UB],
      ["장 뤽 파스케 레 코냑 드 그랑드 샹파뉴 레스크", "Jean-Luc Pasquet L'Esprit de Famille", "꼬냑 · 그랑드 샹파뉴", 41, F, "꼬냑 그랑드 샹파뉴", "Jean-Luc Pasquet", 250000, UB],
      ["발랭 테르시니에 XO 비에유 레제르브", "Vallein Tercinier XO Vieille Réserve", "꼬냑 XO", 40, F, C, "Vallein Tercinier", 150000, UB],
      ["그로스페랭 그랑드 샹파뉴 N°42", "Grosperrin Grande Champagne N°42", "꼬냑 · 그랑드 샹파뉴", 42, F, "꼬냑 그랑드 샹파뉴", "Grosperrin", 300000, UB],
      ["레로 XO", "Lhéraud XO", "꼬냑 XO · 프티트 샹파뉴", 42, F, "꼬냑 프티트 샹파뉴", "Lhéraud", 150000, UB],
      ["마르셀 라뇨 레제르브 스페시알", "Marcel Ragnaud Réserve Spéciale", "꼬냑 · 그랑드 샹파뉴", 40, F, "꼬냑 그랑드 샹파뉴", "Marcel Ragnaud", 120000, UB],
      ["폴 마리 에 피스 칼리스테", "Paul-Marie & Fils Calliste", "꼬냑 · 그랑드 샹파뉴", 42, F, "꼬냑 그랑드 샹파뉴", "Paul-Marie & Fils", 200000, UB],
      ["샤토 몽티포 나폴레옹", "Château Montifaud Napoléon Petite Champagne", "꼬냑 나폴레옹 · 프티트 샹파뉴", 40, F, "꼬냑 프티트 샹파뉴", "Château Montifaud", 100000, UB],
      ["오지에 로세아니크", "Augier L'Océanique", "꼬냑 · 일 도레롱", 40, F, "꼬냑 봉 부아", "Augier", 100000, UB],
      ["뫼코 XO", "Meukow XO", "꼬냑 XO", 40, F, C, "Meukow", 130000, UB],
      ["뫼코 VSOP 슈페리어", "Meukow VSOP Superior", "꼬냑 VSOP", 40, F, C, "Meukow", 60000, UB],
      ["크루아제 XO", "Croizet XO", "꼬냑 XO", 40, F, C, "Croizet", 150000, UB],
      ["도베 슈페리어", "Dobbé XO", "꼬냑 XO", 40, F, C, "Dobbé", 120000, UB],
      ["쥘 고트레 XO", "Jules Gautret XO", "꼬냑 XO", 40, F, C, "Jules Gautret", 100000, UB],
      ["나바르 그랑드 샹파뉴 비에유 레제르브", "Navarre Vieille Réserve Grande Champagne", "꼬냑 · 그랑드 샹파뉴", 42, F, "꼬냑 그랑드 샹파뉴", "Navarre", 250000, UB],
      ["에르미타주 그랑드 샹파뉴 20년", "Hermitage 20 Year Old Grande Champagne", "꼬냑 · 그랑드 샹파뉴", 40, F, "꼬냑 그랑드 샹파뉴", "Hermitage Cognac", 250000, UB],
      ["기용 팽튀로 레제르브 비에유", "Guillon-Painturaud Réserve Vieille", "꼬냑 · 그랑드 샹파뉴", 41, F, "꼬냑 그랑드 샹파뉴", "Guillon-Painturaud", 120000, UB],
      ["장 필루 셉 도르", "Jean Fillioux Cep d'Or", "꼬냑 · 그랑드 샹파뉴", 41, F, "꼬냑 그랑드 샹파뉴", "Jean Fillioux", 120000, UB],
      ["고데 앙타르크티카 아이시 화이트", "Godet Antarctica Icy White", "꼬냑 · 화이트", 40, F, C, "Godet", 70000, UB],
      ["바슈 가브리엘슨 퓨어 앤 러스틱", "Bache-Gabrielsen Pure & Rustic", "꼬냑", 40, F, C, "Bache-Gabrielsen", 60000, UB],
      ["브리예 VSOP 프티트 샹파뉴", "Brillet VSOP Petite Champagne", "꼬냑 VSOP · 프티트 샹파뉴", 40, F, "꼬냑 프티트 샹파뉴", "J.R. Brillet", 70000, UB],
      ["ABK6 XO 패밀리 리저브", "ABK6 XO Family Reserve", "꼬냑 XO", 40, F, "꼬냑 핀 부아", "ABK6 (Abecassis)", 150000, UB],
      ["ABK6 아이스", "ABK6 Ice Cognac", "꼬냑 · 아이스", 40, F, C, "ABK6 (Abecassis)", 50000, UB],
      ["루이 루아예 포스 53 VSOP", "Louis Royer Force 53 VSOP", "꼬냑 VSOP · 하이 프루프", 53, F, C, "Louis Royer", 70000, UB],
      ["루이 루아예 XO", "Louis Royer XO", "꼬냑 XO", 40, F, C, "Louis Royer", 150000, UB],
      ["파크 XO 시가 블렌드", "Park XO Cigar Blend", "꼬냑 XO · 그랑드 샹파뉴", 40, F, "꼬냑 그랑드 샹파뉴", "Park Cognac", 150000, UB],
      ["파크 미즈나라", "Park Borderies Mizunara", "꼬냑 · 보르드리 (미즈나라 피니시)", 43, F, "꼬냑 보르드리", "Park Cognac", 100000, UB],
      ["샤토 폴 메이 XO", "Château Paulet XO", "꼬냑 XO", 40, F, C, "Château Paulet", 150000, UB],
      // 아르마냑
      ["다르티갈롱그 XO", "Dartigalongue XO Bas-Armagnac", "아르마냑 XO · 바 아르마냑", 42, F, "아르마냑 바 아르마냑", "Dartigalongue", 110000, ARG],
      ["다르티갈롱그 15년", "Dartigalongue 15 Ans Bas-Armagnac", "아르마냑 · 바 아르마냑", 42, F, "아르마냑 바 아르마냑", "Dartigalongue", 150000, ARG],
      ["카스타레드 VSOP", "Castarède VSOP", "아르마냑 VSOP", 40, F, AR, "Castarède", 70000, ARG],
      ["카스타레드 XO", "Castarède XO", "아르마냑 XO", 40, F, AR, "Castarède", 120000, ARG],
      ["바롱 드 시고냑 10년", "Baron de Sigognac 10 Ans Bas-Armagnac", "아르마냑 · 바 아르마냑", 40, F, "아르마냑 바 아르마냑", "Baron de Sigognac", 80000, ARG],
      ["바롱 드 시고냑 20년", "Baron de Sigognac 20 Ans Bas-Armagnac", "아르마냑 · 바 아르마냑", 40, F, "아르마냑 바 아르마냑", "Baron de Sigognac", 130000, ARG],
      ["라베르돌리브 빈티지", "Laberdolive Vintage Bas-Armagnac", "아르마냑 · 빈티지", 42, F, "아르마냑 바 아르마냑", "Laberdolive", 300000, ARG],
      ["샤토 뒤 타리케 VSOP", "Château du Tariquet VSOP", "아르마냑 VSOP · 바 아르마냑", 40, F, "아르마냑 바 아르마냑", "Château du Tariquet", 60000, ARG],
      ["샤토 뒤 타리케 15년", "Château du Tariquet 15 Ans", "아르마냑 · 바 아르마냑", 45, F, "아르마냑 바 아르마냑", "Château du Tariquet", 120000, ARG],
      ["샤토 뒤 타리케 100% 폴 블랑슈", "Château du Tariquet 100% Folle Blanche", "아르마냑 · 바 아르마냑", 46, F, "아르마냑 바 아르마냑", "Château du Tariquet", 80000, "폴 블랑슈"],
      ["델로르 나폴레옹", "Delord Napoléon Bas-Armagnac", "아르마냑 나폴레옹", 40, F, "아르마냑 바 아르마냑", "Delord", 60000, ARG],
      ["샤토 드 로바드 VSOP", "Château de Laubade VSOP", "아르마냑 VSOP · 바 아르마냑", 40, F, "아르마냑 바 아르마냑", "Château de Laubade", 70000, ARG],
      ["샤토 드 로바드 블랑슈", "Château de Laubade Blanche Armagnac", "블랑슈 아르마냑", 40, F, "아르마냑 바 아르마냑", "Château de Laubade", 50000, ARG],
      ["다로즈 레 그랑 아상블라주 30년", "Darroze Les Grands Assemblages 30 Ans", "아르마냑 · 바 아르마냑", 42, F, "아르마냑 바 아르마냑", "Darroze", 300000, ARG],
      ["마르키 드 몽테스키우 VSOP", "Marquis de Montesquiou VSOP", "아르마냑 VSOP", 40, F, AR, "Marquis de Montesquiou", 60000, ARG],
      ["사말랑 VSOP", "Samalens VSOP Bas-Armagnac", "아르마냑 VSOP · 바 아르마냑", 40, F, "아르마냑 바 아르마냑", "Samalens", 60000, ARG],
      ["자노 18년", "Janneau 18 Year Old", "아르마냑", 40, F, AR, "Janneau", 150000, ARG],
      ["샤보 나폴레옹", "Chabot Napoléon", "아르마냑 나폴레옹", 40, F, AR, "Chabot", 50000, ARG],
      ["드 몽탈 XO", "De Montal XO Bas-Armagnac", "아르마냑 XO", 40, F, "아르마냑 바 아르마냑", "De Montal", 90000, ARG],
      ["도멘 부아녜르 퀴베 스페시알", "Domaine Boingnères Cépages Nobles", "아르마냑 · 바 아르마냑", 48, F, "아르마냑 바 아르마냑", "Domaine Boingnères", 200000, ARG],
      // 칼바도스 · 오드비
      ["크리스티앙 드루앵 쾨르 드 리옹", "Christian Drouin Cœur de Lion Calvados Pays d'Auge", "칼바도스 · 페이 도주", 40, F, "노르망디 칼바도스 페이 도주", "Christian Drouin", 60000, CAL],
      ["크리스티앙 드루앵 블랑슈", "Christian Drouin Blanche de Normandie", "사과 브랜디 (비숙성)", 40, F, "노르망디", "Christian Drouin", 40000, CAL],
      ["불라르 오르 다주", "Boulard Calvados Hors d'Âge", "칼바도스 · 페이 도주", 40, F, "노르망디 칼바도스 페이 도주", "Boulard", 150000, CAL],
      ["페르 마글루아르 XO", "Père Magloire XO", "칼바도스 XO", 40, F, "노르망디 칼바도스", "Père Magloire", 100000, CAL],
      ["페르 마글루아르 피네 에피시", "Père Magloire Fine Calvados", "칼바도스", 40, F, "노르망디 칼바도스", "Père Magloire", 35000, CAL],
      ["로제 그루 3년", "Roger Groult Calvados Pays d'Auge 3 Ans", "칼바도스 · 페이 도주", 41, F, "노르망디 칼바도스 페이 도주", "Roger Groult", 60000, CAL],
      ["르콩트 세크레", "Lecompte Secret", "칼바도스 · 페이 도주", 42, F, "노르망디 칼바도스 페이 도주", "Lecompte", 80000, CAL],
      ["도멘 뒤퐁 VSOP", "Domaine Dupont Calvados VSOP", "칼바도스 · 페이 도주", 42, F, "노르망디 칼바도스 페이 도주", "Domaine Dupont", 80000, CAL],
      ["G.E. 마스네 키르슈", "G.E. Massenez Kirsch Vieux", "오 드 비 · 체리", 40, F, "알자스", "G.E. Massenez", 70000, "체리"],
      ["G.E. 마스네 프랑부아즈 소바주", "G.E. Massenez Framboise Sauvage", "오 드 비 · 산딸기", 40, F, "알자스", "G.E. Massenez", 80000, "야생 라즈베리"],
      ["르루아 마르 드 부르고뉴", "Leroy Marc de Bourgogne", "마르 (포도 찌꺼기 브랜디)", 42, F, "부르고뉴", "Maison Leroy", 250000, "포도 포마스"],
      ["클리어 크리크 배 브랜디", "Clear Creek Pear Brandy", "오 드 비 · 서양배", 40, US, "오리건", "Clear Creek Distillery", 70000, "바틀렛 배"],
      ["레어즈 보틀드 인 본드 애플 브랜디", "Laird's Bottled-in-Bond Straight Apple Brandy", "애플 브랜디", 50, US, "뉴저지", "Laird & Company", 50000, "사과"],
      // 스페인 · 이탈리아 · 기타 브랜디
      ["푼다도르 솔레라 레세르바", "Fundador Solera Reserva", "브랜디 데 헤레스 솔레라 레세르바", 36, "스페인", "안달루시아 헤레스", "Bodegas Fundador", 25000, "아이렌/팔로미노"],
      ["푼다도르 수프레모 15년", "Fundador Supremo 15 Años", "브랜디 데 헤레스 · 셰리 캐스크", 40, "스페인", "안달루시아 헤레스", "Bodegas Fundador", 80000, "아이렌/팔로미노"],
      ["테리 센테나리오", "Terry Centenario", "브랜디 데 헤레스 솔레라", 30, "스페인", "안달루시아 엘 푸에르토 데 산타 마리아", "Bodegas Fundador", 20000, "아이렌/팔로미노"],
      ["마그노 솔레라 레세르바", "Magno Solera Reserva", "브랜디 데 헤레스 솔레라 레세르바", 36, "스페인", "안달루시아 헤레스", "Osborne", 30000, "아이렌/팔로미노"],
      ["베테라노 오스보르네", "Veterano Osborne", "브랜디 데 헤레스 솔레라", 30, "스페인", "안달루시아 헤레스", "Osborne", 20000, "아이렌/팔로미노"],
      ["콘데 데 오스보르네", "Conde de Osborne Solera Gran Reserva", "브랜디 데 헤레스 솔레라 그란 레세르바", 40, "스페인", "안달루시아 헤레스", "Osborne", 120000, "아이렌/팔로미노"],
      ["카를로스 3세 솔레라 레세르바", "Carlos III Solera Reserva", "브랜디 데 헤레스 솔레라 레세르바", 38, "스페인", "안달루시아 헤레스", "Pedro Domecq", 25000, "아이렌/팔로미노"],
      ["토레스 20 임페리알 브랜디", "Torres 20 Hors d'Age", "스페인 브랜디", 40, "스페인", "카탈루냐 페네데스", "Torres", 120000, "파렐야다/우니 블랑"],
      ["마르차드로 그라파 레 디초토 루네", "Marzadro Grappa Le Diciotto Lune", "그라파 · 숙성", 41, "이탈리아", "트렌티노", "Distilleria Marzadro", 80000, "포도 포마스"],
      ["시보나 그라파 리제르바 포르토 캐스크", "Sibona Grappa Riserva Port Wood Finish", "그라파 · 숙성", 44, "이탈리아", "피에몬테", "Distilleria Sibona", 70000, "포도 포마스"],
      ["노니노 그라파 모노비티뇨 피콜리트", "Nonino Grappa Monovitigno Picolit", "그라파 · 싱글 품종", 50, "이탈리아", "프리울리", "Nonino", 200000, "피콜리트 포마스"],
      ["폴리 그라파 바사노", "Poli Grappa Bassano", "그라파", 40, "이탈리아", "베네토", "Jacopo Poli", 50000, "포도 포마스"],
      ["메탁사 AEN", "Metaxa AEN", "그리스 브랜디 · 아마라", 40, "그리스", "—", "Rémy Cointreau", 1500000, "Savatiano/Muscat 와인"],
      ["아라랏 아니 7년", "Ararat Ani 7 Years", "아르메니아 브랜디", 40, "아르메니아", "예레반", "Yerevan Brandy Company (Pernod Ricard)", 50000, "아르메니아 토착 백포도"],
      ["아라랏 드빈 10년", "Ararat Dvin 10 Years", "아르메니아 브랜디 · 캐스크 스트렝스", 50, "아르메니아", "예레반", "Yerevan Brandy Company (Pernod Ricard)", 120000, "아르메니아 토착 백포도"],
      ["사라지시빌리 VSOP", "Sarajishvili VSOP", "조지아 브랜디", 40, "조지아", "트빌리시", "Sarajishvili", 50000, "르카치텔리/므츠바네"],
      ["클립드리프트 엑스포트", "Klipdrift Export", "남아공 브랜디", 43, "남아프리카공화국", "웨스턴 케이프", "Distell", 25000, "포도"],
      ["오우드 몰런 VOV 14년", "Oude Molen VOV 14 Year Old", "남아공 포트 스틸 브랜디", 38, "남아프리카공화국", "엘긴", "Oude Molen Distillery", 70000, "슈냉 블랑/콜롱바르"],
      ["코퍼 앤 킹스 아메리칸 브랜디", "Copper & Kings American Craft Brandy", "아메리칸 브랜디", 45, "미국", "켄터키 루이빌", "Copper & Kings", 60000, "포도"],
      ["E&J XO", "E&J XO Brandy", "아메리칸 브랜디", 40, "미국", "캘리포니아", "E. & J. Gallo", 30000, "포도"],
      ["프레지덴테 브랜디", "Presidente Brandy", "멕시칸 브랜디", 38, "멕시코", "—", "Pedro Domecq", 20000, "포도"],
      ["마추 피스코", "Macchu Pisco", "피스코 · 퀘브란타", 40, "페루", "이카", "Macchu Pisco", 50000, "퀘브란타"],
      ["와카르 피스코", "Waqar Pisco", "피스코 · 머스캣", 40, "칠레", "아타카마", "Waqar", 60000, "머스캣"],
      ["카파 피스코", "Kappa Pisco", "피스코 · 머스캣", 42.6, "칠레", "엘키 밸리", "Grand Marnier (Campari)", 50000, "머스캣"],
      ["바르솔 모스토 베르데 이탈리아", "Barsol Mosto Verde Italia", "피스코 · 모스토 베르데", 41.3, "페루", "이카", "Bodega San Isidro", 70000, "이탈리아 머스캣"],
      ["장위 VSOP 브랜디", "Changyu VSOP Brandy", "중국 브랜디", 40, "중국", "산둥 옌타이", "Changyu", 50000, "위니 블랑"],
      ["R. 옐리네크 골드 슬리보비츠", "R. Jelínek Gold Slivovitz 5 Year Old", "슬리보비츠 · 자두", 50, "체코", "브리소비체", "R. Jelínek", 50000, "자두"],
      ["아가르디 팔링카 바라크", "Agárdi Pálinka Barack", "팔링카 · 살구", 40, "헝가리", "가르도니", "Agárdi Pálinka", 70000, "살구"],
      ["츠바크 팔링카 빌미슈", "Zwack Pálinka Vilmos Körte", "팔링카 · 서양배", 40, "헝가리", "—", "Zwack", 50000, "윌리엄스 배"],
    ]);
  }
  /* ═════════ 중국술 ═════════ */
  rows("baijiu", "baijiu", [
    ["마오타이 비천 375ml", "Kweichow Moutai Feitian 375ml|贵州茅台酒 飞天 375ml", "장향형 백주", 53, "중국", "구이저우 런화이 마오타이진", "贵州茅台酒股份有限公司", 350000, "수수"],
    ["마오타이 비천 1L", "Kweichow Moutai Feitian 1L|贵州茅台酒 飞天 1L", "장향형 백주", 53, "중국", "구이저우 런화이 마오타이진", "贵州茅台酒股份有限公司", 900000, "수수"],
    ["마오타이 80년", "Kweichow Moutai Aged 80 Years|贵州茅台酒 80年", "장향형 백주", 53, "중국", "구이저우 런화이 마오타이진", "贵州茅台酒股份有限公司", 30000000, "수수"],
    ["마오타이 쯔진", "Kweichow Moutai Zijin|贵州茅台酒 紫金", "장향형 백주", 53, "중국", "구이저우 런화이 마오타이진", "贵州茅台酒股份有限公司", 800000, "수수"],
    ["마오타이 1935 전전", "Moutai 1935 Zunxiang|茅台1935 尊享", "장향형 백주", 53, "중국", "구이저우 런화이 마오타이진", "贵州茅台酒股份有限公司", 600000, "수수"],
    ["마오타이 장향 경전", "Moutai Jiangxiang Jingdian|茅台 酱香经典", "장향형 백주", 53, "중국", "구이저우 런화이 마오타이진", "贵州茅台酒股份有限公司", 150000, "수수"],
    ["랑주 칭화랑 15년", "Langjiu Qinghualang 15|郎酒 青花郎 15", "장향형 백주", 53, "중국", "쓰촨 구린", "四川古蔺郎酒厂", 180000, "수수"],
    ["랑주 훙화랑 15년 53도", "Langjiu Honghualang 15 53%|郎酒 红花郎 15 53度", "장향형 백주", 53, "중국", "쓰촨 구린", "四川古蔺郎酒厂", 120000, "수수"],
    ["랑주 랑파이 랑주", "Langjiu Langpai Langjiu|郎酒 郎牌郎酒", "장향형 백주", 53, "중국", "쓰촨 구린", "四川古蔺郎酒厂", 50000, "수수"],
    ["시주 쥔핀 1.0", "Xijiu Junpin 1.0|习酒 君品 1.0", "장향형 백주", 53, "중국", "구이저우 시수이", "贵州习酒", 280000, "수수"],
    ["우링주 상장", "Wuling Shangjiang|武陵酒 上酱", "장향형 백주", 53, "중국", "후난 창더", "湖南武陵酒", 120000, "수수"],
    ["우링주 중장", "Wuling Zhongjiang|武陵酒 中酱", "장향형 백주", 53, "중국", "후난 창더", "湖南武陵酒", 60000, "수수"],
    ["디아오위타이 궈빈 30", "Diaoyutai Guobin 30|钓鱼台 国宾 30", "장향형 백주", 53, "중국", "구이저우 런화이 마오타이진", "贵州钓鱼台国宾酒业", 600000, "수수"],
    ["우량예 8대 39도", "Wuliangye 39% (8th Gen.)|五粮液 第八代 39度", "농향형 백주", 39, "중국", "쓰촨 이빈", "宜宾五粮液股份有限公司", 180000, "수수/쌀/찹쌀/밀/옥수수"],
    ["우량예 15년", "Wuliangye 15 Years|五粮液 十五年", "농향형 백주", 52, "중국", "쓰촨 이빈", "宜宾五粮液股份有限公司", 900000, "수수/쌀/찹쌀/밀/옥수수"],
    ["우량예 30년", "Wuliangye 30 Years|五粮液 三十年", "농향형 백주", 52, "중국", "쓰촨 이빈", "宜宾五粮液股份有限公司", 1800000, "수수/쌀/찹쌀/밀/옥수수"],
    ["우량춘 1대", "Wuliangchun 1st Gen.|五粮春 一代", "농향형 백주", 45, "중국", "쓰촨 이빈", "宜宾五粮液股份有限公司", 40000, "수수/쌀/찹쌀/밀/옥수수"],
    ["우량순", "Wuliangchun 50%|五粮醇", "농향형 백주", 50, "중국", "쓰촨 이빈", "宜宾五粮液股份有限公司", 25000, "수수/쌀/찹쌀/밀/옥수수"],
    ["궈자오 1573 38도", "Guojiao 1573 38%|国窖1573 38度", "농향형 백주", 38, "중국", "쓰촨 루저우", "泸州老窖", 200000, "수수"],
    ["루저우 라오자오 자오링 90", "Luzhou Laojiao Jiaoling 90|泸州老窖 窖龄 90", "농향형 백주", 52, "중국", "쓰촨 루저우", "泸州老窖", 300000, "수수"],
    ["루저우 라오자오 루저우 다취", "Luzhou Laojiao Luzhou Daqu|泸州老窖 泸州大曲", "농향형 백주", 52, "중국", "쓰촨 루저우", "泸州老窖", 30000, "수수"],
    ["서더 핀웨이 서더 52도", "Pinwei Shede 52%|品味舍得 52度", "농향형 백주", 52, "중국", "쓰촨 쑤이닝 서훙", "舍得酒业", 150000, "수수"],
    ["퉈파이 다취 50도", "Tuopai Daqu 50%|沱牌大曲 50度", "농향형 백주", 50, "중국", "쓰촨 쑤이닝 서훙", "舍得酒业", 15000, "수수"],
    ["양허 멍즈란 M6+", "Yanghe Dream Blue M6+|洋河 梦之蓝 M6+", "면유형 농향 백주", 52, "중국", "장쑤 쑤첸 양허", "江苏洋河酒厂", 250000, "수수"],
    ["양허 톈즈란 52도", "Yanghe Sky Blue 52%|洋河 天之蓝 52度", "면유형 농향 백주", 52, "중국", "장쑤 쑤첸 양허", "江苏洋河酒厂", 80000, "수수"],
    ["양허 하이즈란 52도", "Yanghe Ocean Blue 52%|洋河 海之蓝 52度", "면유형 농향 백주", 52, "중국", "장쑤 쑤첸 양허", "江苏洋河酒厂", 45000, "수수"],
    ["진스위안 궈위안 V6", "Jinshiyuan Guoyuan V6|今世缘 国缘 V6", "농향형 백주", 52, "중국", "장쑤 화이안", "江苏今世缘酒业", 200000, "수수"],
    ["진스위안 궈위안 두이카이", "Jinshiyuan Guoyuan Duikai|今世缘 国缘 对开", "농향형 백주", 42, "중국", "장쑤 화이안", "江苏今世缘酒业", 60000, "수수"],
    ["진스위안 뎬창 10", "Jinshiyuan Dianzang 10|今世缘 典藏 10", "농향형 백주", 42, "중국", "장쑤 화이안", "江苏今世缘酒业", 40000, "수수"],
    ["구징 궁주 녠펀 위안장 구 5", "Gujing Gongjiu Nianfen Yuanjiang Gu 5|古井贡酒 年份原浆 古5", "농향형 백주", 50, "중국", "안후이 보저우", "安徽古井贡酒", 40000, "수수"],
    ["커우쯔자오 5년", "Kouzijiao 5 Years|口子窖 五年", "겸향형 백주", 46, "중국", "안후이 화이베이", "安徽口子酒业", 30000, "수수"],
    ["잉자 궁주 둥창 9", "Yingjia Gongjiu Dongcang 9|迎驾贡酒 洞藏 9", "농향형 백주", 52, "중국", "안후이 훠산", "安徽迎驾贡酒", 110000, "수수"],
    ["훙싱 얼궈터우 43도", "Hongxing Erguotou 43%|红星 二锅头 43度", "청향형 백주 (얼궈터우)", 43, "중국", "베이징", "北京红星", 6000, "수수"],
    ["뉴란산 얼궈터우 53도", "Niulanshan Erguotou 53%|牛栏山 二锅头 53度", "청향형 백주 (얼궈터우)", 53, "중국", "베이징 순이", "北京顺鑫农业", 8000, "수수"],
    ["뉴란산 바이녠 훙 10", "Niulanshan Bainian Hong 10|牛栏山 百年红 10", "청향형 백주 (얼궈터우)", 52, "중국", "베이징 순이", "北京顺鑫农业", 30000, "수수"],
    ["펀주 칭화 25", "Fenjiu Qinghua 25|汾酒 青花 25", "청향형 백주", 53, "중국", "산시(山西) 펀양 싱화춘", "山西杏花村汾酒", 250000, "수수"],
    ["펀주 라오바이펀 15", "Fenjiu Laobaifen 15|汾酒 老白汾 15", "청향형 백주", 53, "중국", "산시(山西) 펀양 싱화춘", "山西杏花村汾酒", 60000, "수수"],
    ["펀주 보펀 42도", "Fenjiu Bofen 42%|汾酒 玻汾 42度", "청향형 백주", 42, "중국", "산시(山西) 펀양 싱화춘", "山西杏花村汾酒", 12000, "수수"],
    ["펀주 중궈펀주", "Fenjiu Zhongguo Fenjiu|汾酒 中国汾酒", "청향형 백주", 53, "중국", "산시(山西) 펀양 싱화춘", "山西杏花村汾酒", 200000, "수수"],
    ["시펑 6년", "Xifeng 6 Years|西凤酒 六年", "봉향형 백주", 45, "중국", "산시(陝西) 펑샹", "陕西西凤酒", 25000, "수수"],
    ["시펑 1964", "Xifeng 1964 Zhencang|西凤酒 1964 珍藏", "봉향형 백주", 55, "중국", "산시(陝西) 펑샹", "陕西西凤酒", 100000, "수수"],
    ["쓰터주 10년", "Site Jiu 10 Years|四特酒 十年陈酿", "특향형 백주", 52, "중국", "장시 장수", "四特酒有限责任公司", 50000, "쌀"],
    ["쓰터주 둥팡 윈 궈윈", "Site Jiu Dongfang Yun Guoyun|四特酒 东方韵 国韵", "특향형 백주", 52, "중국", "장시 장수", "四特酒有限责任公司", 200000, "쌀"],
    ["헝수이 라오바이간 67도", "Hengshui Laobaigan 67%|衡水老白干 67度", "노백간향형 백주", 67, "중국", "허베이 헝수이", "衡水老白干酒业", 15000, "수수"],
    ["주장 솽정주", "Jiujiang Shuangzheng|九江 双蒸酒", "두시향형 미주", 29.5, "중국", "광둥 포산", "广东九江酒厂", 10000, "쌀"],
    ["바이윈볜 9년", "Baiyunbian 9 Years|白云边 九年", "겸향형 백주", 42, "중국", "후베이 쑹쯔", "湖北白云边酒业", 40000, "수수"],
    ["진먼 고량주 기념주", "Kinmen Kaoliang Commemorative|金門高粱酒 紀念酒", "청향형 고량주", 56, "대만", "진먼", "金門酒廠", 60000, "수수"],
    ["진먼 천녠", "Kinmen Kaoliang Aged|金門高粱酒 陳年", "청향형 고량주", 56, "대만", "진먼", "金門酒廠", 120000, "수수"],
    ["마쭈 고량주 8년", "Matsu Kaoliang 8 Years|馬祖高粱酒 八年陳", "청향형 고량주", 58, "대만", "마쭈", "馬祖酒廠", 80000, "수수"],
    ["마쭈 둥인 천가오", "Matsu Dongyin Chengao|馬祖 東引陳高", "청향형 고량주", 58, "대만", "마쭈", "馬祖酒廠", 70000, "수수"],
    ["위산 고량주 38도", "Yushan Kaoliang 38%|玉山高粱酒 38度", "청향형 고량주", 38, "대만", "타이완", "台灣菸酒公司", 20000, "수수"],
    ["타이완 사오싱 진녠", "Taiwan Shaoxing Chennian|台灣 陳年紹興酒", "황주 (사오싱 스타일)", 16, "대만", "난터우 푸리", "台灣菸酒公司", 20000, "찹쌀/밀누룩"],
    ["타이완 화탸오주", "Taiwan Huadiao Jiu|台灣 花雕酒", "황주 (화탸오)", 16, "대만", "난터우 푸리", "台灣菸酒公司", 15000, "찹쌀/밀누룩"],
    ["타이완 미주", "Taiwan Mijiu|台灣 米酒", "미주 (요리·음용)", 19.5, "대만", "타이완", "台灣菸酒公司", 5000, "쌀"],
    ["구웨룽산 10년", "Guyue Longshan 10 Years|古越龙山 十年陈", "황주 · 화탸오", 15, "중국", "저장 사오싱", "古越龙山绍兴酒", 50000, "찹쌀/밀누룩"],
    ["구웨룽산 20년", "Guyue Longshan 20 Years|古越龙山 二十年陈", "황주 · 화탸오", 16, "중국", "저장 사오싱", "古越龙山绍兴酒", 150000, "찹쌀/밀누룩"],
    ["구웨룽산 궈냥", "Guyue Longshan Guoniang|古越龙山 国酿 1959", "황주 · 화탸오", 16, "중국", "저장 사오싱", "古越龙山绍兴酒", 500000, "찹쌀/밀누룩"],
    ["콰이지산 10년", "Kuaijishan 10 Years|会稽山 十年陈", "황주 · 화탸오", 16, "중국", "저장 사오싱", "会稽山绍兴酒", 50000, "찹쌀/밀누룩"],
    ["타파이 15년", "Pagoda Shaoxing 15 Years|塔牌 十五年陈", "황주 · 화탸오", 16, "중국", "저장 사오싱", "塔牌绍兴酒", 80000, "찹쌀/밀누룩"],
    ["타파이 둥냥", "Pagoda Dongniang|塔牌 冬酿", "황주 · 화탸오", 15, "중국", "저장 사오싱", "塔牌绍兴酒", 30000, "찹쌀/밀누룩"],
    ["누얼훙 10년", "Nu'erhong 10 Years|女儿红 十年", "황주 · 화탸오", 15, "중국", "저장 사오싱", "女儿红酿酒", 50000, "찹쌀/밀누룩"],
    ["사오싱 자판주", "Shaoxing Jiafan|绍兴 加饭酒", "황주 · 자판", 16, "중국", "저장 사오싱", "绍兴黄酒集团", 20000, "찹쌀/밀누룩"],
    ["단양 펑강주", "Danyang Fenggang Jiu|丹阳 封缸酒", "황주 · 펑강 (단맛)", 14, "중국", "장쑤 단양", "丹阳酒厂", 20000, "찹쌀/누룩"],
    ["푸젠 천녠 훙취", "Fujian Laojiu Chennian|福建老酒 陈年", "홍곡 황주", 15, "중국", "푸젠 푸저우", "福建省福州酒厂", 30000, "찹쌀/홍국"],
    ["주예칭 38도", "Zhuyeqing 38%|竹叶青 38度", "죽엽청 (약초 배합주)", 38, "중국", "산시(山西) 펀양 싱화춘", "山西杏花村汾酒", 30000, "펀주/죽엽·약초"],
    ["쿵푸자주 타오핑", "Kong Fu Jia Jiu Taoping|孔府家酒 陶瓶", "농향형 백주", 39, "중국", "산둥 취푸", "孔府家酒业", 20000, "수수"],
    ["징주 마오푸 다취", "Jingpai Maopu Daqu|劲牌 毛铺 大曲", "고량 메밀주", 42, "중국", "후베이 다예", "劲牌有限公司", 30000, "메밀/수수"],
    ["바오펑 궈훙", "Baofeng Guohong|宝丰 国色清香 红", "청향형 백주", 50, "중국", "허난 바오펑", "河南宝丰酒业", 80000, "수수"],
    ["베이다창", "Beidacang Jiu|北大仓 部优", "장향형 백주", 50, "중국", "헤이룽장 치치하얼", "北大仓集团", 30000, "수수"],
    ["푸위 다취", "Fuyu Daqu|富裕老窖", "농향형 백주", 52, "중국", "헤이룽장 푸위", "富裕老窖酒业", 20000, "수수"],
    ["허타오 왕", "Hetao Wang|河套王", "농향형 백주", 52, "중국", "네이멍구 바옌나오얼", "内蒙古河套酒业", 150000, "수수"],
    ["이리 왕주", "Yili Wangjiu|伊力王酒", "농향형 백주", 52, "중국", "신장 이리", "新疆伊力特", 80000, "수수"],
    ["칭커주 톈유더", "Tianyoude Qingke Jiu|天佑德 青稞酒", "청향형 백주 (칭커)", 52, "중국", "칭하이 후주", "青海互助天佑德青稞酒", 40000, "칭커 보리"],
    ["진후이 주", "Jinhui Jiu|金徽酒", "농향형 백주", 52, "중국", "간쑤 룽난", "金徽酒股份", 50000, "수수"],
    ["황허러우 주", "Huanghelou Jiu|黄鹤楼酒", "청향형 백주", 52, "중국", "후베이 우한", "湖北黄鹤楼酒业", 60000, "수수"],
    ["진류푸", "Jinliufu Jiu|金六福", "농향형 백주", 50, "중국", "쓰촨 이빈", "金六福酒业", 30000, "수수/쌀/찹쌀/밀/옥수수"],
    ["원쥔주", "Wenjun Jiu|文君酒", "농향형 백주", 52, "중국", "쓰촨 충라이", "四川文君酒厂", 80000, "수수"],
    ["류양 허주", "Liuyang Heju|浏阳河酒", "농향형 백주", 52, "중국", "후난 류양", "湖南浏阳河酒业", 50000, "수수"],
    ["샹자오", "Xiangjiao|湘窖", "농향형 백주", 52, "중국", "후난 샤오양", "湖南湘窖酒业", 50000, "수수"],
    ["구이저우 다취", "Guizhou Daqu|贵州大曲", "장향형 백주", 53, "중국", "구이저우 런화이 마오타이진", "贵州茅台酒厂集团", 60000, "수수"],
  ]);
  rows("baijiu", "baijiu", [
    ["마오타이 생초주 갑진 용띠해", "Kweichow Moutai Zodiac Year of the Dragon|贵州茅台酒 甲辰龙年", "장향형 백주", 53, "중국", "구이저우 런화이 마오타이진", "贵州茅台酒股份有限公司", 800000, "수수"],
    ["마오타이 생초주 을사 뱀띠해", "Kweichow Moutai Zodiac Year of the Snake|贵州茅台酒 乙巳蛇年", "장향형 백주", 53, "중국", "구이저우 런화이 마오타이진", "贵州茅台酒股份有限公司", 700000, "수수"],
    ["젠난춘 전장지", "Jiannanchun Zhencangji|剑南春 珍藏级", "농향형 백주", 52, "중국", "쓰촨 몐주", "四川剑南春", 300000, "수수/쌀/찹쌀/밀/옥수수"],
    ["루저우 라오자오 터취 60판", "Luzhou Laojiao Tequ 60 Edition|泸州老窖 特曲 60版", "농향형 백주", 52, "중국", "쓰촨 루저우", "泸州老窖", 100000, "수수"],
    ["펀주 칭화 30 푸싱판", "Fenjiu Qinghua 30 Fuxing Edition|汾酒 青花30 复兴版", "청향형 백주", 53, "중국", "산시(山西) 펀양 싱화춘", "山西杏花村汾酒", 500000, "수수"],
    ["랑주 칭윈랑", "Langjiu Qingyunlang|郎酒 青云郎", "장향형 백주", 53, "중국", "쓰촨 구린", "四川古蔺郎酒厂", 300000, "수수"],
    ["전주 전 5", "Zhenjiu Zhen 5|珍酒 珍五", "장향형 백주", 53, "중국", "구이저우 쭌이", "贵州珍酒酿酒", 50000, "수수"],
    ["진사 자이야오 전핀판", "Jinsha Zhaiyao Zhenpin|金沙 摘要 珍品版", "장향형 백주", 53, "중국", "구이저우 진사", "贵州金沙窖酒酒业", 250000, "수수"],
    ["훙싱 다얼", "Hongxing Da Er Guo Tou|红星 大二锅头", "청향형 백주 (얼궈터우)", 56, "중국", "베이징", "北京红星", 8000, "수수"],
    ["헝수이 라오바이간 구파 20", "Hengshui Laobaigan Gufa 20|衡水老白干 古法20", "노백간향형 백주", 67, "중국", "허베이 헝수이", "衡水老白干酒业", 120000, "수수"],
    ["양사오 차이타오팡 톈스", "Yangshao Caitao Fang Tianshi|仰韶 彩陶坊 天时", "도향형 백주", 50, "중국", "허난 몐츠", "河南仰韶酒业", 150000, "수수/쌀/찹쌀/밀/옥수수/좁쌀/보리"],
    ["타이산 터취", "Taishan Tequ|泰山特曲", "농향형 백주", 52, "중국", "산둥 타이안", "泰山酒业", 20000, "수수"],
    ["란링 왕주", "Lanling Wangjiu|兰陵王酒", "농향형 백주", 52, "중국", "산둥 란링", "兰陵美酒", 40000, "수수"],
    ["윈먼 장주", "Yunmen Jiangjiu|云门酱酒", "장향형 백주", 53, "중국", "산둥 칭저우", "山东云门酒业", 60000, "수수"],
    ["위수첸", "Yushuqian|榆树钱酒", "청향형 백주", 52, "중국", "지린 위수", "吉林榆树钱酒业", 15000, "수수"],
    ["닝청 라오자오", "Ningcheng Laojiao|宁城老窖", "농향형 백주", 52, "중국", "네이멍구 닝청", "内蒙古宁城老窖", 30000, "수수"],
    ["이리 라오자오", "Yili Laojiao|伊力老窖", "농향형 백주", 50, "중국", "신장 이리", "新疆伊力特", 30000, "수수"],
    ["빈허 주량예", "Binhe Jiuliangye|滨河九粮液", "농향형 백주", 52, "중국", "간쑤 장예", "甘肃滨河食品", 40000, "수수/쌀/찹쌀/밀/옥수수 등"],
    ["시펑 화산 룬젠", "Xifeng Huashan Lunjian|西凤酒 华山论剑", "봉향형 백주", 52, "중국", "산시(陝西) 펑샹", "陕西西凤酒", 150000, "수수"],
    ["즈장 다취", "Zhijiang Daqu|枝江大曲", "농향형 백주", 42, "중국", "후베이 즈장", "湖北枝江酒业", 15000, "수수"],
    ["리두 가오량 1975", "Lidu Gaoliang 1975|李渡高粱 1975", "겸향형 백주 (원주)", 52, "중국", "장시 진셴", "江西李渡酒业", 150000, "수수"],
    ["쉬안주", "Xuanjiu|宣酒", "농향형 백주", 42, "중국", "안후이 쉬안청", "安徽宣酒集团", 30000, "수수"],
    ["가오루자", "Gaolujia|高炉家酒", "농향형 백주", 42, "중국", "안후이 보저우", "安徽双轮酒业", 30000, "수수"],
    ["탕거우", "Tanggou|汤沟酒", "농향형 백주", 42, "중국", "장쑤 롄윈강", "江苏汤沟两相和酒业", 20000, "수수"],
    ["취안싱 다취", "Quanxing Daqu|全兴大曲", "농향형 백주", 52, "중국", "쓰촨 청두", "四川全兴酒业", 25000, "수수"],
    ["펑구 터취", "Fenggu Tequ|丰谷特曲", "농향형 백주", 52, "중국", "쓰촨 몐양", "四川丰谷酒业", 30000, "수수"],
    ["스셴 타이바이", "Shixian Taibai|诗仙太白", "농향형 백주", 42, "중국", "충칭 완저우", "重庆诗仙太白酒业", 15000, "수수"],
    ["칭주", "Qingjiu|青酒", "농향형 백주", 52, "중국", "구이저우 전위안", "贵州青酒集团", 30000, "수수"],
    ["야시자오", "Yaxijiao|鸭溪窖酒", "농향형 백주", 52, "중국", "구이저우 쭌이", "贵州鸭溪酒业", 30000, "수수"],
    ["구이저우 춘", "Guizhou Chun|贵州醇", "농향형 백주", 52, "중국", "구이저우 싱이", "贵州醇酒厂", 30000, "수수"],
    ["위린취안", "Yulinquan|玉林泉酒", "농향형 백주", 52, "중국", "윈난 취징", "云南玉林泉酒业", 30000, "수수"],
    ["단취안", "Danquan|丹泉酒", "장향형 백주", 53, "중국", "광시 난단", "广西丹泉酒业", 60000, "수수"],
    ["단펑 가오량", "Danfeng Gaoliang|丹凤高粱酒", "청향형 백주", 58, "중국", "푸젠 샤먼", "厦门酒厂", 30000, "수수"],
    ["사저우 유황", "Shazhou Youhuang|沙洲优黄", "황주 (청솽형)", 12, "중국", "장쑤 장자강", "江苏张家港酿酒", 15000, "찹쌀/밀누룩"],
    ["허주", "Hejiu|和酒", "해파 황주", 11, "중국", "상하이", "上海金枫酒业", 15000, "찹쌀/밀누룩"],
  ]);
  /* ═════════ 칵테일 (기타 → 칵테일·보드카 등) ═════════ */
  rows("other", "spirit", [
    ["마티니", "Martini", "칵테일 · 스터 · 쇼트", 30, "미국", "—", "클래식 칵테일", 18000, "진/드라이 베르무트/올리브"],
    ["맨해튼", "Manhattan", "칵테일 · 스터 · 쇼트", 28, "미국", "뉴욕", "클래식 칵테일", 18000, "라이 위스키/스위트 베르무트/앙고스투라 비터스"],
    ["올드 패션드", "Old Fashioned", "칵테일 · 스터 · 온더록", 32, "미국", "켄터키 루이빌", "클래식 칵테일", 18000, "버번/설탕/앙고스투라 비터스/오렌지 필"],
    ["네그로니", "Negroni", "칵테일 · 스터 · 온더록", 24, "이탈리아", "피렌체", "클래식 칵테일", 18000, "진/캄파리/스위트 베르무트"],
    ["마르가리타", "Margarita", "칵테일 · 셰이크", 22, "멕시코", "—", "클래식 칵테일", 18000, "데킬라/트리플 섹/라임즙/소금"],
    ["모히토", "Mojito", "칵테일 · 롱", 12, "쿠바", "아바나", "클래식 칵테일", 18000, "화이트 럼/라임/민트/설탕/소다"],
    ["다이키리", "Daiquiri", "칵테일 · 셰이크", 20, "쿠바", "다이키리", "클래식 칵테일", 18000, "화이트 럼/라임즙/설탕 시럽"],
    ["코스모폴리탄", "Cosmopolitan", "칵테일 · 셰이크", 22, "미국", "—", "클래식 칵테일", 18000, "보드카/쿠앵트로/크랜베리/라임즙"],
    ["모스코 뮬", "Moscow Mule", "칵테일 · 롱", 10, "미국", "로스앤젤레스", "클래식 칵테일", 18000, "보드카/진저비어/라임"],
    ["블러디 메리", "Bloody Mary", "칵테일 · 롱", 10, "프랑스", "파리 해리스 뉴욕 바", "클래식 칵테일", 18000, "보드카/토마토 주스/레몬/우스터 소스/타바스코"],
    ["진 토닉", "Gin & Tonic", "칵테일 · 하이볼", 10, "영국", "—", "클래식 칵테일", 18000, "진/토닉 워터/라임"],
    ["위스키 사워", "Whisky Sour", "칵테일 · 셰이크", 18, "미국", "—", "클래식 칵테일", 18000, "버번/레몬즙/설탕 시럽/(달걀흰자)"],
    ["아페롤 스프리츠", "Aperol Spritz", "칵테일 · 스프리츠", 11, "이탈리아", "베네토", "클래식 칵테일", 18000, "아페롤/프로세코/소다"],
    ["피냐 콜라다", "Piña Colada", "칵테일 · 블렌드", 13, "푸에르토리코", "산후안", "클래식 칵테일", 18000, "화이트 럼/코코넛 크림/파인애플 주스"],
    ["마이타이", "Mai Tai", "칵테일 · 티키", 20, "미국", "캘리포니아 오클랜드", "클래식 칵테일", 18000, "럼/오렌지 큐라소/오르자/라임즙"],
    ["롱아일랜드 아이스티", "Long Island Iced Tea", "칵테일 · 롱", 22, "미국", "뉴욕 롱아일랜드", "클래식 칵테일", 18000, "보드카/진/럼/데킬라/트리플 섹/레몬/콜라"],
    ["에스프레소 마티니", "Espresso Martini", "칵테일 · 셰이크", 18, "영국", "런던", "클래식 칵테일", 18000, "보드카/커피 리큐어/에스프레소"],
    ["사이드카", "Sidecar", "칵테일 · 셰이크", 25, "프랑스", "파리", "클래식 칵테일", 18000, "꼬냑/쿠앵트로/레몬즙"],
    ["화이트 러시안", "White Russian", "칵테일 · 온더록", 20, "벨기에", "—", "클래식 칵테일", 18000, "보드카/커피 리큐어/크림"],
    ["블랙 러시안", "Black Russian", "칵테일 · 온더록", 28, "벨기에", "브뤼셀", "클래식 칵테일", 18000, "보드카/커피 리큐어"],
    ["톰 콜린스", "Tom Collins", "칵테일 · 롱", 10, "영국", "—", "클래식 칵테일", 18000, "진/레몬즙/설탕/소다"],
    ["싱가포르 슬링", "Singapore Sling", "칵테일 · 롱", 12, "싱가포르", "래플스 호텔", "클래식 칵테일", 18000, "진/체리 브랜디/베네딕틴/쿠앵트로/파인애플/라임"],
    ["프렌치 75", "French 75", "칵테일 · 스파클링", 16, "프랑스", "파리", "클래식 칵테일", 18000, "진/레몬즙/설탕/샴페인"],
    ["벨리니", "Bellini", "칵테일 · 스파클링", 8, "이탈리아", "베네치아 해리스 바", "클래식 칵테일", 18000, "복숭아 퓌레/프로세코"],
    ["미모사", "Mimosa", "칵테일 · 스파클링", 8, "프랑스", "—", "클래식 칵테일", 18000, "오렌지 주스/샴페인"],
    ["카이피리냐", "Caipirinha", "칵테일 · 온더록", 22, "브라질", "—", "클래식 칵테일", 18000, "카샤사/라임/설탕"],
    ["팔로마", "Paloma", "칵테일 · 하이볼", 10, "멕시코", "—", "클래식 칵테일", 18000, "데킬라/자몽 소다/라임/소금"],
    ["김렛", "Gimlet", "칵테일 · 셰이크", 26, "영국", "—", "클래식 칵테일", 18000, "진/라임즙/설탕 시럽"],
    ["하이볼", "Japanese Whisky Highball", "칵테일 · 하이볼", 8, "일본", "—", "클래식 칵테일", 18000, "위스키/탄산수/레몬 필"],
    ["소맥", "Somaek", "칵테일 · 폭탄주", 8, "한국", "—", "클래식 칵테일", 18000, "소주/맥주"],
  ]);
})();
