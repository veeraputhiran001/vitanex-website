import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, Phone, X } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';
import { Magnetic } from '@/components/motion/Magnetic';
import { BUSINESS_CONFIG } from '@/config/business';
import { MAIN_NAV_ITEMS } from '@/config/navigation';
import { useScrolled } from '@/hooks/useScrolled';
import { cn } from '@/utils/cn';

export function Header() {
  const { pathname } = useLocation();
  const [drawerOpenPath, setDrawerOpenPath] = useState<string | null>(null);
  const mobileMenuOpen = drawerOpenPath === pathname;
  const isScrolled = useScrolled(16);

  // Close drawer on Escape and lock body scroll while open
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpenPath(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 w-full transition-[background-color,box-shadow,border-color,backdrop-filter] duration-300',
          isScrolled
            ? 'border-b border-[#BAE6FD]/70 bg-white/82 shadow-[var(--shadow-header)] backdrop-blur-xl'
            : 'border-b border-[#E0F2FE]/70 bg-white/65 backdrop-blur-md',
        )}
      >
        <Container className="flex h-18 items-center justify-between gap-4 sm:h-20">
          {/* Left: Preserved Brand Logo (exact, unmodified) */}
          <Link
            to="/"
            aria-label={`${BUSINESS_CONFIG.brandName} — Home`}
            className="shrink-0 rounded-xl transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[#0EA5E9]"
          >
            <BrandLogo variant="horizontal" />
          </Link>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-0.5 rounded-2xl border border-[#E0F2FE]/90 bg-[#F0F9FF]/75 p-1 backdrop-blur-md lg:flex"
          >
            {MAIN_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative rounded-xl px-3.5 py-2 text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'bg-white font-semibold text-navy shadow-[0_2px_10px_-3px_rgba(15,39,71,0.12)]'
                      : 'text-slate hover:bg-white/70 hover:text-navy',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive ? (
                      <span
                        aria-hidden="true"
                        className="absolute right-3.5 bottom-1 left-3.5 h-[2px] rounded-full bg-gradient-to-r from-[#0284C7] to-[#06B6D4]"
                      />
                    ) : null}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: Header CTA + Mobile Trigger */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Magnetic strength={0.18} className="hidden sm:inline-flex">
              <ButtonLink
                to="/contact#quote-form"
                variant="primary"
                size="sm"
              >
                Request a Quote
                <ArrowRight className="vx-arrow h-3.5 w-3.5" aria-hidden="true" />
              </ButtonLink>
            </Magnetic>

            <button
              type="button"
              onClick={() => setDrawerOpenPath(pathname)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="vx-pressable inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#CBE5F6] bg-white/90 text-navy hover:bg-ice lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!mobileMenuOpen}
        className={cn(
          'fixed inset-0 z-50 lg:hidden',
          mobileMenuOpen ? 'pointer-events-auto' : 'pointer-events-none',
        )}
      >
        {/* Backdrop */}
        <div
          onClick={() => setDrawerOpenPath(null)}
          className={cn(
            'vx-drawer-backdrop fixed inset-0 bg-[#0F2747]/45 backdrop-blur-[4px]',
            mobileMenuOpen ? 'opacity-100' : 'opacity-0',
          )}
        />

        {/* Slide-in Panel */}
        <div
          className={cn(
            'vx-drawer-panel fixed top-0 right-0 flex h-full w-full max-w-xs flex-col border-l border-[#BAE6FD]/60 bg-white/95 shadow-2xl backdrop-blur-xl',
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full',
          )}
        >
          <div className="flex items-center justify-between border-b border-[#E0F2FE] px-5 py-4">
            <Link
              to="/"
              onClick={() => setDrawerOpenPath(null)}
              aria-label={`${BUSINESS_CONFIG.brandName} — Home`}
            >
              <BrandLogo variant="horizontal" />
            </Link>
            <button
              type="button"
              onClick={() => setDrawerOpenPath(null)}
              aria-label="Close navigation menu"
              className="vx-pressable inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#CBE5F6] text-navy hover:bg-ice"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation links" className="flex-1 overflow-y-auto px-4 py-5">
            <ul className="space-y-1.5">
              {MAIN_NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    onClick={() => setDrawerOpenPath(null)}
                    className={({ isActive }) =>
                      cn(
                        'flex min-h-11 items-center justify-between rounded-xl px-4 py-2.5 text-base font-medium transition-all duration-150',
                        isActive
                          ? 'bg-gradient-to-r from-[#F0F9FF] to-[#E0F2FE] font-semibold text-navy'
                          : 'text-slate hover:bg-ice/80 hover:text-navy',
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{item.label}</span>
                        {isActive ? (
                          <span
                            className="h-2 w-2 rounded-full bg-gradient-to-r from-[#0284C7] to-[#06B6D4]"
                            aria-hidden="true"
                          />
                        ) : null}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-3 border-t border-[#E0F2FE] bg-[#F0F9FF]/80 p-5">
            <ButtonLink
              to="/contact#quote-form"
              variant="primary"
              size="md"
              className="w-full"
              onClick={() => setDrawerOpenPath(null)}
            >
              Request a Quote
              <ArrowRight className="vx-arrow h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <a
              href={BUSINESS_CONFIG.phoneHref}
              className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#BAE6FD] bg-white px-4 py-2.5 text-sm font-medium text-navy transition-colors hover:bg-ice"
            >
              <Phone className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
              <span>{BUSINESS_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
