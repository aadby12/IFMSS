-- IFMSS shop: categories, products, carts, orders (cart access via service role from Next.js only)

-- ---------------------------------------------------------------------------
-- Categories & products
-- ---------------------------------------------------------------------------

create table public.product_categories (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  slug text not null unique,
  name text not null,
  description text not null default '',
  sort_order int not null default 0
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  category_id uuid not null references public.product_categories (id) on delete restrict,
  slug text not null unique,
  name text not null,
  summary text not null,
  description text not null,
  price_ghs numeric(12, 2) not null check (price_ghs >= 0),
  price_label text not null,
  badge text
    check (badge is null or badge in ('New', 'Popular')),
  is_active boolean not null default true
);

create index products_category_id_idx on public.products (category_id);
create index products_active_idx on public.products (is_active) where is_active = true;
create index products_created_at_idx on public.products (created_at desc);

comment on table public.product_categories is 'IFMSS shop product categories.';
comment on table public.products is 'IFMSS shop catalog; public reads active rows via RLS.';

-- ---------------------------------------------------------------------------
-- Shopping carts (session cookie → session_key; no direct client access)
-- ---------------------------------------------------------------------------

create table public.shopping_carts (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  session_key text not null unique
);

create table public.shopping_cart_items (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  cart_id uuid not null references public.shopping_carts (id) on delete cascade,
  product_id uuid not null references public.products (id) on delete restrict,
  quantity int not null check (quantity > 0 and quantity <= 999),
  unique (cart_id, product_id)
);

create index shopping_cart_items_cart_id_idx on public.shopping_cart_items (cart_id);

-- ---------------------------------------------------------------------------
-- Orders
-- ---------------------------------------------------------------------------

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'fulfilled', 'cancelled')),
  customer_name text not null,
  customer_email text not null,
  customer_phone text,
  notes text,
  total_ghs numeric(12, 2) not null check (total_ghs >= 0),
  cart_session_key text
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  order_id uuid not null references public.orders (id) on delete cascade,
  product_id uuid references public.products (id) on delete set null,
  product_slug text not null,
  product_name text not null,
  unit_price_ghs numeric(12, 2) not null check (unit_price_ghs >= 0),
  quantity int not null check (quantity > 0)
);

create index orders_created_at_idx on public.orders (created_at desc);
create index orders_status_idx on public.orders (status);
create index order_items_order_id_idx on public.order_items (order_id);

comment on table public.orders is 'Customer orders placed from the IFMSS shop checkout.';
comment on table public.order_items is 'Line items with price/name snapshot at order time.';

-- ---------------------------------------------------------------------------
-- updated_at triggers
-- ---------------------------------------------------------------------------

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger product_categories_touch_updated_at
  before update on public.product_categories
  for each row execute procedure public.touch_updated_at();

create trigger products_touch_updated_at
  before update on public.products
  for each row execute procedure public.touch_updated_at();

create trigger shopping_carts_touch_updated_at
  before update on public.shopping_carts
  for each row execute procedure public.touch_updated_at();

create trigger orders_touch_updated_at
  before update on public.orders
  for each row execute procedure public.touch_updated_at();

-- ---------------------------------------------------------------------------
-- Atomic checkout (service role / SECURITY DEFINER)
-- ---------------------------------------------------------------------------

