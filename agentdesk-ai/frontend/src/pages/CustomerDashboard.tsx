import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { money, when } from '../lib/utils';
import { Card, CardBody, CardHeader } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import type { Order, Refund } from '../types';
import { useAuth } from '../context/AuthContext';
import { CONCEPTS, PROMPT_KEY } from '../lib/concepts';
import { AgentGraph } from '../components/lab/AgentGraph';

interface CustomerDash {
  name: string;
  orderCount: number;
  openShipments: number;
  refundCount: number;
  conversationCount: number;
  recentOrders: Order[];
  refunds: Refund[];
}

export default function CustomerDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { data } = useQuery({
    queryKey: ['dash-customer'],
    queryFn: () => api.get<CustomerDash>('/api/dashboard/customer'),
  });

  function run(prompt: string) {
    sessionStorage.setItem(PROMPT_KEY, prompt);
    navigate('/chat');
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-ink-950 p-6 text-white shadow-md">
        <p className="text-sm text-teal-300">Welcome back · run context 06</p>
        <h2 className="mt-1 text-2xl font-semibold">{user?.name}</h2>
        <p className="mt-1 font-mono text-xs text-slate-400">
          {user?.id} · {user?.customerId}
        </p>
        <p className="mt-3 max-w-xl text-sm text-slate-400">
          Reception routes you to order, refund, or email specialists. Refunds pause
          for an admin (module 07).
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link to="/chat">
            <Button className="bg-teal-600 hover:bg-teal-500">Open chat</Button>
          </Link>
          <Link to="/lab">
            <Button variant="outline" className="border-white/20 bg-transparent text-white hover:bg-white/10">
              See all 8 modules
            </Button>
          </Link>
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold text-slate-700">Try a concept</h3>
        <div className="flex flex-wrap gap-2">
          {CONCEPTS.filter((c) => !c.adminOnly).map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => run(c.prompt)}
              className="rounded-full bg-white px-3 py-1.5 text-xs ring-1 ring-slate-200 hover:ring-teal-600"
            >
              <span className="font-mono text-teal-800">{c.id}</span> {c.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          ['Orders', data?.orderCount ?? 0],
          ['In transit', data?.openShipments ?? 0],
          ['Refunds', data?.refundCount ?? 0],
        ].map(([label, value]) => (
          <Card key={String(label)}>
            <CardBody>
              <div className="text-xs text-slate-500">{label}</div>
              <div className="mt-1 text-2xl font-semibold">{value}</div>
            </CardBody>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <h3 className="font-semibold">Agents that will handle you</h3>
        </CardHeader>
        <CardBody>
          <AgentGraph />
        </CardBody>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <h3 className="font-semibold">Recent orders</h3>
          </CardHeader>
          <CardBody className="space-y-3">
            {data?.recentOrders.map((o) => (
              <div key={o.id} className="flex items-center justify-between text-sm">
                <div>
                  <div className="font-medium">{o.product}</div>
                  <div className="font-mono text-xs text-slate-500">{o.id}</div>
                </div>
                <div className="text-right">
                  <Badge>{o.status}</Badge>
                  <div className="mt-1 text-xs">{money(o.amount)}</div>
                </div>
              </div>
            ))}
          </CardBody>
        </Card>
        <Card>
          <CardHeader>
            <h3 className="font-semibold">Refunds</h3>
          </CardHeader>
          <CardBody>
            {!data?.refunds.length && (
              <p className="text-sm text-slate-500">No refund requests yet.</p>
            )}
            {data?.refunds.map((r) => (
              <div key={r.id} className="mb-2 flex justify-between text-sm">
                <span>
                  {r.product} · {when(r.createdAt)}
                </span>
                <Badge>{r.status}</Badge>
              </div>
            ))}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
