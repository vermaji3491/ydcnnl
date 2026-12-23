const assert = require("node:assert/strict");
const { after, test } = require("node:test");
const express = require("express");
const database = require("../lib/database");
const submissionSheetSync = require("../lib/submissionSheetSync");

const originalInsertRow = database.insertRow;
const originalSyncSubmissionToGoogleSheets =
  submissionSheetSync.syncSubmissionToGoogleSheets;
const insertCalls = [];
const syncCalls = [];

database.insertRow = async (table, payload) => {
  insertCalls.push({ table, payload });
  return { id: "contact-test-id", ...payload };
};
submissionSheetSync.syncSubmissionToGoogleSheets = async (...args) => {
  syncCalls.push(args);
  return { status: "pending" };
};

const contactRouter = require("../routes/contactRoutes");
const app = express();
app.use(express.json());
app.use("/api/contact", contactRouter);

after(() => {
  database.insertRow = originalInsertRow;
  submissionSheetSync.syncSubmissionToGoogleSheets =
    originalSyncSubmissionToGoogleSheets;
});

async function postContact(payload) {
  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve, reject) => {
    server.once("listening", resolve);
    server.once("error", reject);
  });

  try {
    const response = await fetch(
      `http://127.0.0.1:${server.address().port}/api/contact`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );
    return { status: response.status, body: await response.json() };
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
}

test("submits a valid contact to contacts and queues its Sheets sync", async () => {
  insertCalls.length = 0;
  syncCalls.length = 0;

  const result = await postContact({
    name: "  Jane   Doe ",
    email: " JANE@COLLEGE.EDU.IN ",
    phone: "9876543210",
    subject: "Course enquiry",
    message: "Please share course details.",
  });

  assert.equal(result.status, 201);
  assert.equal(insertCalls.length, 1);
  assert.equal(insertCalls[0].table, "contacts");
  assert.equal(insertCalls[0].payload.name, "Jane Doe");
  assert.equal(insertCalls[0].payload.email, "jane@college.edu.in");
  assert.deepEqual(syncCalls, [["contact", result.body.contact]]);
  assert.equal(result.body.sheetSync.status, "pending");
});

test("rejects invalid contact fields without inserting or queuing", async () => {
  insertCalls.length = 0;
  syncCalls.length = 0;

  const result = await postContact({
    name: "Jane Doe",
    email: "not-an-email",
    phone: "123",
    message: "",
  });

  assert.equal(result.status, 400);
  assert.ok(result.body.errors.some((error) => error.includes("valid email")));
  assert.ok(result.body.errors.some((error) => error.includes("Phone number")));
  assert.ok(result.body.errors.some((error) => error.includes("message is required")));
  assert.equal(insertCalls.length, 0);
  assert.equal(syncCalls.length, 0);
});
