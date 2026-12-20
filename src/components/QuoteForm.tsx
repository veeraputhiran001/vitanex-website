import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, Check, Loader2, MessageCircle, Send } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  BANDAGE_GRADE_OPTIONS,
  BANDAGE_WIDTH_OPTIONS,
  INITIAL_PRODUCTS,
} from '@/data/products';
import { INDIAN_STATES } from '@/data/indianStates';
import { getActiveProducts } from '@/services/productService';
import { submitEnquiry } from '@/services/enquiryService';
import type { EnquiryPrefill, EnquirySubmissionPayload } from '@/types/enquiry';
import type {
  BandageGradeOption,
  BandageWidthOption,
  Product,
} from '@/types/product';
import { cn } from '@/utils/cn';
import {
  BUYER_CATEGORY_OPTIONS,
  PACKAGING_PREFERENCE_OPTIONS,
  enquiryFormSchema,
  type EnquiryFormValues,
} from '@/utils/enquiryValidation';
import { buildEnquiryWhatsAppUrl } from '@/utils/whatsapp';

interface QuoteFormProps {
  prefill?: EnquiryPrefill;
  title?: string;
  subtitle?: string;
}

const INPUT_CLASS =
  'w-full rounded-xl border border-[#D8E6EE] bg-white px-4 py-2.5 text-sm text-navy placeholder:text-cool-grey/70 transition-colors duration-150 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20';

function parseWidthsParam(raw: string | null): BandageWidthOption[] {
  if (!raw) return [];
  const validSet = new Set<string>(BANDAGE_WIDTH_OPTIONS);
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter((item): item is BandageWidthOption => validSet.has(item));
}

function parseGradeParam(raw: string | null): BandageGradeOption {
  const validSet = new Set<string>(BANDAGE_GRADE_OPTIONS);
  if (raw && validSet.has(raw)) {
    return raw as BandageGradeOption;
  }
  return 'Standard';
}

