import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import { when } from '../lib/utils';
import { Card, CardBody, CardHeader } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import type { Approval } from '../types';

export default function Approvals() {
  const qc = useQueryClient();
  const { data = [] } = useQuery({
    queryKey: ['approvals'],
    queryFn: () => api.get<Approval[]>('/api/approvals'),
    refetchInterval: 4000,
  });

  const decide = useMutation({
    mutationFn: ({ id, action }: { id: string; action: 'approve' | 'reject' }) =>
      api.post(`/api/approvals/${id}/${action}`, {}),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['approvals'] });
      qc.invalidateQueries({ queryKey: ['refunds'] });
      qc.invalidateQueries({ queryKey: ['conversations'] });
      qc.invalidateQueries({ queryKey: ['executions'] });
    },
  });

  const pending = data.filter((a) => a.status === 'pending');
  const rest = data.filter((a) => a.status !== 'pending');

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-amber-500 px-5 py-4 text-ink-950">
        <div className="font-mono text-[11px] uppercase tracking-widest">Module 07</div>
        <h2 className="text-xl font-semibold">Human approval</h2>
        <p className="text-sm opacity-80">
          Refund and email tools pause here. Approve resumes the SDK run; reject skips the tool.
        </p>
      </div>
      <div className="grid gap-4">
        {pending.length === 0 && (
          <p className="text-sm text-slate-500">
            No pending approvals. Customer refund or email tools will pause here.
          </p>
        )}
        {pending.map((a) => (
          <Card key={a.id}>
            <CardHeader className="flex items-center justify-between">
              <div>
                <div className="font-semibold capitalize">{a.type} approval</div>
                <div className="font-mono text-xs text-slate-500">{a.id}</div>
              </div>
              <Badge tone="pending">pending</Badge>
            </CardHeader>
            <CardBody>
              <p className="text-sm">
                Tool <span className="font-mono">{a.toolName}</span>
              </p>
              <pre className="mt-3 overflow-x-auto rounded-md bg-slate-50 p-3 text-xs">
                {JSON.stringify(a.payload, null, 2)}
              </pre>
              <div className="mt-4 flex gap-2">
                <Button
                  onClick={() => decide.mutate({ id: a.id, action: 'approve' })}
                  disabled={decide.isPending}
                >
                  Approve
                </Button>
                <Button
                  variant="danger"
                  onClick={() => decide.mutate({ id: a.id, action: 'reject' })}
                  disabled={decide.isPending}
                >
                  Reject
                </Button>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
      {rest.length > 0 && (
        <Card>
          <CardHeader>
            <h3 className="font-semibold">History</h3>
          </CardHeader>
          <CardBody className="space-y-2 text-sm">
            {rest.map((a) => (
              <div key={a.id} className="flex justify-between">
                <span>
                  {a.type} · {a.toolName} · {when(a.createdAt)}
                </span>
                <Badge>{a.status}</Badge>
              </div>
            ))}
          </CardBody>
        </Card>
      )}
    </div>
  );
}
