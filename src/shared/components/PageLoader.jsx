import Spinner from './Spinner';

export default function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center text-brand-600">
      <Spinner className="h-10 w-10" />
    </div>
  );
}
