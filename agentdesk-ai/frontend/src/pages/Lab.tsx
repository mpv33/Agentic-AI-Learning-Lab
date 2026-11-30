import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ANALYTICS_PROMPT, CONCEPTS, PROMPT_KEY } from '../lib/concepts';
import { AgentGraph } from '../components/lab/AgentGraph';
import { Card, CardBody, CardHeader } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { cn } from '../lib/utils';

interface AgentInfo {
  name: string;
  role: string;
  module: string;
  tools?: string[];
  handoffs?: string[];
}

export default function Lab() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { data: agents = [] } = useQuery({
    queryKey: ['agents'],
    queryFn: () => api.get<AgentInfo[]>('/api/ai/agents'),
  });

  function tryPrompt(prompt: string) {
    sessionStorage.setItem(PROMPT_KEY, prompt);
    navigate('/chat');
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal-700">
          OpenAI Agents SDK · modules 01–08
        </p>
        <h2 className="mt-1 text-2xl font-semibold text-slate-900">
          Every concept in one desk
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Click a card to drop its demo prompt into chat. Watch the inspector for
          the active agent, tools, tokens, guardrails, and approval pauses.
        </p>
      </div>

      <Card className="overflow-hidden">
        <CardHeader>
          <h3 className="font-semibold">Agent graph</h3>
        </CardHeader>
        <CardBody className="bg-slate-50/80">
          <AgentGraph />
        </CardBody>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {CONCEPTS.map((c) => (
          <article
            id={`m${c.id}`}
            key={c.id}
            className="flex flex-col rounded-xl border border-slate-200 bg-white shadow-sm"
          >
            <div className={cn('rounded-t-xl px-4 py-3', c.tone)}>
              <div className="font-mono text-[11px] opacity-80">Module {c.id}</div>
              <h3 className="text-lg font-semibold">{c.title}</h3>
              <p className="text-xs opacity-80">{c.short}</p>
            </div>
            <div className="flex flex-1 flex-col p-4">
              <p className="flex-1 text-sm text-slate-600">{c.detail}</p>
              <p className="mt-3 font-mono text-[11px] text-slate-400">
                Try: {c.prompt}
              </p>
              <Button
                className="mt-3 w-full"
                variant="outline"
                onClick={() => tryPrompt(c.prompt)}
              >
                {c.adminOnly && user?.role !== 'admin'
                  ? 'Try in chat (MCP may need admin)'
                  : 'Run in chat'}
              </Button>
            </div>
          </article>
        ))}
      </div>

      {user?.role === 'admin' && (
        <Card>
          <CardHeader>
            <h3 className="font-semibold">Admin-only analytics prompt</h3>
          </CardHeader>
          <CardBody className="flex items-center justify-between gap-4">
            <p className="text-sm text-slate-600">{ANALYTICS_PROMPT}</p>
            <Button variant="outline" onClick={() => tryPrompt(ANALYTICS_PROMPT)}>
              Run
            </Button>
          </CardBody>
        </Card>
      )}

      <Card>
        <CardHeader>
          <h3 className="font-semibold">Live agent catalog</h3>
        </CardHeader>
        <CardBody className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {agents.map((a) => (
            <div key={a.name} className="rounded-lg border border-slate-100 bg-slate-50 p-3">
              <div className="font-medium">{a.name}</div>
              <div className="text-xs text-slate-500">{a.role} · {a.module}</div>
              {a.handoffs && (
                <p className="mt-2 text-[11px] text-indigo-700">
                  Handoffs: {a.handoffs.join(', ')}
                </p>
              )}
              {a.tools && (
                <p className="mt-1 font-mono text-[11px] text-slate-500">
                  {a.tools.join(' · ')}
                </p>
              )}
            </div>
          ))}
        </CardBody>
      </Card>
    </div>
  );
}
