import { cn } from '@/utils/cn';

interface BrandLoaderProps {
  /**
   * 'page' renders a spacious centered state for route transitions.
   * 'fullscreen' renders a full-viewport frosted surface.
   * 'compact' renders a smaller inline mark without the wordmark.
   */
  variant?: 'page' | 'fullscreen' | 'compact';
  /** Accessible status label announced to screen readers (visually hidden). */
  label?: string;
  className?: string;
}

/**
 * Custom VITANEX Healthcare logo-based loader.
 *
 * Uses the exact geometric V mark (navy upper ribbon + teal lower ribbon)
 * paired with a compositor-driven precision orbital halo and hairline progress
 * shimmer. Zero JS animation loops — runs smoothly even while mobile browsers
 * parse route chunks on the main thread.
 */
export function BrandLoader({
  variant = 'page',
  label = 'Loading VITANEX Healthcare',
  className,
}: BrandLoaderProps) {
  const isCompact = variant === 'compact';
  const isFullscreen = variant === 'fullscreen';

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      className={cn(
        'flex flex-col items-center justify-center px-4 select-none',
        isFullscreen &&
        'fixed inset-0 z-50 bg-gradient-to-br from-[#F0F9FF] via-white to-[#E0F2FE]/80',
        variant === 'page' && 'min-h-[55vh] py-16',
        isCompact && 'py-6',
        className,
      )}
    >
      <div
        className={cn(
          'relative flex items-center justify-center',
          isCompact ? 'h-16 w-16' : 'h-28 w-28 sm:h-32 sm:w-32',
        )}
      >
        {/* Soft luminous breathing aura */}
        <span
          aria-hidden="true"
          className="vx-loader-halo pointer-events-none absolute inset-1 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.22)_0%,rgba(91,155,140,0.12)_48%,transparent_72%)]"
        />

        {/* Hairline static orbital track */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full border border-[#CBE5F6]/90"
        />

        {/* Smooth rotating precision arc (pure compositor transform) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="vx-loader-orbit pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="vx-loader-arc" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0284C7" stopOpacity="1" />
              <stop offset="55%" stopColor="#5B9B8C" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle
            cx="60"
            cy="60"
            r="58"
            fill="none"
            stroke="url(#vx-loader-arc)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="118 250"
          />
        </svg>

        {/* Inner crisp emblem disc */}
        <div
          className={cn(
            'relative flex items-center justify-center rounded-full border border-white/90 bg-white/92 shadow-[0_14px_34px_-14px_rgba(15,39,71,0.22)]',
            isCompact ? 'h-12 w-12' : 'h-20 w-20 sm:h-22 sm:w-22',
          )}
        >
          {/* VITANEX Geometric V Mark — exact brand path geometry */}
          <svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            fill="none"
            className={cn(
              'vx-loader-mark',
              isCompact ? 'h-7 w-7' : 'h-12 w-12 sm:h-13 sm:w-13',
            )}
          >
            <path
              className="vx-loader-stroke-navy"
              d="M10 14C16 14 21 19 25 27L32 41L43 18C45.5 14 49 12 54 12C50 20 42 36 35.5 48.5C33.8 51.8 30.2 51.8 28.5 48.5L17 26.5C14.5 21.8 12.2 17.5 10 14Z"
              fill="#142B45"
            />
            <path
              className="vx-loader-stroke-teal"
              d="M21 44L30.5 55.5C31.3 56.5 32.7 56.5 33.5 55.5L54 25C49 28 45.2 32.2 41.5 38.5L32 53L25.5 45.5C24 43.8 22.4 43.6 21 44Z"
              fill="#5B9B8C"
            />
          </svg>
        </div>
      </div>

      {!isCompact ? (
        <div className="vx-loader-wordmark mt-6 flex flex-col items-center text-center">
          <span className="font-display text-lg font-semibold tracking-[0.14em] text-[#142B45] sm:text-xl">
            VITANEX
          </span>
          <span className="mt-1 text-[10px] font-semibold tracking-[0.28em] text-[#5B9B8C] uppercase">
            Healthcare
          </span>

          {/* Minimal hairline indeterminate progress track (compositor transform) */}
          <div
            aria-hidden="true"
            className="mt-5 h-[2px] w-28 overflow-hidden rounded-full bg-[#CBE5F6]/80"
          >
            <div className="vx-loader-bar h-full w-1/2 rounded-full bg-gradient-to-r from-[#142B45] via-[#0284C7] to-[#5B9B8C]" />
          </div>
        </div>
      ) : null}

      <span className="sr-only">{label}</span>
    </div>
  );
}
