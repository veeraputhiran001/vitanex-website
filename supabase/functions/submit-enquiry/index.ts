import 'jsr:@supabase/functions-js/edge-runtime.d.ts';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';

const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_WINDOW_MINUTES = 15;

const BUYER_CATEGORIES = [
  'Distributor',
  'Wholesaler',
  'Hospital',
  'Clinic / Nursing Home',
  'Medical Retailer',
  'Other',
] as const;

const WIDTH_OPTIONS = ['5 cm', '7.5 cm', '10 cm', '15 cm'] as const;
const GRADE_OPTIONS = ['Economy', 'Standard', 'Specification-based'] as const;
const PACKAGING_OPTIONS = [
  'Standard Bulk Poly Pack',
  'Corrugated Carton / Box',
  'Custom / Buyer-Specified',
  'No Preference',
] as const;

function normalizeIndianPhone(input: string): string {
  const digitsOnly = input.replace(/[^\d]/g, '');
  if (digitsOnly.length === 12 && digitsOnly.startsWith('91')) {
    return digitsOnly.slice(2);
  }
  if (digitsOnly.length === 11 && digitsOnly.startsWith('0')) {
    return digitsOnly.slice(1);
  }
  return digitsOnly;
}

function isValidIndianMobile(input: string): boolean {
  return /^[6-9]\d{9}$/.test(normalizeIndianPhone(input));
}

const enquiryPayloadSchema = z.object({
  customer_name: z.string().trim().min(2).max(120),
  company_name: z.string().trim().min(2).max(160),
  buyer_category: z.enum(BUYER_CATEGORIES),
  phone: z.string().trim().refine(isValidIndianMobile, {
    message: 'Enter a valid 10-digit Indian mobile number.',
  }),
  email: z
    .string()
    .trim()
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null))
    .refine((v) => v === null || z.string().email().safeParse(v).success, {
      message: 'Enter a valid email address.',
    }),
  city: z.string().trim().min(2).max(100),
  state: z.string().trim().min(2).max(100),
  product_id: z.string().uuid().optional().nullable(),
  product_name: z.string().trim().min(1).max(160),
  width: z.array(z.enum(WIDTH_OPTIONS)).min(1),
  grade: z.enum(GRADE_OPTIONS),
  length: z
    .string()
    .trim()
    .max(80)
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null)),
  monthly_quantity: z.number().int().positive().max(10_000_000),
  packaging_preference: z
    .union([z.literal(''), z.enum(PACKAGING_OPTIONS)])
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null)),
  message: z
    .string()
    .trim()
    .max(1500)
    .optional()
    .nullable()
    .transform((v) => (v && v.length > 0 ? v : null)),
  // Silent honeypot field — bots filling this get a fake 200 without storing data
  website: z.string().optional(),
});

function buildCorsHeaders(requestOrigin: string | null): Record<string, string> {
  const configured = Deno.env.get('ALLOWED_ORIGINS') ?? '*';
  const allowList = configured
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  let allowOrigin = '*';
  if (!allowList.includes('*')) {
    if (requestOrigin && allowList.includes(requestOrigin)) {
      allowOrigin = requestOrigin;
    } else if (allowList[0]) {
      allowOrigin = allowList[0];
    }
  }

  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Vary': 'Origin',
  };
}

async function sha256Hex(value: string): Promise<string> {
  const encoded = new TextEncoder().encode(value);
  const hashBuffer = await crypto.subtle.digest('SHA-256', encoded);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function getClientIp(req: Request): string {
  const forwardedFor = req.headers.get('x-forwarded-for');
  if (forwardedFor) {
    const first = forwardedFor.split(',')[0]?.trim();
    if (first) return first;
  }
  return req.headers.get('x-real-ip') ?? 'unknown';
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  corsHeaders: Record<string, string>,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      'Content-Type': 'application/json',
    },
  });
}

