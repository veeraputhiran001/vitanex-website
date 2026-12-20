import { SEO } from '@/components/SEO';
import { PageShell } from '@/components/PageShell';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { BUSINESS_CONFIG } from '@/config/business';

export default function Terms() {
  return (
    <>
      <SEO
        title="Terms & Conditions | VITANEX Healthcare"
        description="Terms and Conditions governing website usage and B2B product enquiries with VITANEX Healthcare."
        canonicalPath="/terms-and-conditions"
      />

      <PageShell
        eyebrow="Legal"
        title="Terms & Conditions"
        subtitle={`Terms governing access to the ${BUSINESS_CONFIG.brandName} website and product quotation enquiries.`}
      />

      <section className="py-12 sm:py-16">
        <Container size="narrow">
          <Card tone="white" padding="lg" className="space-y-6 text-sm leading-relaxed text-cool-grey sm:text-base">
            <p className="rounded-xl border border-[#BFDEEB] bg-ice p-4 text-xs text-navy sm:text-sm">
              <strong>Note:</strong> These B2B website terms are structured for initial
              deployment and should be reviewed by legal counsel prior to commercial
              launch.
            </p>

            <div>
              <h2 className="text-lg font-semibold text-navy">1. Business Relationship &amp; Enquiries</h2>
              <p className="mt-2">
                {BUSINESS_CONFIG.brandName} operates as a healthcare products
                distribution business. Submitting a quotation enquiry through this
                website constitutes a request for commercial discussion and does not by
                itself form a binding supply contract.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-navy">2. Product Specifications &amp; Availability</h2>
              <p className="mt-2">
                Product descriptions, widths, grades, sterility status, and packaging
                formats displayed on the website are informational. Final commercial
                specifications, pricing, batch details, and dispatch timelines are
                confirmed through formal written quotation and order acceptance.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-navy">3. Service Coverage</h2>
              <p className="mt-2">
                Supply and dispatch across India are subject to serviceability, stock
                availability, and mutually agreed logistics terms.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-navy">4. Intellectual Property</h2>
              <p className="mt-2">
                The VITANEX Healthcare name, branding, and website content may not be
                reproduced or redistributed for commercial misrepresentation without prior
                written consent.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-navy">5. Contact</h2>
              <p className="mt-2">
                Questions regarding these terms may be directed to{' '}
                <a
                  href={`mailto:${BUSINESS_CONFIG.email}`}
                  className="font-semibold text-teal hover:underline"
                >
                  {BUSINESS_CONFIG.email}
                </a>
                .
              </p>
            </div>
          </Card>
        </Container>
      </section>
    </>
  );
}
