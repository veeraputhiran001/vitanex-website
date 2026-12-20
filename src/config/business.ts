import type { BusinessConfig } from '@/types/business';

/**
 * Central business configuration for VITANEX Healthcare.
 * All contact details, legal lines, and address references must come from here.
 *
 * NOTE: Confirm phone/WhatsApp (+91 9876543210) and production VITE_SITE_URL before launch.
 */
export const BUSINESS_CONFIG: BusinessConfig = {
  brandName: 'VITANEX Healthcare',
  shortName: 'VITANEX',
  tagline: 'Delivering Care. Building on Trust.',
  businessModel: 'Healthcare Products Distribution',
  email: 'vitanex@gmail.com',
  phoneDisplay: '+91 9876543210',
  phoneHref: 'tel:+919876543210',
  whatsappNumber: '919876543210',
  whatsappHref: 'https://wa.me/919876543210',
  coverage: 'Pan India (subject to service availability).',
  address: {
    line1: '20 A/1, North Street,',
    line2: 'Ayyanapuram, Chatrapatti Post - 626 102,',
    cityDistrict: 'Rajapalayam',
    state: 'Tamil Nadu',
    country: 'India',
    formatted:
      '20 A/1, North Street, Ayyanapuram, Chatrapatti Post - 626 102, Rajapalayam, Tamil Nadu, India.',
    mapsQueryUrl:
      'https://maps.google.com/?q=20+A/1+North+Street+Ayyanapuram+Chatrapatti+626102+Rajapalayam+Tamil+Nadu+India',
  },
  copyright: '© 2026 VITANEX Healthcare. All Rights Reserved.',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://vitanex-healthcare.vercel.app',
};
