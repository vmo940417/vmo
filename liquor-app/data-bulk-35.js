/* 술이 먼저야 대량 DB (35) — 미국 진판델 추가 30종
 * 도수는 공개 라벨 기준 대표값(14.5%). 참고가(₩)는 확인되지 않아 비워 둠 — 시세는 각 탭의 출처 링크로 확인.
 * 게이저빌·라이턴 스프링스는 진판델 중심의 블렌드.
 */
(() => {
  const { rows } = window.BULK;
  rows("wine", "redFull", [
    ["터리 주니널 진판델", "Turley Juvenile Zinfandel", "레드 · 진판델", 14.5, "미국", "캘리포니아", "Turley Wine Cellars", null, "Zinfandel", "redFull"],
    ["터리 페센티 빈야드 진판델", "Turley Pesenti Vineyard Zinfandel", "레드 · 진판델", 14.5, "미국", "캘리포니아 나파 밸리", "Turley Wine Cellars", null, "Zinfandel", "redFull"],
    ["터리 위버로스 빈야드 진판델", "Turley Ueberroth Vineyard Zinfandel", "레드 · 진판델", 14.5, "미국", "캘리포니아 나파 밸리", "Turley Wine Cellars", null, "Zinfandel", "redFull"],
    ["리지 파가니 랜치 진판델", "Ridge Pagani Ranch Zinfandel", "레드 · 진판델", 14.5, "미국", "캘리포니아 소노마 카운티", "Ridge Vineyards", null, "Zinfandel", "redFull"],
    ["리지 요크 크릭 진판델", "Ridge York Creek Zinfandel", "레드 · 진판델", 14.5, "미국", "캘리포니아 나파 밸리", "Ridge Vineyards", null, "Zinfandel", "redFull"],
    ["리지 게이저빌", "Ridge Geyserville", "레드 · 블렌드(진판델 중심)", 14.5, "미국", "캘리포니아 소노마 카운티", "Ridge Vineyards", null, "Zinfandel/Carignane/Petite Sirah", "redFull"],
    ["리지 라이턴 스프링스", "Ridge Lytton Springs", "레드 · 블렌드(진판델 중심)", 14.5, "미국", "캘리포니아 소노마 카운티", "Ridge Vineyards", null, "Zinfandel/Petite Sirah/Carignane/Mourvèdre", "redFull"],
    ["세게시오 코르티나 진판델", "Seghesio Cortina Zinfandel", "레드 · 진판델", 14.5, "미국", "캘리포니아 소노마 카운티", "Seghesio Family Vineyards", null, "Zinfandel", "redFull"],
    ["드라이 크릭 빈야드 올드 바인 진판델", "Dry Creek Vineyard Old Vine Zinfandel", "레드 · 진판델", 14.5, "미국", "캘리포니아 소노마 카운티", "Dry Creek Vineyard", null, "Zinfandel", "redFull"],
    ["마우리츤 록파일 진판델", "Mauritson Rockpile Zinfandel", "레드 · 진판델", 14.5, "미국", "캘리포니아 소노마 카운티", "Mauritson Family Winery", null, "Zinfandel", "redFull"],
    ["림릭 레인 진판델 러시안 리버", "Limerick Lane Zinfandel Russian River Valley", "레드 · 진판델", 14.5, "미국", "캘리포니아 러시안 리버 밸리", "Limerick Lane Cellars", null, "Zinfandel", "redFull"],
    ["라파넬리 진판델", "Rafanelli Zinfandel", "레드 · 진판델", 14.5, "미국", "캘리포니아 소노마 카운티", "Rafanelli Winery", null, "Zinfandel", "redFull"],
    ["스토리북 마운틴 마야카마스 진판델", "Storybook Mountain Mayacamas Zinfandel", "레드 · 진판델", 14.5, "미국", "캘리포니아 나파 밸리", "Storybook Mountain Vineyards", null, "Zinfandel", "redFull"],
    ["페드론첼리 진판델", "Pedroncelli Zinfandel", "레드 · 진판델", 14.5, "미국", "캘리포니아 소노마 카운티", "Pedroncelli Winery", null, "Zinfandel", "redFull"],
    ["페드론첼리 마더 클론 진판델", "Pedroncelli Mother Clone Zinfandel", "레드 · 진판델", 14.5, "미국", "캘리포니아 소노마 드라이 크릭", "Pedroncelli Winery", null, "Zinfandel", "redFull"],
    ["클라인 앤시언트 바인즈 진판델", "Cline Ancient Vines Zinfandel", "레드 · 진판델", 14.5, "미국", "캘리포니아 컨트라 코스타", "Cline Cellars", null, "Zinfandel", "redFull"],
    ["조엘 가트 진판델", "Joel Gott Zinfandel", "레드 · 진판델", 14.5, "미국", "캘리포니아", "Joel Gott Wines", null, "Zinfandel", "redFull"],
    ["마이클 데이비드 세븐 데들리 진스", "Michael David 7 Deadly Zins", "레드 · 진판델", 14.5, "미국", "캘리포니아 레이크 카운티", "Michael David Winery", null, "Zinfandel", "redFull"],
    ["포 바인스 바이커 진판델", "Four Vines Biker Zinfandel", "레드 · 진판델", 14.5, "미국", "캘리포니아", "Four Vines Winery", null, "Zinfandel", "redFull"],
    ["란초 자바코 히티지 바인스 진판델", "Rancho Zabaco Heritage Vines Zinfandel", "레드 · 진판델", 14.5, "미국", "캘리포니아 소노마 카운티", "Rancho Zabaco", null, "Zinfandel", "redFull"],
    ["소본 에스테이트 진판델", "Sobon Estate Zinfandel", "레드 · 진판델", 14.5, "미국", "캘리포니아 아마도르 카운티", "Sobon Estate", null, "Zinfandel", "redFull"],
    ["리우드 아마도르 진판델", "Renwood Amador Zinfandel", "레드 · 진판델", 14.5, "미국", "캘리포니아 아마도르 카운티", "Renwood Winery", null, "Zinfandel", "redFull"],
    ["몬테비나 테라 도로 아마도르 진판델", "Montevina Terra d'Oro Amador Zinfandel", "레드 · 진판델", 14.5, "미국", "캘리포니아 아마도르 카운티", "Montevina Wines", null, "Zinfandel", "redFull"],
    ["그늘리 헤드 올드 바인 진판델", "Gnarly Head Old Vine Zinfandel", "레드 · 진판델", 14.5, "미국", "캘리포니아", "Gnarly Head", null, "Zinfandel", "redFull"],
    ["컵케이크 진판델", "Cupcake Zinfandel", "레드 · 진판델", 14.5, "미국", "캘리포니아", "Cupcake Vineyards", null, "Zinfandel", "redFull"],
    ["세인트 프랜시스 올드 바인스 진판델", "St. Francis Old Vines Zinfandel", "레드 · 진판델", 14.5, "미국", "캘리포니아 소노마 카운티", "St. Francis Winery", null, "Zinfandel", "redFull"],
    ["캐롤 셸턴 와일드 씽 진판델", "Carol Shelton Wild Thing Zinfandel", "레드 · 진판델", 14.5, "미국", "캘리포니아", "Carol Shelton Wines", null, "Zinfandel", "redFull"],
    ["피치 캐년 진판델", "Peachy Canyon Zinfandel", "레드 · 진판델", 14.5, "미국", "캘리포니아 파소 로블레스", "Peachy Canyon Winery", null, "Zinfandel", "redFull"],
    ["서터 홈 진판델", "Sutter Home Zinfandel", "레드 · 진판델", 14.5, "미국", "캘리포니아", "Sutter Home Winery", null, "Zinfandel", "redFull"],
    ["보글 올드 바인 진판델", "Bogle Old Vine Zinfandel", "레드 · 진판델", 14.5, "미국", "캘리포니아", "Bogle Vineyards", null, "Zinfandel", "redFull"],
  ]);
})();
