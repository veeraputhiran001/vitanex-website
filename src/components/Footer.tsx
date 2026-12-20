import { Link } from 'react-router-dom';
import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { Container } from '@/components/ui/Container';
import { BUSINESS_CONFIG } from '@/config/business';
import {
  FOOTER_PRODUCT_LINKS,
  FOOTER_QUICK_LINKS,
  LEGAL_LINKS,
} from '@/config/navigation';

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0B1D36] text-white">
      {/* Subtle luminous top sky-cyan hairline */}
      <div
        aria-hidden="true"
        className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#38BDF8]/65 to-transparent"
      />
      {/* Ambient dark-section blue glow */}
      <div
        aria-hidden="true"
        className="vx-orb-b pointer-events-none absolute -top-32 right-[12%] h-80 w-80 rounded-full bg-[#0EA5E9]/12 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[8%] h-72 w-72 rounded-full bg-[#06B6D4]/10 blur-[100px]"
      />

      <Container className="relative py-14 sm:py-18">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Column 1: Preserved Brand logo and company introduction */}
          <div className="space-y-4">
            <Link
              to="/"
              aria-label={`${BUSINESS_CONFIG.brandName} — Home`}
              className="inline-flex rounded-lg focus-visible:outline-2 focus-visible:outline-[#38BDF8]"
            >
              <BrandLogo variant="white" />
            </Link>
            <p className="text-sm font-medium text-[#7DD3FC]">
              {BUSINESS_CONFIG.tagline}
            </p>
            <p className="text-sm leading-relaxed text-white/75">
              A healthcare products distribution partner connecting selected
              manufacturing sources in Chatrapatti with healthcare buyers across
              India.
            </p>
          </div>

          {/* Column 2: Quick links */}
          <div>
            <h3 className="font-display text-sm font-semibold tracking-[0.14em] text-[#7DD3FC] uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_QUICK_LINKS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="inline-flex items-center text-sm text-white/75 transition-all duration-150 hover:translate-x-0.5 hover:text-[#BAE6FD]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Product categories */}
          <div>
            <h3 className="font-display text-sm font-semibold tracking-[0.14em] text-[#7DD3FC] uppercase">
              Products
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_PRODUCT_LINKS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="inline-flex items-center text-sm text-white/75 transition-all duration-150 hover:translate-x-0.5 hover:text-[#BAE6FD]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact information */}
          <div>
            <h3 className="font-display text-sm font-semibold tracking-[0.14em] text-[#7DD3FC] uppercase">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li>
                <a
                  href={`mailto:${BUSINESS_CONFIG.email}`}
                  className="inline-flex items-start gap-2.5 transition-colors duration-150 hover:text-white"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                  <span>{BUSINESS_CONFIG.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_CONFIG.phoneHref}
                  className="inline-flex items-start gap-2.5 transition-colors duration-150 hover:text-white"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                  <span>{BUSINESS_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_CONFIG.address.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 transition-colors duration-150 hover:text-white"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                  <span>
                    {BUSINESS_CONFIG.address.line1}
                    <br />
                    {BUSINESS_CONFIG.address.line2}
                    <br />
                    {BUSINESS_CONFIG.address.cityDistrict},{' '}
                    {BUSINESS_CONFIG.address.state},{' '}
                    {BUSINESS_CONFIG.address.country}.
                  </span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.coverage}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>{BUSINESS_CONFIG.copyright}</p>
          <div className="flex flex-wrap items-center gap-5">
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="transition-colors duration-150 hover:text-[#BAE6FD]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
