import { cn } from '@/utils/cn';

export type BrandLogoVariant = 'horizontal' | 'primary' | 'icon' | 'white';

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  className?: string;
  showText?: boolean;
}

/**
 * VITANEX Healthcare Logo component.
 * Renders the flowing geometric V mark (deep navy upper stroke, teal lower stroke).
 * NOTE: Temporary replaceable vector placeholder matching Context.md Section 3.
 */
export function BrandLogo({
  variant = 'horizontal',
  className,
  showText = variant !== 'icon',
}: BrandLogoProps) {
  const isWhite = variant === 'white';
  const isPrimary = variant === 'primary';

  const mark = (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cn(
        'shrink-0',
        isPrimary ? 'h-12 w-12' : 'h-9 w-9 sm:h-10 sm:w-10',
      )}
    >
      <path
        d="M10 14C16 14 21 19 25 27L32 41L43 18C45.5 14 49 12 54 12C50 20 42 36 35.5 48.5C33.8 51.8 30.2 51.8 28.5 48.5L17 26.5C14.5 21.8 12.2 17.5 10 14Z"
        fill={isWhite ? '#FFFFFF' : '#142B45'}
      />
      <path
        d="M21 44L30.5 55.5C31.3 56.5 32.7 56.5 33.5 55.5L54 25C49 28 45.2 32.2 41.5 38.5L32 53L25.5 45.5C24 43.8 22.4 43.6 21 44Z"
        fill="#5B9B8C"
      />
    </svg>
  );

  if (!showText) {
    return (
      <span className={cn('inline-flex items-center justify-center', className)}>
        {mark}
        <span className="sr-only">VITANEX Healthcare</span>
      </span>
    );
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-2.5',
        isPrimary && 'flex-col gap-1.5 text-center',
        className,
      )}
    >
      {mark}
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'text-lg font-semibold tracking-[0.04em] sm:text-xl',
            isWhite ? 'text-white' : 'text-navy',
          )}
        >
          VITANEX
        </span>
        <span
          className={cn(
            'mt-0.5 text-[10px] font-semibold tracking-[0.18em] uppercase',
            isWhite ? 'text-sky' : 'text-teal',
          )}
        >
          Healthcare
        </span>
      </span>
    </span>
  );
}
