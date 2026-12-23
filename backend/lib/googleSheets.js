const GOOGLE_API_TIMEOUT_MS = 15000;
const initializedSheets = new Map();
const sheetsClients = new Map();

const FORM_CONFIG = {
  admissions: {
    defaultTab: "Admissions",
    tabEnvironmentKey: "GOOGLE_SHEETS_ADMISSIONS_TAB",
    columns: [
      ["Student Name", "studentName"],
      ["Father's Name", "fatherName"],
      ["Mother's Name", "motherName"],
      ["Date of Birth", "dob"],
      ["Gender", "gender"],
      ["Category", "category"],
      ["Mobile Number", "mobile"],
      ["Email", "email"],
      ["State", "state"],
      ["City", "city"],
      ["Address", "address"],
      ["Course", "course"],
      ["Academic Year", "academicYear"],
      ["Last Qualification", "lastQualification"],
      ["Passing Year", "passingYear"],
      ["Declaration", "declaration"],
    ],
    extraHeaders: ["Uploaded Document"],
  },
  contact: {
    defaultTab: "Contact Enquiries",
    tabEnvironmentKey: "GOOGLE_SHEETS_CONTACT_TAB",
    columns: [
      ["Name", "name"],
      ["Mobile Number", "phone"],
      ["Email", "email"],
      ["Subject", "subject"],
      ["Message", "message"],
    ],
    extraHeaders: [],
  },
  recruitments: {
    defaultTab: "Recruitment Applications",
    tabEnvironmentKey: "GOOGLE_SHEETS_RECRUITMENTS_TAB",
    columns: [
      ["Applicant Name", "name"],
      ["Email", "email"],
      ["Phone Number", "phone"],
      ["Date of Birth", "dob"],
      ["Gender", "gender"],
      ["Position", "position"],
      ["Department", "department"],
      ["Qualification", "qualification"],
      ["Specialization", "specialization"],
      ["Experience", "experience"],
      ["Organization", "organization"],
      ["Address", "address"],
      ["Cover Letter", "coverLetter"],
      ["Declaration", "declaration"],
    ],
    extraHeaders: ["Resume", "Additional Documents"],
  },
};

function getHeaders(formType) {
  const form = FORM_CONFIG[formType];
  if (!form) {
    throw new Error(`Unsupported form type: ${formType}`);
  }
  return [
    "Submission ID",
    "Submission Date (UTC)",
    ...form.columns.map(([label]) => label),
    ...form.extraHeaders,
  ];
}

