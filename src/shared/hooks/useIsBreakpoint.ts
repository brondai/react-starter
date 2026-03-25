import { useSyncExternalStore } from 'react';

type Breakpoint = 'sm' | 'md' | 'lg' | 'xl' | '2xl';

const breakpoints: Record<Breakpoint, number> = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

const noop = () => () => {};

function getSnapshot(breakpoint: Breakpoint) {
  return () => {
    const query = `(min-width: ${breakpoints[breakpoint]}px)`;
    return window.matchMedia(query).matches;
  };
}

/**
 * useIsBreakpoint Hook.
 * 
 * Returns true if the current window width is greater than or equal to the specified breakpoint.
 */
export function useIsBreakpoint(breakpoint: Breakpoint) {
  const query = `(min-width: ${breakpoints[breakpoint]}px)`;
  const media = typeof window !== 'undefined' ? window.matchMedia(query) : null;
  
  return useSyncExternalStore(
    media ? (onStoreChange) => {
      const listener = () => onStoreChange();
      media.addEventListener('change', listener);
      return () => media.removeEventListener('change', listener);
    } : noop,
    media ? () => media.matches : () => false,
    getSnapshot(breakpoint)
  );
}
