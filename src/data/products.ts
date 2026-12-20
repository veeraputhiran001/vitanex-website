import type {
  BandageGradeOption,
  BandageWidthOption,
  Product,
} from '@/types/product';

export const BANDAGE_WIDTH_OPTIONS: readonly BandageWidthOption[] = [
  '5 cm',
  '7.5 cm',
  '10 cm',
  '15 cm',
] as const;

export const BANDAGE_GRADE_OPTIONS: readonly BandageGradeOption[] = [
  'Economy',
  'Standard',
  'Specification-based',
] as const;

/**
 * Temporary Phase 2 local product dataset structured identically to the Phase 3
 * Supabase `products` table. Only active, verified products are listed.
 */
export const INITIAL_PRODUCTS: readonly Product[] = [
  {
    id: 'prod-cotton-roller-bandage',
    name: 'Cotton Roller Bandage',
    slug: 'cotton-roller-bandage',
    description:
      'Cotton roller bandages sourced for healthcare distribution and institutional supply requirements. Available in multiple widths, with specifications and packaging based on customer requirements.',
    category: 'Cotton Roller Bandages',
    image_url: '/products/cotton-roller-bandage.jpg',
    specifications: {
      widths_cm: [5, 7.5, 10, 15],
      available_widths: ['5 cm', '7.5 cm', '10 cm', '15 cm'],
      length: 'Requirement-based',
      grades: ['Economy', 'Standard', 'Specification-based'],
      sterility: 'Non-sterile, subject to product verification',
      packaging: 'Based on agreed requirements',
      supply_type: 'Bulk / Wholesale',
    },
    is_active: true,
    created_at: '2026-01-01T00:00:00.000Z',
  },
] as const;
