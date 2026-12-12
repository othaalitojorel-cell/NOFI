"""Shared registration logic for the NOFI site.

Used by server.py (running on your computer) and api/register.py (Vercel).
Standard library only.
"""
import csv
import json
import os
import re
import smtplib
import ssl
import threading
import urllib.request
from datetime import datetime
from email.message import EmailMessage

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(ROOT, "data")
CSV_PATH = os.path.join(DATA_DIR, "registrations.csv")
MAX_BODY = 20_000  # bytes

PROGRAMS = {
    "a1": "French A1 — Discovery",
    "a2": "French A2 — Elementary",
    "b1b2": "French B1–B2 — Independent",
    "c1c2": "French C1–C2 — Mastery",
    "delf": "DELF B1 / B2 Intensive",
    "tcftef": "TCF / TEF Canada Prep",
    "placement": "Not sure yet — placement assessment",
}
# Programs priced with the A1 packages (Essentiel / Intensif / Immersion).
PACKAGE_PROGRAMS = {"a1", "a2", "b1b2"}
LEVELS = {"", "Beginner", "A1", "A2", "B1", "B2", "C1", "C2", "Not sure"}
FORMATS = {"In-person", "Online"}
GOALS = {"Work / career", "Immigration (CLB)", "School / university", "Personal interest"}
SCHEDULES = {"Weekday evenings", "Weekday daytime", "Weekends", "Flexible"}
START_DATES = ["January 4, 2027", "January 18, 2027", "February 1, 2027", "February 15, 2027",
               "March 1, 2027", "March 15, 2027"]
PACKAGES = {"": "", "essentiel": "Essentiel ($300)", "intensif": "Intensif ($400)", "immersion": "Immersion ($600)"}
FIELDS = ["submitted_at", "name", "email", "phone", "city", "program", "package", "level",
          "format", "goals", "schedule", "referred_by", "notes", "start_date"]
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")

csv_lock = threading.Lock()


def load_env(path):
    """Read KEY=value lines from a .env file into os.environ (no overwrite)."""
    if not os.path.exists(path):
        return
    with open(path, encoding="utf-8") as fh:
        for line in fh:
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, value = line.split("=", 1)
            os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))


def clean(value, limit):
    return str(value or "").strip()[:limit]


def one_line(value):
    return re.sub(r"[\r\n]+", " ", value)


def validate(payload):
    """Return (record, errors)."""
    errors = {}
    rec = {
        "name": one_line(clean(payload.get("name"), 120)),
        "email": one_line(clean(payload.get("email"), 200)),
        "phone": one_line(clean(payload.get("phone"), 40)),
        "city": one_line(clean(payload.get("city"), 120)),
        "program": clean(payload.get("program"), 20),
        "level": clean(payload.get("level"), 20),
        "format": clean(payload.get("format"), 20),
        "schedule": clean(payload.get("schedule"), 40),
        "start_date": clean(payload.get("start_date"), 40),
        "notes": clean(payload.get("notes"), 2000),
        "package": clean(payload.get("package"), 20),
        "referred_by": one_line(clean(payload.get("referred_by"), 120)),
        "lang": "fr" if payload.get("lang") == "fr" else "en",
    }
    goals = payload.get("goal") or []
    if not isinstance(goals, list):
        goals = [goals]
    rec["goals"] = "; ".join(g for g in goals if g in GOALS)

    if not rec["name"]:
        errors["name"] = "Name is required."
    if not EMAIL_RE.match(rec["email"]):
        errors["email"] = "A valid email is required."
    if len(re.sub(r"\D", "", rec["phone"])) < 7:
        errors["phone"] = "A valid phone number is required."
    if rec["program"] not in PROGRAMS:
        errors["program"] = "Please choose a program."
    if rec["format"] not in FORMATS:
        errors["format"] = "Please choose in person or online."
    if rec["level"] not in LEVELS:
        rec["level"] = ""
    if rec["schedule"] not in SCHEDULES:
        rec["schedule"] = ""
    if rec["start_date"] not in START_DATES:
        rec["start_date"] = START_DATES[0]
    if payload.get("consent") not in ("on", True, "true"):
        errors["consent"] = "Consent is required."

    rec["package"] = PACKAGES.get(rec["package"], "") if rec["program"] in PACKAGE_PROGRAMS else ""
    rec["program"] = PROGRAMS.get(rec["program"], rec["program"])
    rec["submitted_at"] = datetime.now().isoformat(timespec="seconds")
    return rec, errors


def csv_safe(value):
    # Stop spreadsheet apps from treating a value as a formula.
    return "'" + value if value[:1] in ("=", "+", "-", "@", "\t", "\r") else value


