-- Optional storefront image: public path (/images/…) or https URL

alter table public.products
  add column if not exists image_url text;

comment on column public.products.image_url is 'Product photo: site path (e.g. /images/...) or absolute https URL.';
