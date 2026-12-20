import { SEO } from '@/components/SEO';
import { PageShell } from '@/components/PageShell';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { BUSINESS_CONFIG } from '@/config/business';

export default function PrivacyPolicy() {
  return (
    <>
      <SEO
        title="Privacy Policy | VITANEX Healthcare"
        description="Privacy Policy detailing how VITANEX Healthcare collects, uses, and protects business enquiry information."
        canonicalPath="/privacy-policy"
      />

      <PageShell
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle={`Effective 2026 — How ${BUSINESS_CONFIG.brandName} handles business contact and quotation enquiry data.`}
      />

      <section className="py-12 sm:py-16">
        <Container size="narrow">
          <Card tone="white" padding="lg" className="space-y-6 text-sm leading-relaxed text-cool-grey sm:text-base">
            <p className="rounded-xl border border-[#BFDEEB] bg-ice p-4 text-xs text-navy sm:text-sm">
              <strong>Note:</strong> This policy template reflects our operational
              enquiry practices and should undergo final review by legal counsel prior
              to commercial publication.
            </p>

            <div>
              <h2 className="text-lg font-semibold text-navy">1. Information We Collect</h2>
              <p className="mt-2">
                When you submit a product quotation enquiry on our website, we collect
                business contact and procurement details you voluntarily provide, such as
                your name, company name, buyer category, phone number, optional email
                address, city, state, product preferences, and order quantity estimates.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-navy">2. How We Use Information</h2>
              <p className="mt-2">
                Enquiry information is used strictly to evaluate your product
                requirements, prepare commercial quotations, coordinate order fulfilment,
                and respond to your business communication. We do not sell or rent your
                contact information to third parties.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-navy">3. Data Storage &amp; Security</h2>
              <p className="mt-2">
                Submitted enquiry records are stored securely with restricted
                administrative access. Sensitive customer records are not persisted in
                browser local storage.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-navy">4. Third-Party Links &amp; WhatsApp</h2>
              <p className="mt-2">
                Choosing to initiate a conversation via WhatsApp or map links transfers
                you to external services governed by their respective privacy policies.
                No enquiry details are sent to WhatsApp unless you explicitly click a
                WhatsApp action.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-navy">5. Contact for Data Requests</h2>
              <p className="mt-2">
                To update or request deletion of your business enquiry details, please
                email{' '}
                <a
                  href={`mailto:${BUSINESS_CONFIG.email}`}
                  className="font-semibold text-teal hover:underline"
                >
                  {BUSINESS_CONFIG.email}
                </a>{' '}
                or write to {BUSINESS_CONFIG.address.formatted}
              </p>
            </div>
          </Card>
        </Container>
      </section>
    </>
  );
}
