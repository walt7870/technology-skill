"""Loopback-only governed endpoint; sessions are issued outside HTTP."""

import json
import socket
from http.server import ThreadingHTTPServer
from urllib.parse import urlparse

from app.access import AccessDenied
from app.api.server import Handler


class GovernedHandler(Handler):
    def log_message(self, format, *args):
        # BaseHTTPRequestHandler logs raw request paths; keep the teaching audit minimal.
        pass

    def _token(self):
        values = self.headers.get_all("Authorization", [])
        if len(values) != 1 or not values[0].startswith("Bearer "):
            raise AccessDenied("Unauthenticated")
        return values[0][7:]

    def _send(self, status, payload):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if not self._local_request():
            return
        path = urlparse(self.path).path
        if path == "/health":
            self._send(200, {"status": "ok", **self.service.describe()})
        elif path.startswith("/traces/"):
            try:
                result = self.service.trace(self._token(), path.rsplit("/", 1)[-1])
                self._send(200, result)
            except AccessDenied:
                self._send(403, {"error": "unavailable"})
        else:
            self._send(404, {"error": "not_found"})

    def do_POST(self):
        if not self._local_request():
            return
        if urlparse(self.path).path != "/request":
            self._send(404, {"error": "not_found"})
            return
        try:
            token = self._token()
            # Authenticate before reading request body; model receives no token.
            self.service.sessions.authenticate(token)
            payload = self._read_json()
            self._send(200, self.service.request(token, payload))
        except AccessDenied:
            self.close_connection = True
            self._send(403, {"error": "unavailable"})
        except (ValueError, UnicodeError):
            self.close_connection = True
            self._send(400, {"error": "invalid_request"})
        except socket.timeout:
            self.close_connection = True
            self._send(408, {"error": "request_timeout"})
        except RuntimeError:
            self._send(503, {"error": "model_unavailable_or_invalid_output"})


def make_governed_server(service, port=8092):
    handler = type("ConfiguredGovernedHandler", (GovernedHandler,), {"service": service})
    return ThreadingHTTPServer(("127.0.0.1", port), handler)
