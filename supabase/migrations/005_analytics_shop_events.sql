-- Extend analytics event types for shop funnels

alter table public.analytics_events
  drop constraint if exists analytics_events_event_type_check;

alter table public.analytics_events
  add constraint analytics_events_event_type_check
  check (event_type in (
    'page_visit',
    'quote_button_click',
    'form_submission_contact',
    'form_submission_quote',
    'add_to_cart',
    'begin_checkout',
    'order_placed'
  ));
