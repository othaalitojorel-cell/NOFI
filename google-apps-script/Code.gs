/**
 * NOFI registrations — Google Sheet + emails.
 *
 * Setup (signed in as nofissm@gmail.com):
 *  1. Create a Google Sheet named "NOFI Registrations".
 *  2. Extensions → Apps Script. Delete what's there, paste this whole file, click Save.
 *  3. Deploy → New deployment → type "Web app".
 *       Execute as: Me (nofissm@gmail.com)     Who has access: Anyone
 *     Click Deploy, allow the permissions, and copy the Web app URL (ends in /exec).
 *  4. Put that URL in Vercel as NOFI_SHEET_WEBHOOK.
 *
 * The website (api/register.py) checks every registration first, then sends it here.
 * This script adds a row to the "Registrations" tab, emails NOFI, and emails the student
 * a confirmation in the language they used on the site.
 *
 * Enrolment confirmation (run setupEnrolment() once from the editor, and allow the permissions):
 *  - The Status column gets a dropdown: New, Contacted, Placed, Enrolled, Cancelled.
 *  - When someone at NOFI sets a student's Status to "Enrolled", the student gets an
 *    enrolment confirmation (English or French) and NOFI gets a copy, once per student.
 *  - Optional: type the class days, time, place or link in "Class details" before choosing
 *    Enrolled, and it goes in the email. The date the email went out is written in
 *    "Enrolment email sent"; clear that cell to send it again.
 *
 * Stripe payment (A1 packages): paste NOFI's three Stripe Payment Links into PAYMENT_LINKS below.
 *  - When a student's Status becomes "Placed", they get an email with a "Pay now" link for their
 *    A1 package (their email is filled in on the Stripe page). "Payment" says "Link sent" (date in the cell note).
 *  - The enrolment email repeats the link unless "Payment" says Paid.
 *  - Stripe emails NOFI about each payment; then choose "Paid" in the Payment column.
 *  - To change a student's package, edit "A1 package" before choosing Placed.
 */

var NOFI_EMAIL = 'nofissm@gmail.com';
var NOFI_PHONE = '(226) 977-6193';
// Start dates students can pick on the form (English value → French).
var START_DATES = {
  'January 4, 2027': '4 janvier 2027', 'January 18, 2027': '18 janvier 2027',
  'February 1, 2027': '1er février 2027', 'February 15, 2027': '15 février 2027',
  'March 1, 2027': '1er mars 2027', 'March 15, 2027': '15 mars 2027'
};
var FIRST_START = 'January 4, 2027';
/** The student's start date in their language (the Sheet keeps the English value). */
function startDate_(value, fr) {
  // Sheets turns "February 15, 2027" into a date, so read it back as text.
  var v = value instanceof Date ? Utilities.formatDate(value, Session.getScriptTimeZone(), 'MMMM d, yyyy')
    : String(value || '').trim() || FIRST_START;
  return fr ? (START_DATES[v] || v) : v;
}
var SHEET_NAME = 'Registrations';
// The "NOFI Registrations" spreadsheet (from its URL). Leave '' if this script is opened from the Sheet itself.
var SHEET_ID = '1jRTr4s-0AQv8BxsoY8gDzbfi2YK1cfhf1i60oxteciM';

var COLUMNS = [
  ['received', 'Received'], ['name', 'Name'], ['email', 'Email'], ['phone', 'Phone'],
  ['city', 'City / Town'], ['program', 'Program'], ['package', 'A1 package'],
  ['level', 'Current level'], ['format', 'Format'], ['goals', 'Goals'],
  ['schedule', 'Preferred time'], ['referred_by', 'Referred by'], ['notes', 'Notes'],
  ['lang', 'Language'], ['status', 'Status'],
  ['class_details', 'Class details'], ['enrol_sent', 'Enrolment email sent'],
  ['start_date', 'Start date'], ['payment', 'Payment']
];

var STATUSES = ['New', 'Contacted', 'Placed', 'Enrolled', 'Cancelled'];

// Stripe Payment Links (Stripe Dashboard → Payment Links), one per A1 package. A package with
// no link ('') sends no payment email. These are TEST-mode links (buy.stripe.com/test_…):
// replace them with the live links before taking real payments.
var PAYMENT_LINKS = {
  'Essentiel ($300)': 'https://buy.stripe.com/test_3cI7sLfmf7Bf2oa3df4wM00',
  'Intensif ($400)': 'https://buy.stripe.com/test_dRm6oH3Dx7Bfd2O6pr4wM01',
  'Immersion ($600)': 'https://buy.stripe.com/test_4gM00jde77Bf6EqeVX4wM02'
};
var PAYMENT_STATES = ['Link sent', 'Paid', 'Refunded', 'Not needed'];

