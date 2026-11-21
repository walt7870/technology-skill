"""Exercise real local models through HTTP and retain full synthetic traces."""

import argparse
import http.client
import json
import sys
import threading
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from app.api.server import make_server
from app.service import CustomerServiceRAG
from verify_local import fingerprint


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", type=Path, default=ROOT / "reports/ep02-local-http.json")
    args = parser.parse_args()
    service = CustomerServiceRAG(mode="local")
    service.ingest(ROOT / "data")
    server = make_server(service, port=0)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    report = {
        "created_at": datetime.now(timezone.utc).isoformat(),
        "scope": "Real local HTTP integration, synthetic data only; not production evaluation",
        "port": server.server_port, "fingerprints": fingerprint(), "checks": [],
        "manual_assertion_support_review": "pending",
    }

    def request(method, path, payload=None):
        connection = http.client.HTTPConnection("127.0.0.1", server.server_port, timeout=120)
        try:
            body = json.dumps(payload, ensure_ascii=False).encode("utf-8") if payload is not None else None
            headers = {"Content-Type": "application/json"} if body is not None else {}
            connection.request(method, path, body, headers)
            response = connection.getresponse()
            return response.status, json.loads(response.read())
        finally:
            connection.close()

    def save():
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    try:
        status, health = request("GET", "/health")
        assert status == 200 and health["mode"] == "local", health
        report["health"] = health
        cases = [
            ("return", "杯子拆封了还能退吗？", "clarify", True),
            ("unknown", "店铺规定晚到一天赔多少钱？", "refuse", True),
            ("order", "订单123456到哪里了？", "clarify", False),
        ]
        for name, question, expected_status, model_called in cases:
            print(f"HTTP {name}: {question}", flush=True)
            status, answer = request("POST", "/chat", {"question": question, "top_k": 3})
            outcome = {"id": name, "http_status": status, "response": answer}
            report["checks"].append(outcome)
            save()
            assert status == 200, answer
            trace_status, trace = request("GET", "/traces/" + answer["trace_id"])
            outcome["trace"] = trace
            save()
            assert trace_status == 200 and trace["answer"] == answer["answer"]
            assert trace["status"] == expected_status, trace
            assert trace["runtime"]["model_called"] == model_called
            if model_called:
                assert trace["candidates"] and trace["prompt"]
                assert all(item["metadata"].get("source") != "return-v1.md" for item in trace["candidates"])
            else:
                assert not trace["candidates"] and not trace["citations"]
            outcome["automatic_passed"] = True
            save()
        status, payload = request("POST", "/chat", {"question": "退货", "top_k": True})
        assert status == 400
        report["invalid_request"] = {"http_status": status, "response": payload}
        report["automatic_gate_passed"] = True
    except Exception as exc:
        report["automatic_gate_passed"] = False
        report["error"] = f"{type(exc).__name__}: {exc}"
        raise
    finally:
        server.shutdown()
        server.server_close()
        thread.join(timeout=5)
        report["server_stopped"] = not thread.is_alive()
        save()
    print(json.dumps({"automatic_gate_passed": report["automatic_gate_passed"], "server_stopped": report["server_stopped"]}))


if __name__ == "__main__":
    main()
