export function getGoogleSheetsSyncWarning(sheetSync, formName) {
  if (sheetSync?.status === "synced") {
    return "";
  }

  if (sheetSync?.status === "not_configured") {
    return `Your ${formName} was saved. Its Google Sheets copy is queued until the integration is configured; do not submit it again.`;
  }

  if (sheetSync?.status === "pending") {
    return `Your ${formName} was saved successfully. Its Google Sheets copy is syncing in the background; do not submit it again.`;
  }

  if (sheetSync?.status === "failed") {
    return `Your ${formName} was saved, but its Google Sheets copy needs administrator attention. Do not submit it again.`;
  }

  return `Your ${formName} was saved, but its Google Sheets copy could not be confirmed. Do not submit it again; contact the college.`;
}
