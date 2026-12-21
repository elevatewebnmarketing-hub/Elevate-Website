-- Apply once in Elevate only. No contact or visitor identifiers.
begin;
create table public.enquiry_activity (
  id uuid primary key,
  occurred_at timestamptz not null default now(),
  kind text not null check (kind in ('whatsapp','booking','scheduled','form','submitted','checker','checked','requested')),
  page text not null check (length(page) between 1 and 200 and page ~ '^/[a-zA-Z0-9/_-]*$')
);
create index enquiry_activity_time on public.enquiry_activity(occurred_at, id);
alter table public.enquiry_activity enable row level security;
revoke all on public.enquiry_activity from public, anon, authenticated;
grant insert,select on public.enquiry_activity to service_role;
commit;
