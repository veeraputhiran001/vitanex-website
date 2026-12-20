import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  depth: number;
  hue: 'sky' | 'cyan' | 'navy';
  phase: number;
}

const COLOR_MAP: Record<Particle['hue'], string> = {
  sky: '14, 165, 233',
  cyan: '6, 182, 212',
  navy: '15, 39, 71',
};

/**
 * VITANEX Signature Interactive Background — "Precision Weave Field".
 * Flowing luminous contour strands (evoking clinical precision & cotton weave)
 * paired with weightless floating micro-particles that respond fluidly to cursor
 * movement with damped spring physics.
 *
 * - Runs continuously even when idle.
 * - Zero external dependencies; Retina-crisp Canvas 2D.
 * - Pauses automatically when offscreen or tab is hidden.
 * - Respects prefers-reduced-motion (renders a serene static frame).
 */
export function PrecisionField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const parent = canvas.parentElement;
    if (!parent) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    let isPageActive = !document.hidden;
    let time = 0;

    // Smooth cursor state (in canvas coordinates)
    const pointer = {
      targetX: 0,
      targetY: 0,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      active: false,
      influence: 0,
    };

    let particles: Particle[] = [];

    const seedParticles = () => {
      const isCompact = width < 640;
      const count = isCompact
        ? 18
        : Math.min(58, Math.max(26, Math.round((width * height) / 24000)));
      const hues: Particle['hue'][] = ['sky', 'cyan', 'sky', 'navy', 'cyan'];
      particles = Array.from({ length: count }, (_, i) => {
        const depth = 0.45 + Math.random() * 0.95;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.24 * depth,
          vy: (-0.1 - Math.random() * 0.22) * depth,
          radius: 1.1 + Math.random() * 2.1 * depth,
          alpha: 0.16 + Math.random() * 0.34,
          depth,
          hue: hues[i % hues.length] ?? 'sky',
          phase: Math.random() * Math.PI * 2,
        };
      });
    };

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!pointer.active) {
        pointer.x = width * 0.62;
        pointer.y = height * 0.44;
        pointer.targetX = pointer.x;
        pointer.targetY = pointer.y;
      }

      seedParticles();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Update smoothed pointer physics
      const prevX = pointer.x;
      const prevY = pointer.y;
      pointer.x += (pointer.targetX - pointer.x) * 0.075;
      pointer.y += (pointer.targetY - pointer.y) * 0.075;
      pointer.vx = pointer.x - prevX;
      pointer.vy = pointer.y - prevY;

      const targetInfluence = pointer.active ? 1 : 0;
      pointer.influence += (targetInfluence - pointer.influence) * 0.05;

      // Ambient drifting focus point when cursor is idle
      const idleFocusX = width * (0.58 + Math.sin(time * 0.22) * 0.2);
      const idleFocusY = height * (0.42 + Math.cos(time * 0.18) * 0.16);
      const focusX = idleFocusX + (pointer.x - idleFocusX) * pointer.influence;
      const focusY = idleFocusY + (pointer.y - idleFocusY) * pointer.influence;

      // 1. Soft diffuse light aura beneath the ribbons
      const auraRadius = Math.min(width, height) * (0.46 + pointer.influence * 0.12);
      const aura = ctx.createRadialGradient(focusX, focusY, 0, focusX, focusY, auraRadius);
      aura.addColorStop(0, `rgba(56, 189, 248, ${0.14 + pointer.influence * 0.08})`);
      aura.addColorStop(0.45, `rgba(6, 182, 212, ${0.06 + pointer.influence * 0.04})`);
      aura.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(focusX, focusY, auraRadius, 0, Math.PI * 2);
      ctx.fill();

      // 2. Delicate micro-particles with cursor-proximity constellation lines
      const connectRadius = 155;
      const nodeCount = particles.length;

      for (let i = 0; i < nodeCount; i += 1) {
        const p = particles[i];
        if (!p) continue;

        if (!prefersReduced) {
          p.x += p.vx + Math.sin(time * 0.55 + p.phase) * 0.14;
          p.y += p.vy + Math.cos(time * 0.45 + p.phase) * 0.08;

          // Subtle gentle magnetic parting around pointer
          if (pointer.influence > 0.02) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            const repelRadius = 150;
            if (dist > 0 && dist < repelRadius) {
              const force = (1 - dist / repelRadius) * 0.6 * pointer.influence * p.depth;
              p.x += (dx / dist) * force;
              p.y += (dy / dist) * force;
            }
          }

          // Wrap seamlessly
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
          if (p.y < -12) p.y = height + 12;
          if (p.y > height + 12) p.y = -12;
        }

        // Draw subtle hairline connections near the cursor/focus
        const distToFocus = Math.hypot(p.x - focusX, p.y - focusY);
        const proximity = Math.max(0, 1 - distToFocus / (230 + pointer.influence * 80));

        if (proximity > 0.04) {
          for (let j = i + 1; j < nodeCount; j += 1) {
            const q = particles[j];
            if (!q) continue;
            const pairDist = Math.hypot(p.x - q.x, p.y - q.y);
            if (pairDist < connectRadius) {
              const lineAlpha = (1 - pairDist / connectRadius) * proximity * (0.14 + pointer.influence * 0.16);
              ctx.strokeStyle = `rgba(14, 165, 233, ${lineAlpha.toFixed(3)})`;
              ctx.lineWidth = 0.85;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.stroke();
            }
          }
        }

        // Draw particle dot with subtle luminous boost near focus
        const rgb = COLOR_MAP[p.hue];
        const dotAlpha = Math.min(0.85, p.alpha + proximity * 0.28);
        const dotRadius = p.radius * (1 + proximity * 0.45);
        ctx.fillStyle = `rgba(${rgb}, ${dotAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, dotRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      if (!isVisible || !isPageActive) {
        rafId = 0;
        return;
      }
      time += 0.016;
      drawFrame();
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReduced || rafId || !isVisible || !isPageActive) return;
      rafId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const rect = parent.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      if (inside) {
        pointer.targetX = event.clientX - rect.left;
        pointer.targetY = event.clientY - rect.top;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleVisibility = () => {
      isPageActive = !document.hidden;
      if (isPageActive) startLoop();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) startLoop();
      },
      { threshold: 0.01 },
    );

    resize();
    drawFrame();
    observer.observe(parent);
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    document.addEventListener('visibilitychange', handleVisibility);

    startLoop();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
