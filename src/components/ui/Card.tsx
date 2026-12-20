import type { HTMLAttributes, MouseEvent, ReactNode } from 'react';
import { cn } from '@/utils/cn';

type CardTone = 'white' | 'ice' | 'navy' | 'glass';
type CardPadding = 'none' | 'sm' | 'md' | 'lg';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  tone?: CardTone;
  padding?: CardPadding;
  interactive?: boolean;
}

const TONE_CLASSES: Record<CardTone, string> = {
  white:
    'bg-white/95 border border-[#CBE5F6]/90 text-navy shadow-[var(--shadow-card)]',
  ice:
    'bg-gradient-to-br from-[#F0F9FF] to-[#E0F2FE]/80 border border-[#BAE6FD]/90 text-navy shadow-[var(--shadow-card)]',
  navy:
    'bg-gradient-to-br from-[#0F2747] to-[#0B1D36] border border-[#38BDF8]/20 text-white shadow-[var(--shadow-card)]',
  glass:
    'vx-glass text-navy shadow-[var(--shadow-card)]',
};

const PADDING_CLASSES: Record<CardPadding, string> = {
  none: 'p-0',
  sm: 'p-4 sm:p-5',
  md: 'p-6 sm:p-7',
  lg: 'p-7 sm:p-9',
};

export function Card({
  children,
  tone = 'white',
  padding = 'md',
  interactive = false,
  className,
  onMouseMove,
  ...rest
}: CardProps) {
  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (interactive) {
      const rect = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
      event.currentTarget.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
    }
    onMouseMove?.(event);
  };

  return (
    <div
      onMouseMove={interactive || onMouseMove ? handleMouseMove : undefined}
      className={cn(
        'rounded-[20px]',
        TONE_CLASSES[tone],
        PADDING_CLASSES[padding],
        interactive &&
          'vx-card-interactive hover:border-[#38BDF8]/65 hover:shadow-[var(--shadow-card-hover)]',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
