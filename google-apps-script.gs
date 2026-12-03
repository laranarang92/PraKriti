// Paste this entire script into:
// Google Sheet -> Extensions -> Apps Script -> Deploy -> New deployment -> Web app
// Set "Execute as: Me" and "Who has access: Anyone", then paste the /exec URL
// into `rsvp.sheetWebhookUrl` inside src/config.js.

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Timestamp", "Name", "Response", "Guests", "Message"]);
  }

  var p = e.parameter || {};
  sheet.appendRow([
    new Date(),
    p.guest || "",
    p.reply || "",
    p.count || "1",
    p.note || "",
  ]);

  return ContentService.createTextOutput(
    JSON.stringify({ status: "ok" })
  ).setMimeType(ContentService.MimeType.JSON);
}
