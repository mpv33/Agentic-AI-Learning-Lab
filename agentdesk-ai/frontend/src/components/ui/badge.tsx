import { cn } from '../../lib/utils';

const tones: Record<string, string> = {
  delivered: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  shipped: 'bg-sky-50 text-sky-800 ring-sky-200',
  processing: 'bg-amber-50 text-amber-800 ring-amber-200',
  cancelled: 'bg-slate-100 text-slate-600 ring-slate-200',
  pending: 'bg-amber-50 text-amber-900 ring-amber-200',
  processed: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  approved: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  rejected: 'bg-rose-50 text-rose-800 ring-rose-200',
  running: 'bg-indigo-50 text-indigo-800 ring-indigo-200',
  completed: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  failed: 'bg-rose-50 text-rose-800 ring-rose-200',
  awaiting_approval: 'bg-orange-50 text-orange-900 ring-orange-200',
  admin: 'bg-teal-50 text-teal-800 ring-teal-200',
  customer: 'bg-slate-100 text-slate-700 ring-slate-200',
};

export function Badge({
  children,
  tone,
}: {
  children: string;
  tone?: string;
}) {
  const key = (tone || children).toLowerCase().replace(/\s+/g, '_');
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset',
        tones[key] || 'bg-slate-100 text-slate-700 ring-slate-200'
      )}
    >
      {children}
    </span>
  );
}
