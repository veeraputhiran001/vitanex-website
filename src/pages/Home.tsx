import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Factory,
  Handshake,
  Layers,
  PackageCheck,
  ShieldCheck,
  SlidersHorizontal,
  Truck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '@/components/SEO';
import { Hero } from '@/components/Hero';
import { CTASection } from '@/components/CTASection';
import { ProductGrid } from '@/components/ProductGrid';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { ButtonLink } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { BUSINESS_CONFIG } from '@/config/business';
import {
  INDUSTRIES_WE_SERVE,
  SUPPLY_PROCESS_STEPS,
  VALUE_HIGHLIGHTS,
  WHY_VITANEX_PILLARS,
  type ValueHighlightItem,
  type WhyVitanexPillar,
} from '@/data/companyContent';
import { INITIAL_PRODUCTS } from '@/data/products';
import { getActiveProducts } from '@/services/productService';
import type { Product } from '@/types/product';

const HIGHLIGHT_ICONS: Record<ValueHighlightItem['iconKey'], typeof Factory> = {
  network: Factory,
  quality: ShieldCheck,
  flexible: SlidersHorizontal,
  coordination: PackageCheck,
};

const PILLAR_ICONS: Record<WhyVitanexPillar['iconKey'], typeof Award> = {
  sourcing: Factory,
  product: Layers,
  quality: ClipboardCheck,
  flexible: SlidersHorizontal,
  coordination: Truck,
  relationships: Handshake,
};

