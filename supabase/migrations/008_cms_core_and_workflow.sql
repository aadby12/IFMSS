-- CMS core tables + workflow extensions

create table if not exists public.cms_pages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  slug text not null unique,
  title text not null,
  description text not null default '',
  is_active boolean not null default true
);

create table if not exists public.cms_page_blocks (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  page_id uuid not null references public.cms_pages(id) on delete cascade,
  block_key text not null,
  block_type text not null,
  payload_json jsonb not null default '{}'::jsonb,
  sort_order integer not null default 100,
  is_published boolean not null default false,
  published_at timestamptz
);

create unique index if not exists cms_page_blocks_page_key_uniq
  on public.cms_page_blocks(page_id, block_key);

create index if not exists cms_page_blocks_page_sort_idx
  on public.cms_page_blocks(page_id, sort_order asc, updated_at desc);

create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  title text not null,
  alt_text text not null default '',
  file_url text not null,
  storage_path text,
  mime_type text,
  tags text[] not null default '{}',
  created_by text,
  is_active boolean not null default true
);

create index if not exists media_assets_created_idx
  on public.media_assets(created_at desc);

-- Optional category enrichment for CMS-managed storefront messaging
alter table public.product_categories
  add column if not exists short_blurb text not null default '',
  add column if not exists hero_image_url text,
  add column if not exists is_active boolean not null default true;

-- Workflow fields for manual follow-up
alter table public.inquiries
  add column if not exists priority text not null default 'medium'
    check (priority in ('low', 'medium', 'high')),
  add column if not exists assigned_to text;

alter table public.quote_requests
  add column if not exists priority text not null default 'medium'
    check (priority in ('low', 'medium', 'high')),
  add column if not exists assigned_to text;

alter table public.orders
  add column if not exists priority text not null default 'medium'
    check (priority in ('low', 'medium', 'high')),
  add column if not exists assigned_to text;

create table if not exists public.inquiry_activity_log (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  inquiry_id uuid not null references public.inquiries(id) on delete cascade,
  actor text not null,
  action_type text not null,
  note text
);

create table if not exists public.quote_request_activity_log (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  quote_request_id uuid not null references public.quote_requests(id) on delete cascade,
  actor text not null,
  action_type text not null,
  note text
);

create table if not exists public.order_activity_log (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  order_id uuid not null references public.orders(id) on delete cascade,
  actor text not null,
  action_type text not null,
  note text
);

create index if not exists inquiry_activity_log_inquiry_idx
  on public.inquiry_activity_log(inquiry_id, created_at desc);
create index if not exists quote_request_activity_log_quote_idx
  on public.quote_request_activity_log(quote_request_id, created_at desc);
create index if not exists order_activity_log_order_idx
  on public.order_activity_log(order_id, created_at desc);

alter table public.cms_pages enable row level security;
alter table public.cms_page_blocks enable row level security;
alter table public.media_assets enable row level security;
alter table public.inquiry_activity_log enable row level security;
alter table public.quote_request_activity_log enable row level security;
alter table public.order_activity_log enable row level security;

create policy "Authenticated users can read cms_pages"
  on public.cms_pages for select to authenticated using (true);
create policy "Authenticated users can read cms_page_blocks"
  on public.cms_page_blocks for select to authenticated using (true);
create policy "Authenticated users can read media_assets"
  on public.media_assets for select to authenticated using (true);
create policy "Authenticated users can read inquiry_activity_log"
  on public.inquiry_activity_log for select to authenticated using (true);
create policy "Authenticated users can read quote_request_activity_log"
  on public.quote_request_activity_log for select to authenticated using (true);
create policy "Authenticated users can read order_activity_log"
  on public.order_activity_log for select to authenticated using (true);

-- Seed core CMS pages if absent
insert into public.cms_pages (slug, title, description)
values
  ('home', 'Homepage', 'Homepage content blocks'),
  ('services', 'Services page', 'Services landing content blocks')
on conflict (slug) do nothing;
