import { loadSupabaseClient } from '@/lib/supabaseEnv';
import type {
  EnquirySubmissionPayload,
  EnquirySubmissionResult,
} from '@/types/enquiry';
import {
  enquiryFormSchema,
  normalizeIndianPhone,
} from '@/utils/enquiryValidation';

interface EdgeFunctionResponse {
  success?: boolean;
  enquiryId?: string;
  message?: string;
  error?: string;
}

const DEFAULT_SUCCESS_MESSAGE =
  'Thank you for contacting VITANEX Healthcare. Your enquiry has been received. Our team will review your requirements and get in touch with you.';

/**
 * Enquiry submission service.
 * Validates client-side first, then invokes the `submit-enquiry` Supabase Edge
 * Function when Supabase is configured. In unconfigured local preview mode,
 * returns a safe confirmation without persisting customer data to localStorage.
 */
export async function submitEnquiry(
  payload: EnquirySubmissionPayload,
): Promise<EnquirySubmissionResult> {
  const parsed = enquiryFormSchema.safeParse({
    ...payload,
    email: payload.email ?? '',
    length: payload.length ?? '',
    packaging_preference: payload.packaging_preference ?? '',
    message: payload.message ?? '',
  });

  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    throw new Error(firstIssue?.message ?? 'Please review the highlighted form fields.');
  }

  const normalizedPhone = normalizeIndianPhone(parsed.data.phone);
  const requestBody = {
    customer_name: parsed.data.customer_name,
    company_name: parsed.data.company_name,
    buyer_category: parsed.data.buyer_category,
    phone: normalizedPhone,
    email: parsed.data.email || null,
    city: parsed.data.city,
    state: parsed.data.state,
    product_id: parsed.data.product_id || null,
    product_name: parsed.data.product_name,
    width: parsed.data.width,
    grade: parsed.data.grade,
    length: parsed.data.length || null,
    monthly_quantity: parsed.data.monthly_quantity,
    packaging_preference: parsed.data.packaging_preference || null,
    message: parsed.data.message || null,
    website: payload.website ?? '',
  };

  const supabase = await loadSupabaseClient();
  if (!supabase) {
    await new Promise((resolve) => setTimeout(resolve, 250));
    return {
      success: true,
      enquiryId: `preview-${Date.now()}`,
      message: DEFAULT_SUCCESS_MESSAGE,
    };
  }

  const { data, error } = await supabase.functions.invoke<EdgeFunctionResponse>(
    'submit-enquiry',
    {
      body: requestBody,
    },
  );

  if (error) {
    throw new Error(
      'We could not submit your enquiry right now. Your details are preserved—please try again.',
    );
  }

  if (!data?.success) {
    throw new Error(
      data?.error ??
        'We could not submit your enquiry right now. Your details are preserved—please try again.',
    );
  }

  return {
    success: true,
    enquiryId: data.enquiryId,
    message: data.message ?? DEFAULT_SUCCESS_MESSAGE,
  };
}
