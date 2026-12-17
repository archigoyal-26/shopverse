import { FiAlertTriangle } from 'react-icons/fi';
import { getErrorMessage } from '@/shared/utils/errors';

export default function ErrorState({ error, message, onRetry }) {
  return (
    <div role="alert" className="mx-auto flex max-w-md flex-col items-center px-4 py-14 text-center">
      <div className="mb-4 grid h-16 w-16 place-items-center rounded-full bg-rose-50 text-rose-600">
        <FiAlertTriangle className="h-7 w-7" />
      </div>
      <h2 className="text-lg font-bold">Something went wrong</h2>
      <p className="mt-2 text-sm text-slate-500">{message || getErrorMessage(error)}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="btn btn-primary mt-5">
          Try again
        </button>
      )}
    </div>
  );
}
