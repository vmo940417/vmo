/* 술이 먼저야 — 상황별 안주 분류 (규칙 기반 자동 태깅)
 * 음식의 태그·이름·단백질 종류로 '하이볼 안주', '혼술' 등을 붙인다. 참고용 분류이며 개인 취향에 따라 다르다.
 */
(() => {
  const D = window.PAIRING_DATA; if (!D) return;
  const R = (s) => new RegExp(s);
  const OCC = [
    ["하이볼 안주", (f, n, t) => !isDessert(f) && (t("fried") || t("salty_snack") || R("가라아게|튀김|꼬치|소시지|감자튀김|감자칩|윙|치킨|쿠시|오뎅|어묵|치즈|육포|오징어|명란|에다마메|나초|케사디야").test(n))],
    ["위스키 안주", (f, n, t) => t("hard_cheese") || t("blue_cheese") || t("cured_meat") || t("smoked") || t("nuts") || t("chocolate") || t("steak") || t("foie_gras") || R("육포|훈제|하몽|살라미|견과|다크 초콜릿|치즈 플래터|샤퀴테리|스테이크").test(n)],
    ["와인 안주", (f, n, t) => !isDessert(f) && (/이탈리아식|프랑스식|스페인식/.test(f.cuisine) || t("cheese") || t("hard_cheese") || t("goat_cheese") || t("blue_cheese") || t("washed_cheese") || t("cured_meat") || t("mushroom") || t("foie_gras") || t("steak") || t("duck") || t("lamb") || t("oyster"))],
    ["막걸리 안주", (f, n, t) => (f.cuisine === "한식" || f.cuisine === "중식") && (t("jeon") || t("tofu") || t("fermented") || R("전|파전|두부|묵|수육|보쌈|족발|김치|골뱅이|무침|순대|부침|도토리|잡채|낙지|아구찜|해물").test(n))],
    ["맥주 안주", (f, n, t) => !isDessert(f) && (t("fried") || t("pizza") || t("bbq") || t("salty_snack") || R("치킨|윙|피자|소시지|감자|나초|버거|핫도그|통닭|족발|골뱅이|쥐포|오징어|마른안주").test(n))],
    ["혼술 안주", (f, n, t) => !isDessert(f) && (R("에다마메|히야얏코|오뎅|어묵탕|꼬치|덮밥|규동|우동|소바|라멘|오차즈케|오니기리|카레|낫토|초밥|니기리|군함|사시미|계란말이|다마고야키|두부|감바스|샌드위치|토스트|오믈렛").test(n) || f.cuisine === "일식" && (f.profile?.intensity ?? 3) <= 3)],
    ["홈파티", (f, n, t) => !isDessert(f) && (t("roast") || t("steak") || t("pizza") || t("lobster") || t("oyster") || t("shellfish") || R("플래터|퐁듀|파에야|라자냐|로스트|구이|바비큐|샤브|스키야키|전골|나베|타코|감바스|치즈|카나페|샐러드|리조또|리조또|파스타").test(n))],
    ["캠핑·바비큐", (f, n, t) => !isDessert(f) && (t("bbq") || (t("grilled") && !t("grilled_fish")) || R("삼겹|목살|갈비|소시지|양갈비|꼬치|바비큐|스테이크|훈제|통닭|곱창|막창|양꼬치|어묵|핫도그").test(n))],
    ["배달 안주", (f, n, t) => !isDessert(f) && R("치킨|피자|족발|보쌈|마라|탕수육|양꼬치|짜장|짬뽕|떡볶이|닭발|곱창|막창|순대|찜닭|닭강정|파스타|버거|타코|덮밥|돈카츠|가츠|초밥|회$|모둠").test(n)],
    ["해장", (f, n, t) => !isDessert(f) && (R("국$|탕$|국밥|해장|라멘|우동|짬뽕|칼국수|수제비|죽$|지리|전골|나베|오뎅탕|어묵탕|된장찌개|순두부|콩나물|북어|시오 라멘|쇼유 라멘|미소 라멘|돈지루|수프|스프|차우더|양송이").test(n))],
    ["겨울 (따뜻한)", (f, n, t) => !isDessert(f) && (t("stew") || t("braised") || R("탕|전골|나베|샤브|찌개|스튜|수프|스프|퐁듀|라클레트|오뎅|국밥|곰탕|찜닭|어묵탕|카술레|슈크루트|찌개").test(n))],
    ["여름 (시원한)", (f, n, t) => !isDessert(f) && (t("sushi") || t("raw_fish") || t("salad") || t("cold") || R("냉|물회|회$|콩국수|가스파초|세비체|카르파초|소바|히야|샐러드|사시미|카프레제|오이|초무침|냉채").test(n))],
  ];
  function isDessert(f) { return f.protein === "dessert" || (f.tags || []).includes("dessert") || f.cuisine === "안주·디저트" && f.protein === "dessert"; }
  const names = OCC.map((o) => o[0]);
  for (const f of D.foods) {
    const n = f.name_ko, tags = f.tags || [], t = (x) => tags.includes(x);
    f.occ = OCC.filter(([, test]) => { try { return test(f, n, t); } catch { return false; } }).map(([k]) => k);
  }
  D.occasions = names;
})();
