/* webapp/api/proxy.js 단독 테스트용 하니스.
 *
 * Vercel 이 실제로 넘기는 req/res 대신 최소한의 모양만 흉내 낸다
 * (req.method, req.body / res.status().json()). 업스트림(네이버/KRX/
 * Anthropic) 호출은 전역 fetch 를 가짜로 끼워 대신한다 — 진짜 네트워크로
 * 나가지 않는다.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const PROXY_PATH = path.resolve(here, '../../../webapp/api/proxy.js');

const input = JSON.parse(fs.readFileSync(0, 'utf8'));

globalThis.fetch = async (url, opts) => {
  if (input.upstreamThrows) throw new Error(input.upstreamThrows);
  return {
    ok: input.upstreamStatus == null || input.upstreamStatus < 400,
    status: input.upstreamStatus == null ? 200 : input.upstreamStatus,
    text: async () => (input.upstreamBody == null ? '' : input.upstreamBody),
  };
};

const mod = await import(PROXY_PATH);
const handler = mod.default || mod;

function makeRes() {
  const res = { statusCode: 200, body: null };
  res.status = (code) => { res.statusCode = code; return res; };
  res.json = (obj) => { res.body = obj; return res; };
  return res;
}

const req = { method: input.method || 'POST', body: input.body };
const res = makeRes();
await handler(req, res);
process.stdout.write(JSON.stringify({ status: res.statusCode, body: res.body }));
