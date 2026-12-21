const router = require("express").Router();
const { insertRow } = require("../lib/database");
const {
  normalizeEmail,
  normalizePersonName,
  validateContact,
} = require("../lib/validation");
const { syncSubmissionToGoogleSheets } = require("../lib/submissionSheetSync");

router.post("/", async (req, res) => {
  const submission = {
    ...req.body,
    name: normalizePersonName(req.body.name),
    email: normalizeEmail(req.body.email),
  };
  const errors = validateContact(submission);
  if (errors.length) {
    return res.status(400).json({
      success: false,
      message: "Please check your contact details.",
      errors,
    });
  }

  const contact = await insertRow("contact_messages", submission);
  const sheetSync = await syncSubmissionToGoogleSheets("contact", contact);
  res.status(201).json({
    success: true,
    message: "Message submitted successfully",
    contact,
    sheetSync,
  });
});

module.exports = router;
