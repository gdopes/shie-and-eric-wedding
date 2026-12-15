/**
 * Shie & Eric RSVP endpoint.
 * Deploy as a Google Apps Script Web app:
 * Execute as: Me | Who has access: Anyone
 */
const SHEET_NAME = 'RSVP Responses';

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const name = safeCell_(String(data.name || '').trim().slice(0, 120));
    const attendance = String(data.attendance || '').trim();
    const note = safeCell_(String(data.note || '').trim().slice(0, 1000));

    if (!name || !['Joyfully accepts', 'Regretfully declines'].includes(attendance)) {
      return json_({ ok: false, error: 'Invalid RSVP fields.' });
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      let sheet = ss.getSheetByName(SHEET_NAME);
      if (!sheet) {
        sheet = ss.insertSheet(SHEET_NAME);
        sheet.appendRow(['Timestamp', 'Guest name', 'Attendance', 'Note']);
        sheet.setFrozenRows(1);
      }
      sheet.appendRow([new Date(), name, attendance, note]);
    } finally {
      lock.releaseLock();
    }
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'Unable to save RSVP.' });
  }
}

function doGet() {
  return json_({ service: 'Shie & Eric RSVP', status: 'ready' });
}

// Prevent guest-provided text from being interpreted as a spreadsheet formula.
function safeCell_(value) {
  return /^[=+@-]/.test(value) ? "'" + value : value;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
