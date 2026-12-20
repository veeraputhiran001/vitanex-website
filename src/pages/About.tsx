import { ArrowRight, CheckCircle2, Compass, Eye, HeartHandshake } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { PageShell } from '@/components/PageShell';
import { CTASection } from '@/components/CTASection';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

const MISSION_POINTS = [
  'Source quality healthcare products from reliable manufacturing partners.',
  'Maintain consistent product specifications.',
  'Simplify procurement for distributors and institutions.',
  'Build long-term relationships through transparency and service.',
  'Expand our healthcare product portfolio responsibly.',
] as const;

const CORE_VALUES = [
  {
    name: 'Trust',
    description: 'Honest commitments and dependable follow-through on every enquiry.',
  },
  {
    name: 'Quality',
    description: 'Careful verification against agreed product specifications.',
  },
  {
    name: 'Reliability',
    description: 'Structured sourcing, packing, and dispatch coordination.',
  },
  {
    name: 'Transparency',
    description: 'Clear communication on specifications, timelines, and capabilities.',
  },
  {
    name: 'Partnership',
    description: 'Long-term collaborative growth with buyers and manufacturing partners.',
  },
] as const;

export default function About() {
  return (
    <>
      <SEO
        title="About Us | VITANEX Healthcare"
        description="Building Trust Through Reliable Healthcare Supply. Learn about VITANEX Healthcare's distribution model and Chatrapatti sourcing network."
        canonicalPath="/about"
      />

      <PageShell
        eyebrow="About VITANEX Healthcare"
        title="Building Trust Through Reliable Healthcare Supply."
        subtitle="A healthcare products distribution partner rooted in Chatrapatti, Tamil Nadu, connecting manufacturing partners with healthcare buyers across India."
      />

      {/* Company Introduction + Ecosystem Imagery */}
      <section className="py-14 sm:py-20">
        <Container>
          <Reveal>
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="space-y-5 lg:col-span-6">
                <p className="text-xs font-semibold tracking-[0.14em] text-teal uppercase">
                  Who We Are
                </p>
                <h2 className="text-2xl font-semibold text-navy sm:text-3xl">
                  Distribution Built Around Dependable Sourcing
                </h2>
                <p className="text-base leading-relaxed text-cool-grey">
                  VITANEX Healthcare was established with a clear objective: to simplify
                  healthcare product sourcing through reliable manufacturing relationships,
                  consistent product specifications and customer-focused distribution.
                </p>
                <p className="text-base leading-relaxed text-cool-grey">
                  With roots in Chatrapatti&apos;s bandage manufacturing ecosystem, we
                  understand the importance of product quality, manufacturing consistency
                  and timely supply.
                </p>
                <p className="text-base leading-relaxed text-cool-grey">
                  Our distribution-focused business model connects selected manufacturers
                  with healthcare buyers, helping customers source products through a
                  single business partner.
                </p>
                <div className="pt-2">
                  <ButtonLink to="/products" variant="primary" size="md">
                    Explore Our Products
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#BFDEEB] bg-white p-2.5 shadow-[var(--shadow-card)] lg:col-span-6">
                <img
                  src="/images/manufacturing-ecosystem.jpg"
                  alt="Cotton textile production and bandage winding partner ecosystem in Chatrapatti"
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Vision & Mission */}
      <section className="border-y border-[#D8E6EE] bg-ice/60 py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <Card tone="navy" padding="lg" className="h-full space-y-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-teal-light">
                  <Eye className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-semibold text-white">Our Vision</h2>
                <p className="text-base leading-relaxed text-sky">
                  To become a trusted healthcare distribution partner across India by
                  building strong supply relationships and delivering dependable healthcare
                  essentials.
                </p>
              </Card>
            </Reveal>

            <Reveal className="lg:col-span-7" delayMs={80}>
              <Card tone="white" padding="lg" className="h-full space-y-5">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ice text-teal">
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-semibold text-navy">Our Mission</h2>
                </div>
                <ul className="space-y-3">
                  {MISSION_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm sm:text-base">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-teal"
                        aria-hidden="true"
                      />
                      <span className="text-cool-grey">{point}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Core Values */}
      <section className="py-14 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] text-teal uppercase">
              Core Values
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-navy sm:text-3xl">
              Principles Guiding Every Supply Partnership
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {CORE_VALUES.map((value, idx) => (
              <Reveal key={value.name} delayMs={idx * 50}>
                <Card interactive padding="md" className="h-full">
                  <HeartHandshake className="h-6 w-6 text-teal" aria-hidden="true" />
                  <h3 className="mt-3 text-lg font-semibold text-navy">{value.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-cool-grey">
                    {value.description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