/** The student's personal payment link, or '' if their package has none. */
function paymentLink_(r) {
  var link = PAYMENT_LINKS[String(r['A1 package'] || '').trim()];
  if (!link) return '';
  return link + (link.indexOf('?') === -1 ? '?' : '&') + 'prefilled_email=' + encodeURIComponent(r['Email']);
}

function isPaid_(r) {
  return /^(paid|not needed)/i.test(String(r['Payment'] || '').trim());
}

// Same as email-signature/nofi-signature.html — added to every email a student receives.
var SIGNATURE_HTML = '<table cellpadding="0" cellspacing="0" border="0" role="presentation" style="border-collapse:collapse;font-family:Arial,Helvetica,sans-serif;color:#1b1b21;"><tr><td valign="middle" style="padding:0 18px 0 0;border-right:2px solid #BB0027;"><a href="https://www.nofissm.ca" style="text-decoration:none;"><img src="https://www.nofissm.ca/assets/nofi-logo.png" width="140" height="57" alt="NOFI — Northern Ontario French Institute" style="display:block;border:0;width:140px;height:57px;"></a></td><td valign="middle" style="padding:0 0 0 18px;"><div style="font-family:Georgia,\'Times New Roman\',serif;font-size:17px;line-height:22px;font-weight:bold;color:#001256;margin:0;">L\'équipe NOFI · The NOFI Team</div><div style="font-size:12px;line-height:18px;color:#46464f;margin:0 0 8px;">Institut français du Nord de l\'Ontario · Northern Ontario French Institute</div><div style="font-size:13px;line-height:20px;margin:0;"><span style="color:#BB0027;font-weight:bold;">T</span>&nbsp;<a href="tel:+12269776193" style="color:#1b1b21;text-decoration:none;">(226) 977-6193</a> &nbsp;&nbsp;<span style="color:#BB0027;font-weight:bold;">E</span>&nbsp;<a href="mailto:nofissm@gmail.com" style="color:#1b1b21;text-decoration:none;">nofissm@gmail.com</a></div><div style="font-size:13px;line-height:20px;margin:0;"><span style="color:#BB0027;font-weight:bold;">W</span>&nbsp;<a href="https://www.nofissm.ca" style="color:#001256;text-decoration:underline;">nofissm.ca</a></div><div style="font-size:12px;line-height:18px;color:#001256;margin:8px 0 0;"><strong>Session d\'hiver · Winter Cohort — dès le 4 janvier / from January 4, 2027.</strong> <a href="https://www.nofissm.ca/nofi-register/RegistrationIntake.html" style="color:#BB0027;font-weight:bold;text-decoration:underline;">Inscription · Register</a></div><div style="font-family:Georgia,\'Times New Roman\',serif;font-style:italic;font-size:12px;line-height:18px;color:#46464f;margin:4px 0 0;">La langue, la culture, l\'avenir.</div></td></tr></table>';
var SIGNATURE_TEXT = '\n--\nL’équipe NOFI · The NOFI Team\nInstitut français du Nord de l’Ontario · Northern Ontario French Institute\n' +
  'T (226) 977-6193  E nofissm@gmail.com  W nofissm.ca\n' +
  'Session d’hiver · Winter Cohort — dès le 4 janvier / from January 4, 2027\nInscription · Register: https://www.nofissm.ca/nofi-register/RegistrationIntake.html';

