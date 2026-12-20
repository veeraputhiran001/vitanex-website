import { describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Contact from '@/pages/Contact';
import ThankYou from '@/pages/ThankYou';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { QuoteForm } from '@/components/QuoteForm';
import { BUSINESS_CONFIG } from '@/config/business';
import * as enquiryService from '@/services/enquiryService';

describe('Phase 4 Notifications, Contact Links & WhatsApp Integration', () => {
  it('renders click-to-call, click-to-email, WhatsApp, and map links on Contact page', async () => {
    render(
      <MemoryRouter>
        <Contact />
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole('link', { name: new RegExp(BUSINESS_CONFIG.email, 'i') }),
    ).toHaveAttribute('href', `mailto:${BUSINESS_CONFIG.email}`);

    expect(
      screen.getByRole('link', { name: /phone.*click to call directly/i }),
    ).toHaveAttribute('href', BUSINESS_CONFIG.phoneHref);

    expect(
      screen.getByRole('link', { name: /whatsapp.*open whatsapp conversation/i }),
    ).toHaveAttribute('href', BUSINESS_CONFIG.whatsappHref);

    expect(
      screen.getByRole('link', { name: /view map & directions/i }),
    ).toHaveAttribute('href', BUSINESS_CONFIG.address.mapsQueryUrl);
  });

  it('renders floating WhatsAppButton pointing to the central business WhatsApp number', () => {
    render(<WhatsAppButton />);
    const link = screen.getByRole('link', { name: /chat with vitanex healthcare on whatsapp/i });
    expect(link).toHaveAttribute('href', BUSINESS_CONFIG.whatsappHref);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders complete enquiry confirmation, ref ID, specs, and optional WhatsApp link on ThankYou', () => {
    render(
      <MemoryRouter
        initialEntries={[
          {
            pathname: '/thank-you',
            state: {
              enquiryId: '12345678-abcd-efgh-ijkl-123456789012',
              summary: {
                customer_name: 'Priya Nair',
                company_name: 'SouthCare Distributors',
                buyer_category: 'Distributor',
                phone: '9876543210',
                city: 'Kochi',
                state: 'Kerala',
                product_name: 'Cotton Roller Bandage',
                width: ['7.5 cm', '15 cm'],
                grade: 'Standard',
                length: '4 m stretched',
                monthly_quantity: 4000,
                packaging_preference: 'Corrugated Carton / Box',
              },
            },
          },
        ]}
      >
        <ThankYou />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: /enquiry received/i })).toBeInTheDocument();
    expect(screen.getByText('Ref: 12345678')).toBeInTheDocument();
    expect(screen.getByText('7.5 cm, 15 cm')).toBeInTheDocument();
    expect(screen.getByText('4 m stretched')).toBeInTheDocument();
    expect(screen.getByText('Corrugated Carton / Box')).toBeInTheDocument();

    const waLink = screen.getByRole('link', { name: /follow up via whatsapp/i });
    expect(waLink.getAttribute('href')).toContain('https://wa.me/919876543210?text=');
  });

  it('disables submit button while an enquiry request is in flight', async () => {
    let resolveRequest!: (value: { success: boolean; message: string }) => void;
    const spy = vi.spyOn(enquiryService, 'submitEnquiry').mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveRequest = resolve;
        }),
    );

    render(
      <MemoryRouter initialEntries={['/contact']}>
        <QuoteForm />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByLabelText(/full name/i), {
      target: { value: 'Suresh Babu' },
    });
    fireEvent.change(screen.getByLabelText(/company name/i), {
      target: { value: 'Trichy Med Supply' },
    });
    fireEvent.change(screen.getByLabelText(/phone number/i), {
      target: { value: '9876543210' },
    });
    fireEvent.change(screen.getByLabelText(/city/i), {
      target: { value: 'Trichy' },
    });
    fireEvent.change(screen.getByLabelText(/state/i), {
      target: { value: 'Tamil Nadu' },
    });

    const submitButton = screen.getByRole('button', { name: /submit enquiry/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /submitting enquiry/i })).toBeDisabled();
    });

    await act(async () => {
      resolveRequest({ success: true, message: 'Received' });
    });
    spy.mockRestore();
  });
});