create or replace function public.create_shop_order(
  p_session_key text,
  p_customer_name text,
  p_customer_email text,
  p_customer_phone text,
  p_notes text
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_cart_id uuid;
  v_order_id uuid;
  v_total numeric(12,2);
begin
  if p_session_key is null or length(trim(p_session_key)) < 8 then
    raise exception 'invalid session';
  end if;

  select id into v_cart_id
  from shopping_carts
  where session_key = p_session_key;

  if v_cart_id is null then
    raise exception 'cart not found';
  end if;

  select coalesce(sum(sci.quantity * p.price_ghs), 0) into v_total
  from shopping_cart_items sci
  join products p on p.id = sci.product_id
  where sci.cart_id = v_cart_id
    and p.is_active = true;

  if v_total is null or v_total <= 0 then
    raise exception 'empty cart';
  end if;

  insert into orders (
    customer_name,
    customer_email,
    customer_phone,
    notes,
    total_ghs,
    status,
    cart_session_key
  )
  values (
    p_customer_name,
    p_customer_email,
    nullif(trim(p_customer_phone), ''),
    nullif(trim(p_notes), ''),
    v_total,
    'pending',
    p_session_key
  )
  returning id into v_order_id;

  insert into order_items (
    order_id,
    product_id,
    product_slug,
    product_name,
    unit_price_ghs,
    quantity
  )
  select
    v_order_id,
    p.id,
    p.slug,
    p.name,
    p.price_ghs,
    sci.quantity
  from shopping_cart_items sci
  join products p on p.id = sci.product_id
  where sci.cart_id = v_cart_id
    and p.is_active = true;

  delete from shopping_cart_items where cart_id = v_cart_id;

  return v_order_id;
end;
$$;

revoke all on function public.create_shop_order(text, text, text, text, text) from public;
grant execute on function public.create_shop_order(text, text, text, text, text) to service_role;

-- ---------------------------------------------------------------------------
-- Row level security
-- ---------------------------------------------------------------------------

alter table public.product_categories enable row level security;
alter table public.products enable row level security;
alter table public.shopping_carts enable row level security;
alter table public.shopping_cart_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- Public read categories
create policy "Anyone can read product categories"
  on public.product_categories
  for select
  to anon, authenticated
  using (true);

create policy "Authenticated users manage product categories"
  on public.product_categories
  for all
  to authenticated
  using (true)
  with check (true);

-- Products: storefront only sees active rows (applies to anon and logged-in visitors).
-- Admin listing/editing inactive SKUs uses the service role in Next.js (getSupabaseAdmin).
create policy "Public reads active products only"
  on public.products
  for select
  to anon, authenticated
  using (is_active = true);

-- Carts: no policies → only service role (server actions)

-- Orders (admin dashboard)
create policy "Authenticated users read orders"
  on public.orders
  for select
  to authenticated
  using (true);

create policy "Authenticated users update orders"
  on public.orders
  for update
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated users read order items"
  on public.order_items
  for select
  to authenticated
  using (true);

-- ---------------------------------------------------------------------------
-- Seed catalog (idempotent)
-- ---------------------------------------------------------------------------

insert into public.product_categories (slug, name, description, sort_order)
values
  ('ppe', 'PPE & safety wear', 'Hi-vis, gloves, and protective equipment for compliant site work.', 10),
  ('janitorial', 'Janitorial supplies', 'Concentrates, tools, and consumables for commercial cleaning programmes.', 20),
  ('washroom', 'Washroom', 'Dispensers, refills, and hygiene products for busy facilities.', 30),
  ('grounds', 'Grounds & exterior', 'Outdoor maintenance tools and consumables for your estate.', 40),
  ('safety-equipment', 'Safety equipment', 'Signage, barriers, and workplace safety essentials.', 50),
  ('lighting', 'Lighting & electrical', 'Portable lighting and site electrics for maintenance teams.', 60)
on conflict (slug) do nothing;

insert into public.products (
  category_id, slug, name, summary, description, price_ghs, price_label, badge, is_active
)
select c.id, v.slug, v.name, v.summary, v.description, v.price_ghs, v.price_label, v.badge, true
from public.product_categories c
join (values
  ('ppe', 'ppe-starter-kit', 'Site PPE starter kit',
   'High-visibility vests, gloves, and eye protection bundled for small teams.',
   'Everything a supervisor needs to issue baseline PPE on day one: two hi-vis vests (adjustable), nitrile glove box (100), clear safety specs, and a weatherproof carry bag. Ideal for inductions and short-term contractors.',
   120, 'GH₵ 120', 'Popular'),
  ('ppe', 'high-vis-jacket-class2', 'Class 2 hi-vis jacket',
   'Breathable shell with reflective tape for road-adjacent work.',
   'ANSI/ISEA-inspired Class 2 layout with 360° reflective tape, zip front, and pen pockets. Water-resistant outer; mesh lining for West African heat.',
   95, 'GH₵ 95', null),
  ('ppe', 'nitrile-gloves-box', 'Nitrile gloves (box of 100)',
   'Powder-free 5 mil disposable gloves — medium duty.',
   'Latex-free nitrile for cleaning, light maintenance, and inspection tasks. Textured fingertips; suitable for most janitorial concentrates when paired with SDS guidance.',
   48, 'GH₵ 48', 'New'),
  ('janitorial', 'janitorial-concentrates', 'Professional cleaning concentrates',
   'Commercial-grade floor and surface formulas sized for routine programmes.',
   '2L twin-pack: neutral floor cleaner and multi-surface degreaser. Dilution ratios printed on label; compatible with autoscrubbers and mop buckets.',
   45, 'GH₵ 45', null),
  ('janitorial', 'floor-cleaner-5l', 'Heavy-traffic floor cleaner (5L)',
   'Low-foam formula for daily scrubbing of hard floors.',
   'Designed for retail and lobby traffic. Effective on vinyl, ceramic, and sealed concrete. Follow dilution chart; rinse on food-prep adjacent areas per your HACCP plan.',
   62, 'GH₵ 62', null),
  ('janitorial', 'microfibre-mop-kit', 'Flat mop starter kit',
   'Aluminium frame, three pads, and 10L bucket with wringer.',
   'Colour-coded pads help avoid cross-contamination between zones. Lightweight frame for multi-floor routes.',
   135, 'GH₵ 135', null),
  ('washroom', 'washroom-dispensers', 'Washroom dispenser set',
   'Slimline soap and towel dispensers — compatible with standard refills.',
   'Wall-mount pair: foam soap and folded towel. Keyed lock; matte white finish. Fixings included for brick and stud walls.',
   210, 'GH₵ 210', 'New'),
  ('washroom', 'paper-towel-rolls-case', 'Paper towel rolls (case of 6)',
   'High-absorbency rolls for busy washrooms.',
   'Fits most 200–230 mm auto-cut dispensers. Individually wrapped rolls for clean storage.',
   88, 'GH₵ 88', null),
  ('grounds', 'grounds-care-bundle', 'Grounds care bundle',
   'Seasonal trimmer line, hand tools, and storage tote for grounds teams.',
   'Includes 2.4 mm trimmer line spool, steel rake, bypass shears, and 45L contractor tote. A practical restock for small estates.',
   350, 'GH₵ 350', null),
  ('grounds', 'hedge-trimmer-blades', 'Hedge trimmer blade set',
   'Replacement dual-action blades for common cordless models.',
   'Check compatibility list in the datasheet before ordering. Hardened steel; includes mounting hardware.',
   142, 'GH₵ 142', null),
  ('safety-equipment', 'safety-signage-pack', 'Safety signage pack',
   'Weather-resistant wayfinding and hazard markers for yards and warehouses.',
   '12-piece set: forklift crossing, PPE required, fire assembly, and blank dry-erase panels. UV-stable PVC; pre-drilled corners.',
   95, 'GH₵ 95', null),
  ('safety-equipment', 'first-aid-cabinet-refill', 'Workplace first-aid refill pack',
   'Bandages, dressings, and gloves to top up wall cabinets.',
   'Not a substitute for certified medical supply contracts — use as interim restock for BS 8599-1 style cabinets. Check expiry on receipt.',
   78, 'GH₵ 78', null),
  ('lighting', 'led-work-area-light', 'LED work-area light',
   'Rechargeable portable flood for maintenance bays and night inspections.',
   '4500 lm peak, 3-hour runtime at high output, IP54. Magnetic base and folding stand; USB-C charge port for phone top-ups.',
   165, 'GH₵ 165', null),
  ('lighting', 'extension-cable-reel-25m', 'Cable reel 25 m (13 A)',
   'Thermal reset and neon power indicator for site use.',
   'Heavy-duty drum with 25 m of 1.5 mm² cable. Use in dry environments; unwind fully before load per safety guidance.',
   198, 'GH₵ 198', 'Popular')
) as v(cat_slug, slug, name, summary, description, price_ghs, price_label, badge)
  on c.slug = v.cat_slug
on conflict (slug) do nothing;
