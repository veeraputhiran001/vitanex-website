import { BUSINESS_CONFIG } from '@/config/business';
import type { EnquirySubmissionPayload } from '@/types/enquiry';

/**
 * Builds a user-initiated WhatsApp deep link containing a concise summary
 * of the buyer's selected product requirements.
 * Never invoked automatically without explicit user click.
 */
export function buildEnquiryWhatsAppUrl(
  summary: Partial<EnquirySubmissionPayload>,
): string {
  const lines = [
    `Hello ${BUSINESS_CONFIG.brandName}, I would like to request a quote.`,
  ];

  if (summary.company_name) {
    lines.push(`Company: ${summary.company_name}`);
  }
  if (summary.customer_name) {
    lines.push(`Contact: ${summary.customer_name}`);
  }
  if (summary.buyer_category) {
    lines.push(`Category: ${summary.buyer_category}`);
  }
  if (summary.city || summary.state) {
    const location = [summary.city, summary.state].filter(Boolean).join(', ');
    lines.push(`Location: ${location}`);
  }
  if (summary.product_name) {
    lines.push(`Product: ${summary.product_name}`);
  }
  if (summary.width && summary.width.length > 0) {
    lines.push(`Width(s): ${summary.width.join(', ')}`);
  }
  if (summary.grade) {
    lines.push(`Grade: ${summary.grade}`);
  }
  if (summary.length) {
    lines.push(`Length: ${summary.length}`);
  }
  if (summary.monthly_quantity) {
    lines.push(`Monthly Quantity: ${summary.monthly_quantity} rolls`);
  }
  if (summary.packaging_preference) {
    lines.push(`Packaging: ${summary.packaging_preference}`);
  }

  return `${BUSINESS_CONFIG.whatsappHref}?text=${encodeURIComponent(lines.join('\n'))}`;
}
