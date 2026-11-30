import { useQuery } from '@tanstack/react-query';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { api } from '../lib/api';
import { money } from '../lib/utils';
import { Card, CardBody, CardHeader } from '../components/ui/card';

interface Overview {
  totalOrders: number;
  totalRevenue: number;
  totalRefunds: number;
  netRevenue: number;
}
interface OrderA {
  byStatus: Record<string, number>;
  revenueByMonth: { month: string; revenue: number }[];
  averageOrderValue: number;
}
interface RefundA {
  count: number;
  byStatus: Record<string, number>;
  totalProcessed: number;
}

export default function Analytics() {
  const overview = useQuery({
    queryKey: ['an-ov'],
    queryFn: () => api.get<Overview>('/api/analytics/overview'),
  });
  const orders = useQuery({
    queryKey: ['an-or'],
    queryFn: () => api.get<OrderA>('/api/analytics/orders'),
  });
  const refunds = useQuery({
    queryKey: ['an-rf'],
    queryFn: () => api.get<RefundA>('/api/analytics/refunds'),
  });

  const chart = orders.data?.revenueByMonth ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Analytics · module 02</h2>
        <p className="text-sm text-slate-500">
          Predefined aggregations only — agents never run SQL.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          ['Orders', overview.data?.totalOrders],
          ['Revenue', money(overview.data?.totalRevenue || 0)],
          ['Net', money(overview.data?.netRevenue || 0)],
          ['Refunds', overview.data?.totalRefunds],
        ].map(([l, v]) => (
          <Card key={String(l)}>
            <CardBody>
              <div className="text-xs text-slate-500">{l}</div>
              <div className="mt-1 text-2xl font-semibold">{v ?? '—'}</div>
            </CardBody>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader>
          <h3 className="font-semibold">Revenue by month</h3>
          <p className="text-xs text-slate-500">
            From predefined aggregations — agents cannot run SQL.
          </p>
        </CardHeader>
        <CardBody className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chart}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="revenue" fill="#0f766e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardBody>
      </Card>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <h3 className="font-semibold">Orders by status</h3>
          </CardHeader>
          <CardBody className="space-y-2 text-sm">
            {Object.entries(orders.data?.byStatus || {}).map(([k, v]) => (
              <div key={k} className="flex justify-between">
                <span className="capitalize">{k}</span>
                <span>{v}</span>
              </div>
            ))}
          </CardBody>
        </Card>
        <Card>
          <CardHeader>
            <h3 className="font-semibold">Refunds</h3>
          </CardHeader>
          <CardBody className="space-y-2 text-sm">
            <div>Processed total: {money(refunds.data?.totalProcessed || 0)}</div>
            {Object.entries(refunds.data?.byStatus || {}).map(([k, v]) => (
              <div key={k} className="flex justify-between">
                <span className="capitalize">{k}</span>
                <span>{v}</span>
              </div>
            ))}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
