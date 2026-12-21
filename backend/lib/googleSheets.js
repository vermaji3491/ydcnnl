const HEADERS = [
  "Submitted at (UTC)",
  "Form",
  "Record ID",
  "Submitted fields (JSON)",
  "Uploaded file summary",
];

const FORM_FIELDS = {
  admissions: [
    "studentName",
    "fatherName",
    "motherName",
    "dob",
    "gender",
    "category",
    "mobile",
    "email",
    "state",
    "city",
    "address",
    "course",
    "academicYear",
    "lastQualification",
    "passingYear",
    "declaration",
  ],
  contact: ["name", "email", "phone", "subject", "message"],
  recruitments: [
    "name",
    "email",
    "phone",
    "dob",
    "gender",
    "position",
    "department",
    "qualification",
    "specialization",
    "experience",
    "organization",
    "address",
    "coverLetter",
    "declaration",
  ],
};

const FORM_LABELS = {
  admissions: "Admission",
  contact: "Contact",
  recruitments: "Recruitment",
};

const GOOGLE_API_TIMEOUT_MS = 15000;
const initializedSheets = new Map();

function getConfig(env) {
  const spreadsheetId = env.GOOGLE_SHEETS_SPREADSHEET_ID?.trim();
  const serviceAccountJson = env.GOOGLE_SHEETS_SERVICE_ACCOUNT_JSON;

  if (!spreadsheetId || !serviceAccountJson) {
    return null;
  }

  let credentials;
  try {
    credentials = JSON.parse(serviceAccountJson);
  } catch {
    throw new Error("GOOGLE_SHEETS_SERVICE_ACCOUNT_JSON must contain valid JSON.");
  }

  if (!credentials.client_email || !credentials.private_key) {
    throw new Error("Google Sheets service account JSON is missing required credentials.");
  }

  const tab = env.GOOGLE_SHEETS_TAB?.trim() || "Form submissions";
  if (!tab || /[:\\/?*[\]\u0000-\u001f]/.test(tab)) {
    throw new Error("GOOGLE_SHEETS_TAB contains characters that Google Sheets does not allow.");
  }

  return { spreadsheetId, credentials, tab };
}

function quoteTabName(tab) {
  return `'${tab.replace(/'/g, "''")}'`;
}

function toSheetRow(formType, submission) {
  const fields = FORM_FIELDS[formType];
  if (!fields) {
    throw new Error(`Unsupported form type: ${formType}`);
  }

  const submittedFields = Object.fromEntries(
    fields.map((field) => [field, submission[field] ?? ""])
  );

  let attachmentSummary = "None";
  if (formType === "admissions" && submission.document) {
    attachmentSummary = "1 document stored separately";
  } else if (formType === "recruitments") {
    const documentCount = Array.isArray(submission.documents)
      ? submission.documents.length
      : 0;
    attachmentSummary = submission.resume
      ? `Resume stored separately; ${documentCount} additional document(s)`
      : `${documentCount} additional document(s)`;
  }

  return [
    String(submission.created_at || submission.createdAt || new Date().toISOString()),
    FORM_LABELS[formType],
    String(submission.id || submission._id || ""),
    JSON.stringify(submittedFields),
    attachmentSummary,
  ];
}

function createSheetsClient(credentials) {
  const { google } = require("googleapis");
  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  return google.sheets({ version: "v4", auth });
}

async function listTabNames(sheets, spreadsheetId) {
  const { data } = await sheets.spreadsheets.get({
    spreadsheetId,
    fields: "sheets.properties.title",
    timeout: GOOGLE_API_TIMEOUT_MS,
  });
  return (data.sheets || []).map((sheet) => sheet.properties.title);
}

async function initializeTab(sheets, { spreadsheetId, tab }) {
  let tabNames = await listTabNames(sheets, spreadsheetId);
  if (!tabNames.includes(tab)) {
    try {
      await sheets.spreadsheets.batchUpdate({
        spreadsheetId,
        timeout: GOOGLE_API_TIMEOUT_MS,
        requestBody: {
          requests: [{ addSheet: { properties: { title: tab } } }],
        },
      });
    } catch (error) {
      tabNames = await listTabNames(sheets, spreadsheetId);
      if (!tabNames.includes(tab)) {
        throw error;
      }
    }
  }

  const headerRange = `${quoteTabName(tab)}!A1:E1`;
  const { data } = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: headerRange,
    timeout: GOOGLE_API_TIMEOUT_MS,
  });
  const currentHeaders = data.values?.[0] || [];

  if (currentHeaders.every((header) => !String(header).trim())) {
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: headerRange,
      valueInputOption: "RAW",
      timeout: GOOGLE_API_TIMEOUT_MS,
      requestBody: { values: [HEADERS] },
    });
    return;
  }

  if (HEADERS.some((header, index) => currentHeaders[index] !== header)) {
    throw new Error(
      `The "${tab}" sheet tab already has different headers. Use an empty tab or the expected header row.`
    );
  }
}

async function ensureTab(sheets, config) {
  const key = `${config.spreadsheetId}\u0000${config.tab}`;
  let initialization = initializedSheets.get(key);

  if (!initialization) {
    initialization = initializeTab(sheets, config);
    initializedSheets.set(key, initialization);
  }

  try {
    await initialization;
  } catch (error) {
    initializedSheets.delete(key);
    throw error;
  }
}

async function appendSubmissionToSheet(formType, submission, options = {}) {
  const env = options.env || process.env;
  const config = getConfig(env);

  if (!config) {
    return {
      status: "not_configured",
      message: "Google Sheets integration is not configured.",
    };
  }

  const sheets = options.client || createSheetsClient(config.credentials);
  await ensureTab(sheets, config);

  await sheets.spreadsheets.values.append({
    spreadsheetId: config.spreadsheetId,
    range: `${quoteTabName(config.tab)}!A:E`,
    valueInputOption: "RAW",
    insertDataOption: "INSERT_ROWS",
    timeout: GOOGLE_API_TIMEOUT_MS,
    requestBody: { values: [toSheetRow(formType, submission)] },
  });

  return { status: "synced" };
}

module.exports = {
  HEADERS,
  appendSubmissionToSheet,
  toSheetRow,
};
