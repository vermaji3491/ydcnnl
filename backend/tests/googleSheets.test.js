const assert = require("node:assert/strict");
const test = require("node:test");
const { google } = require("googleapis");
const {
  appendSubmissionToSheet,
  getConfig,
  getHeaders,
  toSheetRow,
} = require("../lib/googleSheets");

function createSheetsClient({
  existingTabs = [],
  existingHeaders = [],
  existingIds = [],
  existingRows = [],
} = {}) {
  const calls = {
    addedTabs: [],
    headers: [],
    appended: [],
    apiRequests: [],
  };
  const tabs = [...existingTabs];
  const recordRequest = (request = {}) => {
    calls.apiRequests.push(request);
    return request;
  };

  return {
    calls,
    client: {
      spreadsheets: {
        get: async (request) => {
          recordRequest(request);
          return {
            data: { sheets: tabs.map((title) => ({ properties: { title } })) },
          };
        },
        batchUpdate: async (request) => {
          const { requestBody } = recordRequest(request);
          const title = requestBody.requests[0].addSheet.properties.title;
          tabs.push(title);
          calls.addedTabs.push(title);
        },
        values: {
          get: async (request) => {
            const { range } = recordRequest(request);
            if (range.endsWith("!A2:A")) {
              return { data: { values: existingIds.map((id) => [id]) } };
            }
            if (range.includes("!A:")) {
              return {
                data: {
                  values:
                    existingRows.length > 0
                      ? existingRows
                      : existingHeaders.length
                        ? [existingHeaders]
                        : [],
                },
              };
            }
            return {
              data: existingHeaders.length ? { values: [existingHeaders] } : {},
            };
          },
          update: async (request) => {
            const { range, requestBody } = recordRequest(request);
            calls.headers.push({ range, values: requestBody.values[0] });
          },
          append: async (request) => {
            recordRequest(request);
            calls.appended.push(request);
          },
        },
      },
    },
  };
}

const config = {
  GOOGLE_SHEET_ID: "spreadsheet-id",
  GOOGLE_SERVICE_ACCOUNT_EMAIL: "service@example.iam.gserviceaccount.com",
  GOOGLE_PRIVATE_KEY: "test-key",
};

test("does not claim a sheet sync when credentials are not configured", async () => {
  const result = await appendSubmissionToSheet(
    "contact",
    { id: "contact-1" },
    { env: {} }
  );
  assert.equal(result.status, "not_configured");
});

test("reads the Render environment variables and normalizes escaped private-key newlines", () => {
  const parsed = getConfig({
    GOOGLE_SHEET_ID:
      "https://docs.google.com/spreadsheets/d/sheet-id/edit?gid=0#gid=0",
    GOOGLE_SERVICE_ACCOUNT_EMAIL: "service@example.iam.gserviceaccount.com",
    GOOGLE_PRIVATE_KEY: "first\\nsecond",
  });

  assert.equal(parsed.spreadsheetId, "sheet-id");
  assert.equal(parsed.credentials.client_email, "service@example.iam.gserviceaccount.com");
  assert.equal(parsed.credentials.private_key, "first\nsecond");
});

test("continues accepting the prior full-JSON credential configuration", () => {
  const parsed = getConfig({
    GOOGLE_SHEETS_SPREADSHEET_ID: "legacy-sheet-id",
    GOOGLE_SHEETS_SERVICE_ACCOUNT_JSON: JSON.stringify({
      client_email: "service@example.iam.gserviceaccount.com",
      private_key: "legacy-key",
    }),
  });

  assert.equal(parsed.spreadsheetId, "legacy-sheet-id");
  assert.equal(parsed.credentials.private_key, "legacy-key");
});

test("configures timeout on the Sheets transport, not API method parameters", async () => {
  const { client, calls } = createSheetsClient();
  const originalSheets = google.sheets;
  let transportOptions;
  google.sheets = (options) => {
    transportOptions = options;
    return client;
  };

  try {
    await appendSubmissionToSheet(
      "contact",
      { id: "transport-timeout-test" },
      {
        env: {
          ...config,
          GOOGLE_SHEET_ID: "transport-timeout-test-spreadsheet",
        },
      }
    );
  } finally {
    google.sheets = originalSheets;
  }

  assert.equal(transportOptions.timeout, 15000);
  assert.ok(
    calls.apiRequests.every(
      (request) => !Object.hasOwn(request, "timeout")
    )
  );
});

