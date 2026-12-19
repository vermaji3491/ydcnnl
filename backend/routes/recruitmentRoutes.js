const router = require("express").Router();
const upload = require("../middleware/upload");
const protect = require("../middleware/auth");
const { deleteRow, getRow, insertRow, selectRows } = require("../lib/database");
const { normalizeRecruitmentPayload } = require("./contentHelpers");
const { getSignedFileUrl, removeStoredFile, uploadFile } = require("../lib/storage");

async function uploadApplicationFiles(files = []) {
  const uploaded = [];
  try {
    for (const file of files) {
      uploaded.push({
        ...(await uploadFile(file, "applications", "recruitments")),
        fieldname: file.fieldname,
      });
    }
    return uploaded;
  } catch (error) {
    await Promise.all(uploaded.map(removeStoredFile));
    throw error;
  }
}

async function withSignedFiles(application) {
  const sign = async (file) =>
    file?.bucket && file.storagePath
      ? { ...file, filePath: await getSignedFileUrl(file) }
      : file;
  return {
    ...application,
    resume: await sign(application.resume),
    documents: await Promise.all((application.documents || []).map(sign)),
  };
}

router.post(
  "/",
  upload.fields([
    { name: "resume", maxCount: 1 },
    { name: "documents", maxCount: 10 },
  ]),
  async (req, res) => {
    const files = [...(req.files?.resume || []), ...(req.files?.documents || [])];
    const uploaded = await uploadApplicationFiles(files);
    const payload = normalizeRecruitmentPayload(req.body, uploaded);

    if (!payload.resume) {
      await Promise.all(uploaded.map(removeStoredFile));
      return res.status(400).json({ success: false, message: "A resume file is required." });
    }
    if (!payload.declaration) {
      await Promise.all(uploaded.map(removeStoredFile));
      return res.status(400).json({ success: false, message: "Declaration must be accepted." });
    }
    if (!payload.name || !payload.email || !payload.phone || !payload.position || !payload.qualification) {
      await Promise.all(uploaded.map(removeStoredFile));
      return res.status(400).json({
        success: false,
        message: "Please check the recruitment form fields.",
      });
    }

    try {
      const recruitment = await insertRow("recruitments", payload);
      return res.status(201).json({
        success: true,
        message: "Recruitment application submitted successfully.",
        recruitment,
      });
    } catch (error) {
      await Promise.all(uploaded.map(removeStoredFile));
      throw error;
    }
  }
);

router.get("/", protect, async (_req, res) => {
  const applications = await selectRows("recruitments", { order: "created_at", ascending: false });
  res.json({
    success: true,
    count: applications.length,
    applications: await Promise.all(applications.map(withSignedFiles)),
  });
});

router.get("/:id", protect, async (req, res) => {
  const application = await getRow("recruitments", req.params.id);
  if (!application) {
    return res.status(404).json({ success: false, message: "Recruitment application not found." });
  }
  res.json({ success: true, application: await withSignedFiles(application) });
});

router.delete("/:id", protect, async (req, res) => {
  const application = await getRow("recruitments", req.params.id);
  if (!application) {
    return res.status(404).json({ success: false, message: "Recruitment application not found." });
  }

  await deleteRow("recruitments", req.params.id);
  await Promise.all([application.resume, ...(application.documents || [])].map(removeStoredFile));
  res.json({ success: true, message: "Recruitment application deleted successfully." });
});

module.exports = router;
