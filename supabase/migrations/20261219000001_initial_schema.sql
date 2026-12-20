-- VITANEX Healthcare — Phase 3 Initial Database Schema
-- Follows Context.md Section 13 and Supabase Postgres Best Practices:
--   - UUID primary keys & timestamptz columns
--   - Explicit CHECK constraints for enum-like text columns
--   - Row Level Security (RLS) enabled on every table in public schema
--   - Least-privilege grants (no direct anon/authenticated writes)
--   - Public enquiry submission happens ONLY through the submit-enquiry Edge Function

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- 1. Products Table
-- ---------------------------------------------------------------------------
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text not null,
  category text not null,
  image_url text not null,
  specifications jsonb not null default '{}'::jsonb,
  is_active boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_products_active_category
  on public.products (category)
  where is_active = true;

create index if not exists idx_products_slug_active
  on public.products (slug)
  where is_active = true;

alter table public.products enable row level security;

-- Explicit table-level privileges
revoke all on table public.products from anon, authenticated;
grant select on table public.products to anon, authenticated;

-- Public users can read active products only
drop policy if exists "Public can view active products" on public.products;
create policy "Public can view active products"
  on public.products
  for select
  to anon, authenticated
  using (is_active = true);

-- ---------------------------------------------------------------------------
-- 2. Enquiries Table
-- ---------------------------------------------------------------------------
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  company_name text not null,
  buyer_category text not null check (
    buyer_category in (
      'Distributor',
      'Wholesaler',
      'Hospital',
      'Clinic / Nursing Home',
      'Medical Retailer',
      'Other'
    )
  ),
  phone text not null,
  email text,
  city text not null,
  state text not null,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  width jsonb not null default '[]'::jsonb,
  grade text not null check (
    grade in ('Economy', 'Standard', 'Specification-based')
  ),
  length text,
  monthly_quantity integer not null check (monthly_quantity > 0),
  packaging_preference text,
  message text,
  status text not null default 'new' check (
    status in ('new', 'contacted', 'quotation_sent', 'converted', 'closed')
  ),
  created_at timestamptz not null default now()
);

create index if not exists idx_enquiries_created_at
  on public.enquiries (created_at desc);

create index if not exists idx_enquiries_status
  on public.enquiries (status);

create index if not exists idx_enquiries_product_id
  on public.enquiries (product_id)
  where product_id is not null;

alter table public.enquiries enable row level security;

-- No direct public read/insert/update/delete; Edge Function uses service_role
revoke all on table public.enquiries from anon, authenticated;

-- ---------------------------------------------------------------------------
-- 3. Business Settings Table (Non-sensitive public contact metadata)
-- ---------------------------------------------------------------------------
create table if not exists public.business_settings (
  id uuid primary key default gen_random_uuid(),
  company_name text not null,
  email text not null,
  phone text not null,
  whatsapp_number text not null,
  address text not null,
  coverage text not null,
  logo_url text,
  updated_at timestamptz not null default now()
);

alter table public.business_settings enable row level security;

revoke all on table public.business_settings from anon, authenticated;
grant select on table public.business_settings to anon, authenticated;

drop policy if exists "Public can view business settings" on public.business_settings;
create policy "Public can view business settings"
  on public.business_settings
  for select
  to anon, authenticated
  using (true);

-- ---------------------------------------------------------------------------
-- 4. Enquiry Rate Limits Table (Internal — Edge Function service_role only)
-- ---------------------------------------------------------------------------
create table if not exists public.enquiry_rate_limits (
  id bigint generated always as identity primary key,
  ip_hash text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_enquiry_rate_limits_ip_created
  on public.enquiry_rate_limits (ip_hash, created_at desc);

alter table public.enquiry_rate_limits enable row level security;

-- Completely locked down from public roles; accessed only by service_role in Edge Function
revoke all on table public.enquiry_rate_limits from anon, authenticated;

-- ---------------------------------------------------------------------------
-- 5. Updated-at Trigger (Products & Business Settings)
-- ---------------------------------------------------------------------------
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_products_updated_at on public.products;
create trigger set_products_updated_at
  before update on public.products
  for each row
  execute function public.handle_updated_at();

drop trigger if exists set_business_settings_updated_at on public.business_settings;
create trigger set_business_settings_updated_at
  before update on public.business_settings
  for each row
  execute function public.handle_updated_at();
