import { useCallback, useState } from 'react';

/**
 * useToggle Hook.
 * 
 * Manages a boolean state with a toggle function.
 */
export function useToggle(defaultValue = false): [boolean, () => void, (value: boolean) => void] {
  const [value, setValue] = useState(defaultValue);

  const toggle = useCallback(() => {
    setValue((x) => !x);
  }, []);

  return [value, toggle, setValue];
}
