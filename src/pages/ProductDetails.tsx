import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Button, ButtonLink } from '@/components/ui/Button';
import { CTASection } from '@/components/CTASection';
import {
  BANDAGE_GRADE_OPTIONS,
  BANDAGE_WIDTH_OPTIONS,
} from '@/data/products';
import { getProductBySlug } from '@/services/productService';
import type { EnquiryPrefill } from '@/types/enquiry';
import type {
  BandageGradeOption,
  BandageWidthOption,
  Product,
} from '@/types/product';
import { cn } from '@/utils/cn';

export default function ProductDetails() {
  const { slug = 'cotton-roller-bandage' } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const [loadResult, setLoadResult] = useState<{
    slug: string;
    product: Product | null;
  } | null>(null);
  const [selectedWidths, setSelectedWidths] = useState<BandageWidthOption[]>(['10 cm']);
  const [selectedGrade, setSelectedGrade] = useState<BandageGradeOption>('Standard');
  const [requiredLength, setRequiredLength] = useState('');
  const [quantity, setQuantity] = useState<number>(1000);
  const [widthWarning, setWidthWarning] = useState<string | null>(null);

  const isLoading = !loadResult || loadResult.slug !== slug;
  const product = loadResult?.slug === slug ? loadResult.product : null;

  useEffect(() => {
    let active = true;
    getProductBySlug(slug)
      .then((item) => {
        if (active) setLoadResult({ slug, product: item });
      })
      .catch(() => {
        if (active) setLoadResult({ slug, product: null });
      });
    return () => {
      active = false;
    };
  }, [slug]);

  const toggleWidth = (widthOption: BandageWidthOption) => {
    setWidthWarning(null);
    setSelectedWidths((prev) =>
      prev.includes(widthOption)
        ? prev.filter((item) => item !== widthOption)
        : [...prev, widthOption],
    );
  };

  const handleRequestQuote = () => {
    if (!product) return;
    if (selectedWidths.length === 0) {
      setWidthWarning('Please select at least one bandage width before requesting a quote.');
      return;
    }

    const safeQuantity = Number.isFinite(quantity) && quantity > 0 ? Math.round(quantity) : 1000;

    const prefill: EnquiryPrefill = {
      product_id: product.id,
      product_name: product.name,
      width: selectedWidths,
      grade: selectedGrade,
      length: requiredLength.trim() || undefined,
      monthly_quantity: safeQuantity,
    };

    const params = new URLSearchParams({
      product: product.slug,
      widths: selectedWidths.join(','),
      grade: selectedGrade,
      qty: String(safeQuantity),
    });
    if (requiredLength.trim()) {
      params.set('length', requiredLength.trim());
    }

    navigate(`/contact?${params.toString()}#quote-form`, {
      state: { prefill },
    });
  };

  if (isLoading) {
    return (
      <section className="py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="aspect-[4/3] animate-pulse rounded-2xl bg-ice lg:col-span-6" />
            <div className="space-y-4 lg:col-span-6">
              <div className="h-6 w-40 animate-pulse rounded bg-ice" />
              <div className="h-10 w-72 animate-pulse rounded bg-ice" />
              <div className="h-24 w-full animate-pulse rounded bg-ice" />
            </div>
          </div>
        </Container>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="py-16 sm:py-24">
        <Container size="narrow">
          <Card tone="white" padding="lg" className="text-center">
            <h1 className="text-2xl font-semibold text-navy sm:text-3xl">
              Product Not Found
            </h1>
            <p className="mt-2 text-sm text-cool-grey sm:text-base">
              The requested product is unavailable or could not be located.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <ButtonLink to="/products" variant="primary" size="md">
                Back to Products
              </ButtonLink>
              <ButtonLink to="/contact#quote-form" variant="outline" size="md">
                Request a Quote
              </ButtonLink>
            </div>
          </Card>
        </Container>
      </section>
    );
  }

  const specificationRows: Array<{ label: string; value: string }> = [
    { label: 'Product', value: product.name },
    {
      label: 'Width',
      value: (product.specifications.available_widths ?? ['5 cm', '7.5 cm', '10 cm', '15 cm']).join(', '),
    },
    { label: 'Length', value: product.specifications.length ?? 'Requirement-based' },
    {
      label: 'Grade',
      value: (product.specifications.grades ?? BANDAGE_GRADE_OPTIONS).join(' / '),
    },
    {
      label: 'Sterility',
      value:
        product.specifications.sterility ??
        'Non-sterile, subject to product verification',
    },
    {
      label: 'Packaging',
      value: product.specifications.packaging ?? 'Based on agreed requirements',
    },
    {
      label: 'Supply',
      value: product.specifications.supply_type ?? 'Bulk / Wholesale',
    },
  ];

  return (
    <>
      <SEO
        title={`${product.name} | VITANEX Healthcare`}
        description={product.description}
        canonicalPath={`/products/${product.slug}`}
      />

      <section className="border-b border-[#D8E6EE] bg-ice/50 py-10 sm:py-14">
        <Container>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-cool-grey hover:text-navy"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Healthcare Products</span>
          </Link>

          <div className="mt-6 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Product Image */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#BFDEEB] bg-white p-3 shadow-[var(--shadow-card)]">
                <img
                  src={product.image_url}
                  alt={product.name}
                  width={1200}
                  height={900}
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
              </div>

              <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#BFDEEB] bg-white p-4 text-sm text-cool-grey">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                <p>
                  Supplied on a bulk/wholesale quotation basis against agreed buyer
                  specifications. Pricing is shared directly upon quotation review.
                </p>
              </div>
            </div>

            {/* Product Details & Specification Configurator */}
            <div className="space-y-6 lg:col-span-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-teal uppercase">
                  {product.category}
                </p>
                <h1 className="mt-1.5 text-3xl font-semibold text-navy sm:text-4xl">
                  {product.name}
                </h1>
                <p className="mt-3 text-base leading-relaxed text-cool-grey">
                  {product.description}
                </p>
              </div>

              <Card tone="white" padding="md" className="space-y-5">
                <h2 className="text-lg font-semibold text-navy">
                  Configure Your Enquiry Specifications
                </h2>

                <div>
                  <span className="mb-2 block text-sm font-medium text-navy">
                    Select Width(s)
                  </span>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {BANDAGE_WIDTH_OPTIONS.map((widthOption) => {
                      const isSelected = selectedWidths.includes(widthOption);
                      return (
                        <button
                          key={widthOption}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => toggleWidth(widthOption)}
                          className={cn(
                            'vx-pressable flex min-h-11 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-semibold transition-colors duration-150',
                            isSelected
                              ? 'border-teal bg-ice text-navy ring-1 ring-teal'
                              : 'border-[#D8E6EE] bg-white text-cool-grey hover:border-[#BFDEEB] hover:text-navy',
                          )}
                        >
                          {isSelected ? (
                            <Check className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                          ) : null}
                          <span>{widthOption}</span>
                        </button>
                      );
                    })}
                  </div>
                  {widthWarning ? (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {widthWarning}
                    </p>
                  ) : null}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="detail-grade"
                      className="mb-1.5 block text-sm font-medium text-navy"
                    >
                      Grade
                    </label>
                    <select
                      id="detail-grade"
                      value={selectedGrade}
                      onChange={(event) =>
                        setSelectedGrade(event.target.value as BandageGradeOption)
                      }
                      className="w-full rounded-xl border border-[#D8E6EE] bg-white px-3.5 py-2.5 text-sm text-navy focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
                    >
                      {BANDAGE_GRADE_OPTIONS.map((gradeOption) => (
                        <option key={gradeOption} value={gradeOption}>
                          {gradeOption}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="detail-length"
                      className="mb-1.5 block text-sm font-medium text-navy"
                    >
                      Required Length
                    </label>
                    <input
                      id="detail-length"
                      type="text"
                      value={requiredLength}
                      onChange={(event) => setRequiredLength(event.target.value)}
                      placeholder="e.g., 4 m stretched"
                      className="w-full rounded-xl border border-[#D8E6EE] bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-cool-grey/70 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="detail-quantity"
                      className="mb-1.5 block text-sm font-medium text-navy"
                    >
                      Quantity (Rolls)
                    </label>
                    <input
                      id="detail-quantity"
                      type="number"
                      min={1}
                      step={1}
                      value={Number.isNaN(quantity) ? '' : quantity}
                      onChange={(event) => setQuantity(Number(event.target.value))}
                      className="w-full rounded-xl border border-[#D8E6EE] bg-white px-3.5 py-2.5 text-sm text-navy focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
                    />
                  </div>
                </div>

                <Button
                  type="button"
                  variant="primary"
                  size="lg"
                  onClick={handleRequestQuote}
                  className="w-full"
                >
                  Request Quotation with Selected Specifications
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Card>
            </div>
          </div>
        </Container>
      </section>

      {/* Specifications Table */}
      <section className="py-12 sm:py-16">
        <Container size="narrow">
          <h2 className="text-2xl font-semibold text-navy sm:text-3xl">
            Product Specifications
          </h2>
          <p className="mt-2 text-sm text-cool-grey sm:text-base">
            Standard supply specification overview for Cotton Roller Bandages.
          </p>

          <Card padding="none" className="mt-6 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm sm:text-base">
                <tbody className="divide-y divide-[#D8E6EE]">
                  {specificationRows.map((row) => (
                    <tr key={row.label} className="hover:bg-ice/40">
                      <th
                        scope="row"
                        className="w-1/3 bg-ice/60 px-5 py-3.5 font-semibold text-navy"
                      >
                        {row.label}
                      </th>
                      <td className="px-5 py-3.5 text-cool-grey">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