function getConfig(env) {
  const spreadsheetIdValue = (
    env.GOOGLE_SHEET_ID || env.GOOGLE_SHEETS_SPREADSHEET_ID || ""
  ).trim();
  const spreadsheetId =
    /docs\.google\.com\/spreadsheets\/d\/([^/?#]+)/i.exec(spreadsheetIdValue)?.[1] ||
    spreadsheetIdValue;
  const serviceAccountJson = env.GOOGLE_SHEETS_SERVICE_ACCOUNT_JSON?.trim();
  const serviceAccountEmail = env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  const privateKey = env.GOOGLE_PRIVATE_KEY;
  const hasAnyCredentials = Boolean(
    serviceAccountJson || serviceAccountEmail || privateKey
  );

  if (!spreadsheetId && !hasAnyCredentials) {
    return null;
  }
  if (!spreadsheetId) {
    throw new Error("GOOGLE_SHEET_ID must be set for Google Sheets synchronization.");
  }

  let credentials;
  if (serviceAccountEmail || privateKey) {
    if (!serviceAccountEmail || !privateKey?.trim()) {
      throw new Error(
        "GOOGLE_SERVICE_ACCOUNT_EMAIL and GOOGLE_PRIVATE_KEY must both be set."
      );
    }
    credentials = {
      client_email: serviceAccountEmail,
      private_key: privateKey.trim().replace(/\\n/g, "\n"),
    };
  } else if (serviceAccountJson) {
    try {
      credentials = JSON.parse(serviceAccountJson);
    } catch {
      throw new Error(
        "GOOGLE_SHEETS_SERVICE_ACCOUNT_JSON must contain valid JSON."
      );
    }
  } else {
    throw new Error(
      "Set GOOGLE_SERVICE_ACCOUNT_EMAIL and GOOGLE_PRIVATE_KEY, or configure GOOGLE_SHEETS_SERVICE_ACCOUNT_JSON."
    );
  }

  if (!credentials.client_email || !credentials.private_key) {
    throw new Error("Google Sheets service account credentials are incomplete.");
  }

  return { spreadsheetId, credentials };
}

function getTabName(formType, env) {
  const form = FORM_CONFIG[formType];
  if (!form) {
    throw new Error(`Unsupported form type: ${formType}`);
  }

  const tab = (env[form.tabEnvironmentKey] || form.defaultTab).trim();
  if (!tab || /[:\\/?*[\]\u0000-\u001f]/.test(tab)) {
    throw new Error(
      `${form.tabEnvironmentKey} contains characters that Google Sheets does not allow.`
    );
  }
  return tab;
}

function quoteTabName(tab) {
  return `'${tab.replace(/'/g, "''")}'`;
}

function toCellValue(value) {
  if (value === undefined || value === null) {
    return "";
  }
  if (typeof value === "boolean" || typeof value === "number") {
    return value;
  }
  return String(value);
}

function toSheetRow(formType, submission) {
  const form = FORM_CONFIG[formType];
  if (!form) {
    throw new Error(`Unsupported form type: ${formType}`);
  }

  const submissionId = submission.id || submission._id;
  if (!submissionId) {
    throw new Error("A persisted submission ID is required for sheet synchronization.");
  }

  const row = [
    String(submissionId),
    String(submission.created_at || submission.createdAt || ""),
    ...form.columns.map(([, field]) => toCellValue(submission[field])),
  ];

  if (formType === "admissions") {
    row.push(submission.document ? "1 document stored separately" : "None");
  } else if (formType === "recruitments") {
    const documentCount = Array.isArray(submission.documents)
      ? submission.documents.length
      : 0;
    row.push(
      submission.resume ? "Resume stored separately" : "None",
      `${documentCount} additional document(s) stored separately`
    );
  }

  return row;
}

function createSheetsClient(credentials) {
  const { google } = require("googleapis");
  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  return google.sheets({
    version: "v4",
    auth,
    timeout: GOOGLE_API_TIMEOUT_MS,
  });
}

function getSheetsClient(config) {
  const key = `${config.spreadsheetId}\u0000${config.credentials.client_email}`;
  let client = sheetsClients.get(key);
  if (!client) {
    client = createSheetsClient(config.credentials);
    sheetsClients.set(key, client);
  }
  return client;
}

async function listTabNames(sheets, spreadsheetId) {
  const { data } = await sheets.spreadsheets.get({
    spreadsheetId,
    fields: "sheets.properties.title",
  });
  return (data.sheets || []).map((sheet) => sheet.properties.title);
}

async function initializeTab(sheets, { spreadsheetId, tab, headers }) {
  let tabNames = await listTabNames(sheets, spreadsheetId);
  if (!tabNames.includes(tab)) {
    try {
      await sheets.spreadsheets.batchUpdate({
        spreadsheetId,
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

  const headerRange = `${quoteTabName(tab)}!A1:${String.fromCharCode(
    64 + headers.length
  )}1`;
  const { data } = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: headerRange,
  });
  const currentHeaders = data.values?.[0] || [];

  if (currentHeaders.every((header) => !String(header).trim())) {
    const lastColumn = String.fromCharCode(64 + headers.length);
    const { data: sheetData } = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${quoteTabName(tab)}!A:${lastColumn}`,
    });
    const hasExistingValues = (sheetData.values || []).some((row) =>
      row.some((value) => String(value).trim())
    );
    if (hasExistingValues) {
      throw new Error(
        `The "${tab}" sheet tab has data but no header row. Use an empty tab to initialize it safely.`
      );
    }

    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: headerRange,
      valueInputOption: "RAW",
      requestBody: { values: [headers] },
    });
    return;
  }

  if (headers.some((header, index) => currentHeaders[index] !== header)) {
    throw new Error(
      `The "${tab}" sheet tab already has different headers. Use an empty tab or rename the tab.`
    );
  }
}

async function ensureTab(sheets, config, cache) {
  const key = `${config.spreadsheetId}\u0000${config.tab}`;
  let initialization = cache.get(key);

  if (!initialization) {
    initialization = initializeTab(sheets, config);
    cache.set(key, initialization);
  }

  try {
    await initialization;
  } catch (error) {
    cache.delete(key);
    throw error;
  }
}

async function appendSubmissionToSheet(formType, submission, options = {}) {
  const env = options.env || process.env;
  const headers = getHeaders(formType);
  const row = toSheetRow(formType, submission);
  const config = getConfig(env);

  if (!config) {
    return {
      status: "not_configured",
      message: "Google Sheets integration is not configured.",
    };
  }

  const tab = getTabName(formType, env);
  const sheetConfig = {
    spreadsheetId: config.spreadsheetId,
    tab,
    headers,
  };
  const sheets = options.client || getSheetsClient(config);
  const cache = options.client ? new Map() : initializedSheets;
  await ensureTab(sheets, sheetConfig, cache);

  const quotedTab = quoteTabName(tab);
  const { data } = await sheets.spreadsheets.values.get({
    spreadsheetId: config.spreadsheetId,
    range: `${quotedTab}!A2:A`,
  });
  if (data.values?.some(([existingId]) => existingId === row[0])) {
    return { status: "synced", alreadyPresent: true };
  }

  const lastColumn = String.fromCharCode(64 + headers.length);
  await sheets.spreadsheets.values.append({
    spreadsheetId: config.spreadsheetId,
    range: `${quotedTab}!A:${lastColumn}`,
    valueInputOption: "RAW",
    insertDataOption: "INSERT_ROWS",
    requestBody: { values: [row] },
  });

  return { status: "synced" };
}

module.exports = {
  FORM_CONFIG,
  appendSubmissionToSheet,
  getConfig,
  getHeaders,
  toSheetRow,
};
