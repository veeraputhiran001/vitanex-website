import { cn } from '@/utils/cn';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  eyebrow,
  align = 'left',
  tone = 'light',
  className,
}: SectionHeadingProps) {
  const isDark = tone === 'dark';

  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            'mb-3 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] uppercase',
            isDark
              ? 'border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#BAE6FD]'
              : 'border-[#BAE6FD] bg-[#F0F9FF] text-[#0284C7]',
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              'h-1.5 w-1.5 rounded-full',
              isDark ? 'bg-[#38BDF8]' : 'bg-[#0EA5E9]',
            )}
          />
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          'font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]',
          isDark ? 'text-white' : 'text-navy',
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={cn(
            'mt-3.5 text-base leading-relaxed sm:text-lg',
            isDark ? 'text-[#BAE6FD]/85' : 'text-slate',
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
