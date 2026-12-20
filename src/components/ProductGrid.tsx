import { AlertCircle, PackageSearch } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ProductCard } from '@/components/ProductCard';
import type { Product } from '@/types/product';

interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  emptyMessage?: string;
}

export function ProductGrid({
  products,
  isLoading = false,
  error = null,
  onRetry,
  emptyMessage = 'No products match your current filter or search criteria.',
}: ProductGridProps) {
  if (isLoading) {
    return (
      <div
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        aria-label="Loading products"
        role="status"
      >
        {[1, 2, 3].map((slot) => (
          <Card key={slot} padding="none" className="overflow-hidden">
            <div className="aspect-[4/3] animate-pulse bg-ice" />
            <div className="space-y-3 p-6">
              <div className="h-3 w-28 animate-pulse rounded bg-ice" />
              <div className="h-6 w-48 animate-pulse rounded bg-ice" />
              <div className="h-16 w-full animate-pulse rounded bg-ice" />
            </div>
          </Card>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <Card tone="white" padding="lg" className="text-center">
        <AlertCircle className="mx-auto h-8 w-8 text-teal" aria-hidden="true" />
        <h3 className="mt-3 text-lg font-semibold text-navy">
          Unable to Load Products
        </h3>
        <p className="mx-auto mt-1 max-w-md text-sm text-cool-grey">{error}</p>
        {onRetry ? (
          <div className="mt-5">
            <Button variant="primary" size="sm" onClick={onRetry}>
              Try Again
            </Button>
          </div>
        ) : null}
      </Card>
    );
  }

  if (products.length === 0) {
    return (
      <Card tone="ice" padding="lg" className="text-center">
        <PackageSearch className="mx-auto h-8 w-8 text-navy" aria-hidden="true" />
        <h3 className="mt-3 text-lg font-semibold text-navy">No Matching Products</h3>
        <p className="mx-auto mt-1 max-w-md text-sm text-cool-grey">{emptyMessage}</p>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
