import { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { PageShell } from '@/components/PageShell';
import { ProductGrid } from '@/components/ProductGrid';
import { CTASection } from '@/components/CTASection';
import { Container } from '@/components/ui/Container';
import { getActiveProducts } from '@/services/productService';
import type { Product } from '@/types/product';
import { cn } from '@/utils/cn';

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let active = true;
    getActiveProducts()
      .then((data) => {
        if (active) {
          setProducts(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load products right now. Please try again.',
          );
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const retryLoad = () => {
    setIsLoading(true);
    setError(null);
    getActiveProducts()
      .then((data) => {
        setProducts(data);
        setError(null);
      })
      .catch((err) => {
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to load products right now. Please try again.',
        );
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((item) => item.category)));
    return ['All', ...unique];
  }, [products]);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalizedSearch) return true;

      const widths = (item.specifications.available_widths ?? []).join(' ');
      const haystack = `${item.name} ${item.category} ${item.description} ${widths}`.toLowerCase();
      return haystack.includes(normalizedSearch);
    });
  }, [products, selectedCategory, searchQuery]);

  return (
    <>
      <SEO
        title="Healthcare Products | VITANEX Healthcare"
        description="Explore VITANEX Healthcare's supply portfolio including cotton roller bandages in 5 cm, 7.5 cm, 10 cm, and 15 cm widths for bulk procurement."
        canonicalPath="/products"
      />

      <PageShell
        eyebrow="Product Portfolio"
        title="Healthcare Products"
        subtitle="Explore our healthcare supply portfolio and find products matching your business requirements."
      />

      <section className="py-12 sm:py-16">
        <Container>
          {/* Filter & Search Bar */}
          <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-[#D8E6EE] bg-ice/50 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div
              role="group"
              aria-label="Filter products by category"
              className="flex flex-wrap items-center gap-2"
            >
              {categories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      'vx-pressable min-h-10 rounded-xl px-4 py-2 text-sm font-semibold transition-colors duration-150',
                      isActive
                        ? 'bg-navy text-white shadow-sm'
                        : 'border border-[#BFDEEB] bg-white text-navy hover:bg-ice',
                    )}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:max-w-xs">
              <label htmlFor="product-search" className="sr-only">
                Search products
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-cool-grey"
                aria-hidden="true"
              />
              <input
                id="product-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search by product or width…"
                className="min-h-11 w-full rounded-xl border border-[#BFDEEB] bg-white pr-9 pl-10 text-sm text-navy placeholder:text-cool-grey/70 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
              />
              {searchQuery ? (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery('')}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-lg p-1 text-cool-grey hover:text-navy"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>

          <ProductGrid
            products={filteredProducts}
            isLoading={isLoading}
            error={error}
            onRetry={retryLoad}
            emptyMessage="No products match your search. Clear the filter or contact us to discuss custom specification requirements."
          />
        </Container>
      </section>

      <CTASection
        heading="Need Bulk Quantities or Custom Packaging?"
        description="Tell us your required widths, grade, and monthly volume to receive a tailored quotation."
      />
    </>
  );
}
