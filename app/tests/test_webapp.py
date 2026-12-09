"""정적 웹앱(webapp/) 전체 경로 테스트.

webapp/ 은 안드로이드판(app.js/naver.js/krx.js)을 fetch 기반 비동기로 포트한
것이다 — 통신 계층(Native 동기 호출 -> Bridge/fetch 비동기 호출)만 바뀌었을 뿐
파싱/분석 로직은 그대로다. 그래서 안드로이드 테스트(test_js_app.py)와 같은
픽스처·같은 기대값으로 돌려서 포트 과정에서 await 를 빠뜨리거나 순서를 놓친
곳이 없는지 확인한다 — 두 파일이 쌍으로 어긋나지 않게 유지하는 게 목적이다.
"""

from __future__ import annotations

import json
import shutil
import subprocess
import sys
from datetime import datetime, timedelta
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from tests.test_js_naver import (  # noqa: E402
    AC_STOCK, BASIC, INDEX, INTEGRATION, KRX_POST, KRX_TRADES, NEWS, SISE, TREND,
)

HARNESS = Path(__file__).parent / "js" / "webapp_harness.mjs"

pytestmark = pytest.mark.skipif(shutil.which("node") is None, reason="node 없음")

ROUTES = {
    "/index/KOSPI/basic": INDEX,
    "/integration": INTEGRATION,
    "/basic": BASIC,
    "ac.stock": AC_STOCK,
    "/news/stock/": NEWS,
    "siseJson": SISE,
    "/trend": TREND,
}

_TODAY = datetime.now()
_YESTERDAY = _TODAY - timedelta(days=1)
_ymd = lambda d: d.strftime("%Y%m%d")

DATED_ROUTES = {
    **ROUTES,
    "/trend": [{**TREND[0], "bizdate": _ymd(_TODAY)},
               {**TREND[1], "bizdate": _ymd(_YESTERDAY)}],
}

_slash = lambda d: d.strftime("%Y/%m/%d")
DATED_KRX = {
    **KRX_POST,
    "MDCSTAT30101": {"OutBlock_1": [
        {**KRX_TRADES["OutBlock_1"][1], "TRD_DD": _slash(_YESTERDAY)},
        KRX_TRADES["OutBlock_1"][0],
    ]},
}

LLM_OK = {
    "model": "claude-sonnet-5",
    "usage": {"input_tokens": 2143, "output_tokens": 587},
    "content": [{
        "type": "tool_use", "name": "report_cause",
        "input": {
            "answer": "코스피 급락에 연동된 시장 전체 하락입니다.",
            "reasons": [{"point": "시장 주도", "detail": "KOSPI -4.58%"}],
            "catalyst": "확인된 개별 재료 없음",
            "confidence": "medium",
            "watch": "외국인 순매도 지속 여부",
        },
    }],
}


def run(**kw) -> dict:
    payload = {"routes": ROUTES, "krxRoutes": KRX_POST, **kw}
    proc = subprocess.run(
        ["node", str(HARNESS)],
        input=json.dumps(payload, ensure_ascii=False),
        capture_output=True, text=True, timeout=60,
    )
    assert proc.returncode == 0, f"하니스 실패:\n{proc.stderr}"
    return json.loads(proc.stdout)


@pytest.fixture(scope="module")
def base():
    return run(useLlm=False)


class TestPipelineRuns:
    def test_succeeds(self, base):
        assert base["ok"], base.get("error")

    def test_quote(self, base):
        q = base["result"]["quote"]
        assert q["name"] == "삼성전자" and q["price"] == 228500

    def test_attribution_present(self, base):
        a = base["result"]["attribution"]
        assert a["driver"] in {"MARKET", "SECTOR", "IDIOSYNCRATIC"}
        assert a["headline"]

    def test_components_sum_to_change_rate(self, base):
        """항등식은 웹앱에서도 성립해야 한다."""
        c = base["result"]["attribution"]["components"]
        total = c["market"]["value"] + c["sector"]["value"] + c["idiosyncratic"]["value"]
        assert total == pytest.approx(base["result"]["quote"]["change_rate"], abs=0.02)

    def test_peers_collected(self, base):
        ctx = base["result"]["context"]
        assert len(ctx["peers"]) > 0
        assert ctx["sector_rate"] is not None

    def test_news_shown_newest_first(self, base):
        news = base["result"]["news"]
        assert news and [n["time"] for n in news] == sorted(
            [n["time"] for n in news], reverse=True)
        assert all("_dt" not in n for n in news)

    def test_index_used(self, base):
        assert base["result"]["context"]["index_rate"] == -4.58

    def test_supply_collected(self, base):
        """peers 조회를 Promise.all 로 바꾸지 않고 순차 await 로 포트했는지도
        여기서 같이 확인된다 — 순서를 놓치면 수급/공매도가 비게 된다."""
        s = base["result"]["context"]["supply"]
        assert s["today"]["foreign"] == -1_200_000
        assert s["short"]["ratio"] == 12.4

    def test_supply_reaches_the_signals(self):
        r = run(useLlm=False)
        keys = {s["key"] for s in r["result"]["attribution"]["signals"]}
        assert "supply" in keys and "short" in keys

    def test_todays_supply_and_yesterdays_short_are_distinguished(self):
        r = run(routes=DATED_ROUTES, krxRoutes=DATED_KRX, useLlm=False)
        by_key = {s["key"]: s["text"] for s in r["result"]["attribution"]["signals"]}
        assert "오늘 수급" in by_key["supply"]
        assert "장 마감 후에 공시" in by_key["short"]


