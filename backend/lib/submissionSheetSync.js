const { appendSubmissionToSheet } = require("./googleSheets");

async function syncSubmissionToGoogleSheets(formType, submission) {
  try {
    const result = await appendSubmissionToSheet(formType, submission);
    if (result.status === "not_configured") {
      console.warn(
        `Google Sheets sync is not configured; the ${formType} submission was saved without a sheet copy.`
      );
    }
    return result;
  } catch (error) {
    console.error(
      `Google Sheets sync failed for ${formType} after the submission was saved:`,
      error.message
    );
    return {
      status: "failed",
      message: "The submission was saved, but Google Sheets could not be updated.",
    };
  }
}

module.exports = { syncSubmissionToGoogleSheets };
