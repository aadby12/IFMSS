-- IFMSS: contact inquiries and quote requests
-- Run in Supabase Dashboard → SQL Editor, or: supabase db push

create extension if not exists "pgcrypto";

-- Status workflow: new -> contacted -> closed
create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  status text not null default 'new'
    check (status in ('new', 'contacted', 'closed')),
  name text not null,
  email text not null,
  organisation text,
  message text not null
);

create table public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  status text not null default 'new'
    check (status in ('new', 'contacted', 'closed')),
  name text not null,
  phone text not null,
  email text not null,
  service_slug text not null,
  property_type text not null,
  location text not null,
  message text not null
);

create index inquiries_created_at_idx on public.inquiries (created_at desc);
create index inquiries_status_idx on public.inquiries (status);
create index quote_requests_created_at_idx on public.quote_requests (created_at desc);
create index quote_requests_status_idx on public.quote_requests (status);

comment on table public.inquiries is 'General contact form submissions from the IFMSS website.';
comment on table public.quote_requests is 'Request-a-quote form submissions from the IFMSS website.';

alter table public.inquiries enable row level security;
alter table public.quote_requests enable row level security;

-- RLS enabled with no policies: public anon/authenticated clients cannot read or write.
-- Server-side inserts use the service role key, which bypasses RLS.
-- Add policies later when you expose admin features with Supabase Auth.
