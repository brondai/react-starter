import { useEffect, useState } from "react";

/**
 * useDebounce Hook.
 * 
 * Delays updating a value until a specified time has passed.
 * Used for search inputs to prevent excessive API calls.
 */
export function useDebounce<T>(value: T, delay?: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay || 500);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}
