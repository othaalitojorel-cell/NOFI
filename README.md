# NOFI website

## Run it on your computer

```bash
cd ~/Desktop/NOFI
python3 server.py
```

Then open http://localhost:8000. Press Ctrl+C in Terminal to stop it.

## Registrations

Each registration is checked by the site, then sent to a **Google Apps Script** attached to the
"NOFI Registrations" Google Sheet (owned by nofissm@gmail.com). The script:

- adds a row to the **Registrations** tab (with a Status column NOFI can update),
- emails nofissm@gmail.com the details (reply goes straight to the student),
- emails the student a confirmation in English or French, matching the site language.

**Enrolment confirmation.** When NOFI sets a student's **Status** to **Enrolled** (dropdown:
New, Contacted, Placed, Enrolled, Cancelled), the student gets a "Your enrolment is confirmed"
email in their language and nofissm@gmail.com gets a copy. Anything typed in **Class details**
(days, time, place or Zoom link) beforehand goes into the email. The send time is written in
**Enrolment email sent**, so it only goes once; clear that cell to send it again. This runs on
an edit trigger created by `setupEnrolment()` in the script.

**Stripe payment (A1).** Students register for free and pay after their placement call. When
NOFI sets **Status** to **Placed**, the student gets a "Pay now" email with the Stripe Payment Link
for their package — Essentiel, Intensif or Immersion, the same for A1, A2 and B1–B2 (column "A1 package"; email prefilled), and **Payment** shows "Link sent" (the date is in the cell note). The enrolment
email repeats the link unless Payment is **Paid**. Stripe emails NOFI about each payment; then
choose **Paid** in the Payment column. The three links go in `PAYMENT_LINKS` in
`google-apps-script/Code.gs` (no Stripe keys are stored anywhere). Packages without a link send
no payment email.

**Start dates.** Students pick a start date on the form: January 4, January 18, February 1,
February 15, March 1 or March 15, 2027. It is saved in the **Start date** column and used in
both student emails. To move a student to another group, change their Start date before
setting Enrolled. A link can preselect a date, e.g.
`RegistrationIntake.html?start=February%2015%2C%202027`. The list lives in three places:
the form (`site/nofi-register/RegistrationIntake.html`), `START_DATES` in
`api/_registration.py`, and `START_DATES` in `google-apps-script/Code.gs`.

The script is in `google-apps-script/Code.gs`; setup steps are at the top of that file.
Its Web app URL goes in the `NOFI_SHEET_WEBHOOK` setting (Vercel environment variable, and
optionally `.env` on your computer). A hidden spam-trap field quietly drops bot submissions.

On your computer, every registration is also saved to `data/registrations.csv`.
Gmail SMTP (`NOFI_SMTP_USER` / `NOFI_SMTP_PASSWORD`) is still supported as a fallback, but isn't needed.

## Live site (Vercel)

The site is deployed on Vercel from the GitHub repo — every push to `main` redeploys it.

- Pages are served from `site/` (see `vercel.json`); `/` redirects to the Home page.
- The registration form posts to `api/register.py`, a Vercel Python function.
- Vercel has no lasting disk, so the live form needs `NOFI_SHEET_WEBHOOK` set
  (Settings → Environment Variables), then a redeploy. Without it, the form asks students to call.

## Files

- `site/` — the web pages (Home, Programs & Fees, Registration) and images
- `server.py` — runs the site on your computer (Python, nothing to install)
- `api/register.py` — the registration endpoint on Vercel; `api/_registration.py` holds the shared logic
- `google-apps-script/Code.gs` — the Google Sheet + email script (paste into Apps Script)
- `vercel.json` — Vercel settings
- `code.html` — the original design export (not used by the site)
