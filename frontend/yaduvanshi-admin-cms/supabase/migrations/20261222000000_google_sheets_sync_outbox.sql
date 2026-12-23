create table if not exists public.google_sheets_sync_outbox (
  id uuid primary key default gen_random_uuid(),
  form_type text not null check (form_type in ('admissions', 'contact', 'recruitments')),
  submission_id uuid not null,
  status text not null default 'pending'
    check (status in ('pending', 'processing', 'failed', 'synced')),
  attempts integer not null default 0 check (attempts >= 0),
  last_error text,
  next_retry_at timestamptz not null default now(),
  last_attempt_at timestamptz,
  synced_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (form_type, submission_id)
);

create index if not exists google_sheets_sync_outbox_due_idx
  on public.google_sheets_sync_outbox (next_retry_at, created_at)
  where status = 'pending';

alter table public.google_sheets_sync_outbox enable row level security;
revoke all on public.google_sheets_sync_outbox from public, anon, authenticated;
grant all on public.google_sheets_sync_outbox to service_role;

create or replace function public.enqueue_google_sheets_sync()
returns trigger
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
begin
  insert into public.google_sheets_sync_outbox (form_type, submission_id)
  values (tg_argv[0], new.id)
  on conflict (form_type, submission_id) do nothing;
  return new;
end;
$$;

revoke all on function public.enqueue_google_sheets_sync() from public, anon, authenticated;
grant execute on function public.enqueue_google_sheets_sync() to service_role;

drop trigger if exists enqueue_admission_google_sheets_sync on public.admissions;
create trigger enqueue_admission_google_sheets_sync
  after insert on public.admissions
  for each row execute function public.enqueue_google_sheets_sync('admissions');

drop trigger if exists enqueue_contact_google_sheets_sync on public.contacts;
create trigger enqueue_contact_google_sheets_sync
  after insert on public.contacts
  for each row execute function public.enqueue_google_sheets_sync('contact');

drop trigger if exists enqueue_recruitment_google_sheets_sync on public.recruitments;
create trigger enqueue_recruitment_google_sheets_sync
  after insert on public.recruitments
  for each row execute function public.enqueue_google_sheets_sync('recruitments');