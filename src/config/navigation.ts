import type { NavItem } from '@/types/business';

export const MAIN_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Products', path: '/products' },
  { label: 'Quality & Supply', path: '/quality-supply' },
  { label: 'Why VITANEX', path: '/why-vitanex' },
  { label: 'Contact Us', path: '/contact' },
] as const;

export const FOOTER_QUICK_LINKS: readonly NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Products', path: '/products' },
  { label: 'Quality & Supply', path: '/quality-supply' },
  { label: 'Why VITANEX', path: '/why-vitanex' },
  { label: 'Industries We Serve', path: '/industries' },
  { label: 'Contact Us', path: '/contact' },
] as const;

export const FOOTER_PRODUCT_LINKS: readonly NavItem[] = [
  { label: 'Cotton Roller Bandages', path: '/products/cotton-roller-bandage' },
  { label: 'All Healthcare Products', path: '/products' },
  { label: 'Request Bulk Quotation', path: '/contact#quote-form' },
] as const;

export const LEGAL_LINKS: readonly NavItem[] = [
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Terms & Conditions', path: '/terms-and-conditions' },
] as const;
