/* 술이 먼저야 대량 DB (11) — 와인 300 추가 (사용자 요청)
 * 무명 와인이 아니라 '유명 하우스 한 곳의 다양한 퀴베(레드·화이트·스파클링·주정강화)'를 묶어 수록.
 * 이미 수록된 술은 BULK.add 가 영문명으로 걸러 건너뛴다. 도수는 대표값, 참고가(₩)는 국내 시판 근사치.
 * P(): [한글 퀴베, 영문 퀴베, 스타일, 도수, 참고가, 원료, 프리셋?, 산지?]
 */
(() => {
  const { rows } = window.BULK;
  const P = (preset, pk, pe, country, region, producer, list) =>
    rows("wine", preset, list.map(([k, e, style, abv, krw, ing, pr, reg]) => [`${pk} ${k}`.trim(), `${pe} ${e}`.trim(), style, abv, country, reg || region, producer, krw, ing, pr]));
  const F = "프랑스", I = "이탈리아", E = "스페인", PT = "포르투갈", US = "미국", DE = "독일", AT = "오스트리아", AU = "호주", NZ = "뉴질랜드", CL = "칠레", AR = "아르헨티나", ZA = "남아프리카공화국";
  const BDX = "Cabernet Sauvignon/Merlot/Cabernet Franc", RB = "Merlot/Cabernet Franc", LB = "Cabernet Sauvignon/Merlot";
  const PN = "Pinot Noir", CH = "Chardonnay", SB = "Sauvignon Blanc", RI = "Riesling", SY = "Syrah", CS = "Cabernet Sauvignon", ME = "Merlot", MA = "Malbec", CF = "Cabernet Franc", GR = "Grenache", CB = "Chenin Blanc", ZI = "Zinfandel", SH = "Shiraz";
  const CHAMP = "Chardonnay/Pinot Noir/Pinot Meunier", NEB = "Nebbiolo", SAN = "Sangiovese", TEM = "Tempranillo", GSM = "Grenache/Syrah/Mourvèdre", BAR = "Barbera", GV = "Grüner Veltliner";
  const W = "whiteCrisp", R = "redFull", PI = "pinot", IT = "italian", SP = "spanish", B = "bubbly", SW = "sweet", RM = "redMed", RI_ = "redIcon";
  const RED = (g) => "레드 · " + g, WHT = (g) => "화이트 · " + g;

  /* ═════ 호주 ═════ */
  P(R, "펜폴즈", "Penfolds", AU, "남호주", "Penfolds", [
    ["RWT 바로사 쉬라즈", "RWT Barossa Valley Shiraz", RED("쉬라즈"), 14.5, 280000, SH],
  ]);
  P(R, "울프 블라스", "Wolf Blass", AU, "남호주", "Wolf Blass", [
    ["레드 라벨 쉬라즈 카베르네", "Red Label Shiraz Cabernet", RED("쉬라즈 카베르네"), 13.5, 18000, "Shiraz/Cabernet Sauvignon"],
    ["블랙 라벨 카베르네 쉬라즈 메를로", "Black Label Cabernet Sauvignon Shiraz Merlot", RED("카베르네 블렌드"), 14.5, 160000, "Cabernet Sauvignon/Shiraz/Merlot", RI_],
  ]);
  P(R, "린데만스", "Lindeman's", AU, "남호주", "Treasury Wine Estates", [
  ]);
  P(R, "헨쉬케", "Henschke", AU, "남호주 에덴 밸리", "Henschke", [
  ]);
  P(R, "얄럼바", "Yalumba", AU, "남호주", "Yalumba", [
    ["에덴 밸리 비오니에", "Eden Valley Viognier", WHT("비오니에"), 14, 35000, "Viognier", W],
  ]);
  P(R, "로즈마운트", "Rosemount Estate", AU, "남호주", "Treasury Wine Estates", [
    ["GSM", "GSM", RED("GSM 블렌드"), 14.5, 28000, GSM],
    ["쇼 리저브 카베르네 소비뇽", "Show Reserve Cabernet Sauvignon", RED("까베르네 소비뇽"), 14, 40000, CS],
  ]);
  P(R, "하디스", "Hardys", AU, "남호주", "Accolade Wines", [
    ["토마스 하디 카베르네 소비뇽", "Thomas Hardy Cabernet Sauvignon", RED("까베르네 소비뇽"), 14, 120000, CS],
  ]);

  /* ═════ 뉴질랜드 ═════ */
  P(W, "클라우디 베이", "Cloudy Bay", NZ, "말버러", "Cloudy Bay", [
    ["펠로루스", "Pelorus Brut", "스파클링 · 브뤼", 12.5, 65000, "Chardonnay/Pinot Noir", B],
    ["레이트 하비스트 리슬링", "Late Harvest Riesling", WHT("리슬링 · 스위트"), 10, 70000, RI, SW],
  ]);
  P(W, "빌라 마리아", "Villa Maria", NZ, "말버러", "Villa Maria", [
    ["리저브 소비뇽 블랑", "Reserve Sauvignon Blanc", WHT("소비뇽 블랑"), 13, 42000, SB],
    ["리저브 메를로 카베르네", "Reserve Hawke's Bay Merlot Cabernet Sauvignon", RED("보르도 블렌드"), 13.5, 55000, LB, R],
  ]);
  P(W, "브랜콧 에스테이트", "Brancott Estate", NZ, "말버러", "Pernod Ricard", [
    ["레터 시리즈 B 소비뇽 블랑", "Letter Series B Sauvignon Blanc", WHT("소비뇽 블랑"), 13, 40000, SB],
  ]);

  /* ═════ 미국 ═════ */
  P(R, "로버트 몬다비", "Robert Mondavi", US, "캘리포니아 나파 밸리", "Robert Mondavi Winery", [
    ["마에스트로 레드", "Maestro Red", RED("보르도 블렌드"), 14.5, 100000, BDX],
    ["카네로스 피노 누아", "Carneros Pinot Noir", RED("피노 누아"), 14, 65000, PN, PI],
  ]);
  P(R, "베린저", "Beringer", US, "캘리포니아 나파 밸리", "Beringer Vineyards", [
    ["나파 밸리 샤르도네", "Napa Valley Chardonnay", WHT("샤르도네"), 13.5, 35000, CH, W],
  ]);
  P(R, "켄달 잭슨", "Kendall-Jackson", US, "캘리포니아", "Kendall-Jackson", [
    ["빈트너스 리저브 진판델", "Vintner's Reserve Zinfandel", RED("진판델"), 14, 32000, ZI],
    ["아방 샤르도네", "Avant Chardonnay", WHT("샤르도네"), 13, 25000, CH, W],
  ]);
  P(R, "덕혼", "Duckhorn Vineyards", US, "캘리포니아 나파 밸리", "Duckhorn Wine Company", [
  ]);
  P(R, "케이머스", "Caymus Vineyards", US, "캘리포니아 나파 밸리", "Wagner Family", [
  ]);
  P(R, "실버 오크", "Silver Oak", US, "캘리포니아", "Silver Oak Cellars", [
    ["트웜리 나파 밸리 카베르네 소비뇽", "Twomey Napa Valley Cabernet Sauvignon", RED("까베르네 소비뇽"), 14.5, 110000, CS],
  ]);
  P(R, "릿지", "Ridge Vineyards", US, "캘리포니아", "Ridge Vineyards", [
    ["쓰리 밸리스", "Three Valleys", RED("진판델 블렌드"), 14.5, 50000, "Zinfandel/Petite Sirah"],
    ["이스트 벤치 진판델", "East Bench Zinfandel", RED("진판델"), 14.5, 55000, ZI],
  ]);
  P(R, "샤토 생 미셸", "Chateau Ste. Michelle", US, "워싱턴 컬럼비아 밸리", "Chateau Ste. Michelle", [
    ["컬럼비아 밸리 카베르네 소비뇽", "Columbia Valley Cabernet Sauvignon", RED("까베르네 소비뇽"), 13.5, 30000, CS],
    ["드라이 리슬링", "Dry Riesling", WHT("리슬링"), 12, 28000, RI, W],
    ["인디언 웰스 레드", "Indian Wells Red Blend", RED("레드 블렌드"), 14, 40000, "Merlot/Cabernet Sauvignon"],
  ]);
  P(R, "오퍼스 원", "Opus One", US, "캘리포니아 나파 밸리", "Opus One Winery", [
  ]);

  /* ═════ 칠레 · 아르헨티나 ═════ */
  P(R, "콘차 이 토로", "Concha y Toro", CL, "칠레", "Viña Concha y Toro", [
    ["아멜리아 샤르도네", "Amelia Chardonnay", WHT("샤르도네"), 13.5, 55000, CH, W],
  ]);
  P(R, "에라수리스", "Errázuriz", CL, "칠레", "Viña Errázuriz", [
    ["카이", "KAI", RED("까르메네르"), 14.5, 100000, "Carmenère"],
    ["와일드 퍼먼트 샤르도네", "Wild Ferment Chardonnay", WHT("샤르도네"), 13.5, 40000, CH, W],
  ]);
  P(R, "산타 리타", "Santa Rita", CL, "칠레", "Viña Santa Rita", [
  ]);
  P(R, "카테나 자파타", "Catena Zapata", AR, "아르헨티나 멘도사", "Bodega Catena Zapata", [
    ["아드리아나 빈야드 화이트 스톤스 샤르도네", "Adrianna Vineyard White Stones Chardonnay", WHT("샤르도네"), 13.5, 180000, CH, W],
    ["안젤리카 자파타 말벡 알타", "Angélica Zapata Malbec Alta", RED("말벡"), 14, 70000, MA],
  ]);
  P(R, "수카르디", "Zuccardi", AR, "아르헨티나 멘도사", "Familia Zuccardi", [
    ["피에드라 인피니타", "Piedra Infinita Gualtallary Malbec", RED("말벡"), 14, 190000, MA],
  ]);
  P(R, "트라피체", "Trapiche", AR, "아르헨티나 멘도사", "Trapiche", [
    ["그란 메달라 말벡", "Gran Medalla Malbec", RED("말벡"), 14.5, 75000, MA],
  ]);

  /* ═════ 스페인 ═════ */
  P(SP, "미겔 토레스", "Miguel Torres", E, "스페인 페네데스", "Familia Torres", [
    ["그란 산그레 데 토로", "Gran Sangre de Toro Reserva", RED("가르나차 틴토"), 14, 25000, "Garnacha/Carignan/Syrah"],
    ["밀마다 샤르도네", "Milmanda Chardonnay", WHT("샤르도네"), 14, 85000, CH, W],
    ["프란솔라", "Fransola", WHT("소비뇽 블랑"), 13.5, 45000, SB, W],
    ["그란스 무랄레스", "Grans Muralles", RED("가르나차 블렌드"), 14.5, 150000, "Garnacha/Carignan/Monastrell"],
  ]);
  P(SP, "마르케스 데 카세레스", "Marqués de Cáceres", E, "스페인 리오하", "Marqués de Cáceres", [
    ["엑셀렌스", "Excellens Cuvée Especial", RED("리오하"), 14, 28000, TEM],
  ]);
  P(SP, "캄포 비에호", "Campo Viejo", E, "스페인 리오하", "Pernod Ricard", [
    ["가르나차 템프라니요", "Garnacha Tempranillo", RED("가르나차 템프라니요"), 14, 14000, "Garnacha/Tempranillo"],
    ["카바 브뤼", "Cava Brut", "스파클링 · 카바", 11.5, 15000, "Macabeo/Xarel·lo/Parellada", B],
  ]);
  P(SP, "쿠네", "CVNE", E, "스페인 리오하", "CVNE", [
    ["모노폴 클래식", "Monopole Clásico", WHT("비우라"), 12.5, 28000, "Viura", W],
  ]);
  P(SP, "베가 시칠리아", "Vega Sicilia", E, "스페인 리베라 델 두에로", "Vega Sicilia", [
  ]);
  P(SP, "에밀리오 모로", "Emilio Moro", E, "스페인 리베라 델 두에로", "Bodegas Emilio Moro", [
    ["핀카 레살소", "Finca Resalso", RED("리베라 델 두에로"), 14, 25000, TEM],
    ["말레올루스 데 바예르데라모스", "Malleolus de Valderramiro", RED("리베라 델 두에로"), 15, 150000, TEM],
  ]);
  P(SP, "마르케스 데 무리에타", "Marqués de Murrieta", E, "스페인 리오하", "Marqués de Murrieta", [
  ]);
  P(SP, "파우스티노", "Faustino", E, "스페인 리오하", "Grupo Faustino", [
  ]);
  P(SP, "로다", "Bodegas Roda", E, "스페인 리오하", "Bodegas Roda", [
    ["세라", "Sela", RED("리오하"), 14, 40000, TEM],
  ]);
  P(SP, "페스케라", "Pesquera", E, "스페인 리베라 델 두에로", "Bodegas Alejandro Fernández", [
    ["야누스 그란 레세르바", "Janus Gran Reserva", RED("리베라 델 두에로 그란 레세르바"), 14.5, 250000, TEM],
  ]);
  P(SP, "프로토스", "Protos", E, "스페인 리베라 델 두에로", "Bodegas Protos", [
    ["베르데호", "Verdejo", WHT("베르데호"), 13, 20000, "Verdejo", W],
  ]);

  /* ═════ 이탈리아 ═════ */
  P(IT, "안티노리", "Marchesi Antinori", I, "이탈리아 토스카나", "Marchesi Antinori", [
    ["산타 크리스티나", "Santa Cristina Sangiovese", RED("토스카나 IGT"), 13, 25000, SAN],
  ]);
  P(IT, "프레스코발디", "Marchesi de' Frescobaldi", I, "이탈리아 토스카나", "Frescobaldi", [
    ["라마이오네 메를로", "Lamaione Merlot", RED("몬탈치노 메를로"), 14.5, 120000, ME],
    ["아템스 피노 그리지오", "Attems Pinot Grigio", WHT("피노 그리지오"), 12.5, 25000, "Pinot Grigio", W],
  ]);
  P(IT, "오르넬라이아", "Ornellaia", I, "이탈리아 토스카나 볼게리", "Tenuta dell'Ornellaia", [
    ["포기오 알레 가체", "Poggio alle Gazze dell'Ornellaia", WHT("토스카나 IGT"), 13, 90000, "Sauvignon Blanc/Vermentino", W],
  ]);
  P(IT, "테누타 산 구이도", "Tenuta San Guido", I, "이탈리아 토스카나 볼게리", "Tenuta San Guido", [
  ]);
  P(IT, "가야", "Gaja", I, "이탈리아 피에몬테", "Gaja", [
    ["스페르스", "Sperss Barolo", RED("바롤로"), 14.5, 600000, NEB, RI_],
    ["다르마지", "Darmagi", RED("랑게 카베르네 소비뇽"), 14, 300000, CS],
    ["가이아 앤 레이", "Gaia & Rey", WHT("랑게 샤르도네"), 14, 300000, CH, W],
  ]);
  P(IT, "피오 체사레", "Pio Cesare", I, "이탈리아 피에몬테", "Pio Cesare", [
    ["랑게 네비올로", "Langhe Nebbiolo", RED("랑게 네비올로"), 14, 45000, NEB],
    ["가비", "Gavi", WHT("가비"), 12.5, 35000, "Cortese", W],
  ]);
  P(IT, "미켈레 키알로", "Michele Chiarlo", I, "이탈리아 피에몬테", "Michele Chiarlo", [
    ["바롤로 체레퀴오", "Barolo Cerequio", RED("바롤로"), 14.5, 250000, NEB, RI_],
    ["바르바레스코 아실리", "Barbaresco Asili", RED("바르바레스코"), 14.5, 110000, NEB],
    ["바르베라 다스티 니초 라 코트", "Barbera d'Asti Nizza La Court", RED("바르베라 다스티"), 14.5, 85000, BAR],
  ]);
  P(IT, "비에티", "Vietti", I, "이탈리아 피에몬테", "Vietti", [
    ["바롤로 브루나테", "Barolo Brunate", RED("바롤로"), 14.5, 250000, NEB, RI_],
    ["바르베라 다스티 트레 비녜", "Barbera d'Asti Tre Vigne", RED("바르베라 다스티"), 14, 38000, BAR],
  ]);
  P(IT, "체레토", "Ceretto", I, "이탈리아 피에몬테", "Ceretto", [
    ["바롤로 프라포", "Barolo Prapò", RED("바롤로"), 14.5, 150000, NEB],
    ["바롤로 조키아", "Barolo Zonchera", RED("바롤로"), 14.5, 85000, NEB],
  ]);
  P(IT, "반피", "Banfi", I, "이탈리아 토스카나 몬탈치노", "Castello Banfi", [
    ["쿰 라우데", "Cum Laude", RED("토스카나 IGT"), 14, 85000, "Sangiovese/Cabernet Sauvignon/Merlot/Syrah"],
  ]);
  P(IT, "루피노", "Ruffino", I, "이탈리아 토스카나", "Ruffino", [
    ["리제르바 두칼레", "Riserva Ducale Chianti Classico", RED("키안티 클라시코 리제르바"), 13.5, 32000, SAN],
    ["리제르바 두칼레 오로", "Riserva Ducale Oro Gran Selezione", RED("키안티 클라시코 그란 셀레치오네"), 14, 65000, SAN],
    ["그레포네 마찌 브루넬로", "Greppone Mazzi Brunello di Montalcino", RED("브루넬로 디 몬탈치노"), 14.5, 85000, SAN],
  ]);
  P(IT, "산타 마르게리타", "Santa Margherita", I, "이탈리아 알토 아디제", "Santa Margherita", [
  ]);
  P(IT, "알레그리니", "Allegrini", I, "이탈리아 베네토", "Allegrini", [
    ["리파소 발폴리첼라", "Valpolicella Ripasso", RED("발폴리첼라 리파소"), 13.5, 45000, "Corvina/Rondinella"],
  ]);
  P(IT, "마시", "Masi", I, "이탈리아 베네토", "Masi Agricola", [
    ["캄폴론가 아마로네", "Campolongo di Torbe Amarone", RED("아마로네"), 15.5, 200000, "Corvina/Rondinella", RI_],
    ["캄포피오린", "Campofiorin Ripasso", RED("발폴리첼라 리파소"), 13, 32000, "Corvina/Rondinella"],
    ["모델로 피노 그리지오", "Modello delle Venezie Pinot Grigio", WHT("피노 그리지오"), 12, 18000, "Pinot Grigio", W],
    ["세레고 알리기에리 바이오 아르마론", "Serego Alighieri Vaio Armaron Amarone", RED("아마로네"), 15, 190000, "Corvina/Rondinella/Molinara"],
  ]);
  P(IT, "플라네타", "Planeta", I, "이탈리아 시칠리아", "Planeta", [
    ["코메타", "Cometa Fiano", WHT("시칠리아 피아노"), 13.5, 55000, "Fiano", W],
    ["알라스트로", "Alastro", WHT("시칠리아 그레카니코"), 13, 28000, "Grecanico/Chardonnay", W],
    ["산타 체칠리아", "Santa Cecilia Nero d'Avola", RED("네로 다볼라"), 14, 55000, "Nero d'Avola"],
    ["부르데제", "Burdese", RED("시칠리아 카베르네 프랑"), 14, 65000, "Cabernet Franc/Merlot"],
  ]);
  P(IT, "돈나푸가타", "Donnafugata", I, "이탈리아 시칠리아", "Donnafugata", [
    ["세다라", "Sedàra Nero d'Avola", RED("네로 다볼라"), 13.5, 22000, "Nero d'Avola"],
    ["리게아", "Lighea Zibibbo", WHT("지비보"), 12.5, 30000, "Zibibbo", W],
  ]);
  P(IT, "텐나 달메리타", "Tasca d'Almerita", I, "이탈리아 시칠리아", "Tasca d'Almerita", [
    ["레갈레알리 로쏘", "Regaleali Rosso", RED("시칠리아"), 13.5, 20000, "Nero d'Avola/Perricone"],
    ["레갈레알리 비앙코", "Regaleali Bianco", WHT("시칠리아"), 12.5, 18000, "Catarratto/Inzolia", W],
    ["라무리 네로 다볼라", "Lamùri Nero d'Avola", RED("네로 다볼라"), 14, 32000, "Nero d'Avola"],
  ]);
  P(B, "카 델 보스코", "Ca' del Bosco", I, "이탈리아 롬바르디아 프란치아코르타", "Ca' del Bosco", [
    ["사텐", "Franciacorta Satèn", "스파클링 · 프란치아코르타 사텐", 12.5, 80000, CH],
    ["돈 제로", "Dosage Zéro", "스파클링 · 프란치아코르타 논 도제", 12.5, 100000, CHAMP],
  ]);
  P(B, "벨라비스타", "Bellavista", I, "이탈리아 프란치아코르타", "Bellavista", [
    ["사텐", "Satèn", "스파클링 · 프란치아코르타 사텐", 12.5, 80000, CH],
    ["로제", "Rosé", "스파클링 · 프란치아코르타 로제", 12.5, 80000, "Pinot Nero/Chardonnay"],
    ["테우토네", "Teuttone", "스파클링 · 프란치아코르타", 12.5, 95000, CHAMP],
  ]);
  P(B, "페라리", "Ferrari", I, "이탈리아 트렌티노", "Ferrari Trento", [
    ["페를레 네로", "Perlé Nero", "스파클링 · 블랑 드 누아", 12.5, 75000, "Pinot Nero"],
    ["페를레 로제", "Perlé Rosé", "스파클링 · 로제", 12.5, 55000, "Pinot Nero/Chardonnay"],
  ]);
  P(B, "비솔", "Bisol", I, "이탈리아 베네토 발도비아데네", "Bisol", [
    ["제이오 프로세코", "Jeio Prosecco Brut", "스파클링 · 프로세코", 11, 25000, "Glera"],
    ["카르티제 프로세코", "Cartizze Prosecco Superiore", "스파클링 · 프로세코", 11.5, 55000, "Glera"],
  ]);
  P(B, "니노 프랑코", "Nino Franco", I, "이탈리아 베네토 발도비아데네", "Nino Franco", [
    ["그라베 디 스테카", "Grave di Stecca", "스파클링 · 프로세코", 11.5, 55000, "Glera"],
    ["프리모 프란코", "Primo Franco Dry", "스파클링 · 프로세코", 11, 45000, "Glera"],
  ]);
  P(IT, "토마시", "Tommasi", I, "이탈리아 베네토", "Tommasi", [
  ]);
  P(IT, "카스텔로 디 아마", "Castello di Ama", I, "이탈리아 토스카나", "Castello di Ama", [
    ["비녜토 벨라비스타", "Vigneto Bellavista", RED("키안티 클라시코 그란 셀레치오네"), 14, 150000, SAN],
    ["라 카수치아 키안티 클라시코 그란 셀레치오네", "La Casuccia Chianti Classico Gran Selezione", RED("키안티 클라시코 그란 셀레치오네"), 14, 150000, SAN],
    ["라파리타", "L'Apparita Merlot", RED("토스카나 IGT"), 14.5, 280000, ME],
  ]);
  P(IT, "폰토디", "Fontodi", I, "이탈리아 토스카나", "Fontodi", [
  ]);
  P(IT, "펠시나", "Felsina", I, "이탈리아 토스카나", "Felsina", [
    ["키안티 클라시코", "Chianti Classico", RED("키안티 클라시코"), 14, 40000, SAN],
    ["임마지나리오 샤르도네", "Immaginario Chardonnay", WHT("토스카나 IGT"), 13, 35000, CH, W],
  ]);
  P(IT, "일 포지오네", "Il Poggione", I, "이탈리아 토스카나 몬탈치노", "Il Poggione", [
    ["로쏘 디 몬탈치노", "Rosso di Montalcino", RED("로쏘 디 몬탈치노"), 14, 40000, SAN],
    ["비냐 파가넬리 브루넬로 리제르바", "Vigna Paganelli Brunello Riserva", RED("브루넬로 리제르바"), 14.5, 190000, SAN],
  ]);

  /* ═════ 프랑스 ═════ */
  P(R, "E. 기갈", "E. Guigal", F, "프랑스 론", "E. Guigal", [
    ["크로즈 에르미타주", "Crozes-Hermitage", RED("크로즈 에르미타주"), 13.5, 40000, SY],
    ["생 조제프", "Saint-Joseph", RED("생 조제프"), 13.5, 55000, SY],
    ["에르미타주", "Hermitage", RED("에르미타주"), 14, 110000, SY],
  ]);
  P(R, "M. 샤푸티에", "M. Chapoutier", F, "프랑스 론", "M. Chapoutier", [
    ["생 조제프 레 그라니", "Saint-Joseph Les Granits", RED("생 조제프"), 13.5, 65000, SY],
    ["에르미타주 모니에 드 라 시주란", "Ermitage Monier de la Sizeranne", RED("에르미타주"), 13.5, 100000, SY],
    ["샤토뇌프 뒤 파프 바르브 락", "Châteauneuf-du-Pape Barbe Rac", RED("샤토뇌프 뒤 파프"), 14.5, 110000, GR],
  ]);
  P(R, "폴 자불레 에네", "Paul Jaboulet Aîné", F, "프랑스 론", "Paul Jaboulet Aîné", [
    ["지공다스 피에르 에귀유", "Gigondas Pierre Aiguille", RED("지공다스"), 14.5, 45000, GSM],
    ["코르나스 도멘 드 생 피에르", "Cornas Domaine de Saint-Pierre", RED("코르나스"), 13.5, 70000, SY],
  ]);
  P(PI, "루이 자도", "Louis Jadot", F, "프랑스 부르고뉴", "Maison Louis Jadot", [
    ["부르고뉴 샤르도네 쿠브 데 자코뱅", "Bourgogne Chardonnay Couvent des Jacobins", WHT("부르고뉴"), 13, 38000, CH, W],
    ["퐁마르 클로 드 라 코마렌", "Pommard Clos de la Commaraine", RED("퐁마르"), 13, 150000, PN],
    ["코르통 레 푸제", "Corton Les Pougets Grand Cru", RED("코르통 그랑 크뤼"), 13, 160000, PN],
  ]);
  P(PI, "조셉 드루앵", "Joseph Drouhin", F, "프랑스 부르고뉴", "Maison Joseph Drouhin", [
    ["라포레 샤르도네", "Laforêt Bourgogne Chardonnay", WHT("부르고뉴"), 13, 28000, CH, W],
  ]);
  P(PI, "부샤르 페르 에 피스", "Bouchard Père & Fils", F, "프랑스 부르고뉴", "Bouchard Père & Fils", [
    ["본 뒤 샤토", "Beaune du Château Premier Cru Rouge", RED("본 1er 크뤼"), 13, 75000, PN],
    ["볼네 카이에레", "Volnay Caillerets Premier Cru", RED("볼네 1er 크뤼"), 13, 130000, PN],
  ]);
  P(PI, "루이 라투르", "Louis Latour", F, "프랑스 부르고뉴", "Maison Louis Latour", [
    ["페르낭 베르즐레스", "Pernand-Vergelesses", RED("페르낭 베르즐레스"), 13, 55000, PN],
    ["마콩 뤼니 레 즈니에브르", "Mâcon-Lugny Les Genièvres", WHT("마콩"), 13, 40000, CH, W],
    ["그랑 아르데슈 샤르도네", "Grand Ardèche Chardonnay", WHT("아르데슈"), 13, 22000, CH, W],
  ]);
  P(PI, "페블리", "Faiveley", F, "프랑스 부르고뉴", "Maison Faiveley", [
    ["제브레 샹베르탱 레 카제티에", "Gevrey-Chambertin Les Cazetiers", RED("제브레 샹베르탱 1er 크뤼"), 13, 200000, PN],
    ["샹베르탱 클로 드 베즈", "Chambertin Clos de Bèze", RED("샹베르탱 그랑 크뤼"), 13, 600000, PN, RI_],
    ["뉘 생 조르주 레 다모드", "Nuits-Saint-Georges Les Damodes", RED("뉘 생 조르주 1er 크뤼"), 13, 160000, PN],
  ]);
  P(W, "트림바크", "Trimbach", F, "프랑스 알자스", "Trimbach", [
  ]);
  P(W, "위겔", "Hugel", F, "프랑스 알자스", "Hugel & Fils", [
    ["리슬링 쥬빌레", "Riesling Jubilee", WHT("리슬링"), 13, 120000, RI],
    ["실바네르", "Sylvaner", WHT("실바네르"), 12, 25000, "Sylvaner"],
  ]);
  P(W, "도멘 친트 훔브레히트", "Domaine Zind-Humbrecht", F, "프랑스 알자스", "Domaine Zind-Humbrecht", [
    ["리슬링 하임부르", "Riesling Heimbourg", WHT("리슬링"), 13, 120000, RI],
    ["게뷔르츠트라미너 헤렌베그", "Gewurztraminer Herrenweg", WHT("게뷔르츠트라미너"), 14, 70000, "Gewürztraminer"],
  ]);
  P(R, "샤토 무통 로칠드", "Baron Philippe de Rothschild", F, "프랑스 보르도", "Baron Philippe de Rothschild", [
    ["무통 카데 리저브", "Mouton Cadet Réserve Médoc", RED("메독"), 13, 28000, "Merlot/Cabernet Sauvignon"],
  ]);
  P(R, "", "", F, "프랑스 보르도", "Bordeaux 2nd wines", [
  ]);
  P(B, "뵈브 클리코", "Veuve Clicquot", F, "프랑스 샹파뉴", "Veuve Clicquot", [
  ]);
  P(B, "모엣 샹동", "Moët & Chandon", F, "프랑스 샹파뉴", "Moët & Chandon", [
  ]);
  P(B, "볼랭저", "Bollinger", F, "프랑스 샹파뉴", "Bollinger", [
    ["PN VZ16", "PN VZ16", "샴페인 · 블랑 드 누아", 12, 150000, "Pinot Noir"],
  ]);
  P(B, "테탱저", "Taittinger", F, "프랑스 샹파뉴", "Taittinger", [
    ["브뤼 빈티지", "Brut Millésimé", "샴페인 · 빈티지", 12.5, 120000, CHAMP],
  ]);
  P(B, "폴 로저", "Pol Roger", F, "프랑스 샹파뉴", "Pol Roger", [
    ["퓨어 엑스트라 브뤼", "Pure Extra Brut", "샴페인 · 엑스트라 브뤼", 12.5, 100000, CHAMP],
    ["로제 빈티지", "Rosé Vintage", "샴페인 · 로제", 12.5, 140000, CHAMP],
  ]);
  P(B, "로랑 페리에", "Laurent-Perrier", F, "프랑스 샹파뉴", "Laurent-Perrier", [
    ["하모니 드미 섹", "Harmony Demi-Sec", "샴페인 · 드미 섹", 12, 80000, CHAMP],
  ]);
  P(B, "루이나르", "Ruinart", F, "프랑스 샹파뉴", "Ruinart", [
  ]);
  P(B, "페리에 주에", "Perrier-Jouët", F, "프랑스 샹파뉴", "Perrier-Jouët", [
  ]);
  P(B, "빌까르 살몽", "Billecart-Salmon", F, "프랑스 샹파뉴", "Billecart-Salmon", [
    ["엑스트라 브뤼", "Extra Brut", "샴페인 · 엑스트라 브뤼", 12, 95000, CHAMP],
  ]);
  P(B, "파이퍼 하이직", "Piper-Heidsieck", F, "프랑스 샹파뉴", "Piper-Heidsieck", [
  ]);
  P(B, "샤를 하이직", "Charles Heidsieck", F, "프랑스 샹파뉴", "Charles Heidsieck", [
    ["블랑 드 블랑", "Blanc de Blancs", "샴페인 · 블랑 드 블랑", 12, 140000, CH],
  ]);
  P(B, "크룩", "Krug", F, "프랑스 샹파뉴", "Krug", [
  ]);
  P(B, "루이 로드레", "Louis Roederer", F, "프랑스 샹파뉴", "Louis Roederer", [
  ]);
  P(R, "도멘 드 라 자나스", "Domaine de la Janasse", F, "프랑스 남부 론", "Domaine de la Janasse", [
    ["샤토뇌프 뒤 파프 트라디시옹", "Châteauneuf-du-Pape Tradition", RED("샤토뇌프 뒤 파프"), 14.5, 80000, GSM],
    ["샤토뇌프 뒤 파프 샤르두", "Châteauneuf-du-Pape Chaupin", RED("샤토뇌프 뒤 파프"), 15, 160000, GR],
  ]);
  P(R, "샤토 드 보카스텔", "Château de Beaucastel", F, "프랑스 남부 론", "Famille Perrin", [
    ["샤토뇌프 뒤 파프 블랑", "Châteauneuf-du-Pape Blanc", WHT("샤토뇌프 뒤 파프"), 14, 140000, "Roussanne/Grenache Blanc", W],
    ["레 상스 지공다스", "Les Sinards Châteauneuf-du-Pape", RED("샤토뇌프 뒤 파프"), 14.5, 65000, GSM],
  ]);

  /* ═════ 독일 · 오스트리아 · 헝가리 ═════ */
  P(W, "닥터 루젠", "Dr. Loosen", DE, "독일 모젤", "Dr. Loosen", [
    ["에르덴 프렐라트 슈페트레제", "Erdener Prälat Riesling Spätlese", WHT("리슬링 슈페트레제"), 8, 90000, RI],
    ["위르지거 뷔르츠가르텐 슈페트레제", "Ürziger Würzgarten Riesling Spätlese", WHT("리슬링 슈페트레제"), 8, 55000, RI],
    ["위르지거 뷔르츠가르텐 그로세스 게벡스", "Ürziger Würzgarten Riesling GG", WHT("리슬링 드라이"), 13, 80000, RI],
    ["에르네스트 루젠 리슬링", "Ernie Loosen Riesling", WHT("리슬링"), 12, 35000, RI],
  ]);
  P(W, "도메네 바하우", "Domäne Wachau", AT, "오스트리아 바하우", "Domäne Wachau", [
    ["그뤼너 벨트리너 스마라그트 악스포인트", "Grüner Veltliner Smaragd Axpoint", WHT("그뤼너 벨트리너"), 13.5, 55000, GV],
    ["켈러베르크 리슬링 스마라그트", "Riesling Smaragd Kellerberg", WHT("리슬링"), 13.5, 75000, RI],
  ]);
  P(W, "브륀들마이어", "Weingut Bründlmayer", AT, "오스트리아 캄탈", "Weingut Bründlmayer", [
    ["리슬링 하이리겐슈타인", "Riesling Heiligenstein Alte Reben", WHT("리슬링"), 13, 95000, RI],
  ]);
  P(SW, "디스노코", "Disznókő", "헝가리", "헝가리 토카이", "Disznókő", [
    ["토카이 레이트 하비스트", "Tokaji Late Harvest", "스위트 · 토카이", 11, 38000, "Furmint"],
  ]);

  /* ═════ 포르투갈 · 주정강화 ═════ */
  P(SW, "테일러스", "Taylor's Port", PT, "포르투갈 도우루", "Taylor's", [
    ["토니 30년", "30 Year Old Tawny", "주정강화 · 토니 포트 30년", 20, 220000, "Touriga Nacional/Touriga Franca"],
    ["토니 40년", "40 Year Old Tawny", "주정강화 · 토니 포트 40년", 20, 330000, "Touriga Nacional/Touriga Franca"],
    ["셀렉트 리저브", "Select Reserve Port", "주정강화 · 루비 포트", 20, 38000, "Touriga Nacional/Touriga Franca"],
  ]);
  P(SW, "그레이엄스", "Graham's Port", PT, "포르투갈 도우루", "Symington Family Estates", [
    ["LBV", "Late Bottled Vintage", "주정강화 · LBV 포트", 20, 38000, "Touriga Nacional/Touriga Franca"],
    ["싱글 하비스트 토니", "Single Harvest Tawny", "주정강화 · 콜헤이타", 20, 180000, "Touriga Nacional/Touriga Franca"],
  ]);
  P(SW, "다우스", "Dow's Port", PT, "포르투갈 도우루", "Symington Family Estates", [
    ["10년 토니", "10 Year Old Tawny", "주정강화 · 토니 포트 10년", 20, 60000, "Touriga Nacional/Touriga Franca"],
    ["20년 토니", "20 Year Old Tawny", "주정강화 · 토니 포트 20년", 20, 120000, "Touriga Nacional/Touriga Franca"],
  ]);
  P(SW, "콕번스", "Cockburn's", PT, "포르투갈 도우루", "Symington Family Estates", [
    ["스페셜 리저브", "Special Reserve Port", "주정강화 · 루비 포트", 20, 35000, "Touriga Nacional/Touriga Franca"],
    ["10년 토니", "10 Year Old Tawny", "주정강화 · 토니 포트 10년", 20, 60000, "Touriga Nacional/Touriga Franca"],
    ["파인 토니", "Fine Tawny Port", "주정강화 · 토니 포트", 20, 30000, "Touriga Nacional/Touriga Franca"],
  ]);
  P(SW, "샌드맨", "Sandeman", PT, "포르투갈 도우루", "Sogrape", [
    ["파인 토니", "Fine Tawny Port", "주정강화 · 토니 포트", 19.5, 28000, "Touriga Nacional/Touriga Franca"],
    ["파인 화이트", "Fine White Port", "주정강화 · 화이트 포트", 19.5, 28000, "Malvasia Fina/Gouveio"],
  ]);
  P(SW, "폰세카", "Fonseca", PT, "포르투갈 도우루", "Fladgate Partnership", [
    ["10년 토니", "10 Year Old Tawny", "주정강화 · 토니 포트 10년", 20, 70000, "Touriga Nacional/Touriga Franca"],
    ["20년 토니", "20 Year Old Tawny", "주정강화 · 토니 포트 20년", 20, 140000, "Touriga Nacional/Touriga Franca"],
  ]);
  P(SW, "워레스", "Warre's", PT, "포르투갈 도우루", "Symington Family Estates", [
    ["워리어 리저브", "Warrior Reserve Port", "주정강화 · 루비 포트", 20, 35000, "Touriga Nacional/Touriga Franca"],
  ]);
  P(R, "니에포트", "Niepoort", PT, "포르투갈 도우루", "Niepoort Vinhos", [
    ["베르텐테 틴토", "Vertente Tinto", RED("도우루"), 14, 65000, "Touriga Franca/Touriga Nacional"],
  ]);
  P(R, "킨타 두 크라스토", "Quinta do Crasto", PT, "포르투갈 도우루", "Quinta do Crasto", [
    ["도우루 블랑코", "Douro Branco", WHT("도우루"), 13, 28000, "Viosinho/Gouveio", W],
  ]);
  P(R, "카자 페레이리냐", "Casa Ferreirinha", PT, "포르투갈 도우루", "Sogrape", [
    ["레세르바 에스페시알", "Reserva Especial", RED("도우루"), 14, 120000, "Touriga Nacional/Touriga Franca"],
    ["파파 피가스", "Papa Figos Tinto", RED("도우루"), 13.5, 20000, "Touriga Franca/Tinta Roriz"],
    ["킨타 다 레다", "Quinta da Leda", RED("도우루"), 14, 70000, "Touriga Franca/Tinta Roriz"],
  ]);

  /* ═════ 남아프리카공화국 ═════ */
  P(R, "카논콥", "Kanonkop", ZA, "남아공 스텔렌보쉬", "Kanonkop Estate", [
    ["카베르네 소비뇽", "Cabernet Sauvignon", RED("까베르네 소비뇽"), 14, 80000, CS],
    ["카데트", "Kadette", RED("케이프 블렌드"), 14, 22000, "Cabernet Sauvignon/Pinotage/Merlot"],
    ["블랙 라벨 피노타주", "Black Label Pinotage", RED("피노타주"), 14, 250000, "Pinotage", RI_],
  ]);
  P(R, "보켄후츠클로프", "Boekenhoutskloof", ZA, "남아공 프란슈훅", "Boekenhoutskloof", [
    ["세미용", "Semillon", WHT("세미용"), 13.5, 80000, "Semillon", W],
    ["울프트랩 레드", "The Wolftrap Red", RED("론 블렌드"), 14, 20000, "Syrah/Mourvèdre/Viognier"],
  ]);
  P(SW, "클라인 콘스탄시아", "Klein Constantia", ZA, "남아공 콘스탄시아", "Klein Constantia", [
    ["메티스 소비뇽 블랑", "Metis Sauvignon Blanc", WHT("소비뇽 블랑"), 13, 65000, SB, W],
  ]);

  /* ═════ 칠레·기타 추가 ═════ */
  P(R, "콘 수르", "Cono Sur", CL, "칠레", "Viña Cono Sur", [
  ]);
  P(R, "라포스톨", "Lapostolle", CL, "칠레", "Lapostolle", [
    ["카사 카베르네 소비뇽", "Casa Cabernet Sauvignon", RED("까베르네 소비뇽"), 14, 25000, CS],
    ["카사 샤르도네", "Casa Chardonnay", WHT("샤르도네"), 13.5, 25000, CH, W],
  ]);
  P(R, "카르멘", "Carmen", CL, "칠레", "Viña Carmen", [
  ]);
  P(R, "테라자스 데 로스 안데스", "Terrazas de los Andes", AR, "아르헨티나 멘도사", "Terrazas de los Andes", [
  ]);

  /* ═════ 추가 하우스 (2차) ═════ */
  P(SP, "라 리오하 알타", "La Rioja Alta", E, "스페인 리오하", "La Rioja Alta S.A.", [
    ["비냐 알베르디 크리안사", "Viña Alberdi Crianza", RED("리오하 크리안사"), 13.5, 22000, TEM],
  ]);
  P(SP, "로페스 데 에레디아", "López de Heredia", E, "스페인 리오하", "R. López de Heredia", [
    ["비냐 보스코니아 레세르바", "Viña Bosconia Reserva", RED("리오하 레세르바"), 12.5, 50000, TEM],
    ["비냐 쿠비요 크리안사", "Viña Cubillo Crianza", RED("리오하 크리안사"), 12.5, 35000, TEM],
    ["비냐 톤도니아 블랑코 레세르바", "Viña Tondonia Blanco Reserva", WHT("리오하 블랑코"), 12.5, 60000, "Viura/Malvasia", W],
    ["비냐 그라보니아 블랑코 크리안사", "Viña Gravonia Blanco Crianza", WHT("리오하 블랑코"), 12.5, 40000, "Viura", W],
  ]);
  P(SP, "무가", "Muga", E, "스페인 리오하", "Bodegas Muga", [
    ["블랑코", "Blanco Fermentado en Barrica", WHT("리오하 블랑코"), 13, 28000, "Viura/Malvasia", W],
  ]);
  P(B, "프레시넷", "Freixenet", E, "스페인 카탈루냐", "Freixenet", [
    ["카르타 네바다 세미 섹", "Carta Nevada Semi Seco", "스파클링 · 카바", 11.5, 15000, "Macabeo/Xarel·lo/Parellada"],
    ["코르돈 로사도", "Cordon Rosado Brut", "스파클링 · 로제 카바", 11.5, 18000, "Garnacha/Pinot Noir"],
  ]);
  P(B, "코도르뉴", "Codorníu", E, "스페인 카탈루냐", "Codorníu", [
  ]);
  P(SP, "곤살레스 비아스", "González Byass", E, "스페인 헤레스", "González Byass", [
    ["티오 페페 피노 엔 라마", "Fino en Rama", "셰리 · 피노", 15, 28000, "Palomino"],
    ["노이 페드로 히메네스", "Noé Pedro Ximénez VORS", "셰리 · 페드로 히메네스", 15.5, 100000, "Pedro Ximénez", SW],
    ["마투살렘 올로로소", "Matusalem Oloroso Dulce VORS", "셰리 · 올로로소 둘세", 20, 100000, "Palomino/Pedro Ximénez", SW],
    ["알폰소 올로로소 세코", "Alfonso Oloroso Seco", "셰리 · 올로로소", 18, 22000, "Palomino", SW],
    ["비냐 AB 아몬티야도", "Viña AB Amontillado", "셰리 · 아몬티야도", 16, 25000, "Palomino", SW],
    ["레오노르 팔로 코르타도", "Leonor Palo Cortado", "셰리 · 팔로 코르타도", 20, 70000, "Palomino", SW],
  ]);
  P(SW, "루스타우", "Lustau", E, "스페인 헤레스", "Emilio Lustau", [
    ["이스트 인디아 솔레라", "East India Solera", "셰리 · 크림", 20, 38000, "Palomino/Pedro Ximénez"],
    ["돈 누뇨 올로로소", "Don Nuño Oloroso Dry", "셰리 · 올로로소", 20, 32000, "Palomino"],
    ["푸에르토 피노", "Puerto Fino", "셰리 · 피노", 15, 30000, "Palomino"],
    ["페닌술라 팔로 코르타도", "Península Palo Cortado", "셰리 · 팔로 코르타도", 20, 38000, "Palomino"],
  ]);
  P(SW, "오스본", "Osborne", E, "스페인 헤레스", "Osborne", [
    ["파라 아몬티야도 51-1a", "Amontillado 51-1a VORS", "셰리 · 아몬티야도", 20, 120000, "Palomino"],
    ["페드로 히메네스 1827", "Pedro Ximénez 1827", "셰리 · 페드로 히메네스", 15, 60000, "Pedro Ximénez"],
  ]);
  P(SP, "마르틴 코닥스", "Martín Códax", E, "스페인 리아스 바이샤스", "Martín Códax", [
    ["알바리뇨", "Albariño", WHT("알바리뇨"), 12.5, 25000, "Albariño", W],
    ["갈라에시아 알바리뇨", "Gallaecia Albariño", WHT("알바리뇨"), 13, 65000, "Albariño", W],
    ["오르가니스트룸 알바리뇨", "Organistrum Albariño", WHT("알바리뇨"), 13, 55000, "Albariño", W],
  ]);
  P(SP, "후안 힐", "Juan Gil", E, "스페인 후미야", "Bodegas Juan Gil", [
  ]);
  P(IT, "마스트로베라르디노", "Mastroberardino", I, "이탈리아 캄파니아", "Mastroberardino", [
    ["타우라시 피아노 디 몬테베르지네", "Taurasi Piano di Montevergine Riserva", RED("타우라시 리제르바"), 14, 130000, "Aglianico"],
    ["라크리마 크리스티 비앙코", "Lacryma Christi del Vesuvio Bianco", WHT("라크리마 크리스티"), 12.5, 30000, "Coda di Volpe/Falanghina", W],
  ]);
  P(IT, "페우디 디 산 그레고리오", "Feudi di San Gregorio", I, "이탈리아 캄파니아", "Feudi di San Gregorio", [
    ["세르피코", "Serpico Irpinia", RED("이르피니아 아글리아니코"), 14, 120000, "Aglianico"],
    ["피아노 디 아벨리노 피에트라칼다", "Fiano di Avellino Pietracalda", WHT("피아노 디 아벨리노"), 13, 40000, "Fiano", W],
    ["그레코 디 투포 쿠티치", "Greco di Tufo Cutizzi", WHT("그레코 디 투포"), 13, 40000, "Greco", W],
    ["팔랑기나 산니오", "Falanghina Sannio", WHT("팔랑기나"), 13, 28000, "Falanghina", W],
  ]);
  P(IT, "우마니 론키", "Umani Ronchi", I, "이탈리아 마르케", "Umani Ronchi", [
    ["카살 디 세라 베르디키오", "Casal di Serra Verdicchio Classico Superiore", WHT("베르디키오"), 13.5, 28000, "Verdicchio", W],
    ["펠라고", "Pelago", RED("마르케 IGT"), 14.5, 70000, "Montepulciano/Cabernet Sauvignon/Merlot"],
    ["플레니오 베르디키오 리제르바", "Plenio Verdicchio Riserva", WHT("베르디키오"), 14, 55000, "Verdicchio", W],
    ["요리오 몬테풀치아노 다브루초", "Jorio Montepulciano d'Abruzzo", RED("몬테풀치아노 다브루초"), 13.5, 22000, "Montepulciano"],
  ]);
  P(IT, "폰타나프레다", "Fontanafredda", I, "이탈리아 피에몬테", "Fontanafredda", [
    ["바롤로 라차리토", "Barolo Lazzarito", RED("바롤로"), 14.5, 110000, NEB],
    ["미라피오리 바롤로", "Barolo Mirafiore", RED("바롤로"), 14.5, 70000, NEB],
    ["아스티", "Asti Spumante", "스파클링 · 아스티", 7.5, 18000, "Moscato Bianco", SW],
  ]);
  P(IT, "알도 콘테르노", "Poderi Aldo Conterno", I, "이탈리아 피에몬테", "Poderi Aldo Conterno", [
    ["바롤로 치칼라", "Barolo Cicala", RED("바롤로"), 14.5, 250000, NEB, RI_],
    ["랑게 네비올로", "Langhe Nebbiolo", RED("랑게 네비올로"), 14, 55000, NEB],
  ]);
  P(IT, "브루노 지아코사", "Bruno Giacosa", I, "이탈리아 피에몬테", "Azienda Agricola Falletto di Bruno Giacosa", [
    ["바르베라 달바 팔레토", "Barbera d'Alba Falletto", RED("바르베라 달바"), 14, 85000, BAR],
  ]);
  P(IT, "파올로 스카비노", "Paolo Scavino", I, "이탈리아 피에몬테", "Paolo Scavino", [
    ["바롤로 칸누비", "Barolo Cannubi", RED("바롤로"), 14.5, 200000, NEB, RI_],
    ["바롤로 카로브릭", "Barolo Carobric", RED("바롤로"), 14.5, 220000, NEB, RI_],
    ["바르베라 달바", "Barbera d'Alba", RED("바르베라 달바"), 14, 45000, BAR],
  ]);
  P(IT, "마르케지 디 바롤로", "Marchesi di Barolo", I, "이탈리아 피에몬테", "Marchesi di Barolo", [
    ["바롤로 칸누비", "Barolo Cannubi", RED("바롤로"), 14.5, 130000, NEB],
    ["바르바레스코", "Barbaresco", RED("바르바레스코"), 14, 70000, NEB],
  ]);
  P(IT, "제나토", "Zenato", I, "이탈리아 베네토", "Zenato", [
  ]);
  P(IT, "피에로판", "Pieropan", I, "이탈리아 베네토 소아베", "Pieropan", [
    ["소아베 클라시코", "Soave Classico", WHT("소아베"), 12.5, 25000, "Garganega", W],
  ]);
  P(IT, "이나마", "Inama", I, "이탈리아 베네토 소아베", "Inama", [
  ]);
  P(IT, "움베르토 체사리", "Umberto Cesari", I, "이탈리아 에밀리아 로마냐", "Umberto Cesari", [
  ]);
  P(IT, "카스텔로 디 몬산토", "Castello di Monsanto", I, "이탈리아 토스카나", "Castello di Monsanto", [
  ]);
  P(IT, "산 펠리체", "San Felice", I, "이탈리아 토스카나", "San Felice", [
  ]);
  P(IT, "카사노바 디 네리", "Casanova di Neri", I, "이탈리아 토스카나 몬탈치노", "Casanova di Neri", [
    ["브루넬로 디 몬탈치노 체레탈토", "Brunello di Montalcino Cerretalto", RED("브루넬로 디 몬탈치노"), 14.5, 300000, SAN, RI_],
    ["피에트라도니체 카베르네 소비뇽", "Pietradonice Cabernet Sauvignon", RED("토스카나 IGT"), 14.5, 200000, CS],
  ]);
  P(IT, "콜 도르차", "Col d'Orcia", I, "이탈리아 토스카나 몬탈치노", "Col d'Orcia", [
    ["모스카델로 디 몬탈치노", "Moscadello di Montalcino", "스위트 · 모스카델로", 12, 38000, "Moscato Bianco", SW],
  ]);
  P(IT, "리비오 펠루가", "Livio Felluga", I, "이탈리아 프리울리", "Livio Felluga", [
    ["리포스코 달 페둔콜로 로쏘", "Refosco dal Peduncolo Rosso", RED("리포스코"), 13.5, 38000, "Refosco"],
  ]);
  P(IT, "예르만", "Jermann", I, "이탈리아 프리울리", "Jermann", [
    ["가르야르디니", "Where the Dreams Have No End", WHT("베네치아 줄리아 IGT"), 14, 180000, CH, W],
    ["리볼라 지알라", "Ribolla Gialla", WHT("리볼라 지알라"), 12.5, 35000, "Ribolla Gialla", W],
  ]);
  P(IT, "카비트", "Cavit", I, "이탈리아 트렌티노", "Cavit", [
  ]);
  P(R, "다렌버그", "d'Arenberg", AU, "남호주 맥라렌 베일", "d'Arenberg", [
    ["아이언스톤 프레싱스", "The Ironstone Pressings", RED("GSM 블렌드"), 14.5, 110000, GSM, RI_],
    ["더 하이 트렐리스 카베르네 소비뇽", "The High Trellis Cabernet Sauvignon", RED("까베르네 소비뇽"), 14, 25000, CS],
    ["더 허미트 크랩 비오니에 마르산", "The Hermit Crab Viognier Marsanne", WHT("비오니에 마르산"), 13.5, 25000, "Viognier/Marsanne", W],
  ]);
  P(R, "토르브렉", "Torbreck", AU, "남호주 바로사", "Torbreck", [
    ["디센던트", "Descendant", RED("쉬라즈 비오니에"), 14.5, 180000, "Shiraz/Viognier"],
    ["주버나일스 GSM", "Juveniles Grenache Syrah Mataro", RED("GSM 블렌드"), 14.5, 55000, GSM],
  ]);
  P(R, "몰리두커", "Mollydooker", AU, "남호주 맥라렌 베일", "Mollydooker", [
    ["기글팟 카베르네 소비뇽", "Gigglepot Cabernet Sauvignon", RED("까베르네 소비뇽"), 16, 65000, CS],
  ]);
  P(R, "윈즈", "Wynns Coonawarra Estate", AU, "남호주 쿠나와라", "Wynns Coonawarra Estate", [
    ["마이클 쉬라즈", "Michael Shiraz", RED("쉬라즈"), 14, 150000, SH, RI_],
    ["더 사이딩 카베르네 소비뇽", "The Siding Cabernet Sauvignon", RED("까베르네 소비뇽"), 13.5, 25000, CS],
    ["코사 리슬링", "Riesling", WHT("리슬링"), 12, 22000, RI, W],
  ]);
  P(W, "리윈 에스테이트", "Leeuwin Estate", AU, "서호주 마가렛 리버", "Leeuwin Estate", [
    ["아트 시리즈 리슬링", "Art Series Riesling", WHT("리슬링"), 12, 40000, RI],
  ]);
  P(R, "브라운 브라더스", "Brown Brothers", AU, "빅토리아", "Brown Brothers", [
  ]);
  P(R, "드 보르톨리", "De Bortoli", AU, "남동 호주", "De Bortoli Wines", [
  ]);
  P(R, "피터 레만", "Peter Lehmann", AU, "남호주 바로사", "Peter Lehmann Wines", [
  ]);
  P(R, "짐 배리", "Jim Barry", AU, "남호주 클레어 밸리", "Jim Barry Wines", [
  ]);
  P(R, "쇼 앤 스미스", "Shaw + Smith", AU, "남호주 애들레이드 힐스", "Shaw + Smith", [
    ["쉬라즈", "Shiraz", RED("쉬라즈"), 14, 60000, SH],
    ["발리 피노 누아", "Pinot Noir", RED("피노 누아"), 13.5, 55000, PN, PI],
    ["리슬링 시그니처", "Riesling", WHT("리슬링"), 12, 38000, RI, W],
  ]);
  P(R, "크래기 레인지", "Craggy Range", NZ, "뉴질랜드 호크스 베이", "Craggy Range", [
    ["테 카후 레드", "Te Kahu", RED("보르도 블렌드"), 13.5, 45000, "Merlot/Cabernet Sauvignon/Malbec"],
    ["블록 14 시라", "Block 14 Syrah", RED("시라"), 13.5, 65000, SY],
    ["아로하 피노 누아", "Aroha Pinot Noir", RED("피노 누아"), 13.5, 120000, PN, PI],
    ["테 무나 로드 소비뇽 블랑", "Te Muna Road Vineyard Sauvignon Blanc", WHT("소비뇽 블랑"), 13, 38000, SB, W],
  ]);
  P(R, "킴 크로퍼드", "Kim Crawford", NZ, "뉴질랜드 말버러", "Kim Crawford", [
    ["소비뇽 블랑", "Marlborough Sauvignon Blanc", WHT("소비뇽 블랑"), 13, 28000, SB, W],
    ["스몰 파셀 샤르도네", "Small Parcels Chardonnay", WHT("샤르도네"), 13, 55000, CH, W],
    ["피노 누아", "Marlborough Pinot Noir", RED("피노 누아"), 13.5, 38000, PN, PI],
    ["피노 그리", "Marlborough Pinot Gris", WHT("피노 그리"), 13, 28000, "Pinot Gris", W],
  ]);
  P(R, "테 마타", "Te Mata Estate", NZ, "뉴질랜드 호크스 베이", "Te Mata Estate", [
    ["불노스 시라", "Bullnose Syrah", RED("시라"), 13.5, 65000, SY],
    ["케이프 크레스트 소비뇽 블랑", "Cape Crest Sauvignon Blanc", WHT("소비뇽 블랑"), 13, 55000, SB, W],
  ]);
  P(R, "몬테스", "Montes", CL, "칠레", "Viña Montes", [
    ["몬테스 엠", "Montes M", RED("보르도 블렌드"), 14.5, 100000, "Cabernet Sauvignon/Merlot/Petit Verdot"],
  ]);
  P(R, "비우 마넨트", "Viu Manent", CL, "칠레 콜차과", "Viu Manent", [
  ]);
  P(R, "아차발 페레르", "Achával-Ferrer", AR, "아르헨티나 멘도사", "Achával-Ferrer", [
  ]);
  P(R, "살렌타인", "Salentein", AR, "아르헨티나 우코 밸리", "Bodegas Salentein", [
  ]);
  P(R, "로베르트 바일", "Robert Weil", DE, "독일 라인가우", "Weingut Robert Weil", [
    ["키드리히 그래펜베르크 슈페트레제", "Kiedrich Gräfenberg Riesling Spätlese", WHT("리슬링 슈페트레제"), 8, 90000, RI, W],
  ]);
  P(R, "에곤 뮐러", "Egon Müller", DE, "독일 모젤 자르", "Egon Müller", [
    ["샤르츠호프 리슬링 카비넷", "Scharzhof Riesling Kabinett", WHT("리슬링 카비넷"), 8, 90000, RI, W],
    ["샤르츠호프베르거 리슬링 아우슬레제", "Scharzhofberger Riesling Auslese", WHT("리슬링 아우슬레제"), 8, 1100000, RI, SW],
  ]);
  P(R, "라이츠", "Leitz", DE, "독일 라인가우", "Weingut Josef Leitz", [
    ["뤼데스하이머 베르크 슐로스베르크 리슬링", "Rüdesheimer Berg Schlossberg Riesling Spätlese", WHT("리슬링 슈페트레제"), 8, 55000, RI, W],
  ]);
  P(R, "J.J. 프륌", "J.J. Prüm", DE, "독일 모젤", "Weingut J.J. Prüm", [
    ["그라허 힘멜라이히 리슬링 슈페트레제", "Graacher Himmelreich Riesling Spätlese", WHT("리슬링 슈페트레제"), 8, 90000, RI, W],
  ]);
  P(W, "니콜라이호프", "Nikolaihof", AT, "오스트리아 바하우", "Nikolaihof Wachau", [
    ["슈타이너 훈트 리슬링", "Steiner Hund Riesling", WHT("리슬링"), 13, 90000, RI],
    ["피노 블랑", "Pinot Blanc", WHT("피노 블랑"), 12.5, 45000, "Pinot Blanc"],
  ]);
  P(W, "FX 피힐러", "F.X. Pichler", AT, "오스트리아 바하우", "F.X. Pichler", [
    ["로이브너 베르크 그뤼너 벨트리너 스마라그트", "Grüner Veltliner Smaragd Loibner Berg", WHT("그뤼너 벨트리너"), 13.5, 110000, GV],
    ["운엔트리히 리슬링 스마라그트", "Riesling Smaragd Unendlich", WHT("리슬링"), 13.5, 250000, RI, RI_],
    ["켈러베르크 리슬링 스마라그트", "Riesling Smaragd Kellerberg", WHT("리슬링"), 13.5, 180000, RI],
  ]);
  P(SW, "하모스 핀토", "Ramos Pinto", PT, "포르투갈 도우루", "Ramos Pinto", [
    ["토니 10년", "10 Year Old Tawny", "주정강화 · 토니 포트 10년", 20, 55000, "Touriga Nacional/Touriga Franca"],
    ["토니 20년", "20 Year Old Tawny", "주정강화 · 토니 포트 20년", 20, 110000, "Touriga Nacional/Touriga Franca"],
    ["LBV", "Late Bottled Vintage", "주정강화 · LBV 포트", 20, 38000, "Touriga Nacional/Touriga Franca"],
    ["콜헤이타 1996", "Colheita Tawny", "주정강화 · 콜헤이타", 20, 150000, "Touriga Nacional/Touriga Franca"],
  ]);
  P(SW, "콥케", "Kopke", PT, "포르투갈 도우루", "Sogevinus", [
    ["콜헤이타 토니", "Colheita Tawny", "주정강화 · 콜헤이타", 20, 130000, "Touriga Nacional/Touriga Franca"],
    ["화이트 포트", "Fine White Port", "주정강화 · 화이트 포트", 19.5, 28000, "Malvasia Fina/Gouveio"],
  ]);
  P(SW, "킨타 도 노발", "Quinta do Noval", PT, "포르투갈 도우루", "Quinta do Noval", [
    ["빈티지 포트", "Vintage Port", "주정강화 · 빈티지 포트", 20, 220000, "Touriga Nacional/Touriga Franca", RI_],
    ["20년 토니", "20 Year Old Tawny", "주정강화 · 토니 포트 20년", 20, 120000, "Touriga Nacional/Touriga Franca"],
    ["블랙", "Black Reserve Port", "주정강화 · 루비 포트", 19.5, 45000, "Touriga Nacional/Touriga Franca"],
  ]);
  P(R, "샤토 무사르", "Château Musar", "레바논", "레바논 베카 밸리", "Château Musar", [
    ["호차르 페레 에 피스", "Hochar Père et Fils", RED("레바논 블렌드"), 14, 40000, "Cabernet Sauvignon/Cinsault/Grenache"],
  ]);
  P(R, "가이아", "Gaia Estate", "그리스", "그리스 네메아", "Gaia Wines", [
    ["14-18h 아기오르기티코", "14-18h Agiorgitiko", RED("아기오르기티코"), 13.5, 38000, "Agiorgitiko"],
    ["노티오스 화이트", "Notios White", WHT("모스코필레로"), 13, 28000, "Moschofilero", W],
    ["탈라시티스 아시르티코", "Thalassitis Assyrtiko", WHT("아시르티코"), 13.5, 45000, "Assyrtiko", W],
  ]);
  P(R, "스태그스 립 와인 셀러스", "Stag's Leap Wine Cellars", US, "캘리포니아 나파 밸리", "Stag's Leap Wine Cellars", [
    ["카리아 샤르도네", "Karia Chardonnay", WHT("샤르도네"), 13.5, 55000, CH, W],
  ]);
  P(R, "조셉 펠프스", "Joseph Phelps", US, "캘리포니아 나파 밸리", "Joseph Phelps Vineyards", [
    ["프리스톤 샤르도네", "Freestone Chardonnay", WHT("샤르도네"), 14, 65000, CH, W],
    ["프리스톤 피노 누아", "Freestone Pinot Noir", RED("피노 누아"), 14, 90000, PN, PI],
  ]);
  P(R, "파 니엔테", "Far Niente", US, "캘리포니아 나파 밸리", "Far Niente Winery", [
    ["나파 밸리 카베르네 소비뇽", "Napa Valley Cabernet Sauvignon", RED("까베르네 소비뇽"), 14.5, 250000, CS, RI_],
    ["나파 밸리 샤르도네", "Napa Valley Chardonnay", WHT("샤르도네"), 14, 120000, CH, W],
    ["돌체 레이트 하비스트", "Dolce Late Harvest", "스위트 · 레이트 하비스트", 12, 120000, "Semillon/Sauvignon Blanc", SW],
  ]);
  P(R, "케이크브레드", "Cakebread Cellars", US, "캘리포니아 나파 밸리", "Cakebread Cellars", [
    ["나파 밸리 소비뇽 블랑", "Napa Valley Sauvignon Blanc", WHT("소비뇽 블랑"), 13.5, 55000, SB, W],
    ["카네로스 피노 누아", "Carneros Pinot Noir", RED("피노 누아"), 14, 95000, PN, PI],
  ]);
  P(R, "프로그스 립", "Frog's Leap", US, "캘리포니아 나파 밸리", "Frog's Leap", [
    ["나파 밸리 카베르네 소비뇽", "Napa Valley Cabernet Sauvignon", RED("까베르네 소비뇽"), 14, 100000, CS],
    ["러더포드 메를로", "Rutherford Merlot", RED("메를로"), 14, 70000, ME],
    ["소비뇽 블랑", "Sauvignon Blanc", WHT("소비뇽 블랑"), 13, 40000, SB, W],
  ]);
  P(R, "프란시스 포드 코폴라", "Francis Ford Coppola", US, "캘리포니아", "Francis Ford Coppola Winery", [
    ["디렉터스 컷 피노 누아", "Director's Cut Pinot Noir", RED("피노 누아"), 14, 38000, PN, PI],
    ["소피아 블랑 드 블랑", "Sofia Blanc de Blancs", "스파클링 · 블랑 드 블랑", 12, 28000, "Chardonnay/Pinot Blanc", B],
  ]);
  P(R, "라 크레마", "La Crema", US, "캘리포니아 소노마", "La Crema", [
    ["몬테레이 샤르도네", "Monterey Chardonnay", WHT("샤르도네"), 13.5, 35000, CH, W],
    ["러시안 리버 피노 누아", "Russian River Valley Pinot Noir", RED("피노 누아"), 14, 65000, PN, PI],
  ]);
  P(R, "메이오미", "Meiomi", US, "캘리포니아", "Meiomi Wines", [
  ]);
  P(R, "조쉬 셀러스", "Josh Cellars", US, "캘리포니아", "Joseph Carr", [
  ]);
  P(R, "로드니 스트롱", "Rodney Strong", US, "캘리포니아 소노마", "Rodney Strong Vineyards", [
  ]);
  P(R, "벨라 글로스", "Belle Glos", US, "캘리포니아", "Wagner Family", [
    ["라스 알투라스 피노 누아", "Las Alturas Pinot Noir", RED("피노 누아"), 14.5, 95000, PN, PI],
    ["다이어리맨 피노 누아", "Dairyman Pinot Noir", RED("피노 누아"), 14.5, 95000, PN, PI],
    ["테일러 레인 피노 누아", "Taylor Lane Pinot Noir", RED("피노 누아"), 14.5, 95000, PN, PI],
  ]);
  P(R, "도멘 드루앵 오리건", "Domaine Drouhin Oregon", US, "오리건 윌래밋 밸리", "Domaine Drouhin Oregon", [
    ["윌래밋 밸리 피노 누아", "Willamette Valley Pinot Noir", RED("피노 누아"), 13.5, 85000, PN, PI],
    ["아서 샤르도네", "Arthur Chardonnay", WHT("샤르도네"), 13, 70000, CH, W],
  ]);
  P(R, "에스클랑", "Château d'Esclans", F, "프랑스 프로방스", "Château d'Esclans", [
  ]);
  P(R, "미뉘티", "Minuty", F, "프랑스 프로방스", "Château Minuty", [
    ["프레스티지 로제", "Prestige Rosé", "로제 · 프로방스", 13, 38000, "Grenache/Cinsault/Syrah"],
    ["281 로제", "281 Rosé", "로제 · 프로방스", 13.5, 80000, "Grenache/Cinsault"],
  ]);
  P(W, "앙리 부르주아", "Henri Bourgeois", F, "프랑스 루아르 상세르", "Henri Bourgeois", [
    ["상세르 루즈 레 바론", "Sancerre Rouge Les Baronnes", RED("상세르 루즈"), 13, 45000, PN, PI],
    ["푸이 퓌메 라 포르트 뒤 카이유", "Pouilly-Fumé La Porte du Caillou", WHT("푸이 퓌메"), 13, 40000, SB],
  ]);
  P(W, "라두세트", "Ladoucette", F, "프랑스 루아르 푸이 퓌메", "Maison Ladoucette", [
    ["푸이 퓌메 바롱 드 엘", "Pouilly-Fumé Baron de L", WHT("푸이 퓌메"), 13, 160000, SB, RI_],
    ["상세르 콩트 라퐁", "Sancerre Comte Lafond", WHT("상세르"), 12.5, 60000, SB],
  ]);
  P(W, "도멘 위에", "Domaine Huet", F, "프랑스 루아르 부브레", "Domaine Huet", [
    ["부브레 르 오 리외 섹", "Vouvray Le Haut-Lieu Sec", WHT("부브레"), 12.5, 55000, CB],
    ["부브레 르 몽 드미 섹", "Vouvray Le Mont Demi-Sec", WHT("부브레"), 12, 70000, CB, SW],
    ["부브레 클로 뒤 부르 모엘뢰", "Vouvray Clos du Bourg Moelleux", WHT("부브레"), 12, 85000, CB, SW],
  ]);
  P(W, "윌리엄 페브르", "William Fèvre", F, "프랑스 부르고뉴 샤블리", "Domaine William Fèvre", [
    ["샤블리 샹 루아요", "Chablis Champs Royaux", WHT("샤블리"), 12.5, 45000, CH, W],
    ["샤블리 1er 크뤼 몽마인", "Chablis 1er Cru Montmains", WHT("샤블리 1er Cru"), 13, 75000, CH, W],
  ]);
  P(W, "도멘 라로슈", "Domaine Laroche", F, "프랑스 부르고뉴 샤블리", "Domaine Laroche", [
    ["샤블리 1er 크뤼 레 푸르숌", "Chablis 1er Cru Les Fourchaumes", WHT("샤블리 1er Cru"), 13, 70000, CH, W],
    ["샤블리 그랑 크뤼 레 블랑쇼", "Chablis Grand Cru Les Blanchots", WHT("샤블리 그랑 크뤼"), 13, 120000, CH, W],
  ]);
  P(W, "올리비에 르플레브", "Olivier Leflaive", F, "프랑스 부르고뉴", "Olivier Leflaive", [
    ["뫼르소 레 나르보", "Meursault Les Narvaux", WHT("뫼르소"), 13, 100000, CH, W],
    ["샤샤뉴 몽라셰 1er 크뤼 레 베르제", "Chassagne-Montrachet 1er Cru Les Vergers", WHT("샤샤뉴 몽라셰"), 13, 130000, CH, W],
    ["퓔리니 몽라셰 레 장세녜르", "Puligny-Montrachet Les Enseignères", WHT("퓔리니 몽라셰"), 13, 110000, CH, W],
  ]);
  P(PI, "알베르 비쇼", "Albert Bichot", F, "프랑스 부르고뉴", "Maison Albert Bichot", [
  ]);
  P(R, "바르통 앤 게스티에", "Barton & Guestier", F, "프랑스 보르도", "Barton & Guestier", [
  ]);
  P(R, "두르트", "Dourthe", F, "프랑스 보르도", "Dourthe", [
  ]);
  P(R, "마스 드 도마 가삭", "Mas de Daumas Gassac", F, "프랑스 랑그독", "Mas de Daumas Gassac", [
    ["로제 프리벨 로제", "Rosé Frisant", "로제 · 랑그독", 12.5, 38000, "Cabernet Sauvignon/Merlot"],
  ]);
  P(R, "도멘 폴 마스", "Domaines Paul Mas", F, "프랑스 랑그독", "Domaines Paul Mas", [
  ]);

  /* ═════ 사용자 요청 추가 (캘리포니아 부티크) ═════ */
  P(PI, "쓰리 스틱스", "Three Sticks", US, "캘리포니아 소노마", "Three Sticks Wines", [
    ["듀렐 샤르도네", "Durell Vineyard Chardonnay", WHT("샤르도네"), 14, 110000, CH, W],
    ["갭스 크라운 피노 누아", "Gap's Crown Vineyard Pinot Noir", RED("피노 누아"), 14, 150000, PN],
    ["프라이스 패밀리 에스테이트 피노 누아", "Price Family Estates Pinot Noir", RED("피노 누아"), 14, 120000, PN],
  ]);
  P(R, "아리에타", "Arietta", US, "캘리포니아 나파 밸리", "Arietta Wines", [
    ["H 블록 허드슨 빈야즈", "H Block Hudson Vineyards", RED("까베르네 프랑"), 14.5, 180000, CF],
    ["허드슨 빈야즈 메를로", "Hudson Vineyards Merlot", RED("메를로"), 14.5, 170000, ME],
    ["카베르네 소비뇽", "Cabernet Sauvignon", RED("까베르네 소비뇽"), 14.5, 190000, CS],
    ["콰르텟", "Quartet", RED("보르도 블렌드"), 14.5, 110000, BDX],
    ["베리에이션 원", "Variation One", RED("메를로 시라 블렌드"), 14.5, 90000, "Merlot/Syrah"],
    ["온 더 화이트 키스", "On The White Keys", WHT("소비뇽 블랑 세미용 블렌드"), 13.5, 80000, "Sauvignon Blanc/Semillon", W],
  ]);

  /* ═════ 사용자 요청 추가: 비비 그라츠 ═════ */
  P(IT, "비비 그라츠", "Bibi Graetz", I, "이탈리아 토스카나", "Bibi Graetz", [
    ["테스타마타", "Testamatta", RED("토스카나 IGT"), 14, 250000, SAN, RI_],
    ["콜로레", "Colore", RED("토스카나 IGT"), 14, 70000, SAN],
    ["소포코네 디 빈치글리아타", "Soffocone di Vincigliata", RED("토스카나 IGT"), 14, 120000, SAN],
    ["소포코네 디 나탈레", "Soffocone di Natale", RED("토스카나 IGT"), 14, 100000, SAN],
    ["카나이올로", "Canaiolo", RED("토스카나 IGT"), 14, 120000, "Canaiolo"],
    ["카사마타 로쏘", "Casamatta Rosso", RED("토스카나 IGT"), 13.5, 30000, SAN],
    ["카사마타 비앙코", "Casamatta Bianco", WHT("토스카나 IGT"), 12.5, 30000, "Vermentino/Ansonica", W],
    ["그릴리 디 테스타마타", "Grilli di Testamatta", RED("토스카나 IGT"), 14, 70000, SAN],
    ["테스타마타 비앙코", "Testamatta Bianco", WHT("토스카나 IGT"), 13, 90000, "Ansonica", W],
    ["콜로레 비앙코", "Colore Bianco", WHT("토스카나 IGT"), 13, 50000, "Ansonica/Vermentino", W],
    ["부지아", "Bugia", WHT("토스카나 IGT 질리오 섬"), 13, 60000, "Ansonica", W],
  ]);
})();
