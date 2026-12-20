import { ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { PageShell } from '@/components/PageShell';
import { CTASection } from '@/components/CTASection';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import {
  QUALITY_INSPECTION_PARAMETERS,
  QUALITY_SUPPLY_FLOW,
} from '@/data/companyContent';

export default function Quality() {
  return (
    <>
      <SEO
        title="Quality & Supply | VITANEX Healthcare"
        description="Our commitment to product consistency through pre-dispatch specification checks and coordinated supply flow."
        canonicalPath="/quality-supply"
      />

      <PageShell
        eyebrow="Quality & Supply"
        title="Our Commitment to Product Consistency"
        subtitle="Quality is an important part of our sourcing and distribution process. We focus on checking agreed product specifications before dispatch."
      />

      {/* Inspection Parameters */}
      <section className="py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Specification Verification"
            title="Pre-Dispatch Inspection Parameters"
            subtitle="Checks reviewed against buyer-agreed requirements prior to packing and dispatch."
          />

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {QUALITY_INSPECTION_PARAMETERS.map((parameter, idx) => (
              <Reveal key={parameter} delayMs={idx * 40}>
                <Card interactive padding="md" className="flex h-full items-center gap-3">
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-teal"
                    aria-hidden="true"
                  />
                  <span className="text-base font-semibold text-navy">{parameter}</span>
                </Card>
              </Reveal>
            ))}
          </div>

          {/* Transparent Compliance Note */}
          <div className="mt-10 flex items-start gap-3 rounded-2xl border border-[#BFDEEB] bg-ice p-5 text-sm text-navy">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
            <p className="leading-relaxed text-cool-grey">
              <strong className="font-semibold text-navy">Operating Transparency:</strong>{' '}
              The parameters listed above represent our internal sourcing and pre-dispatch
              specification checks conducted with manufacturing partners. VITANEX
              Healthcare operates as a distribution partner and does not claim third-party
              laboratory testing or regulatory certifications unless explicitly supported by
              verified documentation for a specific batch.
            </p>
          </div>
        </Container>
      </section>

      {/* Supply Flow */}
      <section className="border-y border-[#D8E6EE] bg-ice/50 py-14 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="End-to-End Coordination"
            title="Our Supply Flow"
            subtitle="Coordinated progression from manufacturing partners to customer delivery."
            align="center"
          />

          <Reveal>
            <div className="mt-12 flex flex-col items-stretch justify-center gap-3 lg:flex-row lg:items-center">
              {QUALITY_SUPPLY_FLOW.map((stage, idx) => (
                <div
                  key={stage}
                  className="flex flex-col items-center gap-3 lg:flex-row"
                >
                  <Card
                    tone={idx === QUALITY_SUPPLY_FLOW.length - 1 ? 'navy' : 'white'}
                    padding="sm"
                    className="w-full min-w-[140px] text-center lg:w-auto"
                  >
                    <span
                      className={
                        idx === QUALITY_SUPPLY_FLOW.length - 1
                          ? 'block text-xs font-semibold text-sky uppercase'
                          : 'block text-xs font-semibold text-teal uppercase'
                      }
                    >
                      Stage {idx + 1}
                    </span>
                    <span
                      className={
                        idx === QUALITY_SUPPLY_FLOW.length - 1
                          ? 'mt-1 block text-base font-semibold text-white'
                          : 'mt-1 block text-base font-semibold text-navy'
                      }
                    >
                      {stage}
                    </span>
                  </Card>

                  {idx < QUALITY_SUPPLY_FLOW.length - 1 ? (
                    <ArrowRight
                      className="h-5 w-5 shrink-0 rotate-90 text-teal lg:rotate-0"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
