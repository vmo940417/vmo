/* 오늘술상 — 인기 술 설명 (3차: 빈 상세 채우기 2단계, v371)
 * 아래 출처 문서에서 확인한 사실만 우리말로 요약했다. 병마다의 향·맛 노트는 근거가 없어 넣지 않는다(일반적인 맛은 taste.js 가 보여 준다).
 * 이미 설명이 있는 술은 건드리지 않는다.
 * 형식: 출처 문서(위키백과 제목, 한국어판은 "ko:") | 설명 | 영문명; 영문명; …   — 같은 브랜드의 술은 브랜드 설명을 함께 쓴다.
 */
(() => {
  const RAW = `
Martini (cocktail)|진과 베르무트를 섞고 올리브나 레몬 껍질을 곁들이는, 세계에서 가장 잘 알려진 칵테일 중 하나. 진 대신 보드카를 쓰면 보드카 마티니가 된다.|Martini
Manhattan (cocktail)|위스키에 스위트 베르무트와 비터스를 넣어 저어 만드는 칵테일. 전통적으로 라이 위스키를 쓰고 마라스키노 체리를 올린다.|Manhattan
Old fashioned (cocktail)|설탕에 비터스와 물을 넣어 으깬 뒤 위스키를 더하는 19세기 칵테일. 이름은 1880년대에 붙었고, 이 술을 담는 낮은 잔도 '올드 패션드 글라스'라고 부른다.|Old Fashioned
Negroni|진·스위트 베르무트·캄파리를 같은 양으로 섞는 이탈리아 칵테일. 얼음 위에 오렌지를 곁들이며 식전주로 마신다.|Negroni
Margarita|데킬라에 트리플 섹과 라임즙을 섞고 잔 테두리에 소금을 묻히는 칵테일. 미국에서 가장 인기 있는 데킬라 칵테일로 꼽힌다.|Margarita
Mojito|화이트 럼, 설탕, 라임즙, 소다, 민트로 만드는 쿠바의 전통 칵테일. 민트 잎은 찢지 말고 가볍게 눌러 향만 낸다.|Mojito
Daiquiri|럼에 라임즙과 설탕을 섞는 칵테일. 데이비드 엠버리의 책 《The Fine Art of Mixing Drinks》가 꼽은 여섯 가지 기본 칵테일 중 하나다.|Daiquiri
Cosmopolitan (cocktail)|보드카, 쿠앵트로, 크랜베리 주스, 라임즙으로 만드는 칵테일. 줄여서 '코스모'라고도 부르며, 구성은 카미카제와 닮았다.|Cosmopolitan
Moscow mule|보드카에 진저비어와 라임즙을 넣는 칵테일. 차가움을 그대로 전하는 구리 머그에 담는 것이 특징이다.|Moscow Mule
Bloody Mary (cocktail)|보드카와 토마토 주스에 우스터 소스, 핫소스, 후추 등을 넣는 칵테일. 1920~30년대에 나왔고, 미국에서는 주로 아침이나 이른 오후에 마신다.|Bloody Mary
Gin and tonic|얼음 위에 진과 토닉 워터를 붓는 하이볼. 진과 토닉은 보통 1:1에서 1:3 사이로 섞고 라임을 곁들인다.|Gin & Tonic
Whiskey sour|위스키에 레몬즙과 설탕 시럽을 섞어 신맛·쓴맛·단맛이 함께 나는 칵테일. 달걀흰자를 넣으면 '보스턴 사워'라고 부른다.|Whisky Sour; Whiskey Sour
New York sour|위스키 사워 위에 드라이한 레드 와인을 띄운 칵테일. 국제바텐더협회(IBA) 공식 칵테일이다.|New York Sour
Spritz (cocktail)|프로세코에 쌉쌀한 리큐어와 탄산수를 섞는 이탈리아의 식전주. 1920년 베네치아에서 만든 스프리츠 베네치아노가 원조로, 넣는 리큐어에 따라 이름이 달라진다.|Aperol Spritz; Spritz Veneziano; Campari Spritz
Piña colada|럼에 코코넛 크림과 파인애플 주스를 넣어 얼음과 흔들거나 가는 칵테일. 푸에르토리코에서 시작됐다.|Piña Colada
Mai Tai|럼, 큐라소, 아몬드 향의 오르자 시럽, 라임즙으로 만드는 칵테일. 티키 문화를 대표하는 한 잔이다.|Mai Tai
Long Island iced tea|보드카·데킬라·화이트 럼·쿠앵트로·진에 콜라를 조금 넣는 칵테일. 차는 들어가지 않고 색이 아이스티와 닮아 붙은 이름이며, 보통의 하이볼보다 훨씬 독하다.|Long Island Iced Tea
Espresso martini|에스프레소, 커피 리큐어, 보드카로 만드는 차가운 칵테일. 진도 베르무트도 들어가지 않지만 마티니 잔에 담아 이런 이름이 붙었다.|Espresso Martini
Sidecar (cocktail)|브랜디(주로 꼬냑)에 오렌지 리큐어와 레몬즙을 섞는 칵테일. 1920년대 초 파리와 런던에서 인기를 얻었다.|Sidecar
White Russian (cocktail)|보드카와 커피 리큐어에 크림을 더해 얼음과 함께 올드 패션드 글라스에 내는 칵테일.|White Russian
Black Russian|보드카와 커피 리큐어를 얼음 위에서 저어 만드는 칵테일. IBA 기준은 보드카 50ml에 커피 리큐어 20ml다.|Black Russian
Tom Collins|진에 레몬즙, 설탕, 탄산수를 넣어 탄산 레모네이드처럼 마시는 칵테일. 길쭉한 콜린스 글라스에 얼음과 함께 낸다.|Tom Collins
Singapore sling|싱가포르 래플스 호텔의 롱 바에서 바텐더 니암 통 분이 1915년에 만들었다고 전해지는 진 칵테일. 처음에는 '진 슬링'이라고 불렸다.|Singapore Sling
French 75 (cocktail)|진(또는 꼬냑)에 샴페인, 레몬즙, 설탕을 넣는 칵테일. 프랑스군의 75mm 야포에서 이름을 땄다.|French 75
Bellini (cocktail)|프로세코에 복숭아 퓌레를 섞은 칵테일. 이탈리아 베네치아에서 태어났다.|Bellini
Mimosa (cocktail)|샴페인 같은 스파클링 와인에 차가운 오렌지 주스를 섞은 칵테일. 브런치나 결혼식 같은 자리에서 즐겨 마신다.|Mimosa
Caipirinha|사탕수수 증류주 카샤사에 라임, 설탕, 얼음을 넣는 브라질의 대표 칵테일. 상파울루주에서 시작됐다.|Caipirinha
Paloma (cocktail)|데킬라에 라임즙과 자몽 탄산음료를 섞는 칵테일. 이름은 스페인어로 '비둘기'라는 뜻이다.|Paloma
Gimlet (cocktail)|진에 라임 코디얼을 섞은 칵테일. 레이먼드 챈들러의 소설 《기나긴 이별》에 "진 절반, 라임 주스 절반"이 진짜 김렛이라는 대목이 나온다.|Gimlet
Somaek|소주와 맥주를 섞은 한국의 맥주 칵테일. 맥주는 보통 라거를 쓴다.|Somaek
Sazerac|꼬냑이나 라이 위스키에 압생트, 페이쇼 비터스, 설탕을 쓰는 뉴올리언스의 칵테일. 처음에 쓰던 꼬냑 상표에서 이름이 왔다.|Sazerac
Boulevardier (cocktail)|위스키, 스위트 베르무트, 캄파리로 만드는 칵테일. 1920년대 말 파리에서 나와 잊혔다가 2000년대 후반 다시 주목받았고 2020년 IBA 공식 칵테일이 됐다.|Boulevardier
Rusty nail (cocktail)|스카치 위스키에 드램뷔를 섞는 칵테일. 1950년대 뉴욕 21 클럽을 거치며 널리 알려졌다.|Rusty Nail
Godfather (cocktail)|스카치 위스키와 아마레토 두 가지로 만드는 칵테일. 얼음을 넣은 올드 패션드 글라스에 낸다.|Godfather
Mint julep|버번에 설탕, 물, 잘게 부순 얼음, 신선한 민트를 넣는 칵테일. 미국 남부의 술로, 경마 대회 켄터키 더비의 상징이다.|Mint Julep
Penicillin (cocktail)|스카치 위스키에 생강, 꿀 시럽, 레몬즙을 넣는 칵테일. IBA 공식 칵테일이다.|Penicillin
Paper plane (cocktail)|2008년에 나온 위스키 칵테일. 2020년 IBA 공식 칵테일 목록에 올랐다.|Paper Plane
Last Word (cocktail)|1910년대 디트로이트 애슬레틱 클럽에서 나온 진 칵테일. 오래 잊혔다가 2000년대에 시애틀의 바텐더 머리 스텐슨이 다시 알렸다.|Last Word
Aviation (cocktail)|진에 마라스키노 리큐어, 크렘 드 바이올렛, 레몬즙을 넣는 칵테일. 크렘 드 바이올렛을 빼는 레시피도 있다.|Aviation
Bronx (cocktail)|마티니에 오렌지 주스를 더한 듯한 칵테일. 1934년에 꼽은 '세계 10대 칵테일'에서 마티니, 맨해튼 다음인 3위였다.|Bronx
Clover Club cocktail|진, 레몬즙, 라즈베리 시럽에 달걀흰자를 넣고 흔드는 칵테일. 달걀흰자가 특유의 거품을 만든다.|Clover Club
White Lady (cocktail)|진에 트리플 섹과 레몬즙을 섞는 칵테일. 사이드카의 브랜디를 진으로 바꾼 형태로, 달걀흰자를 넣기도 한다.|White Lady
Vesper (cocktail)|진, 보드카, 키나 릴레로 만들던 칵테일. 이언 플레밍의 1953년 소설 《카지노 로열》에서 제임스 본드가 만들어 베스퍼 린드의 이름을 붙였다.|Vesper Martini
Gibson (cocktail)|진과 드라이 베르무트로 만들고 절인 양파를 곁들이는 칵테일. 올리브 대신 양파를 쓰는 점이 마티니와 다르다.|Gibson
Black velvet (cocktail)|스타우트 맥주와 샴페인 같은 화이트 스파클링 와인을 섞은 맥주 칵테일.|Black Velvet
Kir (cocktail)|블랙커런트 리큐어인 크렘 드 카시스에 화이트 와인을 채우는 프랑스의 식전주. 원래는 부르고뉴의 알리고테 와인을 썼다.|Kir
Kir royal|크렘 드 카시스에 샴페인을 채운 칵테일. 화이트 와인을 쓰는 키르를 변형한 것으로 플루트 잔에 낸다.|Kir Royal
Americano (cocktail)|캄파리와 스위트 베르무트에 탄산수를 넣고 레몬이나 오렌지를 곁들이는 칵테일. IBA 공식 칵테일이다.|Americano
Garibaldi (cocktail)|캄파리에 갓 짠 오렌지 주스를 섞는 이탈리아의 식전주. 이탈리아 통일을 이끈 장군 주세페 가리발디의 이름을 땄다.|Garibaldi
Hemingway special|럼, 라임즙, 마라스키노 리큐어, 자몽 주스로 만드는 칵테일. 플로리디타 다이키리를 바탕으로 한 IBA 공식 칵테일이다.|Hemingway Daiquiri
El Presidente (cocktail)|럼, 오렌지 큐라소, 베르무트, 그레나딘으로 만드는 쿠바 칵테일. 원래 레시피는 드라이가 아닌 블랑 베르무트를 쓴다.|El Presidente
Dark 'n' stormy|다크 럼과 진저비어를 얼음 위에 붓고 라임을 곁들이는 하이볼. 모스코 뮬의 보드카를 다크 럼으로 바꾼 셈이다.|Dark 'n' Stormy
Rum and Coke|럼과 콜라에 라임즙을 넣는 하이볼. 이름은 '자유로운 쿠바'라는 뜻으로, 쿠바가 독립한 뒤인 20세기 초에 생겼다.|Cuba Libre
Hurricane (cocktail)|럼, 레몬즙, 패션프루트 시럽으로 만드는 달콤한 칵테일. 뉴올리언스의 인기 음료로, 허리케인 글라스라는 길고 굴곡진 잔에 담는다.|Hurricane
Zombie (cocktail)|여러 가지 럼과 리큐어, 과일 주스를 섞는 티키 칵테일. 1934년 할리우드에서 돈 비치가 만들었다.|Zombie
Blue Hawaii (cocktail)|럼, 파인애플 주스, 블루 큐라소로 만드는 열대풍 칵테일. 보드카를 함께 넣기도 한다.|Blue Hawaii
Tequila sunrise|데킬라에 오렌지 주스와 그레나딘 시럽을 넣고 섞지 않은 채 내는 칵테일. 잔 속 색의 층이 해돋이처럼 보여 붙은 이름이다.|Tequila Sunrise
Michelada|맥주에 라임즙, 소스, 향신료, 고추를 넣는 멕시코 음료. 테두리에 소금을 묻힌 차가운 잔에 낸다.|Michelada
Screwdriver (cocktail)|보드카와 오렌지 주스만으로 만드는 하이볼. 영국에서는 '보드카 앤드 오렌지'라고 부른다.|Screwdriver
Sea breeze (cocktail)|보드카에 크랜베리 주스와 자몽 주스를 넣는 칵테일. 주로 여름에 마시는 IBA 공식 칵테일이다.|Sea Breeze
Kamikaze (cocktail)|보드카, 트리플 섹, 라임즙을 같은 양으로 섞는 칵테일.|Kamikaze
B-52 (cocktail)|커피 리큐어, 아이리시 크림, 그랑 마르니에를 차례로 쌓는 샷 칵테일. 비중이 달라 잘 만들면 세 층이 또렷이 나뉜다.|B-52
Hugo (cocktail)|프로세코에 엘더플라워 리큐어, 탄산수, 민트를 넣는 식전주. 이탈리아 북부 쥐트티롤에서 시작됐다.|Hugo Spritz
French martini|1980년대 뉴욕에서 나온 보드카 칵테일. 진짜 마티니는 아니지만 이름에 마티니가 붙은 여러 칵테일 중 하나다.|French Martini
Amaretto sour|아마레토에 신맛의 주스와 단맛을 더한 사워 칵테일. 아마레토로 만드는 칵테일 가운데 가장 인기 있다.|Amaretto Sour
Grasshopper (cocktail)|크렘 드 망트의 초록색에서 '메뚜기'라는 이름이 붙은 달콤한 민트 맛 식후주. 1950~60년대에 인기를 얻었다.|Grasshopper
Brandy Alexander|꼬냑, 크렘 드 카카오, 크림으로 만드는 디저트 칵테일. 진으로 만들던 '알렉산더'를 변형한 것이다.|Brandy Alexander
Stinger (cocktail)|브랜디에 크렘 드 망트를 더하는 두 재료 칵테일. 1890년대 미국에서 시작돼 1970년대까지 널리 사랑받았다.|Stinger
Jack Rose (cocktail)|사과 브랜디인 애플잭에 그레나딘과 레몬(또는 라임)즙을 넣는 칵테일. 헤밍웨이의 소설 《태양은 다시 떠오른다》에도 나온다.|Jack Rose
Hot toddy|위스키 같은 술에 뜨거운 물, 꿀, 레몬, 향신료를 넣는 따뜻한 칵테일. 전통적으로 잠들기 전에 마신다.|Hot Toddy
Irish coffee|아이리시 위스키, 뜨거운 커피, 설탕을 저은 뒤 크림을 올린 칵테일. 커피를 크림 사이로 마신다.|Irish Coffee
Mulled wine|레드 와인에 향신료를 넣어 따뜻하게 마시는 겨울 음료. 유럽의 크리스마스 시장에서 흔히 판다.|Mulled Wine
Sangria|레드 와인에 썬 과일을 넣는 스페인·포르투갈의 펀치. 유럽연합 규정상 두 나라에서 만든 것만 상그리아로 표기할 수 있다.|Sangria
Tinto de verano|레드 와인과 레몬 맛 탄산음료를 1:1로 섞는 스페인의 시원한 와인 음료. 이름은 '여름의 레드 와인'이라는 뜻이다.|Tinto de Verano
Spritzer|화이트 와인에 탄산수를 섞어 길고 차갑게 마시는 음료.|Wine Spritzer
Sherry cobbler|셰리에 설탕과 감귤류를 넣는 미국의 고전 칵테일. 1838년 일기에 가장 오래된 기록이 남아 있다.|Sherry Cobbler
Rob Roy (cocktail)|스카치 위스키와 베르무트로 만드는 칵테일. 1894년 뉴욕 월도프 애스토리아의 바텐더가 오페레타 《롭 로이》 초연을 기념해 만들었다.|Rob Roy
Vieux Carré (cocktail)|라이 위스키, 꼬냑, 스위트 베르무트, 베네딕틴, 페이쇼 비터스로 만드는 뉴올리언스 칵테일. 이름은 프랑스어로 '옛 광장', 곧 프렌치 쿼터를 뜻한다.|Vieux Carré
Rickey (cocktail)|진이나 버번에 라임즙과 탄산수를 넣고 설탕은 거의 넣지 않는 하이볼. 1880년대 워싱턴 D.C.의 바에서 처음 만들어졌다.|Gin Rickey
Fizz (cocktail)|진 같은 술에 레몬이나 라임즙과 탄산수를 넣는 '피즈' 계열 칵테일. 사워에 탄산을 더한 형태다.|Gin Fizz
Rossini (cocktail)|프로세코에 딸기 퓌레를 섞은 칵테일. 복숭아를 쓰는 벨리니의 변형 가운데 가장 인기 있다.|Rossini
ko:참이슬|하이트진로의 소주 브랜드. 대나무 숯으로 거른 물을 쓰며, 후레쉬보다 도수가 높은 것이 '클래식'이다.|Chamisul Classic; Chamisul Original
ko:좋은데이|경남의 소주 회사 무학이 2006년 11월에 내놓은 소주 브랜드.|Good Day
ko:무학 (기업)|부산·경남에 기반을 둔 소주 회사 무학의 '좋은데이' 과일소주 시리즈. 2015년 과일소주 열풍 때 큰 인기를 얻었다.|Good Day Original
ko:일품진로|하이트진로의 증류식 소주 브랜드. 누룩으로 발효한 술을 증류해 만들며 2007년에 처음 나왔다.|Ilpoom Jinro
ko:안동소주|경상북도 안동에서 전해 내려오는 민속주로, 증류식 소주다.|Andong Soju (Minsokju, Jo Ok-hwa); Myungin Andong Soju (Park Jae-seo); Park Jaeseo Andong Soju; Jo Okhwa Andong Soju; Andong Soju Ilpum; Kim Yeonbak Andong Soju
ko:문배주|문배나무 열매의 향이 난다고 해서 이름 붙은 전통 증류주. 실제로 문배를 넣지는 않으며, 1986년 국가무형유산으로 지정됐다.|Munbaeju; Moonbaeju 25
ko:이강주|전통 소주에 배(梨)와 생강(薑)이 들어간다고 해서 이름 붙은 술. 조선 시대 3대 명주의 하나로 꼽힌다.|Jeonju Igangju
ko:한산소곡주|충남 서천군 한산 지방의 이름난 술. 1979년 충청남도 무형문화재로 지정됐다.|Hansan Sogok Hwaju; Hansan Sogokju
ko:고소리술|좁쌀로 빚은 오메기술을 제주의 전통 소줏고리인 '고소리'로 증류한 술. 1995년 제주도 무형문화재로 지정됐다.|Gosorisul; Gosori Sul 40
ko:오메기술|좁쌀로 빚는 제주도의 탁주. 1990년 제주도 무형문화재로 지정됐고 '맛의 방주'에도 올라 있다.|Omegisul
ko:삼해주|돼지날(해일)마다 세 차례에 걸쳐 빚는 전통주에서 이름이 왔다. 맑게 걸러 약주로 마시거나 증류해 소주로 만든다.|Samhae Soju
ko:계룡백일주|충남 공주의 연안 이씨 가문에서 약 400년간 이어 온 가양주. 찹쌀과 누룩에 오미자, 국화, 진달래꽃, 솔잎 등을 넣고 약 100일 동안 익힌다.|Gyeryong Baekilju
ko:백세주|국순당이 1992년부터 만드는 발효주. 오미자, 산수유, 인삼 등을 넣으며, 마시면 백 살까지 산다는 뜻의 이름이다.|Baekseju
ko:경주법주|금복주의 곡주 계열사인 경주법주가 만드는 술. 회사는 1972년 경북 경주에 세워졌다.|Gyeongju Beopju
ko:청하 (술)|1986년에 나온 롯데칠성음료의 청주. 깎은 쌀의 속살을 낮은 온도에서 천천히 발효시키고 차갑게 걸러 낸다.|Chungha
ko:매화수|매실을 숙성시킨 원액으로 만드는 진로의 매실주. 도수가 소주보다 낮다.|Maehwasu
ko:국순당|배상면이 창업한 주류 회사 국순당의 막걸리.|Kooksoondang Saeng Makgeolli; Kooksoondang Ssal Makgeolli
ko:지평양조장|경기도 양평군 지평면의 지평양조장에서 시작된 막걸리. 양조장 건물은 2014년 국가등록문화재로 지정됐다.|Jipyeong Saeng Ssal Makgeolli
ko:금복주|대구에 본사를 둔 소주 회사 금복주의 소주. 대구·경북 지역을 대표하는 주류 회사다.|Geumbokju; Matitneun Cham
ko:대선주조|부산에 본사를 둔 소주 회사 대선주조의 소주.|Daesun; Daeseon Soju
ko:보해양조|1950년에 설립된 광주·전남 지역의 주류 회사 보해양조의 술.|Ipsejoo; Maechwisoon; Bohae Bokbunja
ko:카스 (맥주)|1994년 진로가 내놓은 맥주 브랜드. 1999년 OB맥주에 인수돼 지금은 OB맥주가 만든다.|Cass Fresh; Cass Light
Oriental Brewery|두산그룹이 세운 한국의 맥주 회사 OB맥주의 라거. 회사는 지금 세계적인 맥주 그룹 AB인베브에 속해 있다.|OB Lager; OB Golden Lager
ko:테라 (맥주)|하이트진로가 2019년 3월에 내놓은 맥주 브랜드.|Terra
ko:클라우드 (맥주)|롯데칠성음료가 2014년 4월에 내놓은 맥주. '오리지널 그래비티' 공법으로 만든다.|Kloud
ko:필라이트|하이트진로가 2017년 4월에 내놓은 발포주. 첫 1년 동안 2억 캔 넘게 팔렸다.|Filite
Grolsch Brewery|1615년 네덜란드 흐룬로에서 시작한 양조장 그롤쉬의 라거.|Grolsch Premium Lager
Kirin Company|1885년 요코하마에 세워진 재팬 브루어리 컴퍼니에서 출발한 기린의 맥주. 기린 맥주는 1888년에 처음 나왔다.|Kirin Lager; Kirin Ichiban Shibori
Sapporo Breweries|1876년 홋카이도 삿포로에서 시작한, 일본에서 가장 오래된 맥주 브랜드 삿포로의 맥주.|Sapporo Draft Black Label; Sapporo Classic
Orion Breweries|일본에서 다섯 번째로 큰 맥주 회사이자 오키나와 맥주 시장의 약 60%를 차지하는 오리온의 맥주.|Orion The Draft; Orion Premium
Tsingtao Brewery|1903년 영국·독일 자본으로 중국 칭다오에 세워진 양조장의 맥주. 칭다오는 중국 맥주 수출의 절반가량을 차지한다.|Tsingtao Pure Draft
Harbin Brewery|1900년에 세워진, 중국에서 가장 오래된 맥주 회사 하얼빈의 맥주.|Harbin Beer
Coors Light|1978년 쿠어스가 처음 내놓은 미국의 라이트 라거.|Coors Light
Miller Lite|1973년에 나온 저칼로리 라거. 이 맥주가 성공하면서 다른 회사들도 '라이트' 맥주를 내놓기 시작했다.|Miller Lite
Blue Moon (beer)|1995년에 나온 벨기에식 밀맥주(윗비어). 처음에는 미국 콜로라도주 골든에서 양조했다.|Blue Moon Belgian White
Brooklyn Brewery|1988년 스티브 힌디와 톰 포터가 뉴욕 브루클린에 세운 양조장의 맥주.|Brooklyn Lager; Brooklyn East IPA; Brooklyn Brown Ale; Brooklyn Black Chocolate Stout
Samuel Adams (beer)|짐 코크가 세운 보스턴 비어 컴퍼니의 대표 브랜드. 양조장을 물려받았던 미국 건국의 아버지 새뮤얼 애덤스의 이름을 땄다.|Samuel Adams Boston Lager; Samuel Adams Octoberfest; Samuel Adams Summer Ale
Goose Island Brewery|1988년 시카고의 브루펍으로 출발한 구스 아일랜드의 맥주. 근처의 섬 이름을 땄다.|Goose Island IPA; Goose Island 312 Urban Wheat Ale
Stone Brewing Co.|1996년 캘리포니아주 샌마커스에서 시작한 스톤 브루잉의 맥주. 남부 캘리포니아에서 가장 큰 양조장이다.|Stone IPA; Stone Delicious IPA; Stone Arrogant Bastard Ale
Grupo Modelo|코로나, 퍼시피코와 함께 멕시코의 대형 양조회사 그루포 모델로가 수출하는 대표 맥주.|Modelo Especial
Desperados (beer)|1995년에 나온, 아가베 증류주 향을 입힌 페일 라거.|Desperados
Hoegaarden Brewery|벨기에 마을 호가든의 양조장에서 만드는 밀맥주. 홉을 적게 쓰고 거르지 않아 뿌연 빛을 띠는 윗비어로 유명하다.|Hoegaarden Rosée; Hoegaarden Grand Cru
Leffe|벨기에의 애비(수도원식) 맥주 브랜드. 지금은 AB인베브가 대규모로 양조한다.|Leffe Blonde; Leffe Brune
Bosteels Brewery|1791년 벨기에 부헨하우트에 세워진 보스틸스 양조장의 맥주. 트리펠 카르멜리트와 파우엘 크왁을 만든다.|Pauwel Kwak; Tripel Karmeliet
Kilkenny (beer)|아일랜드 킬케니에서 유래한 크림 에일. 질소를 넣어 기네스처럼 크리미한 거품이 올라온다.|Kilkenny Irish Cream Ale
Tuborg Brewery|1873년 덴마크 코펜하겐 북쪽 헬레루프에 세워진 양조장의 맥주. 1970년부터 칼스버그 그룹에 속해 있다.|Tuborg Green; Tuborg Gold
Kronenbourg Brewery|1664년 스트라스부르에 세워진 프랑스 양조장의 맥주. 이름의 숫자가 바로 창립 연도다.|Kronenbourg 1664; Kronenbourg 1664 Blanc
Birra Moretti|1859년 루이지 모레티가 이탈리아 우디네에 세운 맥주 회사. 1996년부터 하이네켄에 속해 있다.|Birra Moretti; Birra Moretti La Rossa
Budweiser Budvar Brewery|체코 체스케부데요비체(독일어로 부트바이스)의 양조장이 지하수, 모라비아 보리, 자츠 홉으로 빚는 라거.|Budweiser Budvar; Budweiser Budvar Dark
Velkopopovický Kozel|1874년부터 프라하 남동쪽 벨케 포포비체에서 만드는 체코 맥주. 코젤은 체코어로 '숫염소'이고, 염소가 상징이다.|Kozel Dark; Kozel Premium Lager
Krombacher|독일에서 가장 큰 개인 소유 양조장 중 하나인 크롬바커의 맥주. 독일 판매량 2위권 브랜드다.|Krombacher Pils; Krombacher Weizen
Warsteiner|1753년부터 크라머 가문이 이어 온 독일 바르슈타인의 양조장. 프리미엄 페룸이 가장 많이 팔린다.|Warsteiner Premium Verum
Bitburger Brewery|1817년 독일 비트부르크에 세워진 양조장의 필스너. 독일에서 생맥주로 가장 많이 팔린다.|Bitburger Premium Pils
Bayerische Staatsbrauerei Weihenstephan|독일 프라이징의 옛 바이엔슈테판 수도원 자리에 있는 바이에른주 소유 양조장의 맥주.|Weihenstephaner Hefeweissbier; Weihenstephaner Hefeweissbier Dunkel; Weihenstephaner Vitus; Weihenstephaner Korbinian
Spaten-Franziskaner-Bräu|독일 뮌헨의 슈파텐-프란치스카너 양조장에서 만드는 맥주.|Franziskaner Hefe-Weissbier; Franziskaner Hefe-Weissbier Dunkel; Spaten Münchner Hell; Spaten Optimator
Löwenbräu Brewery|독일 뮌헨의 양조장. 이름은 '사자의 맥주'라는 뜻이고, 대부분 1516년 맥주 순수령에 따라 빚는다고 내세운다.|Löwenbräu Original; Löwenbräu Oktoberfestbier
Oettinger Brewery|독일 바이에른 외팅겐에 본사를 둔 맥주 회사. 2004~2013년 독일에서 가장 많이 팔린 맥주 브랜드였다.|Oettinger Pils
BrewDog|스코틀랜드 엘론에 본사를 둔 크래프트 맥주 회사. 세계 여러 도시에서 직접 펍도 운영한다.|BrewDog Punk IPA; BrewDog Elvis Juice; BrewDog Hazy Jane; BrewDog Lost Lager
Singha|1933년 분럿 브루어리가 처음 만든 태국의 페일 라거. 1939년 왕실의 가루다 문양을 병에 쓸 수 있게 허락받았다.|Singha
Tiger Beer|1932년에 나온 싱가포르의 맥주 브랜드.|Tiger Lager
San Miguel Beer|1890년 필리핀 마닐라 산미겔에 세워진 양조장의 대표 페일 라거.|San Miguel Pale Pilsen
Red Horse Beer|필리핀 산미겔 양조장이 만드는 도수 높은 라거.|Red Horse Extra Strong
Bintang Beer|인도네시아의 페일 라거. 빈탕은 '별'이라는 뜻이며, 하이네켄을 현지화한 맥주라 맛이 비슷하다.|Bintang Pilsener
Sabeco Brewery|베트남 최대 맥주 회사 사베코의 맥주.|Saigon Special; 333 Export Beer
Kingfisher (beer)|인도 벵갈루루의 유나이티드 브루어리스가 만드는 맥주. 인도 시장 점유율이 36%를 넘는 대표 브랜드다.|Kingfisher Premium
Somersby (cider)|2008년 덴마크에서 칼스버그 그룹이 내놓은 사이더(사과 발효주) 브랜드. 40개국 넘게 팔린다.|Somersby Apple Cider
Strongbow (cider)|1960년부터 영국의 H. P. 벌머가 만드는 사이더. 세계에서 가장 많이 팔리는 사이더 브랜드다.|Strongbow Gold Apple
Magners|아일랜드 티퍼러리주에서 만드는 사이더. 아일랜드 안에서는 '벌머스'라는 이름으로 팔린다.|Magners Original Irish Cider; Bulmers Original Cider
Orval Brewery|벨기에 오르발 수도원 담장 안의 트라피스트 양조장이 만드는 맥주. 일반에 판매하는 맥주는 이 한 종류뿐이다.|Orval Trappist Ale
Rochefort Brewery|13세기에 시작된 로슈포르 수도원과 이어진 벨기에 트라피스트 양조장의 맥주. 지금의 양조장은 1899년에 문을 열었다.|Rochefort 6; Rochefort 8; Rochefort 10
Westvleteren Brewery|벨기에 성 식스투스 수도원 안에 1838년 세워진 트라피스트 양조장의 맥주. 수도원 운영과 자선에 쓸 만큼만 적게 만든다.|Westvleteren 12
Westmalle Brewery|벨기에 베스트말레 수도원의 트라피스트 맥주. 이곳의 트리펠은 '트리펠'이라는 이름을 처음 쓴 황금빛 스트롱 에일로 꼽힌다.|Westmalle Dubbel
Chimay Brewery|벨기에 스쿠르몽 수도원의 트라피스트 맥주. 수도원에서는 치즈도 함께 만든다.|Chimay Tripel (White)
De Koningshoeven Brewery|1884년 네덜란드 틸뷔르흐 근처 코닝스후번 수도원 안에 세워진 트라피스트 양조장의 맥주.|La Trappe Quadrupel; La Trappe Tripel; La Trappe Blond
Gulden Draak|벨기에 겐트의 종탑 꼭대기에 있는 '황금 용'에서 이름을 딴, 도수 높고 색이 짙은 맥주.|Gulden Draak
Rodenbach Brewery|벨기에 루셀라레의 양조장. 나무통에서 숙성한 새콤한 플랑드르 레드 맥주로 유명하다.|Rodenbach Grand Cru; Rodenbach Classic
Duchesse de Bourgogne|오크통에서 숙성하는 벨기에 플랑드르 레드 에일. 8개월 된 맥주와 18개월 된 맥주를 섞어 완성한다.|Duchesse de Bourgogne
Lindemans Brewery|벨기에 브뤼셀 남서쪽 블레젠베크의 가족 양조장이 만드는 람빅. 람빅은 생밀과 야생 효모로 빚는 벨기에 맥주다.|Lindemans Kriek; Lindemans Framboise; Lindemans Pêcheresse
Cantillon (brewery)|1900년 브뤼셀 안더레흐트에 세워진 작은 가족 양조장. 람빅 맥주만 만든다.|Cantillon Gueuze; Cantillon Kriek
Jupiler|1966년에 나온, 벨기에에서 가장 많이 팔리는 맥주.|Jupiler
Dupont Brewery|1759년부터 이어진 농장 안에 있는 벨기에 투르프의 뒤퐁 양조장 맥주.|Saison Dupont; Moinette Blonde
Grimbergen (beer)|벨기에 흐림베르헌의 노르베르트회 수도사들이 만들던 데서 시작된 애비 맥주 브랜드.|Grimbergen Blonde; Grimbergen Double; Grimbergen Triple
Augustiner-Bräu|1328년에 세워진, 뮌헨에서 가장 오래된 독립 양조장의 맥주.|Augustiner Lagerbier Hell; Augustiner Edelstoff
Ayinger Brewery|독일 뮌헨에서 남쪽으로 약 25km 떨어진 마을 아잉의 양조장에서 만드는 맥주.|Ayinger Celebrator Doppelbock; Ayinger Jahrhundert-Bier
Paulaner|1634년 뮌헨의 파울라너 수도회에서 시작된 양조장의 맥주. 옥토버페스트에 맥주를 대는 여섯 양조장 중 하나다.|Paulaner Salvator; Paulaner Münchner Hell; Paulaner Oktoberfest Bier
Erdinger|밀맥주(바이스비어)로 이름난 독일 에르딩 양조장의 맥주.|Erdinger Weissbier Dunkel; Erdinger Kristall
Radeberger Brewery|1872년 독일 드레스덴 근처 라데베르크에 세워진 양조장의 필스너.|Radeberger Pilsner
Jever Brewery|1848년부터 독일 북부의 도시 예버에서 만드는 맥주.|Jever Pilsener
Köstritzer|독일 튀링겐 바트쾨스트리츠의 양조장. 흑맥주인 슈바르츠비어를 만드는 가장 오래된 곳 중 하나다.|Köstritzer Schwarzbier
Schlenkerla|독일 밤베르크의 유서 깊은 양조 주점 슐렝케를라의 맥주. 훈연 맥주인 라우흐비어로 유명하다.|Schlenkerla Rauchbier Märzen
Rothaus|독일 남부 슈바르츠발트에 있는, 바덴뷔르템베르크주 소유 양조장의 맥주.|Rothaus Tannenzäpfle; Rothaus Hefeweizen
Staropramen Brewery|1869년 프라하 스미호프에 세워진 체코 제2의 양조장 맥주. 이름은 '오래된 샘'이라는 뜻이다.|Staropramen Premium
Stiegl Brewery|1492년 잘츠부르크에 세워진 양조장의 맥주. 오스트리아에서 가장 흔히 볼 수 있는 맥주 브랜드다.|Stiegl Goldbräu; Stiegl Radler Grapefruit
Newcastle Brown Ale|1927년 짐 포터 대령이 3년의 개발 끝에 내놓은 영국 뉴캐슬의 브라운 에일.|Newcastle Brown Ale
London Pride (beer)|1958년부터 런던 치즈윅의 그리핀 양조장에서 만들어 온 풀러스의 대표 맥주.|Fuller's London Pride
Old Speckled Hen|1979년 영국 애빙던의 MG 자동차 공장 50주년을 기념해 처음 만든 비터 맥주.|Old Speckled Hen
Guinness|18세기 더블린 세인트 제임스 게이트의 아서 기네스 양조장에서 시작된 스타우트 브랜드.|Guinness Foreign Extra Stout; Guinness 0.0
Murphy's Brewery|1856년 제임스 머피가 아일랜드 코크에 세운 양조장의 스타우트.|Murphy's Irish Stout
Smithwick's|1710년 존 스미스윅이 아일랜드 킬케니에 세운 양조장에서 시작된 아이리시 레드 에일.|Smithwick's Red Ale
Sierra Nevada Brewing Company|1980년 홈브루어 켄 그로스먼과 폴 카무시가 캘리포니아주 치코에 세운 크래프트 양조장의 맥주.|Sierra Nevada Torpedo Extra IPA; Sierra Nevada Hazy Little Thing; Sierra Nevada Celebration Ale
Lagunitas Brewing Company|1993년 캘리포니아주 라구니타스에서 시작한 양조장의 맥주. 2017년 하이네켄이 완전히 인수했다.|Lagunitas A Little Sumpin' Sumpin'; Lagunitas DayTime IPA
Ballast Point Brewing Company|1996년 샌디에이고의 홈브루 용품점 뒤편에서 시작한 양조장의 맥주.|Ballast Point Sculpin IPA; Ballast Point Grapefruit Sculpin
Dogfish Head Brewery|1995년 샘과 머라이어 캘러지온이 미국 델라웨어주에 연 양조장의 맥주.|Dogfish Head 60 Minute IPA; Dogfish Head 90 Minute Imperial IPA
Founders Brewing Company|미국 미시간주 그랜드래피즈의 크래프트 양조장 파운더스의 맥주. 켄터키 브렉퍼스트 스타우트(KBS)로 특히 유명하다.|Founders All Day IPA; Founders KBS; Founders Breakfast Stout; Founders Porter
Russian River Brewing Company|강한 IPA와 새콤한 맥주로 이름난 캘리포니아주 샌타로자의 양조장 맥주.|Russian River Pliny the Elder; Russian River Blind Pig IPA
Heady Topper|미국 버몬트주 디 알케미스트의 더블 IPA. 2004년에 생맥주로만 나왔다가 2011년 캔으로 출시됐다.|The Alchemist Heady Topper
Kiuchi Brewery|1823년 이바라키현에서 사케·소주 양조장으로 출발한 기우치주조의 맥주. 1996년부터 크래프트 맥주를 만들었다.|Hitachino Nest White Ale; Hitachino Nest Red Rice Ale; Hitachino Nest Espresso Stout
Estrella Damm|1876년 바르셀로나에서 시작한 라거로, 카탈루냐에서 가장 오래된 맥주 브랜드. 에스트레야는 '별'이라는 뜻이다.|Estrella Damm
Estrella Galicia|1906년 스페인 갈리시아 라코루냐에 세워진 가족 소유 양조장의 라거.|Estrella Galicia
Super Bock|1927년에 나온, 세계에서 가장 많이 팔리는 포르투갈 맥주.|Super Bock
Victoria Bitter|1854년 처음 양조된 호주 멜버른의 라거. 호주에서 가장 많이 팔리는 맥주 중 하나다.|Victoria Bitter
Coopers Brewery|1862년 토머스 쿠퍼가 애들레이드에 세운 양조장의 맥주. 호주 자본으로는 가장 큰 양조장이며 지금도 가족이 운영한다.|Coopers Pale Ale; Coopers Sparkling Ale
Beijing Yanjing Brewery|1980년 베이징에 세워진 옌징의 맥주. 1995년 인민대회당 국빈 만찬의 공식 맥주로 지정됐다.|Yanjing Beer
Snow (beer)|1993년에 나온 중국 선양의 라거. 중국에서는 '쉐화(눈꽃)'라고 부른다.|Snow Beer
Mythos Beer|1997년에 나온 그리스 맥주. 이름은 '신화'라는 뜻이다.|Mythos Hellenic Lager
Glenfiddich|스코틀랜드 스페이사이드의 더프타운에 있는 글렌피딕의 싱글 몰트. 이름은 게일어로 '사슴 골짜기'라는 뜻이고, 로고의 수사슴도 여기서 왔다.|Glenfiddich 21 Year Old Gran Reserva; Glenfiddich 23 Year Old Grand Cru; Glenfiddich 14 Year Old Bourbon Barrel Reserve; Glenfiddich Project XX; Glenfiddich Fire & Cane; Glenfiddich 30 Year Old; Glenfiddich 15 Year Old Solera
The Glenlivet distillery|1824년에 세워진, 하이랜드에서 가장 오래된 합법 증류소 글렌리벳의 싱글 몰트. 대공황 때도 문을 닫지 않았고 제2차 세계대전 때만 쉬었다.|The Glenlivet Founder's Reserve; The Glenlivet 15 Year Old French Oak Reserve; The Glenlivet 18 Year Old; The Glenlivet 21 Year Old Archive; The Glenlivet Caribbean Reserve
The Macallan distillery|스코틀랜드 스페이사이드 크레이겔라키에 있는 맥캘란의 싱글 몰트. 싱글 몰트 스카치 가운데 판매량 2~3위로 꼽힌다.|The Macallan 15 Years Old Double Cask; The Macallan 18 Years Old Double Cask; The Macallan 12 Years Old Triple Cask; The Macallan 25 Years Old Sherry Oak; The Macallan Rare Cask; The Macallan Classic Cut
Balvenie distillery|스코틀랜드 더프타운에 있는 스페이사이드 증류소 발베니의 싱글 몰트. 글렌피딕과 같은 윌리엄 그랜트 앤 선즈가 운영한다.|The Balvenie 16 Year Old French Oak; The Balvenie 21 Year Old PortWood; The Balvenie 12 Year Old American Oak; The Balvenie 25 Year Old
Glenmorangie distillery|스코틀랜드 북부 테인에 있는 글렌모렌지의 싱글 몰트. 이름은 게일어로 '고요의 골짜기' 또는 '넓은 초원의 골짜기'에서 왔다고 전한다.|Glenmorangie The Lasanta 12; Glenmorangie The Quinta Ruban 14; Glenmorangie The Nectar d'Òr 12; Glenmorangie 18 Year Old; Glenmorangie Signet; Glenmorangie X by Glenmorangie
Dalmore distillery|스코틀랜드 인버네스 북쪽 앨네스, 크로마티만 바닷가에 있는 달모어의 싱글 몰트. 이름은 '큰 초원'이라는 뜻이다.|The Dalmore 15 Year Old; The Dalmore 18 Year Old; The Dalmore Cigar Malt Reserve; The Dalmore King Alexander III
Aberlour distillery|라워 개울과 스페이강이 만나는 곳에 있는 스페이사이드 증류소 아벨라워의 싱글 몰트.|Aberlour 12 Year Old Double Cask Matured; Aberlour 16 Year Old; Aberlour 18 Year Old
Highland Park distillery|스코틀랜드 북쪽 오크니 제도 커크월에 있는 하이랜드 파크의 싱글 몰트.|Highland Park 18 Year Old Viking Pride; Highland Park 15 Year Old Viking Heart
Talisker distillery|스코틀랜드 스카이섬 카보스트에 있는 탈리스커의 싱글 몰트. 증류소의 역사는 1830년까지 거슬러 올라간다.|Talisker Storm; Talisker Skye; Talisker 18 Year Old; Talisker Distillers Edition; Talisker Port Ruighe
Lagavulin distillery|스코틀랜드 아일라섬 남쪽 라가불린 마을의 싱글 몰트. 이 증류소의 기본 제품은 16년 숙성이다.|Lagavulin 8 Year Old; Lagavulin Distillers Edition; Lagavulin 12 Year Old Cask Strength
Laphroaig distillery|스코틀랜드 아일라섬 남쪽 해안의 작은 만 끝에 있는 라프로익의 싱글 몰트. 라가불린과 아드벡이 가까운 이웃이다.|Laphroaig Quarter Cask; Laphroaig Lore; Laphroaig 10 Year Old Cask Strength; Laphroaig Select; Laphroaig PX Cask
Ardbeg distillery|스코틀랜드 아일라섬 남쪽 해안에 있는 아드벡의 싱글 몰트. 피트 향이 강한 위스키로 이름났다.|Ardbeg Uigeadail; Ardbeg Corryvreckan; Ardbeg An Oa; Ardbeg Wee Beastie 5 Year Old
Bowmore distillery|1779년에 세워졌다고 전하는, 아일라섬에서 가장 오래된 현역 증류소 보모어의 싱글 몰트.|Bowmore 15 Year Old; Bowmore 18 Year Old; Bowmore No. 1
Bruichladdich distillery|1881년에 세워져 여러 번 문을 닫았다가 2001년 다시 연 아일라섬 브룩라디 증류소의 싱글 몰트. 보타니스트 진도 이곳에서 만든다.|Bruichladdich The Classic Laddie; Port Charlotte 10
Caol Ila distillery|스코틀랜드 아일라섬 포트 아스케이그 근처에 있는 쿨일라의 싱글 몰트. 이름은 게일어로 '아일라 해협'이라는 뜻이다.|Caol Ila 12 Year Old; Caol Ila Moch
Bunnahabhain distillery|1881년 아일라섬 포트 아스케이그 근처에 세워진 부나하벤의 싱글 몰트. 마을도 증류소 직원들이 살도록 함께 만들어졌다.|Bunnahabhain 12 Year Old; Bunnahabhain Toiteach A Dhà
Kilchoman distillery|앤서니 윌스가 아일라섬 북서쪽에 세운 가족 경영 증류소 킬호만의 싱글 몰트. 마키어만과 가깝다.|Kilchoman Machir Bay; Kilchoman Sanaig
Oban distillery|1794년 스코틀랜드 서해안에 세워진 오반의 싱글 몰트. 같은 이름의 도시보다 증류소가 먼저 생겼고, 증류기가 둘뿐인 작은 곳이다.|Oban 14 Year Old; Oban Little Bay
Dalwhinnie distillery|스코틀랜드 하이랜드의 마을 달위니에 있는 증류소의 싱글 몰트.|Dalwhinnie 15 Year Old
Glenkinchie distillery|스코틀랜드 이스트로디언에 있는 로랜드 증류소 글렌킨치의 싱글 몰트.|Glenkinchie 12 Year Old
Mortlach distillery|1823년 스코틀랜드 더프타운에 세워진 몰트락의 싱글 몰트. 조니 워커 블렌드의 핵심 원액으로도 쓰인다.|Mortlach 12 Year Old The Wee Witchie; Mortlach 16 Year Old Distiller's Dram
Cardhu distillery|1824년 밀주를 만들던 존 커밍과 아내 헬렌이 세운 스페이사이드 증류소의 싱글 몰트. 조니 워커 블렌드의 중요한 원액이다.|Cardhu 12 Year Old
Glen Grant distillery|1840년 스코틀랜드 로시스에 세워진 글렌그란트의 싱글 몰트. 이탈리아에서 가장 많이 팔리는 싱글 몰트 스카치다.|Glen Grant Arboralis; Glen Grant 10 Year Old; Glen Grant 12 Year Old; Glen Grant 18 Year Old Rare Edition
Auchentoshan distillery|글래스고 가까이에 있는 로랜드 증류소 오켄토션의 싱글 몰트. 달고 섬세해서 '아침 식사 위스키'라는 별명이 있다.|Auchentoshan American Oak; Auchentoshan 12 Year Old; Auchentoshan Three Wood
Lochranza distillery|스코틀랜드 애런섬 로크란자 증류소의 싱글 몰트. 시바스 임원을 지낸 해럴드 커리가 세운 회사에서 시작됐다.|Arran 10 Year Old
Glengoyne distillery|1833년부터 글래스고 북쪽에서 이어 온 글렌고인의 싱글 몰트. 증류는 하이랜드에서, 숙성은 로랜드에서 한다.|Glengoyne 12 Year Old; Glengoyne 18 Year Old
Glenfarclas distillery|그랜트 가문이 소유하고 운영하는 스페이사이드 증류소 글렌파클라스의 싱글 몰트.|Glenfarclas 12 Year Old; Glenfarclas 15 Year Old; Glenfarclas 105 Cask Strength; Glenfarclas 25 Year Old
Springbank (distillery)|1828년 면허를 받은 스코틀랜드 캠벨타운의 가족 소유 증류소 스프링뱅크의 위스키. 이 지역에 남은 몇 안 되는 싱글 몰트 생산자다.|Springbank 15 Year Old; Springbank 12 Year Old Cask Strength; Longrow Peated
Glen Scotia distillery|1832년에 세워진 글렌 스코시아의 싱글 몰트. 가장 작은 위스키 산지인 캠벨타운에 남은 세 증류소 중 하나다.|Glen Scotia Double Cask
Tobermory distillery|1798년에 세워진, 스코틀랜드 멀섬의 유일한 증류소 토버모리의 싱글 몰트. 예전 이름은 레칙(Ledaig)이었다.|Tobermory 12 Year Old; Ledaig 10 Year Old
Ballantine's|스코틀랜드의 블렌디드 스카치 위스키. 밀튼더프와 글렌버기 몰트를 중심으로 여러 몰트와 그레인 위스키를 섞는다.|Ballantine's Finest; Ballantine's 12 Year Old; Ballantine's 21 Year Old
Johnnie Walker|1820년 스코틀랜드 킬마녹에서 시작된 스카치 위스키 브랜드.|Johnnie Walker Red Label; Johnnie Walker Double Black; Johnnie Walker Green Label 15 Year Old; Johnnie Walker Gold Label Reserve; Johnnie Walker Aged 18 Years
Chivas Regal|스코틀랜드의 시바스 브라더스가 만드는 블렌디드 스카치 위스키.|Chivas Regal 18 Year Old; Chivas Regal 25 Year Old; Chivas Regal Mizunara; Chivas Regal Extra 13
The Famous Grouse|1896년 매슈 글로그 앤드 선이 처음 만든 블렌디드 스카치. 상징은 스코틀랜드의 사냥새인 붉은뇌조다.|The Famous Grouse
Justerini & Brooks|1749년 런던 세인트 제임스에서 문을 연 와인·증류주 상점 저스테리니 앤 브룩스(J&B)의 블렌디드 스카치.|J&B Rare
White Horse (whisky)|1891년 에든버러에서 제임스 로건 매키가 처음 만든 블렌디드 스카치 위스키.|White Horse
Compass Box|2000년 조니 워커 출신의 존 글레이저가 세운 블렌딩 회사 컴퍼스 박스의 스카치 위스키.|Compass Box The Peat Monster; Compass Box Orchard House
Yamazaki distillery|1923년 오사카부 시마모토에 문을 연 일본 최초의 상업 위스키 증류소 야마자키의 싱글 몰트.|The Yamazaki Distiller's Reserve; The Yamazaki 18 Year Old
Hakushu distillery|1973년 산토리가 야마나시현 가이코마산 기슭의 숲속에 세운 하쿠슈 증류소의 싱글 몰트.|The Hakushu Distiller's Reserve; The Hakushu 18 Year Old
Hibiki (whisky)|산토리가 만드는 일본의 프리미엄 블렌디드 위스키. 히비키(響)는 '울림'이라는 뜻이다.|Hibiki 17 Year Old; Hibiki Blender's Choice
Nikka Whisky Distilling|요이치와 미야기쿄 두 증류소를 운영하는 일본 위스키 회사 닛카의 위스키.|Nikka Taketsuru Pure Malt; Nikka Coffey Grain; Nikka Coffey Malt; Nikka Days; Black Nikka Clear; Super Nikka
Miyagikyo distillery|1969년 센다이 근처에 문을 연, 요이치에 이은 닛카의 두 번째 증류소 미야기쿄의 싱글 몰트.|Nikka Miyagikyo Single Malt
Jack Daniel's|미국 테네시주 린치버그의 잭 다니엘 증류소에서 만드는 테네시 위스키.|Gentleman Jack; Jack Daniel's Single Barrel Select; Jack Daniel's Tennessee Honey
Jim Beam|1795년부터 빔 가문이 7대에 걸쳐 만들어 온 켄터키 버번. 세계에서 가장 많이 팔리는 버번 중 하나다.|Jim Beam Black Extra-Aged; Jim Beam Devil's Cut
Maker's Mark|켄터키주 로레토에서 소량씩 만드는 버번. 붉은 밀랍으로 봉한 각진 병이 상징이다.|Maker's Mark 46; Maker's Mark Cask Strength
Wild Turkey (bourbon)|켄터키주 로렌스버그의 와일드 터키 증류소에서 만드는 켄터키 스트레이트 버번.|Wild Turkey Rare Breed; Wild Turkey 8 Year Old
Eagle Rare|1975년에 나온 버번. 켄터키주 프랭크퍼트의 버팔로 트레이스 증류소에서 만든다.|Eagle Rare 10 Year Old
W. L. Weller|옥수수 다음 곡물로 호밀 대신 밀을 쓰는 '휘티드' 버번. 버팔로 트레이스 증류소에서 만든다.|W.L. Weller Special Reserve; W.L. Weller 12 Year Old; Old Weller Antique 107
Four Roses|켄터키주 로렌스버그의 포 로지스 증류소에서 만드는 버번. 1910년에 지은 스페인풍 건물은 미국 국가 사적지에 올라 있다.|Four Roses Bourbon; Four Roses Small Batch; Four Roses Single Barrel
Knob Creek (bourbon)|짐 빔 증류소의 고급 '스몰 배치' 버번 네 가지 중 하나. 부커스, 베이커스, 베이즐 헤이든이 형제 제품이다.|Knob Creek 9 Year Old
Basil Hayden's|1992년에 나온 짐 빔의 스몰 배치 버번. 네 형제 제품 가운데 도수가 가장 낮고 바디도 가장 가볍다.|Basil Hayden
Booker's|짐 빔 증류소의 스몰 배치 버번 가운데 도수가 가장 높은 제품. 6~8년 숙성해 물을 타지 않고 병에 담는다.|Booker's Bourbon
Evan Williams (bourbon)|켄터키주 바즈타운의 헤븐 힐이 만드는 켄터키 스트레이트 버번. 최소 4년 숙성한다.|Evan Williams Black Label
Old Forester|1870년에 나와 가장 오래 이어진 버번 브랜드. 밀봉한 병으로만 판매한 최초의 버번이기도 하다.|Old Forester 86 Proof
Woodford Reserve|켄터키주 우드퍼드 카운티의 증류소에서 만드는 버번 브랜드. 단식 증류기와 연속식 증류기의 원액을 섞는다.|Woodford Reserve Double Oaked
Blanton's|켄터키주 프랭크퍼트의 버팔로 트레이스 증류소에서 만드는 버번 브랜드.|Blanton's Straight from the Barrel; Blanton's Gold Edition
George T. Stagg|버팔로 트레이스 증류소가 '앤티크 컬렉션'으로 한정 출시하는 버번. 약 15년 숙성해 물을 타거나 거르지 않고 병에 담는다.|George T. Stagg
Crown Royal|1939년 영국 왕실의 캐나다 순방에 맞춰 나온 캐나다 블렌디드 위스키.|Crown Royal Deluxe
Jameson Irish Whiskey|더블린에서 시작해 지금은 코크주 미들턴에서 만드는, 세계에서 가장 많이 팔리는 아이리시 위스키.|Jameson Black Barrel; Jameson Caskmates Stout Edition
Old Bushmills Distillery|1784년 북아일랜드 앤트림주에 세워진 부시밀스 증류소의 위스키. 부시강의 지류에서 물을 끌어 쓴다.|Bushmills Original; Bushmills Black Bush; Bushmills 10 Year Old Single Malt
Tullamore Dew|아일랜드 털러모어에서 시작된, 세계에서 두 번째로 많이 팔리는 아이리시 위스키 브랜드.|Tullamore D.E.W. Original
Redbreast (whiskey)|세계에서 가장 많이 팔리는 싱글 팟 스틸 아이리시 위스키.|Redbreast 12 Year Old
Green Spot (whiskey)|더블린의 상점 미첼 앤드 선을 위해 미들턴 증류소에서 만드는 싱글 팟 스틸 아이리시 위스키.|Green Spot
Teeling Distillery|2015년에 문을 연, 125년여 만에 더블린에 새로 생긴 위스키 증류소 틸링의 위스키.|Teeling Small Batch
Kavalan Distillery|2005년 이란현에 세워진 대만 최초의 위스키 증류소 카발란의 싱글 몰트.|Kavalan Classic Single Malt; Kavalan Concertmaster Port Cask Finish; Kavalan Distillery Select No.1
Amrut (whisky)|인도에서 처음 만든 싱글 몰트 위스키 브랜드. 이름은 산스크리트어로 '신들의 음료'라는 뜻이다.|Amrut Fusion
Belvedere Vodka|폴란드 지라르두프에서 만드는 호밀 보드카. 이름과 병의 그림은 바르샤바의 대통령궁 벨베데르에서 왔다.|Belvedere
Ketel One|네덜란드 스히담의 놀렛 증류소가 밀로 만드는 보드카. 이름은 처음 쓰던 구리 단식 증류기 '1호 솥'에서 왔다.|Ketel One
Finlandia Vodka|보리로 만드는 핀란드 보드카.|Finlandia
Tito's Vodka|1997년 티토 베버리지가 텍사스주 오스틴에서 시작한 보드카. 감자나 밀 대신 옥수수로 만든다.|Tito's Handmade Vodka
Żubrówka|병마다 들소풀 한 줄기를 넣는 폴란드의 향미 보드카. 풀은 비아워비에자 숲에서 손으로 따 자연 건조한다.|Żubrówka Bison Grass
Crystal Head Vodka|2008년 배우 댄 애크로이드와 화가 존 알렉산더가 만든 캐나다 보드카. 수정 해골 모양의 병에 담는다.|Crystal Head Vodka
Gordon's Gin|1769년에 처음 나온 런던 드라이 진 브랜드. 19세기 말부터 영국에서 가장 많이 팔려 온 진이다.|Gordon's London Dry Gin
The Botanist|아일라섬의 브룩라디 증류소에서 만드는 드라이 진. 섬에서 손으로 딴 식물을 넣으며, 이름은 레시피를 도운 두 식물학자에게서 왔다.|The Botanist Islay Dry Gin
Sipsmith|거의 200년 만에 런던에 새로 문을 연 구리 증류기 증류소 십스미스의 진.|Sipsmith London Dry Gin; Sipsmith VJOP
Plymouth Gin|1793년부터 영국 플리머스의 같은 자리에서 증류해 온 진. 증류소 건물은 1431년에 지어졌다.|Plymouth Gin
Aviation American Gin|2006년 미국 오리건주 포틀랜드에서 시작된 진.|Aviation American Gin
Captain Morgan|17세기 카리브해의 웨일스 출신 사략선장 헨리 모건의 이름을 딴 럼 브랜드.|Captain Morgan Original Spiced Gold
Havana Club|1934년 쿠바에서 시작된 럼 브랜드. 혁명 뒤 국유화됐고, 1993년부터 페르노리카와 쿠바 정부가 함께 만든다.|Havana Club Añejo 3 Años; Havana Club Selección de Maestros
Kraken Rum|전설 속 거대한 바다 괴물 크라켄의 이름을 딴 카리브해의 블랙 스파이스드 럼.|The Kraken Black Spiced Rum
Mount Gay Rum|1703년 문서가 남아 있는, 세계에서 가장 오래된 상업 럼 증류소인 바베이도스 마운트 게이의 럼.|Mount Gay Eclipse; Mount Gay XO
Flor de Caña|니카라과의 럼 브랜드. 이름은 스페인어로 '사탕수수 꽃'이라는 뜻이다.|Flor de Caña 7 Year; Flor de Caña 12 Year
Jose Cuervo|오랫동안 세계에서 가장 많이 팔려 온 멕시코 데킬라 브랜드. 지금도 가족이 소유하고 있다.|Jose Cuervo Especial Gold; Jose Cuervo Silver; Jose Cuervo Tradicional Reposado
1800 Tequila|데킬라를 처음 오크통에 숙성한 해라는 1800년에서 이름을 딴 멕시코 데킬라. 호세 쿠엘보와 같은 가문의 브랜드다.|1800 Silver; 1800 Reposado
Casamigos|배우 조지 클루니와 친구 랜드 거버, 마이크 멜드먼이 함께 세운 데킬라 브랜드.|Casamigos Blanco; Casamigos Reposado; Casamigos Añejo
Don Julio|멕시코 할리스코주 아토토닐코에서 만드는 데킬라 브랜드.|Don Julio Reposado; Don Julio Añejo
Grand Marnier|꼬냑에 비터 오렌지 에센스와 설탕을 섞은 프랑스의 오렌지 리큐어. 1880년 알렉상드르 마르니에-라포스톨이 만들었다.|Grand Marnier Cordon Rouge
Disaronno|이탈리아 롬바르디아 사론노에서 만드는 아마레토. 아몬드 맛이 나지만 아몬드 대신 살구씨 기름을 쓴다.|Disaronno Originale
Malibu (rum)|화이트 럼으로 만드는 코코넛 맛 리큐어.|Malibu Original
Frangelico|이탈리아 카날레에서 만드는 헤이즐넛·허브 리큐어. 1978년에 나왔다.|Frangelico
Drambuie|스카치 위스키에 헤더 꿀, 허브, 향신료를 넣은 황금빛 리큐어.|Drambuie
Chartreuse (liqueur)|1737년부터 프랑스 그르노블 북쪽 산속의 카르투시오회 수도사들이 만들어 온 허브 리큐어.|Chartreuse Verte; Chartreuse Jaune
Bénédictine|19세기 와인 상인 알렉상드르 르 그랑이 만든 프랑스 리큐어. 꽃, 열매, 허브, 뿌리, 향신료 27가지를 넣는다.|Bénédictine D.O.M
Southern Comfort|1874년 뉴올리언스의 바텐더 마틴 윌크스 헤런이 만든, 과일과 향신료 풍미의 위스키 리큐어.|Southern Comfort Original
Fireball Cinnamon Whisky|캐나디안 위스키에 계피 향과 단맛을 더한 리큐어. 1980년대 중반 캐나다에서 개발됐다.|Fireball Cinnamon
Galliano (liqueur)|1896년 토스카나의 증류업자 아르투로 바카리가 만든 이탈리아 허브 리큐어. 달콤한 바닐라와 아니스 풍미가 특징이다.|Galliano L'Autentico
Kahlúa|럼, 설탕, 아라비카 커피로 멕시코 베라크루스에서 만드는 커피 리큐어.|Kahlúa Especial
Tia Maria|자메이카 커피 원두와 럼, 바닐라, 설탕으로 만드는 이탈리아산 커피 리큐어.|Tia Maria
Amarula|아프리카 마룰라 나무의 열매에 설탕과 크림을 넣은 남아프리카공화국의 크림 리큐어.|Amarula Cream
Amaro Montenegro|1885년 스타니슬라오 코비안키가 처음 만든 볼로냐의 아마로. 바닐라, 오렌지 껍질, 유칼립투스 등 식물 40가지를 쓴다.|Amaro Montenegro
Amaro Averna|1868년 살바토레 아베르나가 레시피를 만든 시칠리아의 아마로.|Averna
Fernet-Branca|1845년 밀라노에서 만들어진 이탈리아의 쌉쌀한 허브 리큐어.|Fernet-Branca
Cynar|아티초크를 비롯한 허브와 식물 13가지로 만드는 이탈리아의 쌉쌀한 식전주. 1952년에 나왔다.|Cynar
St-Germain (liqueur)|프랑스의 엘더플라워 리큐어. 봄철 3~4주 동안 딴 꽃잎으로 만들고, 병마다 꽃을 딴 해를 적는다.|St-Germain Elderflower
Chambord (liqueur)|라즈베리에 바닐라, 감귤 껍질, 꿀, 꼬냑을 넣은 리큐어. 17세기 프랑스 루아르 지방의 리큐어를 본떴다.|Chambord
Lillet|보르도 지방의 와인 85%에 감귤 위주의 리큐어 15%를 섞은 프랑스의 와인 식전주.|Lillet Blanc
Punt e Mes|이탈리아의 짙은 갈색 베르무트. 이름은 '한 점 반'으로, 단맛 한 점에 쓴맛 반 점이라는 뜻이다.|Punt e Mes
Pimm's|1823년 제임스 핌이 처음 만든, 진을 바탕으로 한 영국의 과일 리큐어. '핌스 컵' 칵테일의 재료다.|Pimm's No. 1
Becherovka|체코 카를로비바리에서 스무 가지가 넘는 허브와 향신료로 만드는 비터스. 주로 식후에 마신다.|Becherovka
Hennessy|1765년 리처드 헤네시가 세운 꼬냑 하우스의 술. 마르텔, 쿠르부아지에, 레미 마르탱과 함께 4대 꼬냑 하우스로 꼽힌다.|Hennessy X.X.O; Hennessy Richard; Hennessy Paradis Impérial
Martell (cognac)|1715년 장 마르텔이 세운, 4대 꼬냑 하우스 가운데 가장 오래된 곳의 꼬냑.|Martell VS Single Distillery; Martell Blue Swift; Martell Noblige; Martell L'Or de Jean Martell
Courvoisier|프랑스 샤랑트의 자르나크에서 만드는 꼬냑. 4대 꼬냑 하우스 가운데 가장 젊고 규모가 작다.|Courvoisier VS
Rémy Martin|1724년에 세워진 레미 마르탱의 꼬냑. 4대 꼬냑 하우스 중 하나다.|Rémy Martin Club; Rémy Martin Tercet
Camus Cognac|1863년 장 바티스트 카뮈가 시작해 5대째 가족이 이어 온 꼬냑 하우스의 술.|Camus VSOP; Camus Extra; Camus Borderies XO
Otard|1795년 샤토 드 코냑에 세워진 꼬냑 하우스 오타르의 꼬냑.|Otard VSOP; Otard XO
Metaxa|증류주와 무스카트 와인을 섞어 오크통에서 숙성하는 그리스의 호박색 술. 별의 수로 제품을 구분한다.|Metaxa 5 Stars; Metaxa 7 Stars; Metaxa 12 Stars
Asbach Uralt|1892년 후고 아스바흐가 라인강 변 뤼데스하임에서 시작한 독일 브랜디.|Asbach Uralt
Ararat (brandy)|백포도와 샘물로 전통 방식에 따라 만드는 아르메니아 브랜디.|Ararat Akhtamar 10 Years; Ararat Nairi 20 Years; Ararat 5 Stars
`;
  const N = new Map(), D = window.NOTES3 = new Map();   // NOTES3: 출처 문서 → 설명 (번역 i18n-notes3.js 가 쓴다)
  for (const line of RAW.trim().split("\n")) {
    const [src, desc, names] = line.split("|"); D.set(src, desc);
    const ko = src.startsWith("ko:"), title = ko ? src.slice(3) : src;
    const s = { label: "Wikipedia", url: `https://${ko ? "ko" : "en"}.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}` };
    for (const n of names.split("; ")) N.set(n.toLowerCase(), [desc, s]);
  }
  for (const it of window.LIQUORS) {
    const v = !it.desc && it.en && N.get(it.en.toLowerCase());
    if (!v) continue;
    it.desc = v[0];
    it.sources = [v[1]];
  }
})();
