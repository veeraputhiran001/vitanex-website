import { SEO } from '@/components/SEO';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { ButtonLink } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found | VITANEX Healthcare"
        description="The requested page could not be found on VITANEX Healthcare."
        canonicalPath="/404"
        noIndex
      />
      <section className="py-16 sm:py-24">
        <Container size="narrow">
          <Card tone="white" padding="lg" className="text-center">
            <p className="text-xs font-semibold tracking-[0.14em] text-teal uppercase">
              404 — Page Not Found
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-navy sm:text-4xl">
              We Couldn&apos;t Find That Page
            </h1>
            <p className="mx-auto mt-3 max-w-lg text-base text-cool-grey">
              The page you are looking for may have moved or is unavailable. Return to
              the homepage or explore our healthcare product portfolio.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <ButtonLink to="/" variant="primary" size="md">
                Go to Homepage
              </ButtonLink>
              <ButtonLink to="/products" variant="outline" size="md">
                View Products
              </ButtonLink>
            </div>
          </Card>
        </Container>
      </section>
    </>
  );
}
