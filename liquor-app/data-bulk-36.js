/* 술사전 대량 DB (36) — 스카치 싱글 몰트 위스키
 * 지역(아일라·하이랜드·스페이사이드·로우랜드·캠벨타운·아일랜드)별로 나누고, 같은 브랜드는 생산자 1개로 묶어
 * 숙성연수(N년) 순으로 넣었다. 도수는 공개 라벨 기준 대표값, 참고가(₩)는 확인되지 않아 비워 둠.
 * 이미 등록된 이름은 자동으로 건너뛴다.
 */
(() => {
  const { rows } = window.BULK;
  const SMS = "싱글 몰트 스카치", MALT = "맥아 보리", SC = "스코틀랜드";
  // 브랜드 묶음: [브랜드 한글, 브랜드 영문, 생산자, 지역, [[표현 한글, 표현 영문, 도수]...], 프리셋]
  const BR = (bk, be, producer, region, items, preset = "scotchLight") =>
    rows("whisky", preset, items.map(([xk, xe, abv]) => [`${bk} ${xk}`, `${be} ${xe}`, SMS, abv, SC, region, producer, null, MALT]));
  // 숙성연수 표기 도우미: [연수, 도수]
  const AGE = (n, abv) => [`${n}년`, `${n} Year Old`, abv];

  // ── 스페이사이드 ──
  BR("글렌피딕", "Glenfiddich", "William Grant & Sons", "스페이사이드 더프타운", [AGE(12, 40), AGE(15, 40), AGE(18, 40), AGE(21, 40), AGE(30, 40)]);
  BR("글렌리벳", "The Glenlivet", "Chivas Brothers (Pernod Ricard)", "스페이사이드 글렌리벳", [AGE(12, 40), AGE(15, 40), AGE(18, 40), AGE(21, 40), AGE(25, 40), ["파운더스 리저브", "Founder's Reserve", 40]]);
  BR("맥캘란", "The Macallan", "The Edrington Group", "스페이사이드 크레이겔라키", [AGE(12, 40), AGE(15, 43), AGE(18, 43), AGE(25, 43), AGE(30, 43), ["셰리 오크 12년", "12 Year Old Sherry Oak", 43], ["더블 캐스크 12년", "12 Year Old Double Cask", 40]]);
  BR("발베니", "The Balvenie", "William Grant & Sons", "스페이사이드 더프타운", [AGE(12, 40), AGE(14, 43), AGE(15, 47.8), AGE(17, 43), AGE(21, 40), AGE(25, 43), AGE(30, 43), ["캐리비안 캐스크 14년", "14 Year Old Caribbean Cask", 43]]);
  BR("글렌파클라스", "Glenfarclas", "J. & G. Grant", "스페이사이드", [AGE(10, 40), AGE(12, 43), AGE(15, 46), AGE(17, 43), AGE(21, 43), AGE(25, 43), AGE(30, 43)]);
  BR("아버라워", "Aberlour", "Pernod Ricard", "스페이사이드 아버라워", [AGE(10, 40), AGE(12, 40), AGE(16, 40), AGE(18, 40), ["더블 캐스크 12년", "12 Year Old Double Cask", 40], ["아바눈", "A'bunadh", 60.1]]);
  BR("글렌모레이", "Glen Moray", "La Martiniquaise", "스페이사이드 엘긴", [AGE(12, 40), AGE(16, 40)]);
  BR("글렌드로낙", "The GlenDronach", "BenRiach Distillery Company", "스페이사이드", [AGE(12, 43), AGE(15, 46), AGE(18, 46), AGE(21, 48)]);
  BR("벤리악", "BenRiach", "BenRiach Distillery Company", "스페이사이드", [AGE(10, 43), AGE(12, 43), AGE(16, 46), AGE(21, 46)]);
  BR("모트락", "Mortlach", "Diageo", "스페이사이드 더프타운", [AGE(12, 43), AGE(16, 43), AGE(18, 43)]);
  BR("글렌그란트", "Glen Grant", "Campari Group", "스페이사이드 로시스", [AGE(10, 40), AGE(16, 40)]);
  BR("글렌로시스", "Glenrothes", "The Edrington Group", "스페이사이드 로시스", [AGE(12, 40), ["셀렉트 리저브", "Select Reserve", 40]]);
  BR("롱모른", "Longmorn", "Pernod Ricard", "스페이사이드 롱모른", [AGE(15, 48), AGE(16, 48)]);
  BR("크래건모어", "Cragganmore", "Diageo", "스페이사이드", [AGE(12, 40)]);
  BR("노칸두", "Knockando", "Diageo", "스페이사이드 노칸두", [AGE(12, 43)]);
  BR("스트라스일라", "Strathisla", "Pernod Ricard", "스페이사이드 키스", [AGE(12, 40)]);
  BR("탐듀", "Tamdhu", "Ian Macleod Distillers", "스페이사이드 노칸두", [AGE(10, 40), AGE(12, 40)]);
  BR("스페이번", "Speyburn", "Inver House Distillers", "스페이사이드", [AGE(10, 40), AGE(25, 40)]);
  BR("벤로막", "Benromach", "Gordon & MacPhail", "스페이사이드", [AGE(10, 43), AGE(15, 43)]);
  BR("크레이겔라키", "Craigellachie", "Bacardi", "스페이사이드 크레이겔라키", [AGE(13, 46)]);

  // ── 하이랜드 ──
  BR("글렌모렌지", "Glenmorangie", "Moët Hennessy", "하이랜드 토인", [AGE(10, 40), AGE(12, 43), AGE(15, 46), AGE(18, 43), ["라산타 12년", "Lasanta 12 Year Old", 46], ["콰이타 루반 12년", "Quinta Ruban 12 Year Old", 46], ["네타르 도르 12년", "Nectar d'Or 12 Year Old", 46], ["시그넷", "Signet", 46]]);
  BR("달모어", "The Dalmore", "Whyte & Mackay", "하이랜드 알네스", [AGE(12, 40), AGE(15, 40), AGE(18, 43), AGE(21, 42), AGE(25, 42)]);
  BR("오반", "Oban", "Diageo", "하이랜드 오반", [AGE(14, 43)]);
  BR("클라이넬리시", "Clynelish", "Diageo", "하이랜드 소더랜드", [AGE(14, 46)]);
  BR("달위니", "Dalwhinnie", "Diageo", "하이랜드 달위니", [AGE(15, 43)]);
  BR("글렌고인", "Glengoyne", "Ian Macleod Distillers", "하이랜드", [AGE(10, 40), AGE(12, 43), AGE(18, 43)]);
  BR("글렌갈리오치", "Glen Garioch", "Suntory", "하이랜드 올드메르단", [AGE(12, 48)]);
  BR("올드 펄티니", "Old Pulteney", "Inver House Distillers", "하이랜드 와이크", [AGE(12, 40), AGE(17, 40), AGE(21, 46)]);
  BR("로열 브랙라", "Royal Brackla", "Bacardi", "하이랜드 나이른", [AGE(12, 40)]);
  BR("블레어 아톨", "Blair Athol", "Diageo", "하이랜드 피트로크리", [AGE(12, 43)]);
  BR("아버펠디", "Aberfeldy", "John Dewar & Sons (Bacardi)", "하이랜드 아벨페르디", [AGE(12, 40)]);
  BR("에드라두어", "Edradour", "Signatory Vintage", "하이랜드 픽로크리", [AGE(10, 40), AGE(12, 40)]);
  BR("토머틴", "Tomatin", "Takara Shuzo", "하이랜드 토머틴", [AGE(12, 43), AGE(18, 43)]);
  BR("딘스턴", "Deanston", "Burn Stewart Distillers", "하이랜드", [AGE(12, 40)]);
  BR("벤네비스", "Ben Nevis", "Nikka", "하이랜드 포트윌리엄", [AGE(10, 46)]);
  BR("다이루에인", "Dailuaine", "Diageo", "스페이사이드", [AGE(16, 43)]);
  BR("로열 로크나가", "Royal Lochnagar", "Diageo", "하이랜드 밸모럴", [AGE(12, 40)]);
  BR("글렌카담", "Glencadam", "Angus Dundee", "하이랜드 브레친", [AGE(10, 46)]);

  // ── 아일라 (피트) ──
  BR("라프로익", "Laphroaig", "Beam Suntory", "아일라", [AGE(10, 40), ["퀀터 캐스크", "Quarter Cask", 48], ["캐스크 스트렝스", "Cask Strength", 58]], "scotchPeat");
  BR("아드벡", "Ardbeg", "Glenmorangie plc", "아일라", [AGE(10, 46), AGE(19, 46), ["우이게다일", "Uigeadail", 54.2], ["코리브레칸", "Corryvreckan", 57.1], ["위 비스트", "Wee Beastie 5 Year Old", 47.4]], "scotchPeat");
  BR("라가불린", "Lagavulin", "Diageo", "아일라", [AGE(8, 48), AGE(16, 43), ["디스틸러스 에디션", "Distiller's Edition", 43]], "scotchPeat");
  BR("보모어", "Bowmore", "Beam Suntory", "아일라", [AGE(12, 40), AGE(15, 43), AGE(18, 43), AGE(25, 43)], "scotchPeat");
  BR("칼일라", "Caol Ila", "Diageo", "아일라", [AGE(12, 43), AGE(18, 43)], "scotchPeat");
  BR("브루라디", "Bruichladdich", "Rémy Cointreau", "아일라 브루라디", [["클래식 래디", "Classic Laddie", 50], ["포트 샬롯 10년", "Port Charlotte 10 Year Old", 50]], "scotchPeat");
  BR("키르호만", "Kilchoman", "Kilchoman Distillery", "아일라 키르호만", [["마치르 베이", "Machir Bay", 46], ["사나이그", "Sanaig", 46], ["로크 고름", "Loch Gorm", 46]], "scotchPeat");
  BR("부나하벤", "Bunnahabhain", "Burn Stewart Distillers", "아일라 포트 아스케이그", [AGE(12, 46.3), AGE(18, 46.3)]);

  // ── 캠벨타운 ──
  BR("스프링뱅크", "Springbank", "Springbank Distillers", "캠벨타운", [AGE(10, 46), AGE(12, 46), AGE(15, 46), AGE(18, 46), AGE(21, 46)], "scotchPeat");
  BR("롱로", "Longrow", "Springbank Distillers", "캠벨타운", [AGE(10, 46)], "scotchPeat");

  // ── 아일랜드 (섬) ──
  BR("탈리스커", "Talisker", "Diageo", "아일랜드 스카이", [AGE(10, 45.8), AGE(18, 45.8), ["스톰", "Storm", 45.8], ["스카이", "Skye", 45.8]], "scotchPeat");
  BR("하이랜드 파크", "Highland Park", "The Edrington Group", "아일랜드 오크니", [AGE(12, 40), AGE(15, 43), AGE(18, 43), AGE(25, 43)]);
  BR("스카파", "Scapa", "Pernod Ricard", "아일랜드 오크니", [AGE(12, 40), AGE(16, 40)]);
  BR("주라", "Jura", "Whyte & Mackay", "아일랜드 주라", [AGE(10, 40), AGE(12, 40), AGE(16, 40), AGE(18, 44), ["슈퍼스티션", "Superstition", 43]]);
  BR("아란", "Arran", "Isle of Arran Distillers", "아일랜드 아란", [AGE(10, 46), AGE(14, 46)]);
  BR("토버모리", "Tobermory", "Burn Stewart Distillers", "아일랜드 멀", [AGE(10, 46)]);
  BR("레이그", "Ledaig", "Burn Stewart Distillers", "아일랜드 멀", [AGE(10, 46)], "scotchPeat");

  // ── 로우랜드 ──
  BR("오켄토션", "Auchentoshan", "Suntory", "로우랜드", [AGE(12, 40), AGE(18, 43), AGE(21, 43), ["쓰리 우드", "Three Wood", 43]]);
  BR("글렌킨치", "Glenkinchie", "Diageo", "로우랜드", [AGE(12, 43)]);
})();
