import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { QuoteForm } from '@/components/QuoteForm';
import Products from '@/pages/Products';
import ProductDetails from '@/pages/ProductDetails';
import {
  enquiryFormSchema,
  isValidIndianMobile,
  normalizeIndianPhone,
} from '@/utils/enquiryValidation';
import { buildEnquiryWhatsAppUrl } from '@/utils/whatsapp';
import * as enquiryService from '@/services/enquiryService';

describe('Phase 2 Validation, WhatsApp & Page Flows', () => {
  it('validates and normalizes Indian mobile numbers', () => {
    expect(normalizeIndianPhone('+91 98765-43210')).toBe('9876543210');
    expect(normalizeIndianPhone('09876543210')).toBe('9876543210');
    expect(isValidIndianMobile('9876543210')).toBe(true);
    expect(isValidIndianMobile('+91 9876543210')).toBe(true);
    expect(isValidIndianMobile('1234567890')).toBe(false);
    expect(isValidIndianMobile('98765')).toBe(false);
  });

  it('rejects invalid enquiry payloads and accepts valid ones', () => {
    const validResult = enquiryFormSchema.safeParse({
      customer_name: 'Arun Prakash',
      company_name: 'Madurai Surgical Distributors',
      buyer_category: 'Distributor',
      phone: '+91 9876543210',
      email: '',
      city: 'Madurai',
      state: 'Tamil Nadu',
      product_id: 'prod-cotton-roller-bandage',
      product_name: 'Cotton Roller Bandage',
      width: ['5 cm', '10 cm'],
      grade: 'Standard',
      length: '4 m',
      monthly_quantity: 2500,
      packaging_preference: 'Standard Bulk Poly Pack',
      message: '',
    });
    expect(validResult.success).toBe(true);

    const invalidResult = enquiryFormSchema.safeParse({
      customer_name: 'A',
      company_name: '',
      buyer_category: 'Distributor',
      phone: '11111',
      email: 'not-an-email',
      city: '',
      state: '',
      product_name: 'Cotton Roller Bandage',
      width: [],
      grade: 'Standard',
      monthly_quantity: 0,
    });
    expect(invalidResult.success).toBe(false);
  });

  it('builds a formatted WhatsApp URL only with explicit summary fields', () => {
    const url = buildEnquiryWhatsAppUrl({
      company_name: 'Apex Med',
      product_name: 'Cotton Roller Bandage',
      width: ['5 cm', '15 cm'],
      grade: 'Economy',
      monthly_quantity: 500,
    });

    expect(url.startsWith('https://wa.me/919876543210?text=')).toBe(true);
    const decoded = decodeURIComponent(url.split('?text=')[1] ?? '');
    expect(decoded).toContain('Apex Med');
    expect(decoded).toContain('Cotton Roller Bandage');
    expect(decoded).toContain('5 cm, 15 cm');
    expect(decoded).toContain('500 rolls');
  });

  it('renders Products page dynamically and filters by search', async () => {
    render(
      <MemoryRouter>
        <Products />
      </MemoryRouter>,
    );

    expect(await screen.findByText('Cotton Roller Bandage')).toBeInTheDocument();
    expect(screen.getByText('5 cm')).toBeInTheDocument();
    expect(screen.getByText('15 cm')).toBeInTheDocument();

    const searchInput = screen.getByLabelText(/search products/i);
    fireEvent.change(searchInput, { target: { value: 'nonexistent-item' } });
    expect(screen.getByText(/no matching products/i)).toBeInTheDocument();
  });

  it('prefills QuoteForm from ProductDetails selection', async () => {
    render(
      <MemoryRouter initialEntries={['/products/cotton-roller-bandage']}>
        <Routes>
          <Route path="/products/:slug" element={<ProductDetails />} />
          <Route path="/contact" element={<QuoteForm />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(await screen.findByRole('heading', { name: 'Cotton Roller Bandage' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: '15 cm' }));
    fireEvent.change(screen.getByLabelText(/required length/i), {
      target: { value: '5 m stretched' },
    });
    fireEvent.click(
      screen.getByRole('button', { name: /request quotation with selected specifications/i }),
    );

    await waitFor(() => {
      expect(screen.getByLabelText(/length/i)).toHaveValue('5 m stretched');
    });
    expect(screen.getByRole('button', { name: '15 cm' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('preserves entered data and displays error banner when submission fails', async () => {
    const spy = vi
      .spyOn(enquiryService, 'submitEnquiry')
      .mockRejectedValueOnce(new Error('Network unavailable'));

    render(
      <MemoryRouter initialEntries={['/contact']}>
        <QuoteForm />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByLabelText(/full name/i), {
      target: { value: 'Meena Sundaram' },
    });
    fireEvent.change(screen.getByLabelText(/company name/i), {
      target: { value: 'Kovai Surgical Supply' },
    });
    fireEvent.change(screen.getByLabelText(/phone number/i), {
      target: { value: '9876543210' },
    });
    fireEvent.change(screen.getByLabelText(/city/i), {
      target: { value: 'Coimbatore' },
    });
    fireEvent.change(screen.getByLabelText(/state/i), {
      target: { value: 'Tamil Nadu' },
    });

    fireEvent.click(screen.getByRole('button', { name: /submit enquiry/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Network unavailable');
    expect(screen.getByLabelText(/full name/i)).toHaveValue('Meena Sundaram');
    expect(screen.getByLabelText(/company name/i)).toHaveValue('Kovai Surgical Supply');

    spy.mockRestore();
  });
});
