const { getSupabase } = require("../config/db");
const { fromDatabase } = require("./database");
const { appendSubmissionToSheet } = require("./googleSheets");

const OUTBOX_TABLE = "google_sheets_sync_outbox";
const SUBMISSION_TABLES = {
  admissions: "admissions",
  contact: "contacts",
  recruitments: "recruitments",
};
const MAX_ATTEMPTS = 8;
const INITIAL_RETRY_DELAY_MS = 30000;
const MAX_RETRY_DELAY_MS = 60 * 60 * 1000;
const RETRY_BATCH_SIZE = 10;
const WORKER_INTERVAL_MS = 15000;
const PROCESSING_TIMEOUT_MS = 2 * 60 * 1000;

let workerTimer;
let workerRunning = false;

function getRetryDelayMs(attempts) {
  return Math.min(
    MAX_RETRY_DELAY_MS,
    INITIAL_RETRY_DELAY_MS * 2 ** Math.max(0, attempts - 1)
  );
}

function getSafeSheetsError(error) {
  const status = Number(error?.response?.status || error?.code);
  if (Number.isInteger(status) && status >= 400 && status <= 599) {
    return `Google Sheets API request failed (HTTP ${status}).`;
  }
  return "Google Sheets API request failed.";
}

function safeLog(message, job, error) {
  const status = Number(error?.response?.status || error?.code);
  console.warn(message, {
    formType: job?.form_type,
    submissionId: job?.submission_id,
    httpStatus:
      Number.isInteger(status) && status >= 400 && status <= 599
        ? status
        : undefined,
  });
}

async function getJob(client, id) {
  const { data, error } = await client
    .from(OUTBOX_TABLE)
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data;
}

async function updateJob(client, id, updates, expectedStatus, conditions = {}) {
  let query = client.from(OUTBOX_TABLE).update(updates).eq("id", id);
  if (expectedStatus) {
    query = query.eq("status", expectedStatus);
  }
  if (conditions.nextRetryAt) {
    query = query.lte("next_retry_at", conditions.nextRetryAt);
  }
  const { data, error } = await query.select("*").maybeSingle();
  if (error) throw error;
  return data;
}

async function getSubmission(client, job) {
  const table = SUBMISSION_TABLES[job.form_type];
  if (!table) {
    throw new Error("Unsupported Google Sheets form type.");
  }

  const { data, error } = await client
    .from(table)
    .select("*")
    .eq("id", job.submission_id)
    .maybeSingle();
  if (error) throw error;
  return fromDatabase(data);
}

async function processGoogleSheetsSyncJob(id, options = {}) {
  const client = options.client || getSupabase();
  const syncToSheet = options.syncToSheet || appendSubmissionToSheet;
  const now = options.now || (() => new Date());
  const job = await getJob(client, id);

  if (!job) return { status: "not_found" };
  if (job.status === "synced") return { status: "synced" };
  if (job.status === "processing") return { status: "pending" };
  if (job.status !== "pending") return { status: job.status };

  const claimedAt = now();
  const claimed = await updateJob(
    client,
    id,
    {
      status: "processing",
      attempts: Number(job.attempts || 0) + 1,
      last_attempt_at: claimedAt.toISOString(),
      updated_at: claimedAt.toISOString(),
    },
    "pending",
    { nextRetryAt: claimedAt.toISOString() }
  );
  if (!claimed) {
    const current = await getJob(client, id);
    return { status: current?.status || "not_found" };
  }

  const submission = await getSubmission(client, claimed);
  if (!submission) {
    await updateJob(
      client,
      id,
      {
        status: "failed",
        last_error: "The original submission could not be found.",
        next_retry_at: claimedAt.toISOString(),
        updated_at: claimedAt.toISOString(),
      },
      "processing"
    );
    return { status: "failed" };
  }

  let syncResult;
  try {
    syncResult = await syncToSheet(claimed.form_type, submission);
    if (!["synced", "not_configured"].includes(syncResult?.status)) {
      throw new Error("Google Sheets synchronization returned an unknown status.");
    }
  } catch (error) {
    const attempts = Number(claimed.attempts || 1);
    const retryState = attempts >= MAX_ATTEMPTS ? "failed" : "pending";
    const retryAt = new Date(claimedAt.getTime() + getRetryDelayMs(attempts));
    const lastError = getSafeSheetsError(error);
    await updateJob(
      client,
      id,
      {
        status: retryState,
        last_error: lastError,
        next_retry_at: retryAt.toISOString(),
        updated_at: claimedAt.toISOString(),
      },
      "processing"
    );
    safeLog("Google Sheets synchronization attempt failed.", claimed, error);
    return { status: retryState, message: lastError };
  }

  if (syncResult.status === "not_configured") {
    const retryAt = new Date(claimedAt.getTime() + 5 * 60 * 1000);
    await updateJob(
      client,
      id,
      {
        status: "pending",
        attempts: Math.max(0, Number(claimed.attempts || 1) - 1),
        last_error: "Google Sheets credentials are not configured.",
        next_retry_at: retryAt.toISOString(),
        updated_at: claimedAt.toISOString(),
      },
      "processing"
    );
    return { status: "not_configured" };
  }

  await updateJob(
    client,
    id,
    {
      status: "synced",
      last_error: null,
      next_retry_at: claimedAt.toISOString(),
      synced_at: claimedAt.toISOString(),
      updated_at: claimedAt.toISOString(),
    },
    "processing"
  );
  return { status: "synced" };
}

