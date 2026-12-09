/* webapp/ (정적 웹앱 포트) 전체 경로 확인용 하니스.
 *
 * 안드로이드판 e2e_harness.mjs 와 같은 구조지만, Native 브리지 대신 fetch() 를
 * 가짜로 끼운다 — webapp/bridge.js 가 호출하는 api/proxy 요청을 가로채서, 실제
 * api/proxy.js 서버리스 함수가 할 일(호스트별로 적절한 응답)을 흉내 낸다.
 * 같은 픽스처 포맷(routes/krxRoutes/llm/prefs)을 그대로 재사용할 수 있게
 * e2e_harness.mjs 와 입력 스키마를 맞췄다 — 두 플랫폼이 같은 분석 결과를
 * 내는지 나란히 비교할 수 있다.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const ASSETS = path.resolve(here, '../../../webapp');

const input = JSON.parse(fs.readFileSync(0, 'utf8'));
const calls = { get: [], post: [] };

function textResponse(obj) {
  return { ok: true, status: 200, text: async () => JSON.stringify(obj) };
}

globalThis.fetch = async (url, opts) => {
  if (url !== '/api/proxy') throw new Error('예상 밖의 fetch 대상: ' + url);
  const payload = JSON.parse(opts.body);

  if (payload.method === 'GET') {
    calls.get.push(payload.url);
    for (const [pattern, resp] of Object.entries(input.routes || {})) {
      if (payload.url.includes(pattern)) {
        if (resp === null) return textResponse({ ok: false, status: 500, error: 'fixture: down' });
        return textResponse({ ok: true, status: 200,
          body: typeof resp === 'string' ? resp : JSON.stringify(resp) });
      }
    }
    return textResponse({ ok: false, status: 404, error: 'fixture: no route' });
  }

  // POST — KRX 는 폼 인코딩, LLM 호출은 JSON. 주소로 먼저 가른다(e2e_harness.mjs 와 동일).
  if (payload.url.includes('data.krx.co.kr')) {
    for (const [pattern, resp] of Object.entries(input.krxRoutes || {})) {
      if ((payload.body || '').includes(pattern)) {
        if (resp === null) return textResponse({ ok: false, status: 500, error: 'fixture: down' });
        return textResponse({ ok: true, status: 200,
          body: typeof resp === 'string' ? resp : JSON.stringify(resp) });
      }
    }
    return textResponse({ ok: false, status: 404, error: 'fixture: no krx route' });
  }

  calls.post.push({ url: payload.url, headers: payload.headers, body: JSON.parse(payload.body) });
  const r = input.llm;
  if (!r) return textResponse({ ok: false, status: 500, error: 'fixture: no llm' });
  if (r.httpError) return textResponse({ ok: false, status: r.status || 400, body: JSON.stringify(r.body || {}) });
  return textResponse({ ok: true, status: 200, body: JSON.stringify(r) });
};

// Settings 는 항상 localStorage 를 쓴다(웹에는 Native 가 없다). input.prefs 를
// stockwhy_ 접두사 붙은 키로 미리 심어 둔다.
const store = {};
for (const [k, v] of Object.entries(input.prefs || {})) store['stockwhy_' + k] = v;
globalThis.localStorage = {
  getItem: (k) => (Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null),
  setItem: (k, v) => { store[k] = String(v); },
};

for (const f of ['tables.js', 'attribution.js', 'bridge.js', 'krx.js', 'naver.js', 'llm-prompt.js', 'app.js']) {
  new Function(fs.readFileSync(path.join(ASSETS, f), 'utf8'))();
}

const progress = [];
try {
  const result = await globalThis.App.diagnose(input.query || '삼성전자', {
    onProgress: (m) => progress.push(m),
    useLlm: input.useLlm !== false,
  });
  process.stdout.write(JSON.stringify({
    ok: true, result: { ...result, as_of: result.as_of.toISOString() },
    progress, calls,
    prefs: Object.fromEntries(Object.entries(store).map(([k, v]) => [k.replace(/^stockwhy_/, ''), v])),
  }));
} catch (e) {
  process.stdout.write(JSON.stringify({ ok: false, error: e.message, progress, calls }));
}
