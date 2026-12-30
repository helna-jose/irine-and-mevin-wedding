/**
 * Google Apps Script receiver for Irine & Mevin's Wedding Wishes.
 *
 * Paste this entire file into your Google Sheet via:
 *   Extensions -> Apps Script
 * Then deploy as a Web app:
 *   Execute as: Me
 *   Who has access: Anyone
 * Copy the generated ".../exec" URL and paste it into:
 *   src/config/weddingConfig.ts -> wishes.googleSheetScriptUrl
 */
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    var data = JSON.parse(raw);

    var name = String(data.name || '').trim();
    var message = String(data.message || '').trim();

    if (!name || !message) {
      return ContentService
        .createTextOutput(JSON.stringify({ ok: false, error: 'Name and wish are required.' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    sheet.appendRow([new Date(), name, message]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
