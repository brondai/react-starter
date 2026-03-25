import { createContext, useContext } from "react";
import {
  toast as sonnerToast,
  Toaster as SonnerToaster,
  type ToasterProps,
} from "sonner";

export interface Toast {
  id: string | number;
  title?: string;
  description?: string;
  type?: "default" | "success" | "error" | "warning" | "info";
}

interface ToastContextValue {
  toast: typeof sonnerToast;
  dismiss: (toastId?: string | number) => void;
  promise: typeof sonnerToast.promise;
}

const ToastContext = createContext<ToastContextValue | null>(null);

interface ToastProviderProps {
  children: React.ReactNode;
  toasterProps?: ToasterProps;
}

export function ToastProvider({ children, toasterProps }: ToastProviderProps) {
  return (
    <ToastContext.Provider
      value={{
        toast: sonnerToast,
        dismiss: sonnerToast.dismiss,
        promise: sonnerToast.promise,
      }}
    >
      {children}
      <SonnerToaster
        position="top-right"
        expand={false}
        richColors
        closeButton
        {...toasterProps}
      />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}

export const toast = {
  success: (message: string, description?: string) =>
    sonnerToast.success(message, { description }),
  error: (message: string, description?: string) =>
    sonnerToast.error(message, { description }),
  warning: (message: string, description?: string) =>
    sonnerToast.warning(message, { description }),
  info: (message: string, description?: string) =>
    sonnerToast.info(message, { description }),
  default: (message: string, description?: string) =>
    sonnerToast(message, { description }),
};

export { SonnerToaster };
