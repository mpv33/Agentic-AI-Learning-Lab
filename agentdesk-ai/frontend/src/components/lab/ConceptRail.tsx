import { Link } from 'react-router-dom';
import { CONCEPTS } from '../../lib/concepts';
import { cn } from '../../lib/utils';
import { useAuth } from '../../context/AuthContext';

export function ConceptRail({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { user } = useAuth();

  return (
    <div className="flex flex-wrap gap-1.5">
      {CONCEPTS.map((c) => (
        <Link
          key={c.id}
          to={`/lab#m${c.id}`}
          className={cn(
            'rounded-md ring-1 ring-black/5 transition hover:-translate-y-0.5',
            c.tone,
            compact ? 'px-2 py-1' : 'min-w-[9rem] px-3 py-2'
          )}
        >
          <div className="font-mono text-[10px] opacity-80">
            {c.id}
            {c.adminOnly && user?.role !== 'admin' ? ' · admin' : ''}
          </div>
          <div className={cn('font-semibold leading-tight', compact ? 'text-[11px]' : 'text-sm')}>
            {c.title}
          </div>
          {!compact && (
            <div className="mt-0.5 text-[11px] opacity-80">{c.short}</div>
          )}
        </Link>
      ))}
    </div>
  );
}
