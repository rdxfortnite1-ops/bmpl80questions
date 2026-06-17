const ADMIN_USER = "admin-26345a6b";
const ADMIN_PASS = "qQhuqqlzkZAqBOHo";
const SHEET_NAME = "Results";

const HEADERS = [
  "ID",
  "Name",
  "Completed At",
  "Dominant Style",
  "Action Score",
  "Process Score",
  "People Score",
  "Idea Score",
  "Total Score",
  "Answers JSON"
];

function doGet(event) {
  const action = event.parameter.action || "";

  if (action === "results") {
    return handleResults(event);
  }

  return jsonResponse({ ok: true, message: "Biozenises Competency API is running." });
}

function doPost(event) {
  const body = JSON.parse(event.postData.contents || "{}");

  if (body.action === "submit") {
    return handleSubmit(body);
  }

  if (body.action === "results") {
    return handleResults({ parameter: body });
  }

  return jsonResponse({ ok: false, error: "Unknown action." });
}

function handleSubmit(body) {
  const result = body.result || {};

  if (!result.name || !result.completedAt || !result.dominantStyle) {
    return jsonResponse({ ok: false, error: "Missing required result fields." });
  }

  const sheet = getResultsSheet();
  sheet.appendRow([
    sanitize(result.id),
    sanitize(result.name),
    sanitize(result.completedAt),
    sanitize(result.dominantStyle),
    Number(result.action || 0),
    Number(result.process || 0),
    Number(result.people || 0),
    Number(result.idea || 0),
    Number(result.total || 0),
    JSON.stringify(result.answers || [])
  ]);

  return jsonResponse({ ok: true });
}

function handleResults(event) {
  const user = event.parameter.user || "";
  const pass = event.parameter.pass || "";

  if (user !== ADMIN_USER || pass !== ADMIN_PASS) {
    return jsonResponse({ ok: false, error: "Invalid admin credentials." }, event.parameter.callback);
  }

  const sheet = getResultsSheet();
  const rows = sheet.getDataRange().getValues().slice(1).reverse();
  const results = rows.map((row) => ({
    id: row[0],
    name: row[1],
    completedAt: row[2],
    dominantStyle: row[3],
    action: Number(row[4] || 0),
    process: Number(row[5] || 0),
    people: Number(row[6] || 0),
    idea: Number(row[7] || 0),
    total: Number(row[8] || 0),
    answers: parseAnswers(row[9])
  }));

  return jsonResponse({ ok: true, results }, event.parameter.callback);
}

function getResultsSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
  }

  return sheet;
}

function parseAnswers(value) {
  try {
    return JSON.parse(value || "[]");
  } catch (error) {
    return [];
  }
}

function sanitize(value) {
  return String(value || "").replace(/^[=+\-@]/, "'$&");
}

function jsonResponse(payload, callback) {
  if (callback) {
    const safeCallback = String(callback).replace(/[^\w.$]/g, "");
    return ContentService.createTextOutput(`${safeCallback}(${JSON.stringify(payload)});`).setMimeType(
      ContentService.MimeType.JAVASCRIPT
    );
  }

  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}
