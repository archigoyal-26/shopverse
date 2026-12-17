import { FiInbox } from 'react-icons/fi';

export default function EmptyState({ icon: Icon = FiInbox, title, description, action }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-16 text-center">
      <div className="mb-5 grid h-20 w-20 place-items-center rounded-full bg-brand-50 text-brand-600">
        <Icon className="h-9 w-9" />
      </div>
      <h2 className="text-xl font-bold">{title}</h2>
      {description && <p className="mt-2 text-sm text-slate-500">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
