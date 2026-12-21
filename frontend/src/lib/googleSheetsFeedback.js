export function getGoogleSheetsSyncWarning(sheetSync, formName) {
  if (sheetSync?.status === "synced") {
    return "";
  }

  if (sheetSync?.status === "not_configured") {
    return `Your ${formName} was saved, but Google Sheets is not configured yet. Do not submit it again; contact the college.`;
  }

  return `Your ${formName} was saved, but its Google Sheets copy could not be confirmed. Do not submit it again; contact the college.`;
}
