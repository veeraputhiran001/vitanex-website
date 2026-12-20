import { describe, expect, it } from 'vitest';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import { getActiveProducts, getProductBySlug } from '@/services/productService';
import { submitEnquiry } from '@/services/enquiryService';

describe('Phase 3 Supabase Integration Layer', () => {
  it('safely detects unconfigured placeholder environment without crashing', () => {
    // In test environment without live .env credentials, client stays null and falls back cleanly
    expect(isSupabaseConfigured).toBe(false);
    expect(supabase).toBeNull();
  });

  it('returns active Cotton Roller Bandage products through productService', async () => {
    const products = await getActiveProducts();
    expect(products.length).toBeGreaterThanOrEqual(1);
    expect(products[0]?.slug).toBe('cotton-roller-bandage');
    expect(products[0]?.is_active).toBe(true);

    const detail = await getProductBySlug('cotton-roller-bandage');
    expect(detail?.name).toBe('Cotton Roller Bandage');

    const missing = await getProductBySlug('does-not-exist');
    expect(missing).toBeNull();
  });

  it('validates and processes enquiry payloads in local preview mode', async () => {
    const result = await submitEnquiry({
      customer_name: 'Karthik Rajan',
      company_name: 'Southern Medical Traders',
      buyer_category: 'Wholesaler',
      phone: '+91 9876543210',
      email: 'karthik@southernmed.example',
      city: 'Rajapalayam',
      state: 'Tamil Nadu',
      product_id: 'prod-cotton-roller-bandage',
      product_name: 'Cotton Roller Bandage',
      width: ['5 cm', '10 cm'],
      grade: 'Standard',
      length: '4 m stretched',
      monthly_quantity: 5000,
      packaging_preference: 'Corrugated Carton / Box',
      message: 'Need regular monthly dispatch quote.',
      website: '',
    });

    expect(result.success).toBe(true);
    expect(result.enquiryId).toBeTruthy();
    expect(result.message).toContain('VITANEX Healthcare');
  });

  it('rejects invalid phone numbers before network invocation', async () => {
    await expect(
      submitEnquiry({
        customer_name: 'Karthik Rajan',
        company_name: 'Southern Medical Traders',
        buyer_category: 'Wholesaler',
        phone: '12345',
        city: 'Rajapalayam',
        state: 'Tamil Nadu',
        product_name: 'Cotton Roller Bandage',
        width: ['5 cm'],
        grade: 'Standard',
        monthly_quantity: 1000,
      }),
    ).rejects.toThrow(/valid 10-digit Indian mobile/i);
  });
});
