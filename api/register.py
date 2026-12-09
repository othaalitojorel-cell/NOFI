"""Vercel serverless function: POST /api/register (the live site's registration form).

Vercel has no lasting disk, so each registration is emailed to NOFI. Set these in
Vercel → Project → Settings → Environment Variables:
  NOFI_SMTP_USER      Gmail address that sends the email
  NOFI_SMTP_PASSWORD  Gmail App password
  NOFI_NOTIFY_TO      where registrations go (optional, defaults to NOFI_SMTP_USER)
"""
import json
import os
import sys
from http.server import BaseHTTPRequestHandler

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import _registration as reg  # noqa: E402


class handler(BaseHTTPRequestHandler):
    def _json(self, status, data):
        body = json.dumps(data).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            length = 0
        if length <= 0 or length > reg.MAX_BODY:
            return self._json(400, {"ok": False, "error": "Invalid request size."})
        status, data = reg.handle_registration(self.rfile.read(length), log=lambda m: print(m, flush=True))
        return self._json(status, data)

    def do_GET(self):
        return self._json(405, {"ok": False, "error": "Use POST."})
