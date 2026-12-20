import { useEffect, useState } from 'react';

/**
 * Tracks whether the viewport has scrolled past a threshold (default 12px)
 * for sticky header elevation transitions.
 */
export function useScrolled(threshold = 12): boolean {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > threshold);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return isScrolled;
}
