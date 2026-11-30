import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import { Card, CardBody, CardHeader } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';

interface McpStatus {
  hosted: { enabled: boolean; serverLabel: string; serverUrl: string };
  streamable: {
    connected: boolean;
    url: string;
    name: string;
    error: string | null;
    connectedAt: string | null;
  };
}

export default function Integrations() {
  const qc = useQueryClient();
  const { data } = useQuery({
    queryKey: ['mcp'],
    queryFn: () => api.get<McpStatus>('/api/mcp/status'),
    refetchInterval: 5000,
  });
  const tools = useQuery({
    queryKey: ['mcp-tools'],
    queryFn: () => api.get<{ tools: unknown[] }>('/api/mcp/tools'),
  });
  const connect = useMutation({
    mutationFn: () => api.post('/api/mcp/connect', {}),
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ['mcp'] });
      qc.invalidateQueries({ queryKey: ['mcp-tools'] });
    },
  });
  const disconnect = useMutation({
    mutationFn: () => api.post('/api/mcp/disconnect', {}),
    onSettled: () => qc.invalidateQueries({ queryKey: ['mcp'] }),
  });

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-violet-800 px-5 py-4 text-white">
        <div className="font-mono text-[11px] uppercase tracking-widest text-violet-200">
          Module 08
        </div>
        <h2 className="text-xl font-semibold">MCP integrations</h2>
        <p className="text-sm text-violet-100">
          Hosted GitMCP is always on Reception. Streamable HTTP is connected from this page.
        </p>
      </div>
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <h3 className="font-semibold">Hosted MCP</h3>
          <p className="text-xs text-slate-500">Always registered on Reception Agent.</p>
        </CardHeader>
        <CardBody className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Status</span>
            <Badge tone="delivered">enabled</Badge>
          </div>
          <div>
            Label:{' '}
            <span className="font-mono">{data?.hosted.serverLabel}</span>
          </div>
          <div className="break-all text-xs text-slate-500">{data?.hosted.serverUrl}</div>
        </CardBody>
      </Card>
      <Card>
        <CardHeader>
          <h3 className="font-semibold">Streamable HTTP MCP</h3>
          <p className="text-xs text-slate-500">
            Backend owns connect / close. Requires outbound HTTPS.
          </p>
        </CardHeader>
        <CardBody className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span>Connection</span>
            <Badge tone={data?.streamable.connected ? 'delivered' : 'cancelled'}>
              {data?.streamable.connected ? 'connected' : 'disconnected'}
            </Badge>
          </div>
          <div className="break-all text-xs">{data?.streamable.url}</div>
          {data?.streamable.error && (
            <p className="text-rose-600">{data.streamable.error}</p>
          )}
          <div className="flex gap-2">
            <Button onClick={() => connect.mutate()} disabled={connect.isPending}>
              Connect
            </Button>
            <Button
              variant="outline"
              onClick={() => disconnect.mutate()}
              disabled={disconnect.isPending}
            >
              Disconnect
            </Button>
          </div>
        </CardBody>
      </Card>
      <Card className="lg:col-span-2">
        <CardHeader>
          <h3 className="font-semibold">Tools from streamable server</h3>
        </CardHeader>
        <CardBody>
          <pre className="overflow-x-auto text-xs">
            {JSON.stringify(tools.data?.tools ?? [], null, 2)}
          </pre>
        </CardBody>
      </Card>
    </div>
    </div>
  );
}
