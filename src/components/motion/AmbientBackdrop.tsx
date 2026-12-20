import { useEffect, useRef } from 'react';

/**
 * Global ambient motion layer rendered behind all content.
 * Provides subtle drifting light-blue/cyan orbs and a smooth
 * cursor-following glow on fine-pointer devices.
 * Automatically disabled under prefers-reduced-motion.
 */
export function AmbientBackdrop() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (prefersReduced || !isFinePointer) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;
    let active = false;

    const update = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      glow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;

      if (Math.abs(targetX - currentX) > 0.4 || Math.abs(targetY - currentY) > 0.4) {
        rafId = window.requestAnimationFrame(update);
      } else {
        active = false;
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      glow.style.opacity = '1';
      if (!active) {
        active = true;
        rafId = window.requestAnimationFrame(update);
      }
    };

    const handlePointerLeave = () => {
      glow.style.opacity = '0';
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle drifting sky-blue atmospheric orbs (desktop/tablet; lightweight static gradient on mobile) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_8%,rgba(56,189,248,0.12)_0%,transparent_55%),radial-gradient(ellipse_at_12%_45%,rgba(6,182,212,0.08)_0%,transparent_50%)] sm:hidden" />
      <div className="vx-orb-a absolute -top-40 -right-32 hidden h-[34rem] w-[34rem] rounded-full bg-[#38BDF8]/10 blur-[110px] sm:block" />
      <div className="vx-orb-b absolute top-[40%] -left-44 hidden h-[32rem] w-[32rem] rounded-full bg-[#06B6D4]/8 blur-[120px] sm:block" />
      <div className="vx-orb-a absolute -bottom-48 right-[15%] hidden h-[28rem] w-[28rem] rounded-full bg-[#BAE6FD]/22 blur-[100px] sm:block" />

      {/* Smooth cursor-following light aura */}
      <div
        ref={glowRef}
        style={{ opacity: 0, transition: 'opacity 400ms ease' }}
        className="absolute top-0 left-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.12)_0%,rgba(6,182,212,0.04)_42%,transparent_70%)] will-change-transform"
      />
    </div>
  );
}
