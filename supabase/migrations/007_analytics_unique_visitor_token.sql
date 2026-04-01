-- Add visitor identity + page path metadata for better unique visitor analytics.
-- Existing rows remain valid; visitor_token/page_path can be null.

alter table public.analytics_events
  add column if not exists visitor_token text,
  add column if not exists page_path text;

create index if not exists analytics_events_type_visitor_idx
  on public.analytics_events (event_type, visitor_token)
  where visitor_token is not null;

create index if not exists analytics_events_page_path_created_idx
  on public.analytics_events (page_path, created_at desc)
  where page_path is not null;