export default function Home() {
  const [products, setProducts] = useState<Product[]>(() => [...INITIAL_PRODUCTS]);

  useEffect(() => {
    let active = true;
    getActiveProducts()
      .then((list) => {
        if (active) setProducts(list);
      })
      .catch(() => {
        // Keep seeded initial products if background refresh fails
      });
    return () => {
      active = false;
    };
  }, []);

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BUSINESS_CONFIG.brandName,
    description:
      'Healthcare products distribution company connecting selected manufacturing partners with healthcare buyers across India.',
    url: BUSINESS_CONFIG.siteUrl,
    email: BUSINESS_CONFIG.email,
    telephone: BUSINESS_CONFIG.phoneDisplay,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '20 A/1, North Street, Ayyanapuram, Chatrapatti Post',
      addressLocality: 'Rajapalayam',
      addressRegion: 'Tamil Nadu',
      postalCode: '626102',
      addressCountry: 'IN',
    },
  };

  return (
    <>
      <SEO
        title="VITANEX Healthcare | Cotton Roller Bandage & Medical Supplies Distribution"
        description="VITANEX Healthcare supplies cotton roller bandages and healthcare essentials through manufacturing partnerships in Chatrapatti, Tamil Nadu. Contact us for bulk supply enquiries."
        canonicalPath="/"
        structuredData={organizationSchema}
      />

      {/* Hero — Luminous atmospheric light-blue showcase */}
      <Hero />

      {/* Value Highlights — Elevated spotlight strip */}
      <section className="relative py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUE_HIGHLIGHTS.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[item.iconKey];
              return (
                <Reveal key={item.title} delayMs={idx * 65}>
                  <Card interactive padding="md" className="group h-full">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#BAE6FD] bg-gradient-to-br from-[#F0F9FF] to-[#E0F2FE] text-[#0284C7] transition-all duration-300 group-hover:scale-105 group-hover:border-[#38BDF8] group-hover:from-[#0EA5E9] group-hover:to-[#06B6D4] group-hover:text-white group-hover:shadow-[0_10px_24px_-8px_rgba(14,165,233,0.45)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h2 className="mt-5 font-display text-lg font-semibold text-navy">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate">
                      {item.description}
                    </p>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* About VITANEX — Clean white + layered sky-framed photography */}
      <section className="relative overflow-hidden border-y border-[#CBE5F6]/70 bg-gradient-to-b from-[#F0F9FF]/90 via-white to-[#F0F9FF]/50 py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="vx-orb-b pointer-events-none absolute top-10 -right-32 h-80 w-80 rounded-full bg-[#38BDF8]/12 blur-[95px]"
        />
        <Container className="relative">
          <Reveal>
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="relative lg:col-span-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-[28px] bg-gradient-to-br from-[#BAE6FD]/45 via-transparent to-[#06B6D4]/20 blur-xl"
                />
                <div className="relative overflow-hidden rounded-[24px] border border-[#BAE6FD] bg-white p-3 shadow-[var(--shadow-card)]">
                  <div className="overflow-hidden rounded-[16px] bg-[#E0F2FE]">
                    <img
                      src="/images/manufacturing-ecosystem.jpg"
                      alt="Textile looms and cotton bandage winding within the Chatrapatti manufacturing ecosystem"
                      loading="lazy"
                      width={1200}
                      height={900}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-5 lg:col-span-6">
                <p className="inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-[#F0F9FF] px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#0284C7] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0EA5E9]" aria-hidden="true" />
                  About VITANEX
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-navy sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]">
                  Connecting Manufacturing Expertise with{' '}
                  <span className="vx-gradient-text">Healthcare Needs.</span>
                </h2>
                <p className="text-base leading-relaxed text-slate sm:text-lg">
                  VITANEX Healthcare is a healthcare product distribution business built
                  around dependable sourcing and customer-focused service.
                </p>
                <p className="text-base leading-relaxed text-slate">
                  With roots in the Chatrapatti manufacturing ecosystem, we work with
                  selected manufacturing partners to serve the diverse supply requirements
                  of healthcare businesses across India.
                </p>
                <div className="pt-3">
                  <ButtonLink to="/about" variant="secondary" size="md">
                    Discover Our Company
                    <ArrowRight className="vx-arrow h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Product Catalogue Preview */}
      <section className="relative py-16 sm:py-24">
        <Container>
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Product Catalogue"
                title="Our Healthcare Products"
                subtitle="Explore our range of healthcare essentials sourced to meet different product specifications and bulk supply requirements."
              />
              <ButtonLink to="/products" variant="outline" size="sm" className="shrink-0">
                View All Products
                <ArrowRight className="vx-arrow h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>

            <div className="mt-12">
              <ProductGrid products={products} />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Why Choose VITANEX? — Soft sky canvas + numbered architectural cards */}
      <section className="relative overflow-hidden border-y border-[#CBE5F6]/70 bg-gradient-to-br from-[#F0F9FF] via-[#E0F2FE]/55 to-white py-16 sm:py-24">
        <div
          aria-hidden="true"
          className="vx-grid-pattern pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
        />
        <Container className="relative">
          <SectionHeading
            eyebrow="Our Commitment"
            title="Why Choose VITANEX?"
            subtitle="Structured sourcing, clear specifications, and attentive order coordination tailored to healthcare buyers."
            align="center"
          />

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_VITANEX_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.iconKey];
              return (
                <Reveal key={pillar.id} delayMs={idx * 55}>
                  <Card interactive padding="md" className="group h-full">
                    <div className="flex items-start justify-between gap-3">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#BAE6FD] bg-gradient-to-br from-[#F0F9FF] to-[#E0F2FE] text-[#0284C7] transition-all duration-300 group-hover:scale-105 group-hover:from-[#0EA5E9] group-hover:to-[#06B6D4] group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-display text-sm font-semibold text-[#7DD3FC]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-navy">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate">
                      {pillar.shortDescription}
                    </p>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Supply Process — Signature Deep Navy contrast band with glowing sky nodes */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1D36] via-[#0F2747] to-[#0E3A5F] py-18 text-white sm:py-26">
        <div
          aria-hidden="true"
          className="vx-grid-pattern-dark pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]"
        />
        <div
          aria-hidden="true"
          className="vx-orb-a pointer-events-none absolute -top-24 left-[12%] h-80 w-80 rounded-full bg-[#38BDF8]/18 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="vx-orb-b pointer-events-none absolute -bottom-24 right-[10%] h-80 w-80 rounded-full bg-[#06B6D4]/16 blur-[100px]"
        />

        <Container className="relative">
          <SectionHeading
            eyebrow="How We Fulfil Orders"
            title="Our Supply Process"
            subtitle="A clear six-stage coordination flow from initial specification review to dispatch."
            align="center"
            tone="dark"
          />

          <Reveal>
            <div className="relative mt-14">
              <div
                aria-hidden="true"
                className="absolute top-6 right-14 left-14 hidden h-[2px] bg-gradient-to-r from-[#38BDF8]/20 via-[#38BDF8]/70 to-[#06B6D4]/25 lg:block"
              />

              <ol className="relative grid grid-cols-1 gap-5 lg:grid-cols-6 lg:gap-4">
                {SUPPLY_PROCESS_STEPS.map((item) => (
                  <li
                    key={item.step}
                    className="group relative flex items-start gap-4 lg:flex-col lg:items-center lg:text-center"
                  >
                    <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#7DD3FC]/55 bg-[#0F2747] font-display text-sm font-semibold text-[#BAE6FD] shadow-[0_0_24px_-4px_rgba(56,189,248,0.45)] transition-all duration-300 group-hover:scale-110 group-hover:border-[#38BDF8] group-hover:bg-gradient-to-br group-hover:from-[#0EA5E9] group-hover:to-[#06B6D4] group-hover:text-white">
                      {String(item.step).padStart(2, '0')}
                    </div>
                    <div className="vx-glass-dark w-full flex-1 rounded-2xl p-4 transition-all duration-300 hover:border-[#38BDF8]/45 hover:bg-[#16365E]/65">
                      <h3 className="font-display text-base font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#BAE6FD]/80 sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Industries We Serve */}
      <section className="relative border-b border-[#CBE5F6]/70 bg-gradient-to-b from-white to-[#F0F9FF]/80 py-16 sm:py-24">
        <Container>
          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Who We Serve"
              title="Industries We Serve"
              subtitle="Supporting B2B healthcare procurement across distribution channels and care institutions."
            />
            <ButtonLink to="/industries" variant="outline" size="sm" className="shrink-0">
              Explore Industries
              <ArrowRight className="vx-arrow h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES_WE_SERVE.map((segment, idx) => (
              <Reveal key={segment.id} delayMs={idx * 60}>
                <Link to="/industries" className="group block h-full rounded-[20px]">
                  <Card interactive padding="none" className="flex h-full flex-col overflow-hidden">
                    <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E0F2FE] bg-[#F0F9FF]">
                      <img
                        src={segment.imageUrl}
                        alt={segment.imageAlt}
                        loading="lazy"
                        width={800}
                        height={600}
                        className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.06]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F2747]/22 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-display text-lg font-semibold text-navy transition-colors duration-200 group-hover:text-[#0284C7]">
                        {segment.title}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">
                        {segment.shortDescription}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7]">
                        Learn more
                        <CheckCircle2 className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Card>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Banner */}
      <CTASection />
    </>
  );
}
