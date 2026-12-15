/**
 * Shie & Eric RSVP endpoint.
 * 1. Create a Google Sheet and open Extensions > Apps Script.
 * 2. Paste this file into Code.gs and save.
 * 3. Deploy > New deployment > Web app.
 * 4. Execute as: Me. Access: Anyone. Copy the deployment URL into RSVP_ENDPOINT in index.html.
 */
const SHEET_NAME = 'RSVP Responses';
function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const name = String(data.name || '').trim().slice(0, 120);
    const attendance = String(data.attendance || '').trim();
    const note = String(data.note || '').trim().slice(0, 1000);
    if (!name || !['Joyfully accepts', 'Regretfully declines'].includes(attendance)) {
      return json_({ ok: false, error: 'Invalid RSVP fields.' });
    }
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow(['Timestamp', 'Guest name', 'Attendance', 'Note']);
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([new Date(), name, attendance, note]);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: 'Unable to save RSVP.' });
  }
}
function doGet() {
  return json_({ service: 'Shie & Eric RSVP', status: 'ready' });
}
function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
