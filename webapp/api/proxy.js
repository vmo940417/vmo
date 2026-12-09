/* CORS 우회 프록시 — Vercel 서버리스 함수.
 *
 * 브라우저가 네이버/KRX/Anthropic 을 직접 fetch 하면 CORS 로 막힌다. 이 함수가
 * 서버 쪽(브라우저가 아니라서 CORS 가 안 걸림)에서 대신 요청을 보내고 결과를
 * {ok,status,body} 로 그대로 돌려준다.
 *
 * 아무 URL 이나 중계하는 열린 프록시가 되지 않도록, 이 프로젝트가 실제로
 * 쓰는 호스트만 허용한다.
 */

const ALLOWED_HOSTS = new Set([
  'm.stock.naver.com',
  'api.finance.naver.com',
  'finance.naver.com',
  'ac.stock.naver.com',
  'n.news.naver.com',
  'data.krx.co.kr',
  'api.anthropic.com',
]);

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'POST 요청만 허용됩니다' });
    return;
  }

  let payload;
  try {
    payload = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  } catch (e) {
    res.status(400).json({ error: '요청 본문이 JSON 이 아닙니다' });
    return;
  }

  const { method, url, headers, body } = payload || {};

  let target;
  try {
    target = new URL(url);
  } catch (e) {
    res.status(400).json({ error: '잘못된 URL 입니다' });
    return;
  }
  if (!ALLOWED_HOSTS.has(target.hostname)) {
    res.status(403).json({ error: `허용되지 않은 호스트: ${target.hostname}` });
    return;
  }

  try {
    const upstream = await fetch(target.toString(), {
      method: method === 'POST' ? 'POST' : 'GET',
      headers: headers || {},
      body: method === 'POST' && body != null ? body : undefined,
      redirect: 'follow',
    });
    const text = await upstream.text();
    res.status(200).json({ ok: upstream.ok, status: upstream.status, body: text });
  } catch (e) {
    // 업스트림(네이버/KRX/Anthropic) 쪽 실패는 200 으로 감싸서 돌려준다 —
    // 클라이언트의 {ok:false} 처리 경로를 그대로 타게 하기 위해서다.
    res.status(200).json({ ok: false, status: 0, error: `upstream: ${e.message}` });
  }
};
