import { Link } from 'react-router-dom';
import { FiCompass } from 'react-icons/fi';
import EmptyState from '@/shared/components/EmptyState';

export default function NotFoundPage() {
  return (
    <div className="container-page py-16">
      <EmptyState
        icon={FiCompass}
        title="404 - Page not found"
        description="The page you are looking for doesn't exist or has been moved."
        action={<Link to="/" className="btn btn-primary">Back to home</Link>}
      />
    </div>
  );
}
