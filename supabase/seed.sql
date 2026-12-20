-- VITANEX Healthcare — Initial Seed Data
-- Only verified, active initial product (Cotton Roller Bandage).
-- Future categories (gauze swabs, gauze rolls, absorbent cotton, crepe bandages)
-- must NOT be seeded as active until confirmed.

insert into public.products (
  name,
  slug,
  description,
  category,
  image_url,
  specifications,
  is_active
)
values (
  'Cotton Roller Bandage',
  'cotton-roller-bandage',
  'Cotton roller bandages sourced for healthcare distribution and institutional supply requirements. Available in multiple widths, with specifications and packaging based on customer requirements.',
  'Cotton Roller Bandages',
  '/products/cotton-roller-bandage.jpg',
  '{
    "widths_cm": [5, 7.5, 10, 15],
    "available_widths": ["5 cm", "7.5 cm", "10 cm", "15 cm"],
    "length": "Requirement-based",
    "grades": ["Economy", "Standard", "Specification-based"],
    "sterility": "Non-sterile, subject to product verification",
    "packaging": "Based on agreed requirements",
    "supply_type": "Bulk / Wholesale"
  }'::jsonb,
  true
)
on conflict (slug) do update
set
  name = excluded.name,
  description = excluded.description,
  category = excluded.category,
  image_url = excluded.image_url,
  specifications = excluded.specifications,
  is_active = excluded.is_active;

insert into public.business_settings (
  company_name,
  email,
  phone,
  whatsapp_number,
  address,
  coverage,
  logo_url
)
select
  'VITANEX Healthcare',
  'vitanex@gmail.com',
  '+91 9876543210',
  '919876543210',
  '20 A/1, North Street, Ayyanapuram, Chatrapatti Post - 626 102, Rajapalayam, Tamil Nadu, India.',
  'Pan India (subject to service availability).',
  '/logo/vitanex-horizontal.svg'
where not exists (
  select 1 from public.business_settings
);
