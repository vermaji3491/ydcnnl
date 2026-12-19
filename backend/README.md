# Backend setup

The backend uses Supabase Postgres, Supabase Auth, and Supabase Storage. MongoDB is no longer used.

1. Run `../frontend/yaduvanshi-admin-cms/supabase/schema.sql` in the Supabase SQL Editor. This creates/upgrades the application tables, RLS policies, and Storage buckets.
2. Set `SUPABASE_URL`, `SUPABASE_ANON_KEY` (or `SUPABASE_PUBLISHABLE_KEY`), and `SUPABASE_SERVICE_ROLE_KEY` in the backend environment. The service-role key must only be set on the server; never use a `VITE_` variable for it.
3. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD`, then run `npm install` and `npm run create-admin` from this directory. The script creates the user in Supabase Auth and registers that user in `public.admin_users`.
4. Start the API with `npm run dev` or `npm start`.

For Render, set the three Supabase variables in the backend Web Service's Environment settings and set `CLIENT_URL` to the deployed frontend origin. The service checks its Supabase connection/schema before opening its port and reports configuration errors in the deploy logs.

Public content is read from Supabase; protected API routes verify Supabase Auth tokens and require an entry in `public.admin_users`. Admission and recruitment files are stored in the private `applications` bucket and served through short-lived signed URLs. Public website media uses Supabase Storage.

Existing records in MongoDB are not copied automatically. Export/import them into the corresponding Supabase tables before switching if those records need to be retained.