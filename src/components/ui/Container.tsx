import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type ContainerSize = 'default' | 'narrow' | 'wide';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: ContainerSize;
  as?: 'div' | 'section' | 'article';
}

const SIZE_CLASSES: Record<ContainerSize, string> = {
  narrow: 'max-w-4xl',
  default: 'max-w-7xl',
  wide: 'max-w-[1440px]',
};

export function Container({
  children,
  className,
  size = 'default',
  as: Component = 'div',
}: ContainerProps) {
  return (
    <Component
      className={cn('mx-auto w-full px-4 sm:px-6 lg:px-8', SIZE_CLASSES[size], className)}
    >
      {children}
    </Component>
  );
}
