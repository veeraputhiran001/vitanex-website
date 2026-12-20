import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';

interface PageShellProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  children?: ReactNode;
}

/**
 * Elevated atmospheric header wrapper for all inner pages.
 * Keeps every route visually unified with the light-blue 2026 design system.
 */
export function PageShell({ eyebrow, title, subtitle, children }: PageShellProps) {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#CBE5F6]/80 bg-gradient-to-br from-[#F0F9FF] via-[#E0F2FE]/65 to-white py-14 sm:py-20">
        {/* Subtle architectural grid & ambient drifting glow */}
        <div
          aria-hidden="true"
          className="vx-grid-pattern pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top_right,black_30%,transparent_75%)]"
        />
        <div
          aria-hidden="true"
          className="vx-orb-a pointer-events-none absolute -top-24 -right-20 h-80 w-80 rounded-full bg-[#38BDF8]/20 blur-[90px]"
        />
        <div
          aria-hidden="true"
          className="vx-orb-b pointer-events-none absolute -bottom-24 left-[10%] h-64 w-64 rounded-full bg-[#06B6D4]/12 blur-[85px]"
        />

        <Container className="relative">
          <p className="vx-enter inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-white/80 px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#0284C7] uppercase backdrop-blur-sm">
            <span className="vx-pulse-dot h-1.5 w-1.5 rounded-full bg-[#0EA5E9]" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1
            className="vx-enter mt-4 max-w-4xl font-display text-4xl font-semibold tracking-[-0.03em] text-navy sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]"
            style={{ animationDelay: '70ms' }}
          >
            {title}
          </h1>
          <p
            className="vx-enter mt-4 max-w-2xl text-base leading-relaxed text-slate sm:text-lg"
            style={{ animationDelay: '130ms' }}
          >
            {subtitle}
          </p>
          <div
            className="vx-enter mt-7 flex flex-wrap gap-3"
            style={{ animationDelay: '190ms' }}
          >
            <ButtonLink to="/products" variant="primary" size="md">
              Explore Products
              <ArrowRight className="vx-arrow h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink to="/contact#quote-form" variant="outline" size="md">
              Request a Quote
            </ButtonLink>
          </div>
        </Container>
      </section>

      {children ? (
        <section className="py-14 sm:py-20">
          <Container>{children}</Container>
        </section>
      ) : null}
    </>
  );
}
