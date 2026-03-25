import { useState, useCallback } from 'react';

/**
 * useDisclosure Hook.
 * 
 * Standardized way to manage open/close/toggle state for modals, drawers, etc.
 * Ported from ic-cash-frontend.
 */
export function useDisclosure(initialState = false) {
  const [isOpen, setIsOpen] = useState(initialState);

  const onOpen = useCallback(() => setIsOpen(true), []);
  const onClose = useCallback(() => setIsOpen(false), []);
  const onToggle = useCallback(() => setIsOpen((prev) => !prev), []);

  return { isOpen, onOpen, onClose, onToggle };
}
