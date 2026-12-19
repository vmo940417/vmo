/* 오늘술상 대량 DB (50) — 아이씬주로(愛新覺羅, 애신각라) 백주 (사용자 요청)
 * 랴오닝 선양 파쿠(法庫) 아이씬주로 계열 백주. 농향형 중심.
 * 도수는 대표값(52도), 참고가(₩)는 중국 소매 참고가(일부는 오래된 자료)를 환산한 근사치(추정)이며 실제와 다를 수 있다.
 */
(() => {
  const { rows } = window.BULK;
  const P = "辽宁爱新觉罗酒业", R = "랴오닝 선양 파쿠";
  rows("baijiu", "baijiu", [
    ["아이씬주로 정황기주", "Aisin Gioro Bordered Yellow Banner Baijiu|爱新觉罗 正黄旗酒", "농향형 백주", 52, "중국", R, P, 75000, "수수"],
    ["아이씬주로 정홍기주", "Aisin Gioro Bordered Red Banner Baijiu|爱新觉罗 正红旗酒", "농향형 백주", 52, "중국", R, P, 60000, "수수"],
    ["아이씬주로 홍운주", "Aisin Gioro Hongyun Baijiu|爱新觉罗 鸿运酒", "농향형 백주", 52, "중국", R, P, 25000, "수수"],
    ["아이씬주로 성경주", "Aisin Gioro Shengjing Baijiu|爱新觉罗 盛京酒", "농향형 백주", 52, "중국", R, P, 40000, "수수"],
    ["아이씬주로 계화진양", "Aisin Gioro Osmanthus Chenniang|爱新觉罗 桂花陈酿", "농향형 백주", 52, "중국", R, P, 30000, "수수"],
    ["아이씬주로 국희 1949", "Aisin Gioro Guoxi 1949|爱新觉罗 国禧1949", "농향형 백주", 52, "중국", R, P, 90000, "수수"],
    ["아이씬주로 성부일호 한정주", "Aisin Gioro Provincial No.1 Limited|爱新觉罗 省府一号限量酒 (省酿一号)", "농향형 백주", 52, "중국", R, P, 40000, "수수"],
    ["아이씬주로 혼연주 (결혼 연회용)", "Aisin Gioro Wedding Banquet Baijiu|爱新觉罗 婚宴酒", "농향형 백주", 52, "중국", R, P, 68000, "수수"],
    ["아이씬주로 원장주", "Aisin Gioro Original Pulp Baijiu|爱新觉罗 原浆酒", "농향형 백주", 52, "중국", R, P, 50000, "수수"],
  ]);
})();
