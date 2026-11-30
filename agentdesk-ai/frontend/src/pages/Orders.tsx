import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { money, when } from '../lib/utils';
import { Card, CardBody } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import type { Order } from '../types';

export default function Orders() {
  const { data = [] } = useQuery({
    queryKey: ['orders'],
    queryFn: () => api.get<Order[]>('/api/orders'),
  });
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('all');
  const rows = useMemo(
    () =>
      data.filter((o) => {
        const matchQ =
          !q ||
          o.product.toLowerCase().includes(q.toLowerCase()) ||
          o.id.toLowerCase().includes(q.toLowerCase());
        const matchS = status === 'all' || o.status === status;
        return matchQ && matchS;
      }),
    [data, q, status]
  );

  return (
    <div className="space-y-4">
      <div className="flex gap-3">
        <input
          className="rounded-md border border-slate-300 px-3 py-2 text-sm"
          placeholder="Search product or ID"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <select
          className="rounded-md border border-slate-300 px-3 py-2 text-sm"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          {['all', 'delivered', 'shipped', 'processing', 'cancelled'].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <Card>
        <CardBody className="overflow-x-auto p-0">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                {['Order', 'Product', 'Customer', 'Amount', 'Status', 'Eligible', 'Ordered'].map(
                  (h) => (
                    <th key={h} className="px-4 py-3 font-medium">
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {rows.map((o) => (
                <tr key={o.id} className="border-t border-slate-100">
                  <td className="px-4 py-3 font-mono text-xs">{o.id}</td>
                  <td className="px-4 py-3">{o.product}</td>
                  <td className="px-4 py-3">{o.customerName || o.customerId}</td>
                  <td className="px-4 py-3">{money(o.amount, o.currency)}</td>
                  <td className="px-4 py-3">
                    <Badge>{o.status}</Badge>
                  </td>
                  <td className="px-4 py-3">{o.refundEligible ? 'Yes' : 'No'}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">{when(o.orderedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardBody>
      </Card>
    </div>
  );
}
