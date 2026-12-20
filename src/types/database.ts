import type { ProductSpecifications } from '@/types/product';

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      products: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string;
          category: string;
          image_url: string;
          specifications: ProductSpecifications;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description: string;
          category: string;
          image_url: string;
          specifications?: ProductSpecifications;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          description?: string;
          category?: string;
          image_url?: string;
          specifications?: ProductSpecifications;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      business_settings: {
        Row: {
          id: string;
          company_name: string;
          email: string;
          phone: string;
          whatsapp_number: string;
          address: string;
          coverage: string;
          logo_url: string | null;
          updated_at: string;
        };
        Insert: {
          id?: string;
          company_name: string;
          email: string;
          phone: string;
          whatsapp_number: string;
          address: string;
          coverage: string;
          logo_url?: string | null;
          updated_at?: string;
        };
        Update: {
          id?: string;
          company_name?: string;
          email?: string;
          phone?: string;
          whatsapp_number?: string;
          address?: string;
          coverage?: string;
          logo_url?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
