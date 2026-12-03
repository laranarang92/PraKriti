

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
