import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { money, when } from '../lib/utils';
import { Card, CardBody } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import type { Refund } from '../types';

export default function Refunds() {
  const { data = [] } = useQuery({
    queryKey: ['refunds'],
    queryFn: () => api.get<Refund[]>('/api/refunds'),
    refetchInterval: 5000,
  });

  return (
    <Card>
      <CardBody className="p-0">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              {['Refund', 'Order', 'Product', 'Amount', 'Status', 'Created'].map((h) => (
                <th key={h} className="px-4 py-3 font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 && (
              <tr>
                <td className="px-4 py-8 text-slate-500" colSpan={6}>
                  No refunds yet. Ask chat: “I received a damaged MacBook. I want a refund.”
                </td>
              </tr>
            )}
            {data.map((r) => (
              <tr key={r.id} className="border-t border-slate-100">
                <td className="px-4 py-3 font-mono text-xs">{r.id}</td>
                <td className="px-4 py-3 font-mono text-xs">{r.orderId}</td>
                <td className="px-4 py-3">{r.product}</td>
                <td className="px-4 py-3">{money(r.amount)}</td>
                <td className="px-4 py-3">
                  <Badge>{r.status}</Badge>
                </td>
                <td className="px-4 py-3 text-xs text-slate-500">{when(r.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardBody>
    </Card>
  );
}
