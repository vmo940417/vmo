/* 나이 확인 — 첫 실행 때 한 번 묻는다 (구글 플레이 주류 정책 · 청소년보호법 대응)
 * "네"를 누르면 이 휴대폰에만 기록하고 다시 묻지 않는다. "아니요"는 기록하지 않는다
 * (잘못 눌렀을 때 처음 화면으로 돌아가 다시 고를 수 있게).
 * 데이터 스크립트보다 먼저 실행되도록 index.html 의 데이터 스크립트 앞에서 불러온다. */
(() => {
  const KEY = "sulsajeon.age19";
  let lang = "ko";
  try {
    if (JSON.parse(localStorage.getItem(KEY) || "null")?.ok) return;
    lang = JSON.parse(localStorage.getItem("sulsajeon.lang") || '"ko"') || "ko";
  } catch { /* 저장소를 못 쓰는 환경에서도 묻기는 한다 */ }

  const T = {
    ko: { q: "만 19세 이상이신가요?", p: "오늘술상은 술 정보를 다루는 앱이에요. 청소년보호법에 따라 만 19세 미만은 이용할 수 없어요.",
      yes: "네, 만 19세 이상이에요", no: "아니요", stop: "만 19세 미만은 이용할 수 없어요.", stop2: "어른이 되면 다시 만나요!", back: "처음으로",
      note: "지나친 음주는 건강을 해칩니다.", pol: "개인정보처리방침" },
    ja: { q: "飲酒可能な年齢ですか?", p: "このアプリはお酒の情報を扱います。お住まいの国の飲酒可能年齢(韓国では満19歳)に達していない方はご利用いただけません。",
      yes: "はい、飲酒可能な年齢です", no: "いいえ", stop: "飲酒可能年齢未満の方はご利用いただけません。", stop2: "大人になったらまた会いましょう!", back: "最初に戻る",
      note: "お酒は適量を。", pol: "プライバシーポリシー" },
    en: { q: "Are you of legal drinking age?", p: "This app contains information about alcoholic beverages. You must be of legal drinking age in your country (19+ in Korea) to use it.",
      yes: "Yes, I am", no: "No", stop: "Sorry, you must be of legal drinking age to use this app.", stop2: "See you when you're older!", back: "Start over",
      note: "Please drink responsibly.", pol: "Privacy policy" },
    fr: { q: "Avez-vous l'âge légal pour boire de l'alcool ?", p: "Cette application contient des informations sur les boissons alcoolisées. Vous devez avoir l'âge légal dans votre pays (19 ans en Corée) pour l'utiliser.",
      yes: "Oui, j'ai l'âge légal", no: "Non", stop: "Désolé, vous devez avoir l'âge légal pour utiliser cette application.", stop2: "À bientôt !", back: "Recommencer",
      note: "L'abus d'alcool est dangereux pour la santé.", pol: "Politique de confidentialité" },
    it: { q: "Hai l'età legale per bere alcolici?", p: "Questa app contiene informazioni sulle bevande alcoliche. Devi avere l'età legale nel tuo paese (19 anni in Corea) per usarla.",
      yes: "Sì, ho l'età legale", no: "No", stop: "Spiacenti, devi avere l'età legale per usare questa app.", stop2: "A presto!", back: "Ricomincia",
      note: "Bevi responsabilmente.", pol: "Informativa sulla privacy" },
    zh: { q: "您已达到法定饮酒年龄吗?", p: "本应用包含酒类信息。您必须达到所在国家的法定饮酒年龄(韩国为19周岁)才能使用。",
      yes: "是的,我已达到", no: "否", stop: "抱歉,未达到法定饮酒年龄者无法使用本应用。", stop2: "长大后再见!", back: "重新开始",
      note: "饮酒请适量。", pol: "隐私政策" },
  };
  const t = T[lang] || T.ko;

  const css = document.createElement("style");
  css.textContent = `
    #ageGate { position: fixed; inset: 0; z-index: 100001; display: flex; align-items: center; justify-content: center; padding: 24px;
      background: radial-gradient(120% 80% at 50% 0%, #3a2410 0%, #160d05 60%); color: #f7efe4;
      font-family: "Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif;
      transition: opacity .35s ease; }
    #ageGate.out { opacity: 0; pointer-events: none; }
    #ageGate .ag-card { width: 100%; max-width: 360px; text-align: center; }
    #ageGate .ag-mark { font-size: 44px; line-height: 1; margin-bottom: 18px; }
    #ageGate .ag-eye { font-size: 11px; letter-spacing: .42em; color: #d8b77a; font-weight: 600; }
    #ageGate .ag-line { width: 120px; height: 1px; margin: 12px auto 22px; background: linear-gradient(90deg, transparent, #d8b77a, transparent); }
    #ageGate h2 { margin: 0 0 12px; font-size: 24px; line-height: 1.3; font-weight: 800; letter-spacing: -.02em; }
    #ageGate p { margin: 0 0 26px; font-size: 15px; line-height: 1.6; color: #e6d3bd; }
    #ageGate button { display: block; width: 100%; min-height: 52px; border-radius: 14px; font: inherit; font-size: 16px; font-weight: 700; cursor: pointer; }
    #ageGate .ag-yes { border: 0; background: #d8b77a; color: #160d05; }
    #ageGate .ag-no { margin-top: 10px; border: 1px solid rgba(216,183,122,.45); background: transparent; color: #f7efe4; }
    #ageGate button:focus-visible { outline: 3px solid #fff3d6; outline-offset: 3px; }
    #ageGate .ag-foot { margin-top: 26px; font-size: 12px; color: #bfa98c; line-height: 1.6; }
    #ageGate .ag-foot a { color: #d8b77a; }
  `;
  document.head.appendChild(css);

  const g = document.createElement("div");
  g.id = "ageGate";
  g.setAttribute("role", "dialog");
  g.setAttribute("aria-modal", "true");
  g.setAttribute("aria-labelledby", "agQ");
  g.setAttribute("translate", "no");
  const ask = () => {
    g.innerHTML = `<div class="ag-card">
      <div class="ag-mark" aria-hidden="true">🍶</div>
      <div class="ag-eye">DRINKING TABLE</div><div class="ag-line"></div>
      <h2 id="agQ">${t.q}</h2><p>${t.p}</p>
      <button type="button" class="ag-yes" id="agYes">${t.yes}</button>
      <button type="button" class="ag-no" id="agNo">${t.no}</button>
      <div class="ag-foot">${t.note}<br><a href="privacy.html">${t.pol}</a></div></div>`;
    g.querySelector("#agYes").onclick = () => {
      try { localStorage.setItem(KEY, JSON.stringify({ ok: true, t: Date.now() })); } catch {}
      g.classList.add("out");
      setTimeout(() => g.remove(), 400);
    };
    g.querySelector("#agNo").onclick = stop;
    g.querySelector("#agYes").focus();
  };
  const stop = () => {
    g.innerHTML = `<div class="ag-card">
      <div class="ag-mark" aria-hidden="true">🙅</div>
      <h2 id="agQ">${t.stop}</h2><p>${t.stop2}</p>
      <button type="button" class="ag-no" id="agBack">${t.back}</button></div>`;
    g.querySelector("#agBack").onclick = ask;
    g.querySelector("#agBack").focus();
  };
  ask();
  (document.body || document.documentElement).appendChild(g);
})();
