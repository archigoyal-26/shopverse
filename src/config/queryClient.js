import { QueryClient } from '@tanstack/react-query';

/**
 * Centralised TanStack Query configuration.
 * - staleTime: catalogue data rarely changes, so keep it fresh for 5 minutes
 * - gcTime: keep unused cache entries for 30 minutes
 * - retry: never retry 4xx responses (they will not succeed), retry network/5xx twice
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 30 * 60 * 1000,
      retry: (failureCount, error) => {
        const status = error?.response?.status;
        if (status && status >= 400 && status < 500) return false;
        return failureCount < 2;
      },
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
    },
    mutations: { retry: false },
  },
});
