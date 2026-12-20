import {
  ClipboardCheck,
  Factory,
  Handshake,
  Layers,
  SlidersHorizontal,
  Truck,
} from 'lucide-react';
import { SEO } from '@/components/SEO';
import { PageShell } from '@/components/PageShell';
import { CTASection } from '@/components/CTASection';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/ui/Reveal';
import { WHY_VITANEX_PILLARS, type WhyVitanexPillar } from '@/data/companyContent';

const PILLAR_ICONS: Record<WhyVitanexPillar['iconKey'], typeof Factory> = {
  sourcing: Factory,
  product: Layers,
  quality: ClipboardCheck,
  flexible: SlidersHorizontal,
  coordination: Truck,
  relationships: Handshake,
};

const DISPLAY_TITLES: Record<string, string> = {
  'manufacturing-network': 'Manufacturing Network',
  'product-understanding': 'Product Understanding',
  'quality-focused-checks': 'Quality-Focused Sourcing',
  'flexible-requirements': 'Multiple Product Requirements',
  'order-coordination': 'Order Coordination',
  'customer-relationships': 'Customer Support',
};

export default function WhyVitanex() {
  return (
    <>
      <SEO
        title="Why VITANEX | VITANEX Healthcare"
        description="More than a supplier — a reliable business partner for healthcare distribution, quality-focused sourcing, and order coordination."
        canonicalPath="/why-vitanex"
      />

      <PageShell
        eyebrow="Why VITANEX"
        title="More Than a Supplier. A Reliable Business Partner."
        subtitle="Built around dependable manufacturing partnerships, product understanding, and responsive order coordination."
      />

      <section className="py-14 sm:py-20">
        <Container className="space-y-8">
          {/* Editorial Feature Spotlight */}
          <Reveal>
            <div className="grid items-center gap-8 rounded-2xl border border-[#BFDEEB] bg-ice/60 p-6 sm:p-10 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-6">
                <p className="text-xs font-semibold tracking-[0.14em] text-teal uppercase">
                  Distribution Advantage
                </p>
                <h2 className="text-2xl font-semibold text-navy sm:text-3xl">
                  Rooted in Chatrapatti&apos;s Textile Supply Ecosystem
                </h2>
                <p className="text-base leading-relaxed text-cool-grey">
                  Instead of operating as an opaque middleman, VITANEX Healthcare acts as
                  an accountable distribution partner—aligning your exact specification
                  sheet with vetted production capacity and verifying consistency before
                  dispatch.
                </p>
              </div>
              <div className="overflow-hidden rounded-xl border border-[#BFDEEB] bg-white p-2 lg:col-span-6">
                <img
                  src="/images/manufacturing-ecosystem.jpg"
                  alt="Cotton bandage weaving and winding floor in the Chatrapatti ecosystem"
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="aspect-[16/10] w-full rounded-lg object-cover"
                />
              </div>
            </div>
          </Reveal>

          {/* Six Dedicated Pillar Sections */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {WHY_VITANEX_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.iconKey];
              return (
                <Reveal key={pillar.id} delayMs={idx * 50}>
                  <Card interactive padding="lg" className="h-full space-y-4">
                    <div className="flex items-center gap-3.5">
                      <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-ice text-teal">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <div>
                        <span className="text-xs font-semibold tracking-wider text-teal uppercase">
                          0{idx + 1}
                        </span>
                        <h2 className="text-xl font-semibold text-navy">
                          {DISPLAY_TITLES[pillar.id] ?? pillar.title}
                        </h2>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-cool-grey sm:text-base">
                      {pillar.editorialDescription}
                    </p>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