export function QuoteForm({
  prefill,
  title = 'Request a Product Quotation',
  subtitle = 'Share your product specifications and monthly requirements. Our team will review and respond promptly.',
}: QuoteFormProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>(() => [...INITIAL_PRODUCTS]);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState('');

  const locationStatePrefill = (location.state as { prefill?: EnquiryPrefill } | null)
    ?.prefill;

  const queryProductSlug = searchParams.get('product');
  const queryWidths = parseWidthsParam(searchParams.get('widths'));
  const queryGrade = parseGradeParam(searchParams.get('grade'));
  const queryLength = searchParams.get('length') ?? '';
  const queryQuantityRaw = Number(searchParams.get('qty'));
  const queryQuantity =
    Number.isFinite(queryQuantityRaw) && queryQuantityRaw > 0
      ? Math.round(queryQuantityRaw)
      : undefined;

  const matchedQueryProduct = products.find(
    (item) => item.slug === queryProductSlug || item.name === queryProductSlug,
  );

  const effectiveProduct =
    products.find(
      (item) =>
        item.id === (prefill?.product_id ?? locationStatePrefill?.product_id) ||
        item.name === (prefill?.product_name ?? locationStatePrefill?.product_name),
    ) ??
    matchedQueryProduct ??
    products[0];

  const effectiveWidths: BandageWidthOption[] =
    prefill?.width ??
    locationStatePrefill?.width ??
    (queryWidths.length > 0 ? queryWidths : ['10 cm']);

  const effectiveGrade: BandageGradeOption =
    prefill?.grade ??
    locationStatePrefill?.grade ??
    (searchParams.get('grade') ? queryGrade : 'Standard');

  const effectiveLength =
    prefill?.length ?? locationStatePrefill?.length ?? queryLength;

  const effectiveQuantity =
    prefill?.monthly_quantity ??
    locationStatePrefill?.monthly_quantity ??
    queryQuantity ??
    1000;

  useEffect(() => {
    let active = true;
    getActiveProducts()
      .then((list) => {
        if (active && list.length > 0) {
          setProducts(list);
        }
      })
      .catch(() => {
        // Fallback to INITIAL_PRODUCTS already seeded in state
      });
    return () => {
      active = false;
    };
  }, []);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquiryFormSchema),
    defaultValues: {
      customer_name: '',
      company_name: '',
      buyer_category: 'Distributor',
      phone: '',
      email: '',
      city: '',
      state: '',
      product_id: effectiveProduct?.id ?? '',
      product_name: effectiveProduct?.name ?? 'Cotton Roller Bandage',
      width: effectiveWidths,
      grade: effectiveGrade,
      length: effectiveLength,
      monthly_quantity: effectiveQuantity,
      packaging_preference: '',
      message: '',
    },
  });

  // Sync URL/location prefill updates without erasing user-typed contact details
  useEffect(() => {
    if (effectiveProduct) {
      setValue('product_id', effectiveProduct.id);
      setValue('product_name', effectiveProduct.name);
    }
    if (prefill?.width || locationStatePrefill?.width || queryWidths.length > 0) {
      setValue('width', effectiveWidths, { shouldValidate: true });
    }
    if (prefill?.grade || locationStatePrefill?.grade || searchParams.get('grade')) {
      setValue('grade', effectiveGrade);
    }
    if (prefill?.length || locationStatePrefill?.length || queryLength) {
      setValue('length', effectiveLength);
    }
    if (
      prefill?.monthly_quantity ||
      locationStatePrefill?.monthly_quantity ||
      queryQuantity
    ) {
      setValue('monthly_quantity', effectiveQuantity);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    queryProductSlug,
    searchParams,
    prefill?.product_name,
    prefill?.grade,
    prefill?.length,
    prefill?.monthly_quantity,
  ]);

  const selectedWidths = useWatch({ control, name: 'width' });

  const toggleWidth = (widthOption: BandageWidthOption) => {
    const current = selectedWidths ?? [];
    const next = current.includes(widthOption)
      ? current.filter((item) => item !== widthOption)
      : [...current, widthOption];
    setValue('width', next, { shouldValidate: true, shouldDirty: true });
  };

  const handleProductSelect = (productName: string) => {
    const matched = products.find((item) => item.name === productName);
    setValue('product_name', productName, { shouldValidate: true });
    setValue('product_id', matched?.id ?? '');
  };

  const onSubmit = async (values: EnquiryFormValues) => {
    setSubmitError(null);

    const payload: EnquirySubmissionPayload = {
      customer_name: values.customer_name,
      company_name: values.company_name,
      buyer_category: values.buyer_category,
      phone: values.phone,
      email: values.email || undefined,
      city: values.city,
      state: values.state,
      product_id: values.product_id || null,
      product_name: values.product_name,
      width: values.width,
      grade: values.grade,
      length: values.length || undefined,
      monthly_quantity: values.monthly_quantity,
      packaging_preference: values.packaging_preference || '',
      message: values.message || undefined,
      website: honeypot,
    };

    try {
      const result = await submitEnquiry(payload);
      navigate('/thank-you', {
        state: {
          enquiryId: result.enquiryId,
          confirmationMessage: result.message,
          summary: payload,
        },
      });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'We could not submit your enquiry right now. Your details are preserved—please try again.';
      setSubmitError(message);
    }
  };

  const handleWhatsAppFollowUp = () => {
    const values = getValues();
    const url = buildEnquiryWhatsAppUrl({
      customer_name: values.customer_name,
      company_name: values.company_name,
      buyer_category: values.buyer_category,
      city: values.city,
      state: values.state,
      product_name: values.product_name,
      width: values.width,
      grade: values.grade,
      length: values.length,
      monthly_quantity: values.monthly_quantity,
      packaging_preference: values.packaging_preference,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <Card id="quote-form" tone="white" padding="lg" className="scroll-mt-24">
      <div className="border-b border-[#D8E6EE] pb-5">
        <p className="text-xs font-semibold tracking-[0.14em] text-teal uppercase">
          Product Enquiry Form
        </p>
        <h2 className="mt-1.5 text-2xl font-semibold text-navy sm:text-3xl">{title}</h2>
        <p className="mt-2 text-sm text-cool-grey sm:text-base">{subtitle}</p>
      </div>

      {submitError ? (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
          <div>
            <p className="font-semibold">Submission Failed</p>
            <p className="mt-0.5">{submitError}</p>
          </div>
        </div>
      ) : null}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-6">
        {/* Silent anti-spam honeypot */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden"
        >
          <label htmlFor="website_hp">Website</label>
          <input
            id="website_hp"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </div>
        {/* Buyer Details */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="customer_name" className="mb-1.5 block text-sm font-medium text-navy">
              Full Name <span className="text-teal">*</span>
            </label>
            <input
              id="customer_name"
              type="text"
              autoComplete="name"
              placeholder="e.g., Rajesh Kumar"
              aria-invalid={Boolean(errors.customer_name)}
              aria-describedby={errors.customer_name ? 'customer_name-error' : undefined}
              className={cn(INPUT_CLASS, errors.customer_name && 'border-red-400')}
              {...register('customer_name')}
            />
            {errors.customer_name ? (
              <p id="customer_name-error" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.customer_name.message}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="company_name" className="mb-1.5 block text-sm font-medium text-navy">
              Company Name <span className="text-teal">*</span>
            </label>
            <input
              id="company_name"
              type="text"
              autoComplete="organization"
              placeholder="e.g., Sri Lakshmi Surgical Agencies"
              aria-invalid={Boolean(errors.company_name)}
              aria-describedby={errors.company_name ? 'company_name-error' : undefined}
              className={cn(INPUT_CLASS, errors.company_name && 'border-red-400')}
              {...register('company_name')}
            />
            {errors.company_name ? (
              <p id="company_name-error" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.company_name.message}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="buyer_category" className="mb-1.5 block text-sm font-medium text-navy">
              Buyer Category <span className="text-teal">*</span>
            </label>
            <select
              id="buyer_category"
              aria-invalid={Boolean(errors.buyer_category)}
              aria-describedby={errors.buyer_category ? 'buyer_category-error' : undefined}
              className={cn(INPUT_CLASS, errors.buyer_category && 'border-red-400')}
              {...register('buyer_category')}
            >
              {BUYER_CATEGORY_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.buyer_category ? (
              <p id="buyer_category-error" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.buyer_category.message}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-navy">
              Phone Number <span className="text-teal">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="e.g., 9876543210"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
              className={cn(INPUT_CLASS, errors.phone && 'border-red-400')}
              {...register('phone')}
            />
            {errors.phone ? (
              <p id="phone-error" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.phone.message}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-navy">
              Email <span className="text-xs font-normal text-cool-grey">(Optional)</span>
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="e.g., procurement@company.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className={cn(INPUT_CLASS, errors.email && 'border-red-400')}
              {...register('email')}
            />
            {errors.email ? (
              <p id="email-error" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.email.message}
              </p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="city" className="mb-1.5 block text-sm font-medium text-navy">
                City <span className="text-teal">*</span>
              </label>
              <input
                id="city"
                type="text"
                autoComplete="address-level2"
                placeholder="e.g., Chennai"
                aria-invalid={Boolean(errors.city)}
                aria-describedby={errors.city ? 'city-error' : undefined}
                className={cn(INPUT_CLASS, errors.city && 'border-red-400')}
                {...register('city')}
              />
              {errors.city ? (
                <p id="city-error" className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.city.message}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="state" className="mb-1.5 block text-sm font-medium text-navy">
                State <span className="text-teal">*</span>
              </label>
              <select
                id="state"
                aria-invalid={Boolean(errors.state)}
                aria-describedby={errors.state ? 'state-error' : undefined}
                className={cn(INPUT_CLASS, errors.state && 'border-red-400')}
                {...register('state')}
              >
                <option value="">Select state</option>
                {INDIAN_STATES.map((stateName) => (
                  <option key={stateName} value={stateName}>
                    {stateName}
                  </option>
                ))}
              </select>
              {errors.state ? (
                <p id="state-error" className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.state.message}
                </p>
              ) : null}
            </div>
          </div>
        </div>

        {/* Product Specifications */}
        <div className="space-y-5 border-t border-[#D8E6EE] pt-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="product_name" className="mb-1.5 block text-sm font-medium text-navy">
                Product <span className="text-teal">*</span>
              </label>
              <select
                id="product_name"
                aria-invalid={Boolean(errors.product_name)}
                aria-describedby={errors.product_name ? 'product_name-error' : undefined}
                className={cn(INPUT_CLASS, errors.product_name && 'border-red-400')}
                {...register('product_name', {
                  onChange: (event) => handleProductSelect(event.target.value),
                })}
              >
                {products.map((item) => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
              {errors.product_name ? (
                <p id="product_name-error" className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.product_name.message}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="grade" className="mb-1.5 block text-sm font-medium text-navy">
                Grade <span className="text-teal">*</span>
              </label>
              <select
                id="grade"
                aria-invalid={Boolean(errors.grade)}
                aria-describedby={errors.grade ? 'grade-error' : undefined}
                className={cn(INPUT_CLASS, errors.grade && 'border-red-400')}
                {...register('grade')}
              >
                {BANDAGE_GRADE_OPTIONS.map((gradeOption) => (
                  <option key={gradeOption} value={gradeOption}>
                    {gradeOption}
                  </option>
                ))}
              </select>
              {errors.grade ? (
                <p id="grade-error" className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.grade.message}
                </p>
              ) : null}
            </div>
          </div>

          {/* Width Multi-select */}
          <fieldset>
            <legend className="mb-2 text-sm font-medium text-navy">
              Width (Select one or more) <span className="text-teal">*</span>
            </legend>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {BANDAGE_WIDTH_OPTIONS.map((widthOption) => {
                const isSelected = selectedWidths?.includes(widthOption) ?? false;
                return (
                  <button
                    key={widthOption}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleWidth(widthOption)}
                    className={cn(
                      'vx-pressable flex min-h-11 items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition-colors duration-150',
                      isSelected
                        ? 'border-teal bg-ice text-navy ring-1 ring-teal'
                        : 'border-[#D8E6EE] bg-white text-cool-grey hover:border-[#BFDEEB] hover:text-navy',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'flex h-4 w-4 items-center justify-center rounded border',
                        isSelected
                          ? 'border-teal bg-teal text-white'
                          : 'border-cool-grey/40 bg-white',
                      )}
                    >
                      {isSelected ? <Check className="h-3 w-3" /> : null}
                    </span>
                    <span>{widthOption}</span>
                  </button>
                );
              })}
            </div>
            {errors.width ? (
              <p className="mt-1.5 text-xs font-medium text-red-600">
                {errors.width.message}
              </p>
            ) : null}
          </fieldset>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div>
              <label htmlFor="length" className="mb-1.5 block text-sm font-medium text-navy">
                Length <span className="text-xs font-normal text-cool-grey">(Optional)</span>
              </label>
              <input
                id="length"
                type="text"
                placeholder="e.g., 4 metres stretched"
                aria-invalid={Boolean(errors.length)}
                aria-describedby={errors.length ? 'length-error' : undefined}
                className={cn(INPUT_CLASS, errors.length && 'border-red-400')}
                {...register('length')}
              />
              {errors.length ? (
                <p id="length-error" className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.length.message}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="monthly_quantity"
                className="mb-1.5 block text-sm font-medium text-navy"
              >
                Monthly Quantity (Rolls) <span className="text-teal">*</span>
              </label>
              <input
                id="monthly_quantity"
                type="number"
                min={1}
                step={1}
                placeholder="e.g., 5000"
                aria-invalid={Boolean(errors.monthly_quantity)}
                aria-describedby={
                  errors.monthly_quantity ? 'monthly_quantity-error' : undefined
                }
                className={cn(INPUT_CLASS, errors.monthly_quantity && 'border-red-400')}
                {...register('monthly_quantity', { valueAsNumber: true })}
              />
              {errors.monthly_quantity ? (
                <p id="monthly_quantity-error" className="mt-1.5 text-xs font-medium text-red-600">
                  {errors.monthly_quantity.message}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="packaging_preference"
                className="mb-1.5 block text-sm font-medium text-navy"
              >
                Packaging Preference{' '}
                <span className="text-xs font-normal text-cool-grey">(Optional)</span>
              </label>
              <select
                id="packaging_preference"
                className={INPUT_CLASS}
                {...register('packaging_preference')}
              >
                <option value="">Select packaging</option>
                {PACKAGING_PREFERENCE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-navy">
              Additional Information{' '}
              <span className="text-xs font-normal text-cool-grey">(Optional)</span>
            </label>
            <textarea
              id="message"
              rows={4}
              placeholder="Share target specifications, roll weight expectations, delivery location, or preferred timelines."
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'message-error' : undefined}
              className={cn(INPUT_CLASS, 'resize-y', errors.message && 'border-red-400')}
              {...register('message')}
            />
            {errors.message ? (
              <p id="message-error" className="mt-1.5 text-xs font-medium text-red-600">
                {errors.message.message}
              </p>
            ) : null}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3 border-t border-[#D8E6EE] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isSubmitting}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Submitting Enquiry…</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Submit Enquiry</span>
                </>
              )}
            </Button>

            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={handleWhatsAppFollowUp}
            >
              <MessageCircle className="h-4 w-4 text-teal" aria-hidden="true" />
              <span>Share via WhatsApp</span>
            </Button>
          </div>

          <p className="text-xs text-cool-grey">
            WhatsApp opens only when you choose to share your summary.
          </p>
        </div>
      </form>
    </Card>
  );
}
