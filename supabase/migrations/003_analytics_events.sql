-- Basic event log: type + timestamp (created_at).
-- Inserts use the service role from Next.js Server Actions only.

create table public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  event_type text not null
    check (event_type in (
      'page_visit',
      'quote_button_click',
      'form_submission_contact',
      'form_submission_quote'
    ))
);

create index analytics_events_type_created_idx
  on public.analytics_events (event_type, created_at desc);

create index analytics_events_created_idx
  on public.analytics_events (created_at desc);

comment on table public.analytics_events is 'Lightweight marketing/analytics events from the public IFMSS site.';

alter table public.analytics_events enable row level security;

create policy "Authenticated users can read analytics_events"
  on public.analytics_events
  for select
  to authenticated
  using (true);

-- No insert policy: only service role (bypasses RLS) writes from trusted server code.
