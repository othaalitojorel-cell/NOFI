#!/usr/bin/env python3
"""NOFI website server — for running the site on your computer.

Serves the static site in ./site and accepts registrations at POST /api/register.
Every registration is saved to data/registrations.csv. If Gmail settings are
filled in (see .env.example), NOFI also gets an email for each registration.
(The live site on Vercel uses api/register.py instead, with the same logic.)

Run:  python3 server.py        then open http://localhost:8000
Uses only the Python standard library — nothing to install.
"""
import json
import os
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(ROOT, "api"))
import _registration as reg  # noqa: E402

SITE_DIR = os.path.join(ROOT, "site")


class Handler(SimpleHTTPRequestHandler):
    def _json(self, status, data):
        body = json.dumps(data).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        if self.path.split("?")[0] != "/api/register":
            return self._json(404, {"ok": False, "error": "Not found"})
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            length = 0
        if length <= 0 or length > reg.MAX_BODY:
            return self._json(400, {"ok": False, "error": "Invalid request size."})
        status, data = reg.handle_registration(self.rfile.read(length), log=lambda m: self.log_message("%s", m))
        return self._json(status, data)


def main():
    reg.load_env(os.path.join(ROOT, ".env"))
    port = int(os.environ.get("PORT", "8000"))
    host = os.environ.get("HOST", "127.0.0.1")
    server = ThreadingHTTPServer((host, port), partial(Handler, directory=SITE_DIR))
    print("NOFI site running at http://localhost:%d" % port)
    print("Registrations are saved to %s" % reg.CSV_PATH)
    if reg.email_configured():
        print("Email notifications ON → %s" % (os.environ.get("NOFI_NOTIFY_TO") or os.environ["NOFI_SMTP_USER"]))
    else:
        print("Email notifications OFF (fill in .env to turn them on — see .env.example)")
    sys.stdout.flush()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
