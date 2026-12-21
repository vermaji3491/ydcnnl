const router = require("express").Router();
const protect = require("../middleware/auth");
const upload = require("../middleware/upload");
const { deleteRow, getRow, insertRow, selectRows } = require("../lib/database");
const { getSignedFileUrl, removeStoredFile, uploadFile } = require("../lib/storage");
const { normalizeAdmission, validateAdmission } = require("../lib/admission");
const { syncSubmissionToGoogleSheets } = require("../lib/submissionSheetSync");

async function withSignedDocument(admission) {
  if (admission?.document?.bucket && admission.document.storagePath) {
    return {
      ...admission,
      document: { ...admission.document, filePath: await getSignedFileUrl(admission.document) },
    };
  }
  return admission;
}

router.post("/", upload.single("document"), async (req, res) => {
  const document = req.file ? await uploadFile(req.file, "applications", "admissions") : null;
  const admission = normalizeAdmission(req.body, document);
  const errors = validateAdmission(admission);
  if (errors.length) {
    if (document) await removeStoredFile(document);
    return res.status(400).json({
      success: false,
      message: "Please check the admission form fields.",
      errors,
    });
  }

  try {
    const savedAdmission = await insertRow("admissions", admission);
    const sheetSync = await syncSubmissionToGoogleSheets("admissions", savedAdmission);
    return res.status(201).json({
      success: true,
      message: "Admission form submitted successfully!",
      admission: savedAdmission,
      sheetSync,
    });
  } catch (error) {
    if (document) await removeStoredFile(document);
    throw error;
  }
});

router.get("/", protect, async (_req, res) => {
  const admissions = await selectRows("admissions", { order: "created_at", ascending: false });
  res.json({
    success: true,
    count: admissions.length,
    admissions: await Promise.all(admissions.map(withSignedDocument)),
  });
});

router.get("/:id", protect, async (req, res) => {
  const admission = await getRow("admissions", req.params.id);
  if (!admission) {
    return res.status(404).json({ success: false, message: "Admission registration not found." });
  }
  res.json({ success: true, admission: await withSignedDocument(admission) });
});

router.delete("/:id", protect, async (req, res) => {
  const admission = await getRow("admissions", req.params.id);
  if (!admission) {
    return res.status(404).json({ success: false, message: "Admission registration not found." });
  }

  await deleteRow("admissions", req.params.id);
  await removeStoredFile(admission.document);
  res.json({ success: true, message: "Admission registration deleted successfully." });
});

module.exports = router;
