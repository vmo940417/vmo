// 오늘술상 페어링 엔진 — 술과 음식 페어링 7원칙으로 매칭 점수(100점 만점)를 매긴다.
// (원래 wine-sake-pairing 엔진에서 출발했으나 점수 체계는 이 앱에서 7원칙 배점식으로 바꿨다.)
(function (root) {
    const MAX_REASONS = 4;
  const SEAFOOD = new Set(['fish', 'raw_fish', 'shellfish']);
  const SPIRIT_ABV = 20;

  // Python round() 와 같은 결과: 이진 부동소수의 정확한 값 기준으로 반올림하고, 정확히 절반일 때만 짝수 쪽으로.
  function pyRound(x, digits = 0) {
    const exact = Math.abs(x).toFixed(digits + 30);
    const head = exact.slice(0, exact.length - 30);
    if (!/^50*$/.test(exact.slice(exact.length - 30))) return Number(x.toFixed(digits));
    const lastDigit = Number(head.replace('.', '').slice(-1));
    const magnitude = Number(head) + (lastDigit % 2 ? 10 ** -digits : 0);
    return Number((Math.sign(x) * magnitude).toFixed(digits));
  }

  /* 술과 음식 페어링 7원칙 (사용자 제공 「술과 음식의 페어링 원칙 | 실전 가이드」 기준)
     원칙마다 0~1 로 평가해 배점을 곱해 더한다. 해당 없는 원칙은 '무난(0.7)'.
     ① 무게감과 강도 20 · ② 산도와 지방 15 · ③ 탄닌과 단백질·지방 15 · ④ 당도 15
     ⑤ 매운맛 15 · ⑥ 향의 연결 10 · ⑦ 탄산과 청량감 10  = 100
     + 「피해야 할 조합」(매우 단 음식+드라이, 매운 음식+고도수, 기름진 생선+강한 탄닌, 섬세한 음식+강한 피트)은 추가 감점 */
  const PRINCIPLES = [
    { k: 'weight', label: '① 무게감과 강도', max: 20 },
    { k: 'acid', label: '② 산도와 지방', max: 15 },
    { k: 'tannin', label: '③ 탄닌과 단백질·지방', max: 15 },
    { k: 'sweet', label: '④ 당도', max: 15 },
    { k: 'spice', label: '⑤ 매운맛', max: 15 },
    { k: 'aroma', label: '⑥ 향의 연결', max: 10 },
    { k: 'fizz', label: '⑦ 탄산과 청량감', max: 10 },
  ];
  const NEUTRAL = 0.7;
  const clamp01 = (x) => Math.max(0, Math.min(1, x));
  const BUBBLY = new Set(['champagne', 'sake_sparkling', 'japanese_highball', 'makgeolli', 'moscato_dasti']);
  const EARTHY = new Set(['pinot_noir', 'sake_junmai', 'sake_kimoto', 'sake_koshu', 'nebbiolo', 'gamay']);
  const SMOKY = new Set(['whisky_islay_peated', 'syrah', 'bourbon', 'zinfandel', 'malbec']);
  const SPICY_AROMA = new Set(['gewurztraminer', 'syrah', 'zinfandel', 'riesling_offdry', 'baijiu_sauce', 'baijiu_strong']);
  const DARK_SWEET = new Set(['port', 'whisky_sherry_cask', 'cognac_xo', 'cognac_vsop', 'bourbon', 'sake_koshu', 'bokbunja']);
  const has = (food, ...tags) => tags.some((t) => food.tags.includes(t));

  function principles(tagLabels) {
    return {
      // ① 가벼운 음식 ↔ 섬세한 술, 풍미 강한 음식 ↔ 구조감 있는 술 (바디 70% + 향의 세기 30%)
      weight(b, f, food, bev) {
        // 디저트는 바디만이 아니라 '단맛의 무게'까지 함께 본다 (가볍고 달콤한 모스카토도 케이크와 균형을 이룸)
        const dessert = food && (food.protein === 'dessert' || (food.tags || []).includes('dessert'));
        const body = dessert ? (b.body + b.sweetness) / 2 : b.body;
        const d = 0.7 * Math.abs(body - f.intensity) + 0.3 * Math.abs(b.aroma - f.intensity);
        const v = clamp01(1 - d / 2.5);
        // 도수 30% 이상 증류주는 바디가 맞아도 식사 요리에선 알코올이 앞선다 — 제 나라 음식(백주↔중식)이 아니면 상한
        if (bev && bev.abv >= 30 && bev.home_cuisine !== food.cuisine && v > 0.75) return [0.75, '도수가 높아 식사 요리와는 술이 앞서기 쉽습니다'];
        if (d <= 0.6) return [v, '술과 음식의 무게감·강도가 비슷해 서로를 덮지 않습니다'];
        return [v, body > f.intensity ? '술이 음식보다 무거워 음식 맛을 덮을 수 있습니다' : '음식 맛이 강해 술이 묻힐 수 있습니다'];
      },
      // ② 산도가 기름지고 느끼한 맛을 정리 · 음식의 신맛보다 술의 산도가 높게 · 짠 음식엔 산도·과실향
      acid(b, f, food, bev) {
        let v = NEUTRAL, text = null;
        if (f.fat >= 3) {
          const acidity = bev.abv >= SPIRIT_ABV ? Math.max(b.acidity, 3) : b.acidity;   // 독주는 알코올이 기름기를 씻는다
          const d = (acidity - 3) * (f.fat / 5) * 0.3;
          v += d; text = d >= 0 ? '산도가 기름지고 느끼한 맛을 상쾌하게 정리합니다' : '산도가 낮아 느끼함이 입에 오래 남을 수 있습니다';
        }
        const gap = f.acid - b.acidity;
        if (gap > 0.5) { v -= gap * 0.25; text = '음식의 신맛이 술보다 강해 술이 밋밋하게 느껴집니다'; }
        else if (f.acid >= 2.5 && b.acidity >= f.acid) { v += 0.15; text = text && v > NEUTRAL ? text : '술의 산도가 음식의 신맛을 받쳐줍니다'; }
        if (f.salt >= 3.5 && b.acidity >= 3) { v += (f.salt - 3) * 0.1; text = text || '짠맛이 술의 산도·과실 풍미를 돋웁니다'; }
        return text ? [clamp01(v), text] : null;
      },
      // ③ 탄닌은 단백질·지방이 풍부한 육류와 조화 · 기름진 생선과는 금속성·비린 맛 (탄닌 낮은 피노 누아는 예외)
      tannin(b, f, food) {
        const t = b.tannin;
        if (t < 1) return food.protein === 'red_meat' && f.fat >= 3 ? [0.6, '탄닌이 적어 육류의 단백질·지방을 받쳐 주기엔 약합니다'] : null;
        let v = NEUTRAL; const notes = [];
        if (food.protein === 'red_meat') { v += t * (f.fat / 5) * 0.09; notes.push([1, '탄닌이 육류의 단백질·지방과 만나 부드러워집니다']); }
        else if (food.protein === 'pork') { v += t * (f.fat / 5) * 0.05; notes.push([1, '탄닌이 돼지고기의 단백질·지방과 어울립니다']); }
        else if (SEAFOOD.has(food.protein)) {
          if (t <= 2 && (has(food, 'salmon', 'grilled_fish') || f.fat >= 3)) notes.push([1, '탄닌이 낮아 기름진 생선과도 잘 어울립니다']);
          else { v -= (t - 1) * 0.13 * (f.fat >= 3 ? 1.3 : 1); notes.push([-1, '탄닌이 생선과 만나 금속성·비린 맛이 두드러질 수 있습니다']); }
        }
        if (t >= 2 && has(food, 'cream_sauce')) { v -= t * 0.07; notes.push([-1, '탄닌이 크림소스와 부딪혀 떫게 느껴집니다']); }
        if (t >= 2 && f.umami > 3) { v -= t * (f.umami - 3) * 0.05; notes.push([-1, '강한 감칠맛이 탄닌을 더 쓰게 만듭니다']); }
        if (!notes.length) return null;
        const pick = notes.find(([sg]) => (v >= NEUTRAL ? sg > 0 : sg < 0)) || notes[0];
        return [clamp01(v), pick[1]];
      },
      // ④ 디저트와 함께할 술은 음식보다 같거나 더 달게 — 매우 단 음식 + 드라이는 시고 밋밋해진다
      sweet(b, f, food) {
        const gap = f.sweet - b.sweetness;
        // 디저트는 원칙대로 '술이 음식보다 같거나 더 달게' — 술이 덜 달면 더 엄격하게 감점
        const dessert = food.protein === 'dessert' || has(food, 'dessert');
        const lim = dessert ? 0.5 : 1.5;
        if (gap > lim) return [clamp01(NEUTRAL - (gap - lim) * 0.45), '음식이 술보다 달아 술이 시고 밋밋하게 느껴집니다'];
        if (f.sweet >= 3.5 && gap <= 0.5) return [1, '술이 음식만큼 달아 디저트와 조화를 이룹니다'];
        const excess = -gap - 1.5;
        const saltyRich = has(food, 'blue_cheese', 'hard_cheese', 'washed_cheese', 'foie_gras');   // 단맛-짠맛 대비가 통하는 짭짤한 치즈·푸아그라만
        if (excess > 0 && !saltyRich) return [clamp01(NEUTRAL - excess * 0.45), '술이 너무 달아 식사 요리와 겉돕니다'];
        if (excess > 0) return [0.95, '단맛이 짭짤한 치즈·푸아그라와 대비를 이룹니다'];
        return null;
      },
      // ⑤ 높은 알코올과 강한 탄닌은 매운 자극을 키운다 — 낮은 도수 + 약간의 당도
      spice(b, f) {
        if (f.spice < 2) return null;
        // 당도는 '약간'(오프드라이 1.5~3)이 가장 좋고, 디저트급(3.5 초과)으로 달면 오히려 겉돈다
        const sw = b.sweetness <= 3 ? b.sweetness - 1 : 2 - (b.sweetness - 3) * 1.5;
        const sweet = sw * f.spice * 0.03;
        // 낮은 도수 + 산뜻한 산미(오프드라이 리슬링·막걸리 등)는 매운맛을 식혀 준다
        const fresh = b.alcohol <= 2 && b.acidity >= 3.5 ? 0.04 * f.spice : 0;
        const alcohol = -Math.max(0, b.alcohol - 3) * f.spice * 0.05;
        const tannin = -Math.max(0, b.tannin - 2) * f.spice * 0.03;
        const v = clamp01(0.6 + sweet + alcohol + tannin + fresh);
        if (v >= 0.75) return [v, '약간의 당도와 낮은 도수가 매운 자극을 진정시킵니다'];
        if (alcohol <= tannin && alcohol < -0.1) return [v, '높은 알코올의 열감이 매운 자극을 키웁니다'];
        if (tannin < -0.1) return [v, '강한 탄닌이 매운맛과 만나 거칠어집니다'];
        return [v, '당도가 부족해 매운맛이 그대로 느껴집니다'];
      },
      // ⑥ 공통된 향을 연결(유사성) — 오크·버터, 흙내음·버섯, 훈연, 감칠맛, 향신료, 초콜릿·견과 / 섬세한 음식엔 강한 향 피하기
      aroma(b, f, food, bev) {
        let v = 0.55; const notes = [];
        const link = (ok, add, text) => { if (ok) { v += add; notes.push([1, text]); } };
        link(b.oak >= 2.5 && has(food, 'butter', 'cream_sauce', 'lobster', 'grilled', 'roast', 'bbq', 'steak'), 0.15, '오크의 버터·토스트·훈연 향이 조리 향과 이어집니다');
        link(EARTHY.has(bev.id) && has(food, 'mushroom', 'truffle'), 0.25, '흙내음과 감칠맛이 버섯 풍미와 이어집니다');
        link(SMOKY.has(bev.id) && has(food, 'smoked', 'bbq', 'grilled', 'cured_meat'), 0.2, '훈연·스파이스 향이 불향과 이어집니다');
        link(b.umami >= 2 && f.umami >= 3 && has(food, 'soy_sauce', 'miso', 'fermented', 'grilled_fish', 'shellfish', 'mushroom', 'sushi', 'raw_fish'), 0.2, '쌀의 감칠맛이 음식의 감칠맛과 이어집니다');
        link(SPICY_AROMA.has(bev.id) && has(food, 'curry', 'asian', 'herbs'), 0.15, '향신료 향이 음식의 향신료와 이어집니다');
        link(DARK_SWEET.has(bev.id) && has(food, 'chocolate', 'nuts', 'hard_cheese', 'blue_cheese'), 0.2, '건과일·견과·캐러멜 향이 초콜릿·견과·숙성 치즈와 이어집니다');
        const matched = bev.pairs_with.filter((t) => food.tags.includes(t));
        if (matched.length) { v += Math.min(matched.length, 2) * 0.12; notes.unshift([1, `검증된 조합: ${matched.slice(0, 3).map((t) => tagLabels[t] || t).join(', ')}`]); }
        if (bev.home_cuisine && bev.home_cuisine === food.cuisine) { v += 0.15; notes.push([1, `${food.cuisine}과 같은 지역 술로 오래 함께해 온 조합입니다`]); }
        if (f.intensity <= 2.5 && (bev.id === 'whisky_islay_peated' || b.oak >= 3 || b.aroma >= 4.5)) { v -= 0.4; notes.unshift([-1, '술의 강한 향에 섬세한 음식의 향이 묻힙니다']); }
        if (!notes.length) return null;
        const pick = notes.find(([sg]) => (v >= NEUTRAL ? sg > 0 : sg < 0)) || notes[0];
        return [clamp01(v), pick[1]];
      },
      // ⑦ 탄산과 산미가 기름진 음식 뒤 입안을 정돈하고 다음 한입을 돕는다 (대조성 페어링)
      fizz(b, f, food, bev) {
        const rich = f.fat >= 3 || has(food, 'fried', 'jeon', 'salty_snack');
        if (!rich) return null;
        if (BUBBLY.has(bev.id)) return [clamp01(0.85 + (f.fat >= 4 || has(food, 'fried') ? 0.15 : 0)), '탄산이 기름진 맛을 씻어 다음 한입을 돕습니다'];
        if (b.acidity >= 4) return [0.75, '탄산은 없지만 높은 산미가 입안을 정돈합니다'];
        if (b.acidity < 2.5 && bev.abv < SPIRIT_ABV) return [0.5, '기름진 뒤 입안을 정리해 줄 탄산·산미가 부족합니다'];
        return null;
      },
    };
  }

  function createEngine(data) {
    const P = principles(data.tagLabels);

    // 반환: score(1~99), reasons(영향 큰 순), principles(원칙별 점수·배점·설명)
    function scorePairing(bev, food) {
      const b = bev.profile, f = food.profile;
      let total = 0;
      const parts = [], reasons = [];
      for (const pr of PRINCIPLES) {
        const hit = P[pr.k](b, f, food, bev);
        const v = hit ? hit[0] : NEUTRAL;
        const pts = v * pr.max;
        total += pts;
        if (v < 0.3) total -= (0.3 - v) * pr.max * 0.6;   // 한 원칙이라도 크게 부딪히면 추가 감점 (좋은 점으로 덮이지 않게)
        parts.push({ k: pr.k, label: pr.label, max: pr.max, score: pyRound(pts, 1), text: hit ? hit[1] : '특별히 부딪히거나 돋보이는 점이 없어 무난합니다' });
        if (hit) {
          const impact = pyRound((v - NEUTRAL) * pr.max, 1);
          if (Math.abs(impact) >= 1) reasons.push({ text: hit[1], impact, principle: pr.label });
        }
      }
      // 피해야 할 조합: 매운 음식 + 고도수 술 (알코올의 열감이 매운 자극을 키움)
      if (f.spice >= 3 && bev.abv >= 30) { const d = (f.spice - 2) * 3; total -= d; reasons.push({ text: '매운 음식 + 고도수 술은 알코올 열감이 매운 자극을 키웁니다', impact: -d, principle: '⑤ 매운맛' }); }
      // 피해야 할 조합: 매운 식사 요리 + 디저트 와인(소테른·포트 등) — 단맛이 겉돌고 무게가 매운맛과 부딪힌다
      if (f.spice >= 2.5 && f.sweet < 3.5 && food.protein !== 'dessert' && b.sweetness >= 4 && /스위트|주정강화/.test(bev.category || '')) {
        const d = (f.spice - 1.5) * 3; total -= d; reasons.push({ text: '디저트 와인은 매운 식사 요리와 겉돕니다', impact: -d, principle: '⑤ 매운맛' });
      }
      reasons.sort((x, y) => Math.abs(y.impact) - Math.abs(x.impact));
      // 원칙 합계(무난하면 70점)를 1~99 점으로 펼친다: 무난 70 → 72, 아주 잘 맞음 → 90점대, 부딪힘 → 50점 아래
      const score = pyRound(total * 1.5 - 33);
      return { score: Math.max(1, Math.min(99, score)), raw: pyRound(total, 1), reasons: reasons.slice(0, MAX_REASONS), principles: parts };
    }

    function parseFood(name) {
      const text = name.toLowerCase();
      const profile = { ...data.keywordBase };
      let protein = null;
      const tags = [];
      for (const [words, kwProtein, kwTags, adjust] of data.keywords) {
        if (!words.some((w) => text.includes(w))) continue;
        if (kwProtein && protein === null) protein = kwProtein;
        for (const t of kwTags) if (!tags.includes(t)) tags.push(t);
        for (const [axis, d] of Object.entries(adjust)) profile[axis] += d;
      }
      for (const k of Object.keys(profile)) profile[k] = Math.max(0, Math.min(5, profile[k]));
      const hint = data.cuisineHints.find(([words]) => words.some((w) => text.includes(w)));
      return { id: `custom:${name}`, name_ko: name, aliases: [], cuisine: hint ? hint[1] : '', protein: protein || 'vegetable', profile, tags };
    }

    const norm = (s) => s.toLowerCase().replace(/\s+/g, '');
    const names = (item) => [item.name_ko, ...item.aliases, ...(item.name_en ? [item.name_en] : [])].map(norm);

    function findFood(query) {
      const q = norm(query);
      if (!q) return null;
      return data.foods.find((f) => names(f).includes(q))
        || data.foods.find((f) => names(f).some((n) => n.includes(q) || (n.length >= 3 && q.includes(n))))
        // 한 글자 오타 허용 ("유실슬" → 유산슬). 3자 이상일 때만.
        || (q.length >= 3 && data.foods.find((f) => names(f).some((n) => n.length >= 3 && oneEdit(q, n))))
        || null;
    }

    function oneEdit(a, b) {
      if (a === b || Math.abs(a.length - b.length) > 1) return a === b;
      if (a.length > b.length) [a, b] = [b, a];
      let i = 0, j = 0, diff = 0;
      while (i < a.length && j < b.length) {
        if (a[i] !== b[j]) {
          if (++diff > 1) return false;
          if (a.length === b.length) i++;
          j++;
        } else { i++; j++; }
      }
      return diff + (b.length - j) <= 1;
    }

    function searchFoods(query, limit = 8) {
      const q = norm(query);
      if (!q) return [];
      return data.foods.filter((f) => names(f).some((n) => n.includes(q))).slice(0, limit);
    }

    function findBeverage(query) {
      const q = norm(query);
      if (!q) return null;
      return data.beverages.find((b) => names(b).includes(q))
        || data.beverages.find((b) => names(b).some((n) => n.length >= 2 && (n.includes(q) || q.includes(n))))
        || null;
    }

    function pair(foodName) {
      const known = findFood(foodName);
      const food = known || parseFood(foodName.trim());
      const results = data.beverages
        .map((b) => ({ beverage: b, ...scorePairing(b, food) }))
        .sort((a, b) => b.score - a.score);
      // 1등 제한: 고슈(숙성 사케)는 언제나, 소흥주(황주)는 중국 음식이 아니면 1등을 하지 못하게 — 최고 2등까지
      // (제한 대상이 아닌 첫 술을 1등으로 올리고, 제한 대상의 점수는 1등 점수를 넘지 않게 맞춘다)
      const capped = (b) => b.id === 'sake_koshu' || (b.id === 'huangjiu' && food.cuisine !== '중식');
      const lead = results.findIndex((r) => !capped(r.beverage));
      if (lead > 0) {
        const [top] = results.splice(lead, 1);
        results.unshift(top);
        for (const r of results.slice(1, lead + 1)) r.score = Math.min(r.score, top.score);
      }
      // 막걸리가 1등이면 가급적 공동 1등: 바로 다음 술(1등 제한 대상 제외)이 5점 안이면 점수를 같게 맞추고 그 술을 위에 둔다
      if (results[0] && results[0].beverage.id === 'makgeolli') {
        const j = results.findIndex((r, i) => i > 0 && !capped(r.beverage));
        if (j > 0 && results[0].score - results[j].score <= 5) {
          const [mk] = results.splice(0, 1), [co] = results.splice(j - 1, 1);
          co.score = mk.score; co.coTop = mk.coTop = true;
          results.unshift(co, mk);
        }
      }
      return { food, source: known ? 'db' : 'keyword', results };
    }

    const priceUrl = (name) => 'https://www.wine-searcher.com/find/'
      + name.toLowerCase().split(/\s+/).filter(Boolean).map((w) => encodeURIComponent(w).replace(/'/g, '%27')).join('+');

    return { scorePairing, parseFood, findFood, searchFoods, findBeverage, pair, priceUrl, PRINCIPLES };
  }

  root.PairingEngine = { createEngine, pyRound };
  // 앱(React Native)과 node 대조 스크립트에서 모듈로 불러올 수 있게 한다.
  if (typeof module === 'object' && module.exports) module.exports = root.PairingEngine;
})(typeof window !== 'undefined' ? window : globalThis);
