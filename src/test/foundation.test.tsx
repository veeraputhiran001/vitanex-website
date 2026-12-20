import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { BUSINESS_CONFIG } from '@/config/business';
import { MAIN_NAV_ITEMS } from '@/config/navigation';

describe('Phase 1 Foundation & Design System', () => {
  it('exposes the verified VITANEX business configuration', () => {
    expect(BUSINESS_CONFIG.brandName).toBe('VITANEX Healthcare');
    expect(BUSINESS_CONFIG.tagline).toBe('Delivering Care. Building on Trust.');
    expect(BUSINESS_CONFIG.email).toBe('vitanex@gmail.com');
    expect(BUSINESS_CONFIG.whatsappHref).toBe('https://wa.me/919876543210');
  });

  it('renders Header with all main navigation links and Request a Quote CTA', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Header />
      </MemoryRouter>,
    );

    const desktopNav = screen.getByRole('navigation', { name: /main navigation/i });
    for (const item of MAIN_NAV_ITEMS) {
      expect(desktopNav).toHaveTextContent(item.label);
    }
    expect(screen.getAllByRole('link', { name: /request a quote/i }).length).toBeGreaterThan(0);
  });

  it('renders Footer with 4 sections, legal links, and copyright', () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>,
    );

    expect(screen.getByText(BUSINESS_CONFIG.tagline)).toBeInTheDocument();
    expect(screen.getByText(BUSINESS_CONFIG.email)).toBeInTheDocument();
    expect(screen.getByText(BUSINESS_CONFIG.phoneDisplay)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /privacy policy/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /terms & conditions/i })).toBeInTheDocument();
    expect(screen.getByText(BUSINESS_CONFIG.copyright)).toBeInTheDocument();
  });

  it('renders reusable Button and Card primitives cleanly', () => {
    render(
      <Card interactive>
        <Button variant="primary">Explore</Button>
      </Card>,
    );

    expect(screen.getByRole('button', { name: 'Explore' })).toBeInTheDocument();
  });
});
