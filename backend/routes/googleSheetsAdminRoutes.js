const router = require("express").Router();
const protect = require("../middleware/auth");
const { getSupabase } = require("../config/db");
const { retryGoogleSheetsSyncJob } = require("../lib/submissionSheetSync");

const OUTBOX_TABLE = "google_sheets_sync_outbox";
const STATUSES = new Set(["pending", "processing", "failed", "synced"]);
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

router.use(protect);

router.get("/syncs", async (req, res) => {
  const status = req.query.status || "failed";
  if (!STATUSES.has(status)) {
    return res.status(400).json({
      success: false,
      message: "Invalid synchronization status.",
    });
  }

  const { data, error } = await getSupabase()
    .from(OUTBOX_TABLE)
    .select(
      "id,form_type,submission_id,status,attempts,last_error,next_retry_at,last_attempt_at,synced_at,created_at,updated_at"
    )
    .eq("status", status)
    .order("updated_at", { ascending: false })
    .limit(100);
  if (error) throw error;

  return res.json({ success: true, syncs: data || [] });
});

router.post("/syncs/:id/retry", async (req, res) => {
  if (!UUID_PATTERN.test(req.params.id)) {
    return res.status(400).json({
      success: false,
      message: "A valid synchronization job ID is required.",
    });
  }

  const result = await retryGoogleSheetsSyncJob(req.params.id);
  if (result.status === "not_found") {
    return res.status(404).json({
      success: false,
      message: "Google Sheets synchronization job not found.",
    });
  }
  if (result.status === "processing") {
    return res.status(409).json({
      success: false,
      message: "This synchronization job is already processing.",
    });
  }

  return res.json({
    success: result.status === "synced",
    message:
      result.status === "synced"
        ? "The Google Sheets synchronization completed."
        : "The job remains queued for automatic retry.",
    sync: { id: req.params.id, status: result.status },
  });
});

module.exports = router;