test("serializes approved admission fields without file paths or arbitrary values", () => {
  const row = toSheetRow("admissions", {
    id: "application-1",
    created_at: "2026-12-22T00:00:00.000Z",
    studentName: "Student",
    email: "student@example.com",
    declaration: true,
    document: { bucket: "private", storagePath: "private/document.pdf" },
    signedUrl: "https://storage.example/private/document.pdf",
    unexpectedField: "not approved for the sheet",
  });

  assert.equal(row[0], "application-1");
  assert.equal(row[1], "2026-12-22T00:00:00.000Z");
  assert.equal(row[2], "Student");
  assert.equal(row[9], "student@example.com");
  assert.equal(row.at(-1), "1 document stored separately");
  assert.equal(row.includes("private/document.pdf"), false);
  assert.equal(row.includes("not approved for the sheet"), false);
});

test("maps recruitment fields and file counts to the dedicated worksheet columns", () => {
  const row = toSheetRow("recruitments", {
    id: "recruitment-1",
    name: "Applicant",
    position: "Lecturer",
    email: "applicant@example.com",
    phone: "9876543210",
    resume: { storagePath: "private/resume.pdf" },
    documents: [{ storagePath: "private/id.pdf" }],
  });

  assert.equal(row.length, getHeaders("recruitments").length);
  assert.equal(row[0], "recruitment-1");
  assert.equal(row[2], "Applicant");
  assert.equal(row[7], "Lecturer");
  assert.equal(row.at(-2), "Resume stored separately");
  assert.equal(row.at(-1), "1 additional document(s) stored separately");
  assert.equal(row.includes("private/resume.pdf"), false);
});

test("creates separate form worksheet headers and appends raw values", async () => {
  const { client, calls } = createSheetsClient();
  const result = await appendSubmissionToSheet(
    "contact",
    {
      id: "contact-1",
      created_at: "2026-12-22T00:00:00.000Z",
      name: "=not-a-formula",
      email: "a@example.com",
    },
    { env: config, client }
  );

  assert.deepEqual(result, { status: "synced" });
  assert.deepEqual(calls.addedTabs, ["Contact Enquiries"]);
  assert.deepEqual(calls.headers[0].values, getHeaders("contact"));
  assert.equal(calls.appended[0].valueInputOption, "RAW");
  assert.equal(calls.appended[0].insertDataOption, "INSERT_ROWS");
  assert.match(calls.appended[0].range, /Contact Enquiries/);
  assert.equal(calls.appended[0].requestBody.values[0][0], "contact-1");
  assert.equal(calls.appended[0].requestBody.values[0][4], "a@example.com");
  assert.ok(
    calls.apiRequests.every(
      (request) => !Object.hasOwn(request, "timeout")
    )
  );
});

test("does not append a submission ID already present in its worksheet", async () => {
  const { client, calls } = createSheetsClient({
    existingTabs: ["Contact Enquiries"],
    existingHeaders: getHeaders("contact"),
    existingIds: ["contact-1"],
  });

  const result = await appendSubmissionToSheet(
    "contact",
    { id: "contact-1", name: "Student" },
    { env: config, client }
  );

  assert.deepEqual(result, { status: "synced", alreadyPresent: true });
  assert.equal(calls.appended.length, 0);
});

test("rejects a worksheet with unexpected headers without overwriting it", async () => {
  const { client, calls } = createSheetsClient({
    existingTabs: ["Contact Enquiries"],
    existingHeaders: ["Existing data"],
  });

  await assert.rejects(
    appendSubmissionToSheet("contact", { id: "contact-1" }, {
      env: { ...config, GOOGLE_SHEET_ID: "another-spreadsheet" },
      client,
    }),
    /different headers/
  );
  assert.equal(calls.appended.length, 0);
});

test("does not initialize headers over data already in an otherwise blank worksheet", async () => {
  const { client, calls } = createSheetsClient({
    existingTabs: ["Contact Enquiries"],
    existingRows: [["existing submission"]],
  });

  await assert.rejects(
    appendSubmissionToSheet("contact", { id: "contact-1" }, {
      env: config,
      client,
    }),
    /has data but no header row/
  );
  assert.equal(calls.headers.length, 0);
  assert.equal(calls.appended.length, 0);
});
