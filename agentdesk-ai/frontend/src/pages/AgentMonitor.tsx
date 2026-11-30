import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { when } from '../lib/utils';
import { Card, CardBody, CardHeader } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import type { Execution } from '../types';
import { cn } from '../lib/utils';

const eventTone: Record<string, string> = {
  agent: 'bg-slate-800 text-white',
  handoff: 'bg-indigo-600 text-white',
  tool_started: 'bg-teal-700 text-white',
  tool_completed: 'bg-teal-100 text-teal-900',
  guardrail: 'bg-rose-600 text-white',
  tool: 'bg-teal-700 text-white',
};

export default function AgentMonitor() {
  const { data = [] } = useQuery({
    queryKey: ['executions'],
    queryFn: () => api.get<Execution[]>('/api/ai/executions'),
    refetchInterval: 4000,
  });

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">Agent monitor</h2>
        <p className="text-sm text-slate-500">
          Timeline of 01 run, 03 handoffs, 02 tools, 05 guardrails, 07 approvals.
        </p>
      </div>
      {data.length === 0 && (
        <p className="text-sm text-slate-500">No agent runs yet. Send a chat from the lab.</p>
      )}
      {data.map((ex) => (
        <Card key={ex.id}>
          <CardHeader className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="font-mono text-xs text-slate-500">{ex.id}</div>
              <div className="font-semibold">{ex.lastAgent || ex.agent}</div>
            </div>
            <div className="flex items-center gap-2">
              <Badge>{ex.status}</Badge>
              {ex.durationMs != null && (
                <span className="text-xs text-slate-500">{ex.durationMs} ms</span>
              )}
            </div>
          </CardHeader>
          <CardBody>
            <ol className="relative space-y-2 border-l-2 border-slate-200 pl-4">
              {ex.events.map((ev, i) => {
                const type = String(ev.type);
                return (
                  <li key={i} className="text-sm">
                    <span
                      className={cn(
                        'mr-2 inline-block rounded px-1.5 py-0.5 font-mono text-[10px]',
                        eventTone[type] || 'bg-slate-100 text-slate-700'
                      )}
                    >
                      {type}
                    </span>
                    {ev.agent ? String(ev.agent) : ''}
                    {ev.tool ? ` · ${ev.tool}` : ''}
                    {ev.to ? ` → ${ev.to}` : ''}
                    {ev.reason ? (
                      <div className="mt-0.5 text-xs text-slate-500">{String(ev.reason)}</div>
                    ) : null}
                  </li>
                );
              })}
            </ol>
            <div className="mt-3 text-xs text-slate-400">{when(ex.startedAt)}</div>
            {ex.error && <p className="mt-2 text-sm text-rose-600">{ex.error}</p>}
          </CardBody>
        </Card>
      ))}
    </div>
  );
}
