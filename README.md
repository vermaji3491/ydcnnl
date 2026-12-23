# Yaduvanshi Degree College

## Google Sheets form-submission synchronization

The backend saves each public form submission to Supabase first. A database
trigger adds a durable synchronization job in the same transaction. The
backend then copies the submission to the appropriate worksheet. Google API
failures do not remove or roll back the Supabase submission; retry attempts are
scheduled with capped exponential backoff and survive Render restarts.

| Form | Backend endpoint | Supabase source table | Default worksheet |
| --- | --- | --- | --- |
| Admission registration | `POST /api/admissions` | `admissions` | `Admissions` |
| Contact/course enquiry | `POST /api/contact` | `contacts` | `Contact Enquiries` |
| Recruitment application | `POST /api/recruitments` | `recruitments` | `Recruitment Applications` |

Each worksheet has its own field-specific header row. The persisted submission
ID is the first column and is checked before appending, so an interrupted or
manual retry will not add a duplicate row. Uploaded file contents and storage
paths are not copied to the spreadsheet; only a file-presence/count summary is
included.

## Configure and deploy

1. Enable the Google Sheets API for the service-account project and share the
   spreadsheet with the service-account email as an **Editor**.
2. Before deploying the backend changes, manually apply
   `frontend/yaduvanshi-admin-cms/supabase/migrations/20261222000000_google_sheets_sync_outbox.sql`
   to the existing Supabase project (for example, using the Supabase SQL
   Editor). This adds a dedicated outbox table and insert triggers; it does not
   alter existing form tables or backfill old submissions. The migration is
   included in the repository but is not run automatically by the backend.
3. If migrating an existing project whose contact table is `contacts`, review
   and apply `supabase/migrations/20261223063549_contact_table_sheets_outbox.sql`
   to reattach the contact outbox trigger to that table. It preserves the
   existing queue and synchronization function and does not delete contact
   records. Do not apply it until you have reviewed the SQL.
4. Set these **backend-only** Render environment variables:
   - `GOOGLE_SERVICE_ACCOUNT_EMAIL`: service-account email.
   - `GOOGLE_PRIVATE_KEY`: service-account private key. Store it as a Render
     secret. If entered with literal `\n` sequences, the backend converts them
     to newlines.
   - `GOOGLE_SHEET_ID`: ID from the Google spreadsheet URL.
5. Optionally set per-form worksheet names with
   `GOOGLE_SHEETS_ADMISSIONS_TAB`, `GOOGLE_SHEETS_CONTACT_TAB`, and
   `GOOGLE_SHEETS_RECRUITMENTS_TAB`. Defaults are shown above.
6. Deploy the backend. The retry worker polls the outbox every 15 seconds and
   retries failed writes up to eight times with exponential backoff. Failed
   jobs remain available for an authenticated administrator to retry.

For backwards compatibility, the backend also accepts
`GOOGLE_SHEETS_SERVICE_ACCOUNT_JSON` and
`GOOGLE_SHEETS_SPREADSHEET_ID`. Do not configure credentials in the frontend,
commit them, or send them in chat.

## Monitoring and manual retry

Use an administrator bearer token for these backend endpoints:

- `GET /api/admin/google-sheets/syncs?status=failed` lists failed jobs and
  sanitized error details (up to 100).
- `POST /api/admin/google-sheets/syncs/{job-id}/retry` retries a failed job.

Successful form responses include `sheetSync.status`. A submission whose sheet
copy is pending or failed is still saved in Supabase; the website warns users
not to submit it again.
