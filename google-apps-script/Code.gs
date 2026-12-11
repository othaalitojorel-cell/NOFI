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
 */

var NOFI_EMAIL = 'nofissm@gmail.com';
var NOFI_PHONE = '(226) 977-6193';
var START_DATE = { en: 'January 4, 2027', fr: '4 janvier 2027' };
var SHEET_NAME = 'Registrations';
// The "NOFI Registrations" spreadsheet (from its URL). Leave '' if this script is opened from the Sheet itself.
var SHEET_ID = '1jRTr4s-0AQv8BxsoY8gDzbfi2YK1cfhf1i60oxteciM';

var COLUMNS = [
  ['received', 'Received'], ['name', 'Name'], ['email', 'Email'], ['phone', 'Phone'],
  ['city', 'City / Town'], ['program', 'Program'], ['package', 'A1 package'],
  ['level', 'Current level'], ['format', 'Format'], ['goals', 'Goals'],
  ['schedule', 'Preferred time'], ['referred_by', 'Referred by'], ['notes', 'Notes'],
  ['lang', 'Language'], ['status', 'Status']
];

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
    sheet.appendRow(COLUMNS.map(function (c) { return cell_(rec[c[0]]); }));
    lock.releaseLock();

    notifyNofi_(rec);
    try { confirmStudent_(rec); } catch (err) { console.error('Confirmation email failed: ' + err); }
    return reply_({ ok: true });
  } catch (err) {
    console.error(err);
    return reply_({ ok: false, error: String(err) });
  }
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
  var lines = COLUMNS.filter(function (c) { return c[0] !== 'status'; }).map(function (c) {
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
      '3. Les cours commencent le ' + START_DATE.fr + '.\n\n' +
      'Des questions ? Répondez simplement à ce courriel ou appelez-nous au ' + NOFI_PHONE + '.\n\n' +
      'À bientôt,\nL’équipe NOFI'
    : 'Hi ' + first + ',\n\n' +
      'Thank you for registering with the Northern Ontario French Institute (NOFI).\n\n' +
      'Program: ' + program + '\nFormat: ' + rec.format + '\n\n' +
      'What happens next:\n' +
      '1. A NOFI instructor will contact you within two business days.\n' +
      '2. A short 20-minute placement call to confirm your level, schedule and fees.\n' +
      '3. Classes begin ' + START_DATE.en + '.\n\n' +
      'Questions? Just reply to this email or call us at ' + NOFI_PHONE + '.\n\n' +
      'À bientôt,\nThe NOFI team';
  MailApp.sendEmail({ to: rec.email, replyTo: NOFI_EMAIL, name: 'NOFI', subject: subject, body: body });
}

function reply_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
