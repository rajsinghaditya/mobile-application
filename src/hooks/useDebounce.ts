// src/hooks/useDebounce.ts
// Generic debounce hook for search inputs

import { useState, useEffect } from 'react';

/**
 * Debounces a value by the specified delay (ms).
 * Useful for search inputs to prevent excessive filtering on every keystroke.
 */
export function useDebounce<T>(value: T, delay: number = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
