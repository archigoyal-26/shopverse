import { Provider } from 'react-redux';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { RouterProvider } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { store } from '@/app/store';
import { router } from '@/app/router';
import { queryClient } from '@/config/queryClient';
import ErrorBoundary from '@/shared/components/ErrorBoundary';
import SessionManager from '@/features/auth/components/SessionManager';

export default function App() {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <SessionManager />
          <RouterProvider router={router} />
          <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
          <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
      </Provider>
    </ErrorBoundary>
  );
}
