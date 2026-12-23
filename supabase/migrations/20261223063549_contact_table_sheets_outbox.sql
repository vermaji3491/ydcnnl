grant select, insert on table public.contacts to service_role;

do $$
begin
  if exists (
    select 1
    from pg_class c
    join pg_namespace n on n.oid = c.relnamespace
    where n.nspname = 'public'
      and c.relname = 'contact_messages'
      and c.relkind in ('r', 'p')
  ) then
    execute
      'drop trigger if exists enqueue_contact_google_sheets_sync on public.contact_messages';
  end if;
end;
$$;

drop trigger if exists enqueue_contact_google_sheets_sync on public.contacts;
create trigger enqueue_contact_google_sheets_sync
  after insert on public.contacts
  for each row execute function public.enqueue_google_sheets_sync('contact');