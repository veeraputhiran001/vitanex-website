import { ArrowRight } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { PageShell } from '@/components/PageShell';
import { CTASection } from '@/components/CTASection';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { INDUSTRIES_WE_SERVE } from '@/data/companyContent';

export default function Industries() {
  return (
    <>
      <SEO
        title="Industries We Serve | VITANEX Healthcare"
        description="Serving distributors, wholesalers, hospitals, clinics, nursing homes, and medical retailers across India."
        canonicalPath="/industries"
      />

      <PageShell
        eyebrow="Industries We Serve"
        title="Healthcare Buyers We Support"
        subtitle="Dedicated distribution coordination tailored to wholesale, institutional, clinical, and retail healthcare procurement."
      />

      <section className="py-14 sm:py-20">
        <Container className="space-y-12">
          {INDUSTRIES_WE_SERVE.map((segment, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <Reveal key={segment.id}>
                <div className="grid items-center gap-8 rounded-2xl border border-[#D8E6EE] bg-white p-6 shadow-[var(--shadow-card)] sm:p-8 lg:grid-cols-12 lg:gap-10">
                  <div
                    className={
                      isReversed
                        ? 'overflow-hidden rounded-xl border border-[#BFDEEB] bg-ice lg:order-2 lg:col-span-5'
                        : 'overflow-hidden rounded-xl border border-[#BFDEEB] bg-ice lg:col-span-5'
                    }
                  >
                    <img
                      src={segment.imageUrl}
                      alt={segment.imageAlt}
                      loading="lazy"
                      width={800}
                      height={600}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>

                  <div
                    className={
                      isReversed ? 'space-y-4 lg:order-1 lg:col-span-7' : 'space-y-4 lg:col-span-7'
                    }
                  >
                    <p className="text-xs font-semibold tracking-[0.14em] text-teal uppercase">
                      Segment 0{idx + 1}
                    </p>
                    <h2 className="text-2xl font-semibold text-navy sm:text-3xl">
                      {segment.title}
                    </h2>
                    <p className="text-base font-medium text-navy/90">
                      {segment.shortDescription}
                    </p>
                    <p className="text-sm leading-relaxed text-cool-grey sm:text-base">
                      {segment.detailedDescription}
                    </p>
                    <div className="pt-2">
                      <ButtonLink
                        to="/contact#quote-form"
                        variant="outline"
                        size="sm"
                      >
                        Discuss Your Requirements
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </ButtonLink>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </Container>
      </section>

      <CTASection
        heading="Discuss Your Requirements with Our Team"
        description="Whether you manage wholesale distribution or institutional procurement, share your monthly volume and preferred widths."
        ctaLabel="Discuss Your Requirements"
      />
    </>
  );
}
