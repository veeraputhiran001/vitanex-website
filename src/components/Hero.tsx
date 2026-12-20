import { useRef, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, ShieldCheck, Truck } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';
import { Magnetic } from '@/components/motion/Magnetic';
import { PrecisionField } from '@/components/motion/PrecisionField';
import { BUSINESS_CONFIG } from '@/config/business';

export function Hero() {
  const visualRef = useRef<HTMLDivElement>(null);

  const handleHeroMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const node = visualRef.current;
    if (!node) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    node.style.transform = `translate3d(${(nx * -8).toFixed(1)}px, ${(ny * -6).toFixed(1)}px, 0) rotateY(${(nx * 2.8).toFixed(2)}deg) rotateX(${(ny * -2.2).toFixed(2)}deg)`;
  };

  const handleHeroLeave = () => {
    const node = visualRef.current;
    if (!node) return;
    node.style.transform = 'translate3d(0, 0, 0) rotateY(0deg) rotateX(0deg)';
  };

  return (
    <section
      onPointerMove={handleHeroMove}
      onPointerLeave={handleHeroLeave}
      className="relative overflow-hidden border-b border-[#CBE5F6]/80 bg-gradient-to-br from-[#F0F9FF] via-[#E0F2FE]/55 to-white py-14 sm:py-20 lg:py-24"
    >
      {/* Atmospheric animated background layers */}
      <PrecisionField />
      <div
        aria-hidden="true"
        className="vx-grid-pattern pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_68%_35%,black_18%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="vx-orb-a pointer-events-none absolute -top-28 -right-24 hidden h-[30rem] w-[30rem] rounded-full bg-[#38BDF8]/24 blur-[95px] sm:block"
      />
      <div
        aria-hidden="true"
        className="vx-orb-b pointer-events-none absolute -bottom-28 -left-20 hidden h-[26rem] w-[26rem] rounded-full bg-[#06B6D4]/15 blur-[95px] sm:block"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left: Editorial headline, narrative, CTAs, trust row */}
          <div className="space-y-7 lg:col-span-6">
            <div className="vx-enter">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-white/85 px-4 py-1.5 text-xs font-semibold tracking-[0.14em] text-[#0284C7] uppercase shadow-[0_4px_18px_-8px_rgba(14,165,233,0.38)] backdrop-blur-md">
                <span className="vx-pulse-dot h-2 w-2 rounded-full bg-[#0EA5E9]" aria-hidden="true" />
                {BUSINESS_CONFIG.tagline}
              </p>
            </div>

            <h1
              className="vx-enter font-display text-[2.6rem] leading-[1.03] font-semibold tracking-[-0.035em] text-navy sm:text-6xl lg:text-[4.15rem]"
              style={{ animationDelay: '70ms' }}
            >
              Your Trusted Partner in{' '}
              <span className="vx-gradient-text">Healthcare Distribution.</span>
            </h1>

            <p
              className="vx-enter max-w-xl text-base leading-relaxed text-slate sm:text-lg lg:text-[1.125rem]"
              style={{ animationDelay: '140ms' }}
            >
              Connecting healthcare businesses with dependable medical supply
              solutions. We focus on quality-oriented sourcing, consistent product
              specifications and reliable order fulfilment.
            </p>

            <div
              className="vx-enter flex flex-wrap items-center gap-3.5 pt-1"
              style={{ animationDelay: '210ms' }}
            >
              <Magnetic strength={0.2}>
                <ButtonLink to="/products" variant="primary" size="lg">
                  Explore Our Products
                  <ArrowRight className="vx-arrow h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </Magnetic>
              <ButtonLink to="/contact#quote-form" variant="outline" size="lg">
                Request a Quote
              </ButtonLink>
            </div>

            {/* Subtle factual trust strip — zero invented statistics */}
            <div
              className="vx-enter flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#CBE5F6]/80 pt-6 text-xs font-medium text-slate sm:text-sm"
              style={{ animationDelay: '280ms' }}
            >
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
                Chatrapatti Sourcing Ecosystem
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
                Specification-Verified Supply
              </span>
              <span className="inline-flex items-center gap-2">
                <Truck className="h-4 w-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
                Pan-India B2B Coordination
              </span>
            </div>
          </div>

          {/* Right: Frameless editorial product showcase + unobstructed metadata dock */}
          <div
            className="vx-enter relative lg:col-span-6"
            style={{ animationDelay: '160ms', perspective: '1200px' }}
          >
            {/* Soft luminous ambient halo behind the composition */}
            <div
              aria-hidden="true"
              className="vx-orb-b pointer-events-none absolute -inset-6 rounded-[40px] bg-gradient-to-tr from-[#38BDF8]/22 via-[#BAE6FD]/18 to-[#06B6D4]/20 blur-3xl"
            />

            <div
              ref={visualRef}
              style={{ transition: 'transform 420ms cubic-bezier(0.23, 1, 0.32, 1)' }}
              className="relative flex flex-col gap-3 will-change-transform"
            >
              {/* Unobstructed, full-bleed product photography */}
              <Link
                to="/products/cotton-roller-bandage"
                aria-label="View Cotton Roller Bandages product details"
                className="group relative block overflow-hidden rounded-[26px] bg-[#E0F2FE] shadow-[0_30px_60px_-24px_rgba(15,39,71,0.28)] ring-1 ring-[#0F2747]/8 transition-shadow duration-500 hover:shadow-[0_36px_72px_-22px_rgba(14,165,233,0.3)]"
              >
                <img
                  src="/products/cotton-roller-bandage.jpg"
                  alt="Neatly arranged white cotton roller bandages in multiple clinical widths"
                  width={900}
                  height={675}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[16/11] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.035]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F2747]/14 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </Link>

              {/* Clean architectural header bar below the image (zero overlap) */}
              <Link
                to="/products/cotton-roller-bandage"
                className="group flex items-center justify-between gap-4 rounded-[20px] border border-[#BAE6FD]/80 bg-white/82 px-5 py-4 shadow-[0_12px_30px_-16px_rgba(15,39,71,0.14)] backdrop-blur-xl transition-all duration-250 hover:border-[#38BDF8] hover:bg-white"
              >
                <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1.5">
                  <span className="font-display text-lg font-semibold tracking-[-0.02em] text-navy">
                    Cotton Roller Bandages
                  </span>
                  <span className="inline-flex items-center rounded-full border border-[#BAE6FD] bg-[#F0F9FF] px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.04em] text-[#0284C7]">
                    Non-Sterile
                  </span>
                </div>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#CBE5F6] bg-[#F0F9FF] text-navy transition-all duration-250 group-hover:border-[#0EA5E9] group-hover:bg-gradient-to-br group-hover:from-[#0EA5E9] group-hover:to-[#06B6D4] group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </Link>

              {/* Refined 3-column spec bento strip — replaces overlapping floating chips */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#CBE5F6]/75 bg-white/70 px-4 py-3.5 backdrop-blur-lg transition-colors duration-200 hover:border-[#7DD3FC] hover:bg-white/95">
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-[#0284C7] uppercase">
                    Widths
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-navy">
                    5 · 7.5 · 10 · 15 cm
                  </p>
                </div>

                <div className="rounded-2xl border border-[#CBE5F6]/75 bg-white/70 px-4 py-3.5 backdrop-blur-lg transition-colors duration-200 hover:border-[#7DD3FC] hover:bg-white/95">
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-[#0284C7] uppercase">
                    Bulk Grades
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-navy">
                    Economy &amp; Standard
                  </p>
                </div>

                <div className="rounded-2xl border border-[#CBE5F6]/75 bg-white/70 px-4 py-3.5 backdrop-blur-lg transition-colors duration-200 hover:border-[#7DD3FC] hover:bg-white/95">
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-[#0284C7] uppercase">
                    Single-Point
                  </p>
                  <p className="mt-1 font-display text-sm font-semibold text-navy">
                    Sourcing to Dispatch
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
