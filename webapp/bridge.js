/* 브라우저용 통신 계층 — 안드로이드의 Native 브리지 자리를 대신한다.
 *
 * 네이버/KRX/Anthropic 을 브라우저가 직접 fetch 하면 CORS 로 막힌다(안드로이드가
 * 네이티브 HTTP 브리지를 따로 둔 것과 같은 이유). 그래서 이 사이트와 같은
 * 오리진의 서버리스 함수(api/proxy.js)를 거쳐서만 나간다 — 같은 오리진이라
 * 브라우저 쪽에서는 CORS 가 아예 안 걸린다.
 *
 * 반환 형태는 안드로이드의 Native.httpGet/httpPost 가 주던 것과 똑같이 맞춘다
 * ({ok,status,body} 을 담은 JSON 문자열) — naver.js/krx.js 의 파싱 코드를
 * 거의 그대로 재사용하기 위해서다. 다른 점은 전부 비동기(Promise)라는 것뿐이다.
 */
(function (global) {
  'use strict';

  const PROXY_URL = '/api/proxy';

  async function request(method, url, headers, body) {
    let r;
    try {
      r = await fetch(PROXY_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ method, url, headers: headers || {}, body: body == null ? null : body }),
      });
    } catch (e) {
      return JSON.stringify({ ok: false, status: 0, error: 'fetch: ' + e.message });
    }

    const text = await r.text();
    if (!r.ok) {
      // 업스트림(네이버/KRX 등) 실패가 아니라 프록시 자체가 거부한 경우
      // (허용 안 된 호스트, 잘못된 요청 등).
      let detail = `프록시 오류 HTTP ${r.status}`;
      try {
        const j = JSON.parse(text);
        if (j && j.error) detail = j.error;
      } catch (e) { /* 본문이 JSON 이 아니면 그대로 둔다 */ }
      return JSON.stringify({ ok: false, status: r.status, error: detail });
    }
    return text;   // 이미 {ok,status,body} 형태의 JSON 문자열
  }

  global.Bridge = {
    httpGet: (url, headersJson) => request('GET', url, JSON.parse(headersJson || '{}'), null),
    httpPost: (url, headersJson, body) => request('POST', url, JSON.parse(headersJson || '{}'), body),
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