def save_csv(rec):
    os.makedirs(DATA_DIR, exist_ok=True)
    with csv_lock:
        new = not os.path.exists(CSV_PATH)
        with open(CSV_PATH, "a", newline="", encoding="utf-8") as fh:
            writer = csv.DictWriter(fh, fieldnames=FIELDS)
            if new:
                writer.writeheader()
            writer.writerow({k: csv_safe(rec.get(k, "")) for k in FIELDS})


def email_configured():
    return bool(os.environ.get("NOFI_SMTP_USER") and os.environ.get("NOFI_SMTP_PASSWORD"))


def send_email(rec):
    user = os.environ["NOFI_SMTP_USER"]
    to = os.environ.get("NOFI_NOTIFY_TO") or user
    host = os.environ.get("NOFI_SMTP_HOST", "smtp.gmail.com")
    port = int(os.environ.get("NOFI_SMTP_PORT", "465"))

    msg = EmailMessage()
    msg["Subject"] = "New NOFI registration: %s — %s" % (rec["name"], rec["program"])
    msg["From"] = user
    msg["To"] = to
    msg["Reply-To"] = rec["email"]
    labels = [("Submitted", "submitted_at"), ("Name", "name"), ("Email", "email"),
              ("Phone", "phone"), ("City / Town", "city"), ("Program", "program"), ("Package", "package"),
              ("Current level", "level"), ("Format", "format"), ("Goals", "goals"),
              ("Start date", "start_date"), ("Preferred time", "schedule"), ("Referred by", "referred_by"),
              ("Notes", "notes")]
    body = "\n".join("%s: %s" % (label, rec.get(key) or "—") for label, key in labels)
    msg.set_content("A new registration came in from the NOFI website.\n\n" + body +
                    "\n\nReply to this email to answer the student directly.\n")

    with smtplib.SMTP_SSL(host, port, context=ssl.create_default_context(), timeout=20) as smtp:
        smtp.login(user, "".join(os.environ["NOFI_SMTP_PASSWORD"].split()))
        smtp.send_message(msg)



def sheet_configured():
    return bool(os.environ.get("NOFI_SHEET_WEBHOOK"))


def send_to_sheet(rec):
    """POST the record to the Google Apps Script web app (adds a Sheet row + sends emails)."""
    data = json.dumps(rec).encode("utf-8")
    req = urllib.request.Request(os.environ["NOFI_SHEET_WEBHOOK"].strip(), data=data, method="POST",
                                 headers={"Content-Type": "application/json"})
    # Apps Script answers with a redirect to the result; urllib follows it with a GET.
    with urllib.request.urlopen(req, timeout=25) as resp:
        body = resp.read().decode("utf-8", "replace")
    try:
        result = json.loads(body)
    except ValueError:
        raise RuntimeError("Unexpected reply from Google: %s" % body[:200])
    if not result.get("ok"):
        raise RuntimeError("Google script error: %s" % result.get("error"))


def on_vercel():
    return bool(os.environ.get("VERCEL"))


def handle_registration(raw_body, log=print):
    """Validate, store and/or email one registration. Returns (http_status, json_dict).

    On your computer: always saved to data/registrations.csv.
    If NOFI_SHEET_WEBHOOK is set: also sent to the Google Sheet script, which emails NOFI
    and the student. On Vercel (no lasting disk) the Sheet must succeed.
    """
    if not raw_body or len(raw_body) > MAX_BODY:
        return 400, {"ok": False, "error": "Invalid request size."}
    try:
        payload = json.loads(raw_body.decode("utf-8"))
        if not isinstance(payload, dict):
            raise ValueError
    except ValueError:
        return 400, {"ok": False, "error": "Invalid JSON."}

    if clean(payload.get("website"), 200):
        # Hidden spam-trap field: people never see it, bots fill it in. Pretend success.
        log("Spam trap triggered; registration ignored.")
        return 200, {"ok": True}

    rec, errors = validate(payload)
    if errors:
        return 422, {"ok": False, "errors": errors}

    saved = False
    if not on_vercel():
        try:
            save_csv(rec)
            saved = True
        except OSError as exc:
            log("Could not save registration: %s" % exc)

    sheet = False
    if sheet_configured():
        try:
            send_to_sheet(rec)
            sheet = True
        except Exception as exc:
            log("Google Sheet failed: %s" % exc)

    emailed = False
    if email_configured() and not sheet:
        # Gmail SMTP is a fallback; the Google script already emails NOFI and the student.
        try:
            send_email(rec)
            emailed = True
        except Exception as exc:
            log("Email failed: %s" % exc)

    if on_vercel() and not (sheet_configured() or email_configured()):
        log("Nothing configured on Vercel: set NOFI_SHEET_WEBHOOK.")
    if not (saved or sheet or emailed):
        return 503, {"ok": False, "error": "Registration is temporarily unavailable. Please call us at (226) 977-6193."}
    log("Registration received: %s (%s) csv=%s sheet=%s emailed=%s" % (rec["name"], rec["program"], saved, sheet, emailed))
    return 200, {"ok": True}
