const assert = require("node:assert/strict");
const test = require("node:test");
const {
  HEADERS,
  appendSubmissionToSheet,
  toSheetRow,
} = require("../lib/googleSheets");

function createSheetsClient({ existingTab = false, existingHeaders = [] } = {}) {
  const calls = { addedTab: false, header: null, appended: null };
  const tabs = existingTab ? ["Form submissions"] : [];

  return {
    calls,
    client: {
      spreadsheets: {
        get: async () => ({
          data: { sheets: tabs.map((title) => ({ properties: { title } })) },
        }),
        batchUpdate: async ({ requestBody }) => {
          const title = requestBody.requests[0].addSheet.properties.title;
          tabs.push(title);
          calls.addedTab = true;
        },
        values: {
          get: async () => ({
            data: existingHeaders.length ? { values: [existingHeaders] } : {},
          }),
          update: async ({ requestBody }) => {
            calls.header = requestBody.values[0];
          },
          append: async (request) => {
            calls.appended = request;
          },
        },
      },
    },
  };
}

const config = {
  GOOGLE_SHEETS_SPREADSHEET_ID: "spreadsheet-id",
  GOOGLE_SHEETS_SERVICE_ACCOUNT_JSON: JSON.stringify({
    client_email: "service@example.iam.gserviceaccount.com",
    private_key: "test-key",
  }),
};

test("does not claim a sheet sync when credentials are not configured", async () => {
  const result = await appendSubmissionToSheet("contact", {}, { env: {} });
  assert.equal(result.status, "not_configured");
});

test("serializes only approved fields and excludes stored file paths", () => {
  const row = toSheetRow("admissions", {
    id: "application-1",
    studentName: "Student",
    email: "student@example.com",
    document: { bucket: "private", storagePath: "private/document.pdf" },
    signedUrl: "https://storage.example/private/document.pdf",
  });
  const submittedFields = JSON.parse(row[3]);

  assert.equal(row[1], "Admission");
  assert.equal(row[2], "application-1");
  assert.equal(submittedFields.studentName, "Student");
  assert.equal(submittedFields.email, "student@example.com");
  assert.equal("document" in submittedFields, false);
  assert.equal("signedUrl" in submittedFields, false);
  assert.equal(row[4], "1 document stored separately");
});

test("creates the worksheet header and appends raw submission values", async () => {
  const { client, calls } = createSheetsClient();
  const result = await appendSubmissionToSheet(
    "contact",
    { id: "contact-1", name: "=not-a-formula", email: "a@example.com" },
    { env: config, client }
  );

  assert.deepEqual(result, { status: "synced" });
  assert.equal(calls.addedTab, true);
  assert.deepEqual(calls.header, HEADERS);
  assert.equal(calls.appended.valueInputOption, "RAW");
  assert.equal(calls.appended.insertDataOption, "INSERT_ROWS");
  assert.match(calls.appended.range, /Form submissions/);
  assert.equal(
    JSON.parse(calls.appended.requestBody.values[0][3]).name,
    "=not-a-formula"
  );
});

test("rejects a worksheet with unexpected headers rather than overwriting it", async () => {
  const { client, calls } = createSheetsClient({
    existingTab: true,
    existingHeaders: ["Existing data"],
  });

  await assert.rejects(
    appendSubmissionToSheet("contact", {}, {
      env: { ...config, GOOGLE_SHEETS_SPREADSHEET_ID: "another-spreadsheet" },
      client,
    }),
    /different headers/
  );
  assert.equal(calls.appended, null);
});