/** Send an email to a student: the message as plain text and as HTML, followed by the NOFI signature. */
function sendToStudent_(to, subject, text) {
  var safe = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br>')
    .replace(/https:\/\/[^\s<]+/g, function (url) {
      if (url.indexOf('https://buy.stripe.com/') === 0) {   // payment link → a button
        return '<a href="' + url + '" style="display:inline-block;margin:6px 0;padding:12px 28px;border-radius:999px;' +
          'background:#b3202a;color:#ffffff;font-weight:bold;text-decoration:none;">Payer · Pay now</a>';
      }
      return '<a href="' + url + '" style="color:#001256;font-weight:bold;">' + url + '</a>';
    });
  MailApp.sendEmail({
    to: to,
    replyTo: NOFI_EMAIL,
    name: 'NOFI',
    subject: subject,
    body: text + '\n' + SIGNATURE_TEXT,
    htmlBody: '<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:21px;color:#1b1b21;">' +
      safe + '</div><br><div style="color:#888;">--</div>' + SIGNATURE_HTML
  });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var rec = JSON.parse(e.postData.contents);
    if (!rec || !rec.name || !rec.email) return reply_({ ok: false, error: 'missing fields' });
    rec.lang = rec.lang === 'fr' ? 'fr' : 'en';
    rec.received = new Date();
    rec.status = 'New';

    lock.waitLock(20000);
    var sheet = getSheet_();
    var headers = headers_(sheet);
    var byHeader = {};
    COLUMNS.forEach(function (c) { byHeader[c[1]] = rec[c[0]]; });
    sheet.appendRow(headers.map(function (h) { return cell_(byHeader[h]); }));
    lock.releaseLock();

    notifyNofi_(rec);
    try { confirmStudent_(rec); } catch (err) { console.error('Confirmation email failed: ' + err); }
    return reply_({ ok: true });
  } catch (err) {
    console.error(err);
    return reply_({ ok: false, error: String(err) });
  }
}

/** Header row; adds any column from COLUMNS that the Sheet doesn't have yet, at the end. */
function headers_(sheet) {
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  COLUMNS.forEach(function (c) {
    if (headers.indexOf(c[1]) === -1) {
      headers.push(c[1]);
      sheet.getRange(1, headers.length).setValue(c[1])
        .setFontWeight('bold').setBackground('#001256').setFontColor('#ffffff');
    }
  });
  return headers;
}

/** Visiting the URL in a browser just shows that the script is running. */
function doGet() {
  return reply_({ ok: true, service: 'NOFI registrations' });
}

function getSheet_() {
  var ss = SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME, 0);
    sheet.appendRow(COLUMNS.map(function (c) { return c[1]; }));
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight('bold').setBackground('#001256').setFontColor('#ffffff');
    sheet.getRange('A:A').setNumberFormat('yyyy-mm-dd hh:mm');
  }
  return sheet;
}

