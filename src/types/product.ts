export type BandageWidthOption = '5 cm' | '7.5 cm' | '10 cm' | '15 cm';

export type BandageGradeOption = 'Economy' | 'Standard' | 'Specification-based';

export interface ProductSpecifications {
  widths_cm?: number[];
  available_widths?: string[];
  length?: string;
  grades?: BandageGradeOption[];
  sterility?: string;
  packaging?: string;
  supply_type?: string;
  [key: string]: string | number[] | string[] | undefined;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  image_url: string;
  specifications: ProductSpecifications;
  is_active: boolean;
  created_at: string;
}
