import { ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { ButtonLink } from '@/components/ui/Button';
import type { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const widths = product.specifications.available_widths ?? [];

  return (
    <Card interactive padding="none" className="group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E0F2FE] bg-[#F0F9FF]">
        <img
          src={product.image_url}
          alt={product.name}
          loading="lazy"
          width={800}
          height={600}
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.05]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F2747]/15 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="inline-flex w-fit items-center rounded-full border border-[#BAE6FD] bg-[#F0F9FF] px-3 py-0.5 text-[11px] font-semibold tracking-[0.12em] text-[#0284C7] uppercase">
          {product.category}
        </p>
        <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-navy">
          {product.name}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate">
          {product.description}
        </p>

        {widths.length > 0 ? (
          <div className="mt-5 border-t border-[#E0F2FE] pt-4">
            <p className="text-xs font-semibold text-navy">Available Widths</p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {widths.map((width) => (
                <span
                  key={width}
                  className="rounded-lg border border-[#BAE6FD] bg-[#F0F9FF] px-2.5 py-1 text-xs font-semibold text-[#0F2747] transition-colors duration-150 hover:border-[#38BDF8] hover:bg-[#E0F2FE]"
                >
                  {width}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <ButtonLink
            to={`/products/${product.slug}`}
            variant="primary"
            size="sm"
            className="flex-1"
          >
            View Details
            <ArrowRight className="vx-arrow h-4 w-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink
            to={`/contact?product=${encodeURIComponent(product.slug)}#quote-form`}
            variant="outline"
            size="sm"
            className="flex-1"
          >
            Request a Quote
          </ButtonLink>
        </div>
      </div>
    </Card>
  );
}