class TestProgressYields:
    def test_reports_each_stage(self, base):
        joined = " ".join(base["progress"])
        for stage in ("종목 확인", "시세 조회", "지수 조회", "동종 종목",
                      "수급·공매도", "뉴스 수집"):
            assert stage in joined, f"'{stage}' 진행 표시가 없다"

    def test_progress_is_ordered(self, base):
        assert base["progress"][0].startswith("종목 확인")


class TestLlm:
    """LLM 호출도 Bridge.httpPost 를 거치므로, 프록시 왕복을 거쳐도 요청 모양이
    그대로 나가는지(헤더·바디·근거 자료) 확인한다."""

    def test_skipped_without_key(self, base):
        assert base["result"]["explanation"] is None
        assert base["result"]["cost"] is None
        assert not base["calls"]["post"]

    def test_runs_with_key(self):
        r = run(prefs={"api_key": "sk-ant-test"}, llm=LLM_OK)
        exp = r["result"]["explanation"]
        assert exp["answer"].startswith("코스피")
        assert exp["_model"] == "claude-sonnet-5"

    def test_sends_correct_headers(self):
        r = run(prefs={"api_key": "sk-ant-test"}, llm=LLM_OK)
        post = r["calls"]["post"][0]
        assert post["url"] == "https://api.anthropic.com/v1/messages"
        assert post["headers"]["x-api-key"] == "sk-ant-test"
        assert post["headers"]["anthropic-version"] == "2023-06-01"

    def test_evidence_carries_supply(self):
        r = run(prefs={"api_key": "sk-ant-test"}, llm=LLM_OK)
        prompt = r["calls"]["post"][0]["body"]["messages"][0]["content"]
        assert "[수급]" in prompt and "외국인" in prompt
        assert "[공매도]" in prompt

    def test_cost_from_real_usage(self):
        r = run(prefs={"api_key": "k"}, llm=LLM_OK)
        cost = r["result"]["cost"]
        assert cost["input_tokens"] == 2143
        assert cost["usd"] > 0 and cost["krw"] > 0

    def test_usage_recorded(self):
        """localStorage 에 쌓이는지 — 안드로이드는 SharedPreferences, 여기는
        localStorage 라 저장소 자체가 다르므로 별도로 확인해야 한다."""
        r = run(prefs={"api_key": "k"}, llm=LLM_OK)
        log = json.loads(r["prefs"]["usage_log"])
        assert len(log) == 1 and log[0]["input_tokens"] == 2143

    def test_api_error_surfaces_message(self):
        r = run(prefs={"api_key": "bad"},
                llm={"httpError": True, "status": 401,
                     "body": {"error": {"message": "invalid x-api-key"}}})
        assert "invalid x-api-key" in r["result"]["explanation"]["error"]
        assert r["result"]["cost"] is None

    def test_analysis_survives_llm_failure(self):
        r = run(prefs={"api_key": "bad"}, llm={"httpError": True, "status": 500})
        assert r["result"]["attribution"]["headline"]
        assert r["result"]["news"]


class TestFailures:
    def test_unknown_symbol(self):
        r = run(routes={"ac.stock": {}}, useLlm=False)
        assert not r["ok"] and "찾지 못했습니다" in r["error"]

    def test_quote_unavailable(self):
        routes = {**ROUTES, "/basic": None, "/integration": None}
        r = run(routes=routes, useLlm=False)
        assert not r["ok"] and "시세를 가져오지 못했습니다" in r["error"]

    def test_index_down_still_analyzes(self):
        routes = {**ROUTES, "/index/KOSPI/basic": None}
        r = run(routes=routes, useLlm=False)
        assert r["ok"]
        assert r["result"]["attribution"]["confidence"] < 0.7

    def test_failures_reported(self):
        routes = {**ROUTES, "siseJson": None}
        r = run(routes=routes, useLlm=False)
        assert any(f["endpoint"] == "siseJson" for f in r["result"]["diagnostics"]["failed"])
