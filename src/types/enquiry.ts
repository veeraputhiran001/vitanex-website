import type { BandageGradeOption, BandageWidthOption } from './product';

export type BuyerCategoryOption =
  | 'Distributor'
  | 'Wholesaler'
  | 'Hospital'
  | 'Clinic / Nursing Home'
  | 'Medical Retailer'
  | 'Other';

export type PackagingPreferenceOption =
  | 'Standard Bulk Poly Pack'
  | 'Corrugated Carton / Box'
  | 'Custom / Buyer-Specified'
  | 'No Preference';

export type EnquiryStatus =
  | 'new'
  | 'contacted'
  | 'quotation_sent'
  | 'converted'
  | 'closed';

export interface EnquiryPrefill {
  product_id?: string;
  product_name?: string;
  width?: BandageWidthOption[];
  grade?: BandageGradeOption;
  length?: string;
  monthly_quantity?: number;
}

export interface EnquirySubmissionPayload {
  customer_name: string;
  company_name: string;
  buyer_category: BuyerCategoryOption;
  phone: string;
  email?: string;
  city: string;
  state: string;
  product_id?: string | null;
  product_name: string;
  width: BandageWidthOption[];
  grade: BandageGradeOption;
  length?: string;
  monthly_quantity: number;
  packaging_preference?: PackagingPreferenceOption | '';
  message?: string;
  /** Silent anti-spam honeypot field — should remain empty for real users. */
  website?: string;
}

export interface EnquirySubmissionResult {
  success: boolean;
  enquiryId?: string;
  message: string;
}
