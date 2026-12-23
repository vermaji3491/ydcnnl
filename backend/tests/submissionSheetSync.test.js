const assert = require("node:assert/strict");
const test = require("node:test");
const {
  getRetryDelayMs,
  processGoogleSheetsSyncJob,
  retryGoogleSheetsSyncJob,
} = require("../lib/submissionSheetSync");

class MemoryQuery {
  constructor(client, table, action, values) {
    this.client = client;
    this.table = table;
    this.action = action;
    this.values = values;
    this.filters = [];
  }

  eq(column, value) {
    this.filters.push((row) => row[column] === value);
    return this;
  }

  lte(column, value) {
    this.filters.push((row) => row[column] <= value);
    return this;
  }

  select() {
    return this;
  }

  async maybeSingle() {
    const rows = this.client.tables[this.table] || [];
    const row = rows.find((candidate) =>
      this.filters.every((filter) => filter(candidate))
    );
    if (!row) return { data: null, error: null };
    if (this.action === "update") Object.assign(row, this.values);
    return { data: { ...row }, error: null };
  }
}

function createClient({ job, submission }) {
  const submissionTable = {
    admissions: "admissions",
    contact: "contacts",
  }[job.form_type] || "recruitments";
  const client = {
    tables: {
      google_sheets_sync_outbox: [{ ...job }],
      [submissionTable]: [{ ...submission }],
    },
    from(table) {
      return {
        select: () => new MemoryQuery(client, table, "select"),
        update: (values) => new MemoryQuery(client, table, "update", values),
      };
    },
  };
  return client;
}

const now = () => new Date("2026-12-22T00:00:00.000Z");
const submission = { id: "submission-1", student_name: "Student" };

function pendingJob(overrides = {}) {
  return {
    id: "job-1",
    form_type: "admissions",
    submission_id: "submission-1",
    status: "pending",
    attempts: 0,
    next_retry_at: "2026-12-21T23:59:00.000Z",
    ...overrides,
  };
}

test("schedules durable retries with capped exponential backoff", () => {
  assert.equal(getRetryDelayMs(1), 30000);
  assert.equal(getRetryDelayMs(2), 60000);
  assert.equal(getRetryDelayMs(20), 60 * 60 * 1000);
});

test("loads contact submissions for the contact outbox job", async () => {
  const contactSubmission = {
    id: "contact-1",
    name: "Jane Doe",
    email: "jane@college.edu.in",
  };
  const client = createClient({
    job: pendingJob({ form_type: "contact", submission_id: contactSubmission.id }),
    submission: contactSubmission,
  });
  let syncedForm;
  let syncedSubmission;

  const result = await processGoogleSheetsSyncJob("job-1", {
    client,
    syncToSheet: async (formType, submission) => {
      syncedForm = formType;
      syncedSubmission = submission;
      return { status: "synced" };
    },
    now,
  });

  assert.equal(result.status, "synced");
  assert.equal(syncedForm, "contact");
  assert.equal(syncedSubmission.id, "contact-1");
  assert.equal(syncedSubmission.name, "Jane Doe");
});

test("stores a sanitized retryable failure and later marks the job synced", async () => {
  const client = createClient({ job: pendingJob(), submission });
  let syncCalls = 0;
  const syncToSheet = async () => {
    syncCalls += 1;
    if (syncCalls === 1) {
      const error = new Error("private key and student@example.com");
      error.response = { status: 503 };
      throw error;
    }
    return { status: "synced" };
  };

  const failed = await processGoogleSheetsSyncJob("job-1", {
    client,
    syncToSheet,
    now,
  });
  const storedJob = client.tables.google_sheets_sync_outbox[0];

  assert.equal(failed.status, "pending");
  assert.equal(storedJob.attempts, 1);
  assert.equal(storedJob.last_error, "Google Sheets API request failed (HTTP 503).");
  assert.equal(storedJob.last_error.includes("private key"), false);
  assert.equal(storedJob.last_error.includes("student@example.com"), false);
  assert.equal(storedJob.next_retry_at, "2026-12-22T00:00:30.000Z");

  const beforeRetryDue = await processGoogleSheetsSyncJob("job-1", {
    client,
    syncToSheet,
    now,
  });
  assert.equal(beforeRetryDue.status, "pending");
  assert.equal(syncCalls, 1);

  const synced = await processGoogleSheetsSyncJob("job-1", {
    client,
    syncToSheet,
    now: () => new Date("2026-12-22T00:00:30.000Z"),
  });
  assert.equal(synced.status, "synced");
  assert.equal(client.tables.google_sheets_sync_outbox[0].status, "synced");
  assert.equal(syncCalls, 2);
});

test("moves exhausted jobs to failed and allows an administrator retry", async () => {
  const client = createClient({
    job: pendingJob({ attempts: 7 }),
    submission,
  });
  let shouldFail = true;
  const syncToSheet = async () => {
    if (shouldFail) throw new Error("do not persist raw API details");
    return { status: "synced" };
  };

  const failed = await processGoogleSheetsSyncJob("job-1", {
    client,
    syncToSheet,
    now,
  });
  assert.equal(failed.status, "failed");
  assert.equal(client.tables.google_sheets_sync_outbox[0].attempts, 8);

  shouldFail = false;
  const retried = await retryGoogleSheetsSyncJob("job-1", {
    client,
    syncToSheet,
    now,
  });
  assert.equal(retried.status, "synced");
  assert.equal(client.tables.google_sheets_sync_outbox[0].status, "synced");
  assert.equal(client.tables.google_sheets_sync_outbox[0].attempts, 1);
});
