import {
  MutationCache,
  QueryCache,
  QueryClient,
} from "@tanstack/react-query";
import {
  handleMutationErrorToast,
  handleMutationSuccessToast,
  handleQueryErrorToast,
  handleQuerySuccessToast,
} from "./react-query-toast";

/**
 * TanStack Query Client Configuration.
 * 
 * Sane defaults for a production-level starter:
 * - 5 minute stale time to reduce redundant requests.
 * - 1 retry on failure (fail fast in dev, robust enough for minor blips).
 */
export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => {
      handleQueryErrorToast(error, query);
    },
    onSuccess: (data, query) => {
      handleQuerySuccessToast(data, query);
    },
  }),
  mutationCache: new MutationCache({
    onError: (error, _variables, _context, mutation) => {
      handleMutationErrorToast(error, mutation);
    },
    onSuccess: (data, _variables, _context, mutation) => {
      handleMutationSuccessToast(data, mutation);
    },
  }),
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 60 * 24, // 24 hours
      retry: 1,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
});
