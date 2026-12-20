import { useLocation } from 'react-router-dom';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { ButtonLink } from '@/components/ui/Button';
import type { EnquirySubmissionPayload } from '@/types/enquiry';
import { buildEnquiryWhatsAppUrl } from '@/utils/whatsapp';

interface ThankYouLocationState {
  enquiryId?: string;
  confirmationMessage?: string;
  summary?: EnquirySubmissionPayload;
}

export default function ThankYou() {
  const location = useLocation();
  const state = location.state as ThankYouLocationState | null;

  const summary = state?.summary;
  const confirmationMessage =
    state?.confirmationMessage ??
    'Thank you for contacting VITANEX Healthcare. Your enquiry has been received. Our team will review your requirements and get in touch with you.';

  const whatsappUrl = summary ? buildEnquiryWhatsAppUrl(summary) : null;

  return (
    <>
      <SEO
        title="Enquiry Received | VITANEX Healthcare"
        description="Thank you for contacting VITANEX Healthcare. Our team will review your requirements and get in touch."
        canonicalPath="/thank-you"
        noIndex
      />

      <section className="py-16 sm:py-24">
        <Container size="narrow">
          <Card tone="ice" padding="lg" className="space-y-6 text-center">
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-teal text-white shadow-sm">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </div>

            <div className="space-y-3">
              <h1 className="text-2xl font-semibold text-navy sm:text-3xl">
                Enquiry Received
              </h1>
              <p className="mx-auto max-w-xl text-base leading-relaxed text-cool-grey">
                {confirmationMessage}
              </p>
            </div>

            {summary ? (
              <div className="mx-auto max-w-lg rounded-2xl border border-[#BFDEEB] bg-white p-5 text-left text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold tracking-wider text-teal uppercase">
                    Requirement Summary
                  </p>
                  {state?.enquiryId ? (
                    <span className="rounded-lg bg-ice px-2 py-0.5 text-[11px] font-medium text-navy">
                      Ref: {state.enquiryId.slice(0, 8)}
                    </span>
                  ) : null}
                </div>
                <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-cool-grey">Product</dt>
                    <dd className="font-semibold text-navy">{summary.product_name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-cool-grey">Width(s)</dt>
                    <dd className="font-semibold text-navy">{summary.width.join(', ')}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-cool-grey">Grade</dt>
                    <dd className="font-semibold text-navy">{summary.grade}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-cool-grey">Monthly Quantity</dt>
                    <dd className="font-semibold text-navy">
                      {summary.monthly_quantity} rolls
                    </dd>
                  </div>
                  {summary.length ? (
                    <div>
                      <dt className="text-xs text-cool-grey">Length</dt>
                      <dd className="font-semibold text-navy">{summary.length}</dd>
                    </div>
                  ) : null}
                  {summary.packaging_preference ? (
                    <div>
                      <dt className="text-xs text-cool-grey">Packaging</dt>
                      <dd className="font-semibold text-navy">
                        {summary.packaging_preference}
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </div>
            ) : null}

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vx-pressable inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-teal px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-dark"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Follow Up via WhatsApp</span>
                </a>
              ) : null}
              <ButtonLink to="/" variant="secondary" size="md">
                Back to Home
              </ButtonLink>
              <ButtonLink to="/products" variant="outline" size="md">
                Explore Products
              </ButtonLink>
            </div>
          </Card>
        </Container>
      </section>
    </>
  );
}
