import { ExternalLink, Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { PageShell } from '@/components/PageShell';
import { QuoteForm } from '@/components/QuoteForm';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { BUSINESS_CONFIG } from '@/config/business';

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact Us & Request a Quote | VITANEX Healthcare"
        description="Contact VITANEX Healthcare in Chatrapatti, Tamil Nadu for cotton roller bandage enquiries and bulk healthcare distribution partnerships."
        canonicalPath="/contact"
      />

      <PageShell
        eyebrow="Contact & Quote Enquiry"
        title="Let's Build a Reliable Supply Partnership."
        subtitle="Looking for cotton roller bandages or exploring a new healthcare supply partnership? Our team would be happy to understand your requirements."
      />

      <section className="py-12 sm:py-16">
        <Container className="space-y-10">
          {/* Contact Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={`mailto:${BUSINESS_CONFIG.email}`}
              className="group block h-full rounded-2xl"
            >
              <Card interactive padding="md" className="flex h-full flex-col justify-between">
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ice text-teal">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 text-base font-semibold text-navy">Email</h2>
                  <p className="mt-1 text-sm font-medium text-teal group-hover:underline">
                    {BUSINESS_CONFIG.email}
                  </p>
                </div>
                <p className="mt-3 text-xs text-cool-grey">Click to compose an email</p>
              </Card>
            </a>

            <a href={BUSINESS_CONFIG.phoneHref} className="group block h-full rounded-2xl">
              <Card interactive padding="md" className="flex h-full flex-col justify-between">
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ice text-teal">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 text-base font-semibold text-navy">Phone</h2>
                  <p className="mt-1 text-sm font-medium text-teal group-hover:underline">
                    {BUSINESS_CONFIG.phoneDisplay}
                  </p>
                </div>
                <p className="mt-3 text-xs text-cool-grey">Click to call directly</p>
              </Card>
            </a>

            <a
              href={BUSINESS_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group block h-full rounded-2xl"
            >
              <Card interactive padding="md" className="flex h-full flex-col justify-between">
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ice text-teal">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 text-base font-semibold text-navy">WhatsApp</h2>
                  <p className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-teal group-hover:underline">
                    <span>{BUSINESS_CONFIG.phoneDisplay}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </p>
                </div>
                <p className="mt-3 text-xs text-cool-grey">Open WhatsApp conversation</p>
              </Card>
            </a>

            <a
              href={BUSINESS_CONFIG.address.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block h-full rounded-2xl"
            >
              <Card interactive padding="md" className="flex h-full flex-col justify-between">
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ice text-teal">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 text-base font-semibold text-navy">Address</h2>
                  <p className="mt-1 text-xs leading-relaxed text-cool-grey">
                    {BUSINESS_CONFIG.address.line1}{' '}
                    {BUSINESS_CONFIG.address.line2}{' '}
                    {BUSINESS_CONFIG.address.cityDistrict},{' '}
                    {BUSINESS_CONFIG.address.state},{' '}
                    {BUSINESS_CONFIG.address.country}.
                  </p>
                </div>
                <p className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-teal group-hover:underline">
                  <span>View Map &amp; Directions</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </p>
              </Card>
            </a>
          </div>

          {/* Coverage Banner */}
          <div className="flex items-center gap-3 rounded-2xl border border-[#BFDEEB] bg-ice/70 px-5 py-4 text-sm text-navy">
            <Globe className="h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
            <p>
              <strong className="font-semibold">Market Coverage:</strong>{' '}
              {BUSINESS_CONFIG.coverage}
            </p>
          </div>

          {/* Reusable QuoteForm */}
          <QuoteForm />
        </Container>
      </section>
    </>
  );
}
