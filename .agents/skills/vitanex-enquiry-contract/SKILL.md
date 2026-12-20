---
name: vitanex-enquiry-contract
description: Canonical contract for the VITANEX QuoteForm, Product Details prefill flow, Supabase Edge Function payload, and user-initiated WhatsApp follow-up.
---

# VITANEX Enquiry Flow Contract

1. **Enquiry Form Fields (14 fields)**:
   - Required: `customer_name`, `company_name`, `buyer_category`, `phone` (valid Indian mobile), `city`, `state`, `product_name` (and `product_id` when matched), `width` (multi-select array: `5 cm`, `7.5 cm`, `10 cm`, `15 cm`), `grade` (`Economy`, `Standard`, `Specification-based`), `monthly_quantity` (positive integer).
   - Optional: `email` (valid email if provided), `length`, `packaging_preference`, `message` (additional information).
2. **Prefill Behaviour**:
   - Navigating to an enquiry action from Product Details pre-populates `product_id`, `product_name`, `width` (converted to array), `grade`, `length`, and `monthly_quantity`.
3. **Submission & Resilience**:
   - Lock submit button while in-flight to prevent duplicate submissions.
   - On failure, display an accessible inline error banner and preserve all entered field values for retry.
   - On success, display confirmation message or navigate to `/thank-you`.
4. **WhatsApp Consent Rule**:
   - Floating WhatsApp button links to `https://wa.me/919876543210` (from central `business.ts`).
   - Enquiry form may offer an optional post-entry / post-submit WhatsApp handoff button with prefilled summary; NEVER auto-redirect or send customer data to WhatsApp without explicit user click.
