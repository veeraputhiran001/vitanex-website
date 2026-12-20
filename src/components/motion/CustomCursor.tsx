import { useEffect, useRef } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, select, textarea, summary, label[for]';

/**
 * Refined desktop-only custom cursor (dot + smooth trailing sky-blue ring).
 * Never interferes with clicks, scrolling, or text selection (pointer-events-none).
 * Automatically hidden on touch devices and when prefers-reduced-motion is enabled.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (prefersReduced || !isFinePointer) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isVisible = false;
    let isInteractive = false;
    let isPressed = false;
    let rafId = 0;

    const applyRingStyle = () => {
      const scale = isPressed ? 0.8 : isInteractive ? 1.55 : 1;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale})`;
      ring.style.borderColor = isInteractive
        ? 'rgba(14, 165, 233, 0.75)'
        : 'rgba(14, 165, 233, 0.4)';
      ring.style.backgroundColor = isInteractive
        ? 'rgba(56, 189, 248, 0.08)'
        : 'transparent';
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      applyRingStyle();

      if (Math.abs(mouseX - ringX) > 0.25 || Math.abs(mouseY - ringY) > 0.25) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const ensureLoop = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleMove = (event: PointerEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${isPressed ? 0.7 : 1})`;

      if (!isVisible) {
        isVisible = true;
        ringX = mouseX;
        ringY = mouseY;
        dot.style.opacity = '1';
        ring.style.opacity = '1';
      }

      const target = event.target as HTMLElement | null;
      const nextInteractive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      if (nextInteractive !== isInteractive) {
        isInteractive = nextInteractive;
        dot.style.opacity = nextInteractive ? '0.4' : '1';
        applyRingStyle();
      }

      ensureLoop();
    };

    const handleDown = () => {
      isPressed = true;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(0.7)`;
      applyRingStyle();
    };

    const handleUp = () => {
      isPressed = false;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(1)`;
      applyRingStyle();
    };

    const handleLeave = () => {
      isVisible = false;
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    document.addEventListener('pointerleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      document.removeEventListener('pointerleave', handleLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="vx-custom-cursor pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      <div
        ref={ringRef}
        style={{ opacity: 0, transition: 'opacity 220ms ease, border-color 180ms ease, background-color 180ms ease' }}
        className="fixed top-0 left-0 h-8 w-8 rounded-full border border-[#0EA5E9]/40 will-change-transform"
      />
      <div
        ref={dotRef}
        style={{ opacity: 0, transition: 'opacity 180ms ease' }}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#0284C7] will-change-transform"
      />
    </div>
  );
}
