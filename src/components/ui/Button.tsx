import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { cn } from '@/utils/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'glass';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#06B6D4] text-white border border-transparent shadow-[var(--shadow-glow-sky)] hover:brightness-105 hover:shadow-[0_18px_40px_-10px_rgba(14,165,233,0.52)]',
  secondary:
    'bg-navy text-white border border-navy-800 shadow-[var(--shadow-card)] hover:bg-navy-800 hover:shadow-[var(--shadow-card-hover)]',
  outline:
    'bg-white/90 text-navy border border-[#BAE6FD] backdrop-blur-sm hover:bg-ice hover:border-[#38BDF8] hover:shadow-[0_8px_20px_-8px_rgba(14,165,233,0.28)]',
  ghost:
    'bg-transparent text-navy hover:bg-sky-soft/70 border border-transparent',
  glass:
    'bg-white/15 text-white border border-white/30 backdrop-blur-md hover:bg-white/25 hover:border-white/50',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-10 px-4 py-2 text-sm rounded-xl gap-1.5',
  md: 'min-h-11 px-5 py-2.5 text-sm sm:text-base rounded-xl gap-2',
  lg: 'min-h-12 px-7 py-3.5 text-base rounded-2xl gap-2.5',
};

function buttonClasses(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  className?: string,
): string {
  return cn(
    'vx-pressable group inline-flex items-center justify-center font-semibold tracking-[-0.01em] cursor-pointer select-none',
    'disabled:opacity-60 disabled:cursor-not-allowed',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  );
}

export interface ButtonProps
  extends BaseButtonProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> {
  isLoading?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={buttonClasses(variant, size, className)}
      {...rest}
    >
      {children}
    </button>
  );
}

export interface ButtonLinkProps extends BaseButtonProps, Omit<LinkProps, 'className' | 'children'> {}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </Link>
  );
}
