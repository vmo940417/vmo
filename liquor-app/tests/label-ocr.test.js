// 라벨 글자 → 수록된 술 찾기 검사.  실행: node liquor-app/tests/label-ocr.test.js
// OCR 결과를 흉내 낸 글자(오타·잡음 포함)로 1위 후보를 확인한다. 수록되지 않은 술은 '없음'이어야 한다.
const path = require("path");
global.window = {}; global.localStorage = { getItem: () => null, setItem() {} };
const dir = path.join(__dirname, "..");
// 앱과 같은 순서로 데이터 파일을 모두 불러온다 (index.html 의 data-*.js 순서)
const html = require("fs").readFileSync(path.join(dir, "index.html"), "utf8");
const files = [...html.matchAll(/<script src="((?:icons|data[^"]*)\.js)"/g)].map((m) => m[1]);
for (const f of [...files, "label-ocr.js"]) require(path.join(dir, f));

const CASES = [
  ["CLOUDY BAY\nSAUVIGNON BLANC\nMarlborough New Zealand 2023", "Cloudy Bay Sauvignon Blanc"],
  ["0PUS ONE\nNAPA VALLEY RED WINE\n2019\nOAKVlLLE", "Opus One"],
  ["KISTLER\nLes Noisetiers\nSonoma Coast Chardonnay 2021", "Kistler Les Noisetiers Chardonnay"],
  ["獺祭 純米大吟醸 磨き二割三分 山口県", "Dassai 23 Junmai Daiginjo"],
  ["Riser 纯米大吟酸 磨き二割三分", "Dassai 23 Junmai Daiginjo"],
  ["화요 25 증류식 소주 HWAYO", "Hwayo 25"],
  ["贵州茅台酒 飞天 53%vol", "Kweichow Moutai Feitian 53%"],
  ["KWEICHOW MOUTAI 53% vol", "Kweichow Moutai Feitian 53%"],
  ["THE MACALLAN\nHIGHLAND SINGLE MALT SCOTCH WHISKY\nSHERRY OAK CASK\n12 YEARS OLD", ["The Macallan 12 Sherry Oak", "The Macallan 12 Year Old Sherry Oak"]],   // 같은 술이 두 이름으로 수록됨
  ["CHATEAU MARGAUX\nPREMIER GRAND CRU CLASSE\nMARGAUX 2015", "Château Margaux"],
  ["JOHNNIE WALKER\nBLACK LABEL\nAGED 12 YEARS\nBLENDED SCOTCH WHISKY", "Johnnie Walker Black Label 12"],
  ["MOËT & CHANDON\nCHAMPAGNE\nIMPERIAL BRUT", "Moët & Chandon Impérial Brut"],
  ["참이슬 fresh 16.5%", "Chamisul Fresh"],
  ["2022\nAubert\nEastside\nRussian River Valley Chardonnay", null],
  ["Chardonnay California 2021", null],
  ["2022\nMeursault\nLES GRANDS CHARRONS\nAPPELLATION MEURSAULT CONTRÔLÉE\nDOMAINE CHAVY - CHOUET\nVIGNERON A MEURSAULT COTE-D'OR FRANCE", "Chavy-Chouet Meursault Les Grands Charrons"],
  ["LES GRANDS CHARRONS\nDOMAINE CHAVY - CHOUET", "Chavy-Chouet Meursault Les Grands Charrons"],
  // 같은 생산자의 수록된 퀴베는 그대로 맞혀야 한다 (수록 안 된 퀴베 'Eastside' 만 걸러야 함)
  ["AUBERT\nRitchie Vineyard\nSonoma Coast Chardonnay 2021", "Aubert Ritchie Vineyard Chardonnay"],
  ["AUBERT\nRussian River Valley\nChardonnay 2022", "Aubert Russian River Valley Chardonnay"],
];
let fail = 0;
for (const [text, want] of CASES) {
  const got = window.LabelOCR.match(text);
  const top = got[0]?.it.en ?? null;
  const ok = want ? [].concat(want).includes(top) : got.length === 0;
  if (!ok) fail++;
  console.log(ok ? "ok  " : "FAIL", JSON.stringify(text.split("\n")[0]), "→", top ?? "없음");
}
// 흐릿하게 읽힌 라벨: 후보 목록(candidates) 안에 정답이 들어 있어야 한다
const LOOSE = [
  ["Clodv Bav\nSauvignn Blnc", "Cloudy Bay Sauvignon Blanc"],
  ["Penfo1ds Grnge", "Penfolds Grange"],
  ["Hennesy XO", "Hennessy X.O"],
  ["MACALLN 12", "The Macallan 12 Sherry Oak"],
  ["獺 吟醸", "Dassai 23 Junmai Daiginjo"],
];
for (const [text, want] of LOOSE) {
  const got = window.LabelOCR.candidates(text).map((r) => r.it.en);
  const ok = got.slice(0, 3).includes(want);
  if (!ok) fail++;
  console.log(ok ? "ok  " : "FAIL", "후보", JSON.stringify(text.split("\n")[0]), "→", got.slice(0, 3).join(" | ") || "없음");
}
// 사진 화면은 confident 만 보여 준다: 위 라벨은 그대로 찾고, 병 사진에서 실제로 나온 잡음에는 아무것도 내지 않아야 한다
const NOISE = ["Ires 튜개틀제 네이 복기 흘리 수스노", "17H\nMeurs\n개\n|\n11606", "L7h Tate Hleu ンテと 2000 做[Pt QT NS"];
for (const [text, want] of [...CASES, ...NOISE.map((n) => [n, null])]) {
  const got = window.LabelOCR.confident(text).map((r) => r.it.en), ok = want ? [].concat(want).includes(got[0]) : !got.length;
  if (!ok) { fail++; console.log("FAIL 확실한 것만", JSON.stringify(text.split("\n")[0]), "→", got.join(" | ") || "없음"); }
}
console.log(fail ? `${fail}건 실패` : `${CASES.length * 2 + LOOSE.length + NOISE.length}건 모두 통과`);
process.exit(fail ? 1 : 0);
