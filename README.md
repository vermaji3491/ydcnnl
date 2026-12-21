# Yaduvanshi Degree College

## Google Sheets form-submission mirror

Admission, contact, and recruitment submissions continue to be saved by the
existing backend. After that save succeeds, the backend can append a copy to a
Google spreadsheet. A Sheets failure is reported separately and does not
undo or repeat the existing database write. Uploaded files remain in the
existing file storage; the spreadsheet contains only a file-count summary.

Configure these variables in the backend service environment:

- `GOOGLE_SHEETS_SPREADSHEET_ID`: the ID from the spreadsheet URL.
- `GOOGLE_SHEETS_SERVICE_ACCOUNT_JSON`: the service account JSON, stored as a
  secret environment variable.
- `GOOGLE_SHEETS_TAB` (optional): worksheet tab name; defaults to
  `Form submissions`.

Enable the Google Sheets API in the service account's Google Cloud project and
share the spreadsheet with its `client_email` as an editor. The backend creates
the configured tab and the expected header row on first use. It will not
overwrite a tab that already has different headers. Do not put service account
credentials in frontend code, commit them, or send them in chat.

Successful form API responses include `sheetSync.status` (`synced`,
`not_configured`, or `failed`). If synchronization is incomplete, the website
tells the submitter that the form was already saved and should not be resubmitted.

