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

## Practice exams

`site/nofi-exams/ExamCenter.html` is the NOFI exam centre (linked as **Practice exams** in the menu
and from the Home page). Students can take:

- **DELF A1** and **DELF A2** mock exams (scored out of 100; pass = 50, with at least 5/25 per skill),
- **TCF Canada** and **TEF Canada** practice tests (shown as a percentage, not an official NCLC result),
- **NOFI A1** and **NOFI A2**: three unit assignments and a final exam each (pass mark 60%).

Every test has the four skills — listening, reading, writing, speaking — and every section has a
countdown timer that keeps running if the student leaves, and hands the answers in at zero.
Listening and reading are marked automatically; listening recordings are read aloud by the browser's
French voice. For writing and speaking, students compare with a model answer and score themselves
with the rubric (speaking can be recorded with the microphone and played back).
Answers and scores stay in the student's browser — nothing is sent to NOFI.

- `site/nofi-exams/content/` — the exam content: `delf.js`, `canada.js` (TCF/TEF), `nofi.js`;
  `common.js` explains the format and holds the rubrics. To add a test, copy one and change it.
- `site/nofi-exams/exam-app.js` — the timer, scoring and screens. `NOFI_PASS` sets the NOFI pass mark.
- French for the interface is in `site/assets/i18n.js` (the exam texts themselves are already in French).
- The answer keys are in the page's code, so this is for practice, not for graded exams.

### Book exams (DELF A1 to B2, junior/scolaire and tout public)

`site/nofi-exams/content/book.js` adds the material from the DELF A1 junior/scolaire book: its four
mock exams, its web mock exams 1 and 2, and its practice activities. These use the book's own pages
and recordings, stored in `site/nofi-exams/book/` (pages rendered from the PDFs as JPG; audio
converted to mono AAC, 48 kbps):

- `book/junior/epreuve-1…4/` — exam pages, and the whole listening paper on one track (98–101).
- `book/junior/activites-co|ce|pe|po/` — activity pages; listening tracks 15–24 (Part A),
  37–42 (B), 56–62 (C), 93–95 (E). Also `transcriptions/`, `lexique/`, `grille-po/`.
- `book/web/epreuve-1|2/` — web exam pages, one track per listening exercise (1–5 and 6–10);
  `corriges/` and `transcriptions/`.
- `book/junior-a2/epreuve-1…4/` — DELF A2 junior/scolaire: tracks 95–98 and 99–102 (one per
  exercise) for exams 1–2, one whole-paper track for exams 3 (103) and 4 (104).
- `book/junior-b1/epreuve-1…4/` — DELF B1 junior/scolaire: tracks 44–55, three per exam.
  Both levels also have `transcriptions/`, `lexique/` and `grille-po/`.
- `book/junior-b2/epreuve-1…4/` — DELF B2 junior/scolaire: tracks 50–55 (one per exercise) for
  exams 1–2, one whole-paper track for exams 3 (56) and 4 (57); `transcriptions/`, `grille-po/`.
- `book/tp-a1/epreuve-1…4/` — DELF A1 tout public: tracks 64–83, five per exam (one per exercise);
  `transcriptions/`, `corriges/` (the book's answer key) and `examinateur/` (role-play prices and money).
- `book/tp-a2/epreuve-1…4/` — DELF A2 tout public: tracks 47–90, eleven per exam (exercise 1: one per
  document; exercise 2: one per pair of questions; exercises 3 and 4: one each); `transcriptions/`, `corriges/`.
- `book/tp-b1/epreuve-1…4/` — DELF B1 tout public: tracks 37–48, three per exam (one per exercise);
  `transcriptions/`, `corriges/`.
- `book/tp-b2/epreuve-1…4/` — DELF B2 tout public: tracks 50–61, three per exam (one per exercise);
  `transcriptions/`, `corriges/`.

The web pack and the tout public books have an answer key, so those exams are marked automatically. For the junior
exams (A1 to B2) the student checks each exercise against the transcript and enters the points.
This is a publisher's copyrighted material: check NOFI's licence before putting it on the public site.

## Live site (Vercel)

The site is deployed on Vercel from the GitHub repo — every push to `main` redeploys it.

- Pages are served from `site/` (see `vercel.json`); `/` redirects to the Home page.
- The registration form posts to `api/register.py`, a Vercel Python function.
  `vercel.json` keeps `site/` out of that function (`excludeFiles`): with the exam recordings in it,
  it goes over Vercel's size limit and the deploy fails.
- Vercel has no lasting disk, so the live form needs `NOFI_SHEET_WEBHOOK` set
  (Settings → Environment Variables), then a redeploy. Without it, the form asks students to call.

## Files

- `site/` — the web pages (Home, Programs & Fees, Registration, Practice exams) and images
- `server.py` — runs the site on your computer (Python, nothing to install)
- `api/register.py` — the registration endpoint on Vercel; `api/_registration.py` holds the shared logic
- `google-apps-script/Code.gs` — the Google Sheet + email script (paste into Apps Script)
- `vercel.json` — Vercel settings
- `code.html` — the original design export (not used by the site)
