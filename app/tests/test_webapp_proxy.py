"""webapp/api/proxy.js (CORS 우회 서버리스 프록시) 단독 테스트.

네이버/KRX/Anthropic 을 브라우저가 직접 fetch 하면 CORS 로 막혀서 이 함수가
대신 요청을 보낸다. 안드로이드/PC 쪽에는 대응물이 없는 새 코드라 여기서만
단독으로 검증한다 — 특히 "아무 URL 이나 돌려주는 열린 프록시가 되지 않는지"
(호스트 허용 목록)가 핵심이다.
"""

from __future__ import annotations

import json
import shutil
import subprocess
from pathlib import Path

import pytest

HARNESS = Path(__file__).parent / "js" / "proxy_harness.mjs"

pytestmark = pytest.mark.skipif(shutil.which("node") is None, reason="node 없음")


def run(**kw) -> dict:
    proc = subprocess.run(
        ["node", str(HARNESS)],
        input=json.dumps(kw, ensure_ascii=False),
        capture_output=True, text=True, timeout=30,
    )
    assert proc.returncode == 0, f"하니스 실패:\n{proc.stderr}"
    return json.loads(proc.stdout)


class TestMethodGuard:
    def test_rejects_non_post(self):
        r = run(method="GET", body={"method": "GET", "url": "https://m.stock.naver.com/x"})
        assert r["status"] == 405


class TestHostAllowlist:
    def test_allows_naver(self):
        r = run(body={"method": "GET", "url": "https://m.stock.naver.com/api/stock/005930/basic"},
                upstreamBody='{"ok":true}')
        assert r["status"] == 200
        assert r["body"]["ok"] is True

    def test_allows_krx(self):
        r = run(body={"method": "POST", "url": "https://data.krx.co.kr/comm/bldAttendant/getJsonData.cmd",
                      "body": "bld=x"}, upstreamBody="{}")
        assert r["status"] == 200

    def test_allows_anthropic(self):
        r = run(body={"method": "POST", "url": "https://api.anthropic.com/v1/messages", "body": "{}"},
                upstreamBody='{"content":[]}')
        assert r["status"] == 200

    def test_rejects_arbitrary_host(self):
        """허용 목록에 없는 호스트는 열린 프록시처럼 악용되면 안 되니 거부한다."""
        r = run(body={"method": "GET", "url": "https://evil.example.com/steal"})
        assert r["status"] == 403
        assert "evil.example.com" in r["body"]["error"]

    def test_rejects_malformed_url(self):
        r = run(body={"method": "GET", "url": "not-a-url"})
        assert r["status"] == 400


class TestUpstreamForwarding:
    def test_forwards_get_status_and_body(self):
        r = run(body={"method": "GET", "url": "https://m.stock.naver.com/api/x"},
                upstreamStatus=404, upstreamBody="not found")
        assert r["status"] == 200   # 프록시 자체 호출은 성공
        assert r["body"] == {"ok": False, "status": 404, "body": "not found"}

    def test_forwards_post_success(self):
        r = run(body={"method": "POST", "url": "https://data.krx.co.kr/comm/bldAttendant/getJsonData.cmd",
                      "body": "bld=abc"},
                upstreamStatus=200, upstreamBody='{"OutBlock_1":[]}')
        assert r["body"] == {"ok": True, "status": 200, "body": '{"OutBlock_1":[]}'}

    def test_upstream_network_failure_does_not_crash_the_function(self):
        """업스트림이 아예 응답을 못 주는 경우(타임아웃 등)도 프록시 함수 자체는
        200 으로 {ok:false} 를 돌려줘야 한다 — 클라이언트가 그대로 처리할 수 있게."""
        r = run(body={"method": "GET", "url": "https://m.stock.naver.com/api/x"},
                upstreamThrows="network down")
        assert r["status"] == 200
        assert r["body"]["ok"] is False
        assert "network down" in r["body"]["error"]


class TestRequestParsing:
    def test_rejects_non_json_body(self):
        r = run(method="POST", body="이것은-JSON이-아니다")
        assert r["status"] == 400