Deno.serve(async (req: Request) => {
  const corsHeaders = buildCorsHeaders(req.headers.get('origin'));

  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return jsonResponse({ success: false, error: 'Method not allowed.' }, 405, corsHeaders);
  }

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return jsonResponse({ success: false, error: 'Invalid JSON payload.' }, 400, corsHeaders);
  }

  const parsed = enquiryPayloadSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return jsonResponse(
      {
        success: false,
        error: firstIssue?.message ?? 'Invalid enquiry submission fields.',
      },
      400,
      corsHeaders,
    );
  }

  const data = parsed.data;

  // Honeypot trap: silently accept without saving
  if (data.website && data.website.trim().length > 0) {
    return jsonResponse(
      {
        success: true,
        message:
          'Thank you for contacting VITANEX Healthcare. Your enquiry has been received. Our team will review your requirements and get in touch with you.',
      },
      200,
      corsHeaders,
    );
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

  if (!supabaseUrl || !serviceRoleKey) {
    return jsonResponse(
      { success: false, error: 'Server configuration is incomplete.' },
      500,
      corsHeaders,
    );
  }

  const adminClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  // Rate limiting using hashed IP (never stores raw IP addresses)
  const ipHash = await sha256Hex(`${getClientIp(req)}:${Deno.env.get('RATE_LIMIT_SALT') ?? 'vitanex'}`);
  const windowStart = new Date(
    Date.now() - RATE_LIMIT_WINDOW_MINUTES * 60 * 1000,
  ).toISOString();

  const { count: recentCount, error: rateCountError } = await adminClient
    .from('enquiry_rate_limits')
    .select('id', { count: 'exact', head: true })
    .eq('ip_hash', ipHash)
    .gte('created_at', windowStart);

  if (!rateCountError && (recentCount ?? 0) >= RATE_LIMIT_MAX_REQUESTS) {
    return jsonResponse(
      {
        success: false,
        error: 'Too many enquiries submitted from this network. Please try again in a few minutes.',
      },
      429,
      corsHeaders,
    );
  }

  // Record rate-limit event (best effort)
  await adminClient.from('enquiry_rate_limits').insert({ ip_hash: ipHash });

  // Verify product_id if provided, falling back to null if unmatched
  let verifiedProductId: string | null = null;
  if (data.product_id) {
    const { data: productRow } = await adminClient
      .from('products')
      .select('id')
      .eq('id', data.product_id)
      .eq('is_active', true)
      .maybeSingle();
    verifiedProductId = productRow?.id ?? null;
  }

  const normalizedPhone = normalizeIndianPhone(data.phone);

  const { data: inserted, error: insertError } = await adminClient
    .from('enquiries')
    .insert({
      customer_name: data.customer_name,
      company_name: data.company_name,
      buyer_category: data.buyer_category,
      phone: normalizedPhone,
      email: data.email,
      city: data.city,
      state: data.state,
      product_id: verifiedProductId,
      product_name: data.product_name,
      width: data.width,
      grade: data.grade,
      length: data.length,
      monthly_quantity: data.monthly_quantity,
      packaging_preference: data.packaging_preference,
      message: data.message,
      status: 'new',
    })
    .select('id')
    .single();

  if (insertError || !inserted) {
    return jsonResponse(
      {
        success: false,
        error: 'Could not save your enquiry right now. Please try again.',
      },
      500,
      corsHeaders,
    );
  }

  // Optional Phase 4 transactional email notification (activated when RESEND_API_KEY is set)
  const resendApiKey = Deno.env.get('RESEND_API_KEY');
  const notifyTo = Deno.env.get('ENQUIRY_NOTIFICATION_EMAIL') ?? 'vitanex@gmail.com';
  const emailFrom = Deno.env.get('ENQUIRY_EMAIL_FROM');

  if (resendApiKey && emailFrom) {
    const emailLines = [
      'New enquiry received from the VITANEX Healthcare website.',
      '',
      `Customer Name: ${data.customer_name}`,
      `Company Name: ${data.company_name}`,
      `Buyer Category: ${data.buyer_category}`,
      `Phone: +91 ${normalizedPhone}`,
      `Email: ${data.email ?? 'Not provided'}`,
      `City: ${data.city}`,
      `State: ${data.state}`,
      `Product: ${data.product_name}`,
      `Width: ${data.width.join(', ')}`,
      `Grade: ${data.grade}`,
      `Length: ${data.length ?? 'Not specified'}`,
      `Monthly Quantity: ${data.monthly_quantity}`,
      `Packaging Preference: ${data.packaging_preference ?? 'Not specified'}`,
      `Additional Information: ${data.message ?? 'None'}`,
      '',
      'Please follow up with the customer.',
    ];

    try {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: emailFrom,
          to: [notifyTo],
          reply_to: data.email ?? undefined,
          subject: 'New Product Enquiry – VITANEX Healthcare',
          text: emailLines.join('\n'),
        }),
      });
    } catch {
      // Do not fail the customer submission if email delivery has a transient error
    }
  }

  return jsonResponse(
    {
      success: true,
      enquiryId: inserted.id,
      message:
        'Thank you for contacting VITANEX Healthcare. Your enquiry has been received. Our team will review your requirements and get in touch with you.',
    },
    201,
    corsHeaders,
  );
});
