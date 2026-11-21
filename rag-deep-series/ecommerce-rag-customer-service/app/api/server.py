import argparse
import json
import socket
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

from app.service import CustomerServiceRAG


class Handler(BaseHTTPRequestHandler):
    service: CustomerServiceRAG

    def setup(self) -> None:
        super().setup()
        self.connection.settimeout(10)

    def _send(self, status: int, payload: dict) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _read_json(self) -> dict:
        if self.headers.get("Transfer-Encoding"):
            raise ValueError("chunked requests are not supported")
        if self.headers.get("Content-Type", "").split(";")[0].strip() != "application/json":
            raise ValueError("Content-Type must be application/json")
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError as exc:
            raise ValueError("invalid Content-Length") from exc
        if not 1 <= length <= 16384:
            raise ValueError("request body must be 1 to 16384 bytes")
        body = self.rfile.read(length)
        if len(body) != length:
            raise ValueError("incomplete request body")
        payload = json.loads(body)
        if not isinstance(payload, dict):
            raise ValueError("JSON body must be an object")
        return payload

    def _local_request(self) -> bool:
        try:
            host = urlparse("http://" + self.headers.get("Host", "")).hostname
            origin = self.headers.get("Origin")
            origin_host = urlparse(origin).hostname if origin else None
        except ValueError:
            self._send(403, {"error": "invalid_origin_or_host"})
            return False
        if host not in {"localhost", "127.0.0.1"}:
            self._send(403, {"error": "non_local_host"})
            return False
        if origin and origin_host not in {"localhost", "127.0.0.1"}:
            self._send(403, {"error": "non_local_origin"})
            return False
        return True

    def do_GET(self) -> None:  # noqa: N802 - required by BaseHTTPRequestHandler
        if not self._local_request():
            return
        path = urlparse(self.path).path
        if path == "/health":
            self._send(200, {"status": "ok", **self.service.describe()})
            return
        if path.startswith("/traces/"):
            trace_id = path.rsplit("/", 1)[-1]
            try:
                self._send(200, self.service.trace_json(trace_id))
            except KeyError:
                self._send(404, {"error": "trace_not_found"})
            return
        self._send(404, {"error": "not_found"})

    def do_POST(self) -> None:  # noqa: N802 - required by BaseHTTPRequestHandler
        if not self._local_request():
            return
        path = urlparse(self.path).path
        if path not in {"/ingest", "/search", "/chat"}:
            self._send(404, {"error": "not_found"})
            return
        try:
            payload = self._read_json()
            if path == "/ingest":
                count = self.service.ingest(Path(__file__).resolve().parents[2] / "data")
                self._send(200, {"indexed_chunks": count})
            elif path == "/search":
                results = self.service.search(payload.get("question"), payload.get("top_k", 3))
                self._send(200, {"results": [{"chunk_id": item.chunk.chunk_id, "score": item.score, "text": item.chunk.text, "metadata": item.chunk.metadata} for item in results]})
            else:
                result = self.service.chat(payload.get("question"), payload.get("top_k", 3))
                self._send(200, {"answer": result.answer, "citations": result.citations, "trace_id": result.trace_id, "needs_clarification": result.needs_clarification, "refuse": result.refuse})
        except (ValueError, UnicodeError):
            self.close_connection = True
            self._send(400, {"error": "invalid_request", "detail": "Send a JSON object with question (1–2000 characters) and optional top_k (integer 1–20)."})
        except socket.timeout:
            self.close_connection = True
            self._send(408, {"error": "request_timeout"})
        except RuntimeError as exc:
            self._send(503, {"error": "model_unavailable_or_invalid_output", "detail": "No simulated fallback was used.", "trace_id": getattr(exc, "trace_id", None)})


def make_server(service: CustomerServiceRAG, port: int = 8091) -> ThreadingHTTPServer:
    handler = type("ConfiguredHandler", (Handler,), {"service": service})
    return ThreadingHTTPServer(("127.0.0.1", port), handler)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--mode", choices=["local", "simulation"], default="local")
    parser.add_argument("--port", type=int, default=8091)
    args = parser.parse_args()
    data_dir = Path(__file__).resolve().parents[2] / "data"
    service = CustomerServiceRAG(mode=args.mode)
    service.ingest(data_dir)
    server = make_server(service, args.port)
    print(f"customer-service-rag mode={args.mode} http://127.0.0.1:{server.server_port}", flush=True)
    print("POST /chat with {\"question\": \"签收后多久可以退货？\"}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
