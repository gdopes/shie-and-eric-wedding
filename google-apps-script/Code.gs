/** Shie & Eric RSVP endpoint. Deploy as Web App: Execute as Me; access Anyone. */
const SPREADSHEET_ID = '10oC4nb0VW-igQYVsy74PpMcnxRMnIfkIQls__dtvdoY';
const SHEET_NAME = 'RSVP Responses';
const HEADERS = ['Timestamp', 'Guest name', 'Attendance', 'Note'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  let token = '';
  try {
    const p = (e && e.parameter) ? e.parameter : {};
    token = String(p.token || '').slice(0, 120);
    const name = String(p.name || '').trim().slice(0, 120);
    const attendance = String(p.attendance || '').trim();
    const note = String(p.note || '').trim().slice(0, 1000);
    if (!name || !['Joyfully accepts', 'Regretfully declines'].includes(attendance)) {
      return resultPage_(token, false, 'Please check your name and attendance selection.', p.origin);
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
    SpreadsheetApp.flush();
    return resultPage_(token, true, '', p.origin);
  } catch (err) {
    console.error(err && err.stack ? err.stack : err);
    return resultPage_(token, false, 'We could not save your reply. Please try again or contact the couple.', (e && e.parameter && e.parameter.origin));
  } finally {
    try { if (lock.hasLock()) lock.releaseLock(); } catch (_) {}
  }
}

function doGet() {
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    return ContentService.createTextOutput(JSON.stringify({service:'Shie & Eric RSVP',status:'ready',spreadsheet:ss.getName(),responseSheet:SHEET_NAME})).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({service:'Shie & Eric RSVP',status:'error',error:'Cannot open configured spreadsheet. Check its ID and permissions.'})).setMimeType(ContentService.MimeType.JSON);
  }
}

function resultPage_(token, ok, message, origin) {
  // Only send confirmation to HTTPS GitHub Pages origins.
  const targetOrigin = String(origin || '');
  if (!/^https:\/\/[a-z0-9-]+\.github\.io$/i.test(targetOrigin)) {
    throw new Error('Invalid website origin for RSVP confirmation.');
  }
  const payload = JSON.stringify({type:'wedding-rsvp-result', token:String(token || ''), ok:!!ok, message:String(message || '')}).replace(/</g, '\\u003c');
  const html = '<!doctype html><html><head><meta charset="utf-8"></head><body><script>window.top.postMessage(' + payload + ', ' + JSON.stringify(targetOrigin) + ');</script></body></html>';
  return HtmlService.createHtmlOutput(html).setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function safeCell_(value) {
  const text = String(value == null ? '' : value);
  return /^[=+@\-]/.test(text) ? "'" + text : text;
}
