import type { MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { ButtonLink } from '@/components/ui/Button';
import { Magnetic } from '@/components/motion/Magnetic';

interface CTASectionProps {
  heading?: string;
  description?: string;
  ctaLabel?: string;
  ctaTo?: string;
}

export function CTASection({
  heading = 'Looking for a Reliable Healthcare Supply Partner?',
  description = "Let's understand your requirements and work towards a dependable supply partnership.",
  ctaLabel = 'Request a Quote',
  ctaTo = '/contact#quote-form',
}: CTASectionProps) {
  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  };

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div
          onMouseMove={handleMouseMove}
          className="vx-spotlight-dark relative overflow-hidden rounded-[28px] border border-[#38BDF8]/25 bg-gradient-to-br from-[#0F2747] via-[#12325B] to-[#0C4A6E] px-7 py-14 text-white shadow-[0_28px_60px_-20px_rgba(15,39,71,0.4)] sm:px-14 sm:py-18"
        >
          {/* Architectural grid & drifting luminous orbs */}
          <div
            aria-hidden="true"
            className="vx-grid-pattern-dark pointer-events-none absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]"
          />
          <div
            aria-hidden="true"
            className="vx-orb-a pointer-events-none absolute -top-24 -right-16 h-80 w-80 rounded-full bg-[#38BDF8]/25 blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="vx-orb-b pointer-events-none absolute -bottom-24 left-[12%] h-72 w-72 rounded-full bg-[#06B6D4]/20 blur-[90px]"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-4">
              <p className="inline-flex items-center gap-2 rounded-full border border-[#7DD3FC]/30 bg-white/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#BAE6FD] uppercase backdrop-blur-sm">
                <span className="vx-pulse-dot h-1.5 w-1.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
                Start a Conversation
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
                {heading}
              </h2>
              <p className="text-base leading-relaxed text-[#BAE6FD]/90 sm:text-lg">
                {description}
              </p>
            </div>
            <Magnetic strength={0.22} className="shrink-0">
              <ButtonLink to={ctaTo} variant="primary" size="lg">
                {ctaLabel}
                <ArrowRight className="vx-arrow h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </Magnetic>
          </div>
        </div>
      </Container>
    </section>
  );
}