async function syncSubmissionToGoogleSheets(formType, submission, options = {}) {
  const submissionId = submission?.id || submission?._id;
  if (!SUBMISSION_TABLES[formType] || !submissionId) {
    return { status: "failed" };
  }

  let client;
  try {
    client = options.client || getSupabase();
  } catch {
    console.error("Google Sheets outbox could not be checked for a saved submission.", {
      formType,
      submissionId,
    });
    return { status: "failed" };
  }

  let job;
  try {
    const { data, error } = await client
      .from(OUTBOX_TABLE)
      .select("id,status")
      .eq("form_type", formType)
      .eq("submission_id", submissionId)
      .maybeSingle();
    if (error) throw error;
    job = data;
  } catch {
    console.error("Google Sheets outbox could not be checked for a saved submission.", {
      formType,
      submissionId,
    });
    return { status: "failed" };
  }

  if (!job) {
    console.error("Google Sheets outbox job is missing for a saved submission.", {
      formType,
      submissionId,
    });
    return { status: "failed" };
  }

  if (job.status === "synced" || job.status === "failed") {
    return { status: job.status };
  }

  void processGoogleSheetsSyncJob(job.id, options).catch(() => {
    console.error("Google Sheets synchronization job will be recovered by the worker.", {
      formType,
      submissionId,
    });
  });
  return { status: "pending" };
}

async function retryGoogleSheetsSyncJob(id, options = {}) {
  const client = options.client || getSupabase();
  const job = await getJob(client, id);
  if (!job) return { status: "not_found" };
  if (job.status === "synced") return { status: "synced" };
  if (job.status === "processing") return { status: "processing" };
  if (!["failed", "pending"].includes(job.status)) {
    return { status: job.status };
  }

  const retriedAt = (options.now || (() => new Date()))().toISOString();
  const retried = await updateJob(
    client,
    id,
    {
      status: "pending",
      attempts: 0,
      last_error: null,
      next_retry_at: retriedAt,
      synced_at: null,
      updated_at: retriedAt,
    },
    job.status
  );
  if (!retried) {
    const current = await getJob(client, id);
    return { status: current?.status || "not_found" };
  }
  return processGoogleSheetsSyncJob(id, options);
}

async function runGoogleSheetsRetryCycle(options = {}) {
  if (workerRunning) return;
  workerRunning = true;

  try {
    const client = options.client || getSupabase();
    const now = (options.now || (() => new Date()))();
    const nowIso = now.toISOString();
    const staleBefore = new Date(now.getTime() - PROCESSING_TIMEOUT_MS).toISOString();
    const { error: recoveryError } = await client
      .from(OUTBOX_TABLE)
      .update({
        status: "pending",
        last_error: "Recovered an interrupted synchronization attempt.",
        next_retry_at: nowIso,
        updated_at: nowIso,
      })
      .eq("status", "processing")
      .lt("updated_at", staleBefore);
    if (recoveryError) throw recoveryError;

    const { data: jobs, error } = await client
      .from(OUTBOX_TABLE)
      .select("id")
      .eq("status", "pending")
      .lte("next_retry_at", nowIso)
      .order("created_at", { ascending: true })
      .limit(RETRY_BATCH_SIZE);
    if (error) throw error;

    for (const job of jobs || []) {
      try {
        await processGoogleSheetsSyncJob(job.id, options);
      } catch {
        console.error("Google Sheets retry job could not be processed.", {
          jobId: job.id,
        });
      }
    }
  } finally {
    workerRunning = false;
  }
}

function startGoogleSheetsSyncWorker() {
  if (workerTimer) return;

  void runGoogleSheetsRetryCycle().catch(() => {
    console.error("Google Sheets retry worker failed to poll its queue.");
  });
  workerTimer = setInterval(() => {
    void runGoogleSheetsRetryCycle().catch(() => {
      console.error("Google Sheets retry worker failed to poll its queue.");
    });
  }, WORKER_INTERVAL_MS);
  workerTimer.unref?.();
}

function stopGoogleSheetsSyncWorker() {
  if (workerTimer) clearInterval(workerTimer);
  workerTimer = undefined;
}

module.exports = {
  getRetryDelayMs,
  processGoogleSheetsSyncJob,
  retryGoogleSheetsSyncJob,
  runGoogleSheetsRetryCycle,
  safeLog,
  startGoogleSheetsSyncWorker,
  stopGoogleSheetsSyncWorker,
  syncSubmissionToGoogleSheets,
};
