import { useEffect, useRef, useState } from 'react';

/**
 * Observes when an element enters the viewport to apply a subtle reveal transition.
 * Honors prefers-reduced-motion by revealing immediately.
 */
export function useScrollReveal(options = { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (isVisible) return undefined;

    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, options);

    observer.observe(element);
    return () => observer.disconnect();
  }, [isVisible, options]);

  return [ref, isVisible];
}
