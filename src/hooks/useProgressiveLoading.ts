import { useState, useEffect } from 'react';

interface UseProgressiveLoadingOptions {
  delay?: number;
  staggerDelay?: number;
}

export function useProgressiveLoading(
  totalItems: number, 
  options: UseProgressiveLoadingOptions = {}
) {
  const { delay = 100, staggerDelay = 50 } = options;
  const [visibleCount, setVisibleCount] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (totalItems === 0) return;

    // Začni s malým zpožděním
    const startTimeout = setTimeout(() => {
      setVisibleCount(1);
    }, delay);

    // Postupně zobrazuj další items
    const intervals: NodeJS.Timeout[] = [];
    
    for (let i = 1; i < totalItems; i++) {
      const timeout = setTimeout(() => {
        setVisibleCount(i + 1);
        if (i === totalItems - 1) {
          setIsComplete(true);
        }
      }, delay + (i * staggerDelay));
      
      intervals.push(timeout);
    }

    return () => {
      clearTimeout(startTimeout);
      intervals.forEach(clearTimeout);
    };
  }, [totalItems, delay, staggerDelay]);

  return { visibleCount, isComplete };
}

// Hook pro postupné načítání komponent s fade-in efektem
export function useStaggeredAnimation(index: number, delay: number = 100) {
  const [shouldShow, setShouldShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShouldShow(true);
    }, index * delay);

    return () => clearTimeout(timer);
  }, [index, delay]);

  return shouldShow;
} 