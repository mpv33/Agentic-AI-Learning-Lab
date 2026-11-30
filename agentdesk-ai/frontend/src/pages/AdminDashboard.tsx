import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { money, when } from '../lib/utils';
import { Card, CardBody, CardHeader } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { AgentGraph } from '../components/lab/AgentGraph';
import { Button } from '../components/ui/button';

interface AdminDash {
  totalCustomers: number;
  totalOrders: number;
  totalRefunds: number;
  pendingApprovals: number;
  totalRevenue: number;
  netRevenue: number;
  activeConversations: number;
  agentExecutions: number;
  recentActivity: Array<{ id: string; at: string; message: string; type: string }>;
}

export default function AdminDashboard() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['dash-admin'],
    queryFn: () => api.get<AdminDash>('/api/dashboard/admin'),
    refetchInterval: 8000,
  });

  if (isLoading) return <p>Loading dashboard…</p>;
  if (error) return <p className="text-rose-600">{(error as Error).message}</p>;
  if (!data) return null;

  const kpis = [
    { label: 'Customers', value: data.totalCustomers, hint: 'mock data' },
    { label: 'Orders', value: data.totalOrders, hint: '02 tools' },
    { label: 'Revenue', value: money(data.totalRevenue), hint: 'analytics' },
    { label: 'Net after refunds', value: money(data.netRevenue), hint: '07 HITL' },
    { label: 'Refunds', value: data.totalRefunds, hint: '03 refund agent' },
    { label: 'Pending approvals', value: data.pendingApprovals, hint: '07' },
    { label: 'Conversations', value: data.activeConversations, hint: '04 memory' },
    { label: 'Agent runs', value: data.agentExecutions, hint: '01 run()' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold">Operations overview</h2>
          <p className="text-sm text-slate-500">
            Live mock KPIs. Open SDK lab to run each module.
          </p>
        </div>
        <Link to="/lab">
          <Button variant="outline">Open SDK lab 01–08</Button>
        </Link>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => (
          <Card key={k.label} className="shadow-none">
            <CardBody>
              <div className="text-[11px] uppercase tracking-wide text-slate-500">
                {k.label}
              </div>
              <div className="mt-1 text-2xl font-semibold tracking-tight">{k.value}</div>
              <div className="mt-1 font-mono text-[10px] text-teal-700">{k.hint}</div>
            </CardBody>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <h3 className="font-semibold">How the five agents collaborate</h3>
        </CardHeader>
        <CardBody>
          <AgentGraph />
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="font-semibold">Recent activity</h2>
        </CardHeader>
        <CardBody className="space-y-3">
          {data.recentActivity.length === 0 && (
            <p className="text-sm text-slate-500">
              No events yet. Use SDK lab or chat as a customer.
            </p>
          )}
          {data.recentActivity.map((a) => (
            <div key={a.id} className="flex items-start justify-between gap-4 text-sm">
              <div>
                <Badge>{a.type}</Badge>
                <span className="ml-2">{a.message}</span>
              </div>
              <span className="shrink-0 text-xs text-slate-400">{when(a.at)}</span>
            </div>
          ))}
        </CardBody>
      </Card>
    </div>
  );
}
