import { z } from 'zod';
import type {
  BuyerCategoryOption,
  PackagingPreferenceOption,
} from '@/types/enquiry';
import type { BandageGradeOption, BandageWidthOption } from '@/types/product';

export const BUYER_CATEGORY_OPTIONS: readonly BuyerCategoryOption[] = [
  'Distributor',
  'Wholesaler',
  'Hospital',
  'Clinic / Nursing Home',
  'Medical Retailer',
  'Other',
] as const;

export const PACKAGING_PREFERENCE_OPTIONS: readonly PackagingPreferenceOption[] = [
  'Standard Bulk Poly Pack',
  'Corrugated Carton / Box',
  'Custom / Buyer-Specified',
  'No Preference',
] as const;

const WIDTH_VALUES = ['5 cm', '7.5 cm', '10 cm', '15 cm'] as const satisfies readonly BandageWidthOption[];
const GRADE_VALUES = ['Economy', 'Standard', 'Specification-based'] as const satisfies readonly BandageGradeOption[];
const BUYER_VALUES = [
  'Distributor',
  'Wholesaler',
  'Hospital',
  'Clinic / Nursing Home',
  'Medical Retailer',
  'Other',
] as const satisfies readonly BuyerCategoryOption[];
const PACKAGING_VALUES = [
  'Standard Bulk Poly Pack',
  'Corrugated Carton / Box',
  'Custom / Buyer-Specified',
  'No Preference',
] as const satisfies readonly PackagingPreferenceOption[];

/**
 * Validates Indian 10-digit mobile numbers (allowing optional +91 / 91 / 0 prefix, spaces, or hyphens).
 */
export function normalizeIndianPhone(input: string): string {
  const digitsOnly = input.replace(/[^\d]/g, '');
  if (digitsOnly.length === 12 && digitsOnly.startsWith('91')) {
    return digitsOnly.slice(2);
  }
  if (digitsOnly.length === 11 && digitsOnly.startsWith('0')) {
    return digitsOnly.slice(1);
  }
  return digitsOnly;
}

export function isValidIndianMobile(input: string): boolean {
  const normalized = normalizeIndianPhone(input);
  return /^[6-9]\d{9}$/.test(normalized);
}

export const enquiryFormSchema = z.object({
  customer_name: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(120, 'Name must be 120 characters or fewer.'),
  company_name: z
    .string()
    .trim()
    .min(2, 'Please enter your company or institution name.')
    .max(160, 'Company name must be 160 characters or fewer.'),
  buyer_category: z.enum(BUYER_VALUES, {
    message: 'Please select your buyer category.',
  }),
  phone: z
    .string()
    .trim()
    .min(1, 'Please enter your mobile number.')
    .refine(isValidIndianMobile, {
      message: 'Enter a valid 10-digit Indian mobile number (starting with 6–9).',
    }),
  email: z
    .string()
    .trim()
    .refine((value) => value === '' || z.string().email().safeParse(value).success, {
      message: 'Please enter a valid email address.',
    }),
  city: z
    .string()
    .trim()
    .min(2, 'Please enter your city.')
    .max(100, 'City name must be 100 characters or fewer.'),
  state: z.string().trim().min(2, 'Please select your state.'),
  product_id: z.string().optional(),
  product_name: z.string().trim().min(1, 'Please select a product.'),
  width: z
    .array(z.enum(WIDTH_VALUES))
    .min(1, 'Please select at least one bandage width.'),
  grade: z.enum(GRADE_VALUES, {
    message: 'Please select a product grade.',
  }),
  length: z
    .string()
    .trim()
    .max(80, 'Length specification must be 80 characters or fewer.')
    .optional(),
  monthly_quantity: z
    .number({
      message: 'Please enter an estimated positive monthly quantity.',
    })
    .int('Quantity must be a whole number.')
    .positive('Monthly quantity must be greater than 0.')
    .max(10_000_000, 'Please enter a realistic monthly roll quantity.'),
  packaging_preference: z
    .union([z.literal(''), z.enum(PACKAGING_VALUES)])
    .optional(),
  message: z
    .string()
    .trim()
    .max(1500, 'Additional information must be 1500 characters or fewer.')
    .optional(),
});

export type EnquiryFormValues = z.infer<typeof enquiryFormSchema>;
