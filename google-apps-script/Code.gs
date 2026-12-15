/**
 * Shie & Eric wedding RSVP endpoint.
 * This version writes directly to the specified spreadsheet using its ID.
 * Deploy as a Web app: Execute as Me; Who has access: Anyone.
 */
const SPREADSHEET_ID = '10oC4nb0VW-igQYVsy74PpMcnxRMnIfkIQls__dtvdoY';
const SHEET_NAME = 'RSVP Responses';
const HEADERS = ['Timestamp', 'Guest name', 'Attendance', 'Note'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);
    const name = String(data.name || '').trim().slice(0, 120);
    const attendance = String(data.attendance || '').trim();
    const note = String(data.note || '').trim().slice(0, 1000);
    if (!name || !['Joyfully accepts', 'Regretfully declines'].includes(attendance)) {
      return json_({ ok: false, error: 'Invalid RSVP fields.' });
    }

    lock.waitLock(15000);
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
      sheet.setFrozenRows(1);
    } else if (sheet.getLastRow() === 0) {
      sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([new Date(), safeCell_(name), attendance, safeCell_(note)]);
    return json_({ ok: true, saved: true });
  } catch (err) {
    console.error(err && err.stack ? err.stack : err);
    return json_({ ok: false, error: 'Unable to save RSVP. Check spreadsheet access and deployment permissions.' });
  } finally {
    try { if (lock.hasLock()) lock.releaseLock(); } catch (_) {}
  }
}

function doGet() {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    return json_({ service: 'Shie & Eric RSVP', status: 'ready', spreadsheet: ss.getName(), responseSheet: SHEET_NAME });
  } catch (err) {
    return json_({ service: 'Shie & Eric RSVP', status: 'error', error: 'Cannot open configured spreadsheet. Check its ID and permissions.' });
  }
}

function safeCell_(value) {
  const text = String(value == null ? '' : value);
  return /^[=+@\-]/.test(text) ? "'" + text : text;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
