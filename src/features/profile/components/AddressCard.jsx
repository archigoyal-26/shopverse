import { FiEdit2, FiTrash2 } from 'react-icons/fi';

export default function AddressCard({ address: a, onEdit, onDelete, onMakeDefault }) {
  return (
    <div className="card flex flex-col p-5">
      <div className="mb-2 flex items-center gap-2">
        <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">{a.label}</span>
        {a.isDefault && <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">Default</span>}
      </div>
      <p className="font-semibold">{a.fullName}</p>
      <p className="mt-1 text-sm text-slate-600">{a.line1}{a.line2 ? `, ${a.line2}` : ''}</p>
      <p className="text-sm text-slate-600">{a.city}, {a.state} {a.postalCode}</p>
      <p className="text-sm text-slate-600">{a.country}</p>
      <p className="mt-1 text-sm text-slate-500">{a.phone}</p>
      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
        <button type="button" onClick={() => onEdit(a)} className="btn btn-secondary !px-3 !py-1.5 !text-xs"><FiEdit2 /> Edit</button>
        <button type="button" onClick={() => onDelete(a)} className="btn btn-secondary !px-3 !py-1.5 !text-xs !text-rose-600"><FiTrash2 /> Delete</button>
        {!a.isDefault && <button type="button" onClick={() => onMakeDefault(a.id)} className="ml-auto text-xs font-semibold text-brand-700 hover:underline">Make default</button>}
      </div>
    </div>
  );
}
