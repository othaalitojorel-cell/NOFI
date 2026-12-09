# NOFI website

## Run it on your computer

```bash
cd ~/Desktop/NOFI
python3 server.py
```

Then open http://localhost:8000. Press Ctrl+C in Terminal to stop it.

## Registrations

- Every registration is saved to `data/registrations.csv` (opens in Excel / Numbers / Google Sheets).
- To also get an **email** for each one, copy `.env.example` to `.env` and put a Gmail
  App password in it (instructions inside the file), then restart the server.
  The server prints "Email notifications ON" when it's set up.
- Replying to the notification email replies straight to the student.

## Live site (Vercel)

The site is deployed on Vercel from the GitHub repo — every push to `main` redeploys it.

- Pages are served from `site/` (see `vercel.json`); `/` redirects to the Home page.
- The registration form posts to `api/register.py`, a Vercel Python function.
- Vercel has no lasting disk, so on the live site **registrations arrive by email only**.
  In Vercel → Project → Settings → Environment Variables, add:
  - `NOFI_SMTP_USER` — the Gmail address that sends the email
  - `NOFI_SMTP_PASSWORD` — a Gmail App password (see `.env.example`)
  - `NOFI_NOTIFY_TO` — where registrations go (optional)

  then redeploy. Until these are set, the live form shows an error asking students to call.

## Files

- `site/` — the web pages (Home, Programs & Fees, Registration) and images
- `server.py` — runs the site on your computer (Python, nothing to install)
- `api/register.py` — the registration endpoint on Vercel; `api/_registration.py` holds the shared logic
- `vercel.json` — Vercel settings
- `code.html` — the original design export (not used by the site)