/** Keep text as text: a value starting with = + - @ must never become a formula. */
function cell_(v) {
  if (v instanceof Date) return v;
  v = v == null ? '' : String(v);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function notifyNofi_(rec) {
  var lines = COLUMNS.filter(function (c) { return ['status', 'class_details', 'enrol_sent', 'payment'].indexOf(c[0]) === -1; }).map(function (c) {
    var v = c[0] === 'received' ? Utilities.formatDate(rec.received, Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm') : rec[c[0]];
    return c[1] + ': ' + (v || '—');
  });
  MailApp.sendEmail({
    to: NOFI_EMAIL,
    replyTo: rec.email,
    name: 'NOFI website',
    subject: 'New NOFI registration: ' + rec.name + ' — ' + rec.program,
    body: 'A new registration came in from the NOFI website.\n\n' + lines.join('\n') +
      '\n\nIt is also in the "NOFI Registrations" Google Sheet.\nReply to this email to answer the student directly.\n'
  });
}

function confirmStudent_(rec) {
  var first = String(rec.name).split(/\s+/)[0];
  var fr = rec.lang === 'fr';
  var program = rec.program + (rec.package ? ' — ' + rec.package : '');
  var subject = fr ? 'NOFI — Nous avons bien reçu votre inscription' : 'NOFI — We received your registration';
  var body = fr
    ? 'Bonjour ' + first + ',\n\n' +
      'Merci de votre inscription à l’Institut français du Nord de l’Ontario (NOFI).\n\n' +
      'Programme : ' + program + '\nFormat : ' + (rec.format === 'Online' ? 'En ligne' : 'En personne') + '\n\n' +
      'Prochaines étapes :\n' +
      '1. Un ou une enseignante de NOFI vous contactera d’ici deux jours ouvrables.\n' +
      '2. Un court appel de placement de 20 minutes pour confirmer votre niveau, votre horaire et les frais.\n' +
      '3. Votre groupe commence le ' + startDate_(rec.start_date, true) + '.\n\n' +
      'Des questions ? Répondez simplement à ce courriel ou appelez-nous au ' + NOFI_PHONE + '.\n\n' +
      'À bientôt,\nL’équipe NOFI'
    : 'Hi ' + first + ',\n\n' +
      'Thank you for registering with the Northern Ontario French Institute (NOFI).\n\n' +
      'Program: ' + program + '\nFormat: ' + rec.format + '\n\n' +
      'What happens next:\n' +
      '1. A NOFI instructor will contact you within two business days.\n' +
      '2. A short 20-minute placement call to confirm your level, schedule and fees.\n' +
      '3. Your group starts ' + startDate_(rec.start_date, false) + '.\n\n' +
      'Questions? Just reply to this email or call us at ' + NOFI_PHONE + '.\n\n' +
      'À bientôt,\nThe NOFI team';
  sendToStudent_(rec.email, subject, body);
}

/* ---------------- Enrolment confirmation ---------------- */

/** Run once from the Apps Script editor (Run ▸ setupEnrolment). Safe to run again. */
function setupEnrolment() {
  var sheet = getSheet_();
  var headers = headers_(sheet);
  var statusCol = headers.indexOf('Status') + 1;
  var rule = SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(true).build();
  sheet.getRange(2, statusCol, sheet.getMaxRows() - 1, 1).setDataValidation(rule);
  sheet.getRange(2, headers.indexOf('Enrolment email sent') + 1, sheet.getMaxRows() - 1, 1)
    .setNumberFormat('yyyy-mm-dd hh:mm');
  var payRule = SpreadsheetApp.newDataValidation().requireValueInList(PAYMENT_STATES, true).setAllowInvalid(true).build();
  sheet.getRange(2, headers.indexOf('Payment') + 1, sheet.getMaxRows() - 1, 1).setDataValidation(payRule);

  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'onSheetEdit') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('onSheetEdit').forSpreadsheet(sheet.getParent().getId()).onEdit().create();
  console.log('Enrolment confirmation is on.');
}

/** Runs whenever someone edits the Sheet; acts only when a Status cell becomes "Enrolled". */
function onSheetEdit(e) {
  var range = e && e.range;
  if (!range || range.getSheet().getName() !== SHEET_NAME) return;
  var sheet = range.getSheet();
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  var statusCol = headers.indexOf('Status') + 1;
  var sentCol = headers.indexOf('Enrolment email sent') + 1;
  var payCol = headers.indexOf('Payment') + 1;
  if (!statusCol || !sentCol) return;
  if (statusCol < range.getColumn() || statusCol > range.getLastColumn()) return;

  for (var row = Math.max(2, range.getRow()); row <= range.getLastRow(); row++) {
    var values = sheet.getRange(row, 1, 1, headers.length).getValues()[0];
    var rec = {};
    headers.forEach(function (h, i) { rec[h] = values[i]; });
    var status = String(rec['Status']).trim().toLowerCase();
    if (!rec['Email']) continue;

    if (status === 'placed' && payCol && !rec['Payment'] && paymentLink_(rec)) {
      try {
        paymentStudent_(rec);
        markLinkSent_(sheet.getRange(row, payCol));
      } catch (err) {
        console.error('Payment email failed for row ' + row + ': ' + err);
        sheet.getRange(row, payCol).setValue('');
      }
    }

    if (status !== 'enrolled' || rec['Enrolment email sent']) continue;
    try {
      enrolStudent_(rec);
      enrolNotifyNofi_(rec);
      sheet.getRange(row, sentCol).setValue(new Date());
      if (payCol && !rec['Payment'] && paymentLink_(rec)) markLinkSent_(sheet.getRange(row, payCol));
    } catch (err) {
      console.error('Enrolment email failed for row ' + row + ': ' + err);
      sheet.getRange(row, sentCol).setValue('Failed — clear this cell and set Enrolled again');
    }
  }
}

function markLinkSent_(cell) {
  cell.setValue('Link sent').setNote('Payment link emailed ' + today_());
}

function today_() {
  return Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
}

/** Sent when Status becomes "Placed": the student's package, start date and a Stripe "Pay now" link. */
function paymentStudent_(r) {
  var fr = r['Language'] === 'fr';
  var first = String(r['Name']).split(/\s+/)[0];
  var program = r['Program'] + (r['A1 package'] ? ' — ' + r['A1 package'] : '');
  var subject = fr ? 'NOFI — Votre placement et votre paiement' : 'NOFI — Your placement and payment';
  var body = fr
    ? 'Bonjour ' + first + ',\n\n' +
      'Merci pour votre appel de placement ! Voici votre groupe :\n\n' +
      'Programme : ' + program + '\nDébut des cours : ' + startDate_(r['Start date'], true) + '\n\n' +
      'Pour réserver votre place, payez en ligne par carte (paiement sécurisé par Stripe) :\n' +
      paymentLink_(r) + '\n\n' +
      'Vous recevrez un reçu par courriel. Les prix sont en dollars canadiens, sans taxes.\n\n' +
      'Des questions ? Répondez simplement à ce courriel ou appelez-nous au ' + NOFI_PHONE + '.\n\n' +
      'À bientôt,\nL’équipe NOFI'
    : 'Hi ' + first + ',\n\n' +
      'Thank you for your placement call! Here is your group:\n\n' +
      'Program: ' + program + '\nClasses begin: ' + startDate_(r['Start date'], false) + '\n\n' +
      'To hold your place, pay online by card (secure payment by Stripe):\n' +
      paymentLink_(r) + '\n\n' +
      'You will get a receipt by email. Prices are in Canadian dollars, with no taxes added.\n\n' +
      'Questions? Just reply to this email or call us at ' + NOFI_PHONE + '.\n\n' +
      'À bientôt,\nThe NOFI team';
  sendToStudent_(r['Email'], subject, body);
}

function enrolStudent_(r) {
  var fr = r['Language'] === 'fr';
  var first = String(r['Name']).split(/\s+/)[0];
  var program = r['Program'] + (r['A1 package'] ? ' — ' + r['A1 package'] : '');
  var format = fr ? (r['Format'] === 'Online' ? 'En ligne' : 'En personne') : r['Format'];
  var details = String(r['Class details'] || '').trim();
  var pay = isPaid_(r) ? '' : paymentLink_(r);
  var subject = fr ? 'NOFI — Votre inscription est confirmée' : 'NOFI — Your enrolment is confirmed';
  var body = fr
    ? 'Bonjour ' + first + ',\n\n' +
      'Bonne nouvelle : votre place est confirmée à l’Institut français du Nord de l’Ontario (NOFI) !\n\n' +
      'Programme : ' + program + '\nFormat : ' + format + '\nDébut des cours : ' + startDate_(r['Start date'], true) + '\n' +
      (details ? 'Détails du cours : ' + details + '\n' : '') + '\n' +
      (details ? '' : 'Votre enseignant ou enseignante vous enverra l’horaire et le lieu (ou le lien) avant le premier cours.\n\n') +
      (pay ? 'Si ce n’est pas déjà fait, payez en ligne par carte (paiement sécurisé par Stripe) :\n' + pay + '\n\n' : '') +
      'Des questions ? Répondez simplement à ce courriel ou appelez-nous au ' + NOFI_PHONE + '.\n\n' +
      'Au plaisir de vous voir en classe,\nL’équipe NOFI'
    : 'Hi ' + first + ',\n\n' +
      'Good news: your place at the Northern Ontario French Institute (NOFI) is confirmed!\n\n' +
      'Program: ' + program + '\nFormat: ' + format + '\nClasses begin: ' + startDate_(r['Start date'], false) + '\n' +
      (details ? 'Class details: ' + details + '\n' : '') + '\n' +
      (details ? '' : 'Your instructor will send you the schedule and location (or link) before the first class.\n\n') +
      (pay ? 'If you have not paid yet, pay online by card (secure payment by Stripe):\n' + pay + '\n\n' : '') +
      'Questions? Just reply to this email or call us at ' + NOFI_PHONE + '.\n\n' +
      'See you in class,\nThe NOFI team';
  sendToStudent_(r['Email'], subject, body);
}

function enrolNotifyNofi_(r) {
  MailApp.sendEmail({
    to: NOFI_EMAIL,
    replyTo: r['Email'],
    name: 'NOFI website',
    subject: 'Enrolment confirmed: ' + r['Name'] + ' — ' + r['Program'],
    body: r['Name'] + ' is now marked Enrolled and has been sent an enrolment confirmation (' +
      (r['Language'] === 'fr' ? 'French' : 'English') + ').\n\n' +
      'Email: ' + r['Email'] + '\nPhone: ' + (r['Phone'] || '—') + '\nProgram: ' + r['Program'] +
      (r['A1 package'] ? ' — ' + r['A1 package'] : '') + '\nFormat: ' + (r['Format'] || '—') +
      '\nStart date: ' + startDate_(r['Start date'], false) +
      '\nClass details: ' + (r['Class details'] || '—') + '\nPayment: ' + (r['Payment'] || '—') + '\n\nReply to this email to write to the student.\n'
  });
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
