import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Plus,
  Bot,
  Wrench,
  ArrowRight,
  ShieldAlert,
  ShieldCheck,
  Radio,
  Fingerprint,
} from 'lucide-react';
import { api, streamChat } from '../lib/api';
import type { ChatMessage, ConversationSummary } from '../types';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { cn } from '../lib/utils';
import { CONCEPTS, PROMPT_KEY } from '../lib/concepts';
import { useAuth } from '../context/AuthContext';

interface LiveState {
  tokens: string;
  agent: string;
  tools: string[];
  handoffs: string[];
  error: string;
  awaiting: boolean;
  guardrail: boolean;
  executionId: string;
  streaming: boolean;
}

const emptyLive = (): LiveState => ({
  tokens: '',
  agent: '',
  tools: [],
  handoffs: [],
  error: '',
  awaiting: false,
  guardrail: false,
  executionId: '',
  streaming: false,
});

export default function Chat() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const [live, setLive] = useState<LiveState>(emptyLive());
  const [busy, setBusy] = useState(false);
  const bottom = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pending = sessionStorage.getItem(PROMPT_KEY);
    if (pending) {
      setDraft(pending);
      sessionStorage.removeItem(PROMPT_KEY);
    }
  }, []);

  const { data: threads = [] } = useQuery({
    queryKey: ['conversations'],
    queryFn: () => api.get<ConversationSummary[]>('/api/conversations'),
  });

  const { data: thread } = useQuery({
    queryKey: ['conversation', activeId],
    queryFn: () =>
      api.get<{
        id: string;
        messages: ChatMessage[];
        openaiConversationId?: string | null;
      }>(`/api/conversations/${activeId}`),
    enabled: Boolean(activeId),
  });

  const create = useMutation({
    mutationFn: () => api.post<{ id: string }>('/api/conversations', {}),
    onSuccess: (conv) => {
      qc.invalidateQueries({ queryKey: ['conversations'] });
      setActiveId(conv.id);
    },
  });

  useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: 'smooth' });
  }, [thread, live.tokens]);

  const messages = thread?.messages ?? [];

  async function send(textIn?: string) {
    const text = (textIn ?? draft).trim();
    if (!text || busy) return;
    setBusy(true);
    setLive({ ...emptyLive(), streaming: true });
    setDraft('');
    try {
      await streamChat(
        { conversationId: activeId || undefined, message: text },
        (event, data) => {
          if (event === 'execution') {
            setActiveId(String(data.conversationId || activeId || ''));
            setLive((s) => ({
              ...s,
              executionId: String(data.executionId || ''),
            }));
          }
          if (event === 'agent_started' && data.agent) {
            setLive((s) => ({ ...s, agent: String(data.agent) }));
          }
          if (event === 'handoff') {
            setLive((s) => ({
              ...s,
              handoffs: [...s.handoffs, `${data.from} → ${data.to}`],
              agent: String(data.to || s.agent),
            }));
          }
          if (event === 'tool_started' && data.tool) {
            setLive((s) => ({ ...s, tools: [...s.tools, String(data.tool)] }));
          }
          if (event === 'token' && data.text) {
            setLive((s) => ({ ...s, tokens: s.tokens + String(data.text) }));
          }
          if (event === 'approval_required') {
            setLive((s) => ({ ...s, awaiting: true }));
          }
          if (event === 'error') {
            const msg = String(data.message || 'Error');
            setLive((s) => ({
              ...s,
              error: msg,
              guardrail: data.code === 'GUARDRAIL' || /guardrail/i.test(msg),
            }));
          }
          if (event === 'completed') {
            qc.invalidateQueries({ queryKey: ['conversations'] });
            qc.invalidateQueries({ queryKey: ['conversation'] });
            qc.invalidateQueries({ queryKey: ['dash-admin'] });
            qc.invalidateQueries({ queryKey: ['executions'] });
          }
        }
      );
    } catch (err) {
      setLive((s) => ({
        ...s,
        error: err instanceof Error ? err.message : 'Stream failed',
      }));
    } finally {
      setBusy(false);
      setLive((s) => ({ ...s, streaming: false }));
    }
  }

  return (
    <div className="flex h-[calc(100vh-73px)] min-w-0">
      <aside className="flex w-56 shrink-0 flex-col border-r border-slate-200 bg-white">
        <div className="flex items-center justify-between p-4">
          <span className="text-sm font-semibold">Threads · 04</span>
          <Button variant="outline" className="h-8 px-2" onClick={() => create.mutate()}>
            <Plus size={14} />
          </Button>
        </div>
        <div className="flex-1 overflow-y-auto scrollbar-thin">
          {threads.length === 0 && (
            <p className="px-4 text-xs text-slate-400">New chat creates a conversation id.</p>
          )}
          {threads.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveId(t.id)}
              className={cn(
                'block w-full border-b border-slate-100 px-4 py-3 text-left text-sm',
                activeId === t.id ? 'bg-teal-50' : 'hover:bg-slate-50'
              )}
            >
              <div className="truncate font-medium">{t.title}</div>
              <div className="font-mono text-[10px] text-slate-400">{t.id}</div>
            </button>
          ))}
        </div>
      </aside>

      <section className="flex min-w-0 flex-1 flex-col bg-[#f6f4ef]">
        <div className="flex flex-wrap gap-2 border-b border-slate-200 bg-white px-4 py-2">
          {CONCEPTS.filter((c) => !c.adminOnly || user?.role === 'admin').map((c) => (
            <button
              key={c.id}
              type="button"
              className="rounded-full bg-slate-100 px-2.5 py-1 font-mono text-[10px] text-slate-700 hover:bg-ink-950 hover:text-white"
              onClick={() => setDraft(c.prompt)}
              title={c.prompt}
            >
              {c.id} {c.title}
            </button>
          ))}
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5 scrollbar-thin">
          {messages.length === 0 && !busy && (
            <div className="mx-auto max-w-lg rounded-xl border border-dashed border-slate-300 bg-white/70 p-6 text-center text-sm text-slate-500">
              Reception is waiting. Pick a module chip above, or ask about an order.
            </div>
          )}
          {messages.map((m) => (
            <div
              key={m.id}
              className={cn(
                'max-w-2xl rounded-2xl px-4 py-3 text-sm shadow-sm',
                m.role === 'user'
                  ? 'ml-auto bg-ink-950 text-white'
                  : 'bg-white ring-1 ring-slate-200'
              )}
            >
              {m.agent && m.role === 'assistant' && (
                <div className="mb-1 flex items-center gap-1 text-[11px] uppercase tracking-wide text-teal-700">
                  <Bot size={12} /> {m.agent}
                </div>
              )}
              <pre className="whitespace-pre-wrap break-words font-sans">{m.content}</pre>
              {m.structured && (
                <div className="mt-3 overflow-x-auto rounded-lg bg-teal-50 p-3 font-mono text-xs text-teal-950">
                  <div className="mb-1 text-[10px] uppercase tracking-wide text-teal-700">
                    02 structured output
                  </div>
                  {Object.entries(m.structured).map(([k, v]) => (
                    <div key={k}>
                      <span className="text-teal-700">{k}:</span> {String(v)}
                    </div>
                  ))}
                </div>
              )}
              {m.status === 'awaiting_approval' && (
                <div className="mt-2">
                  <Badge tone="awaiting_approval">07 waiting for admin approval</Badge>
                </div>
              )}
            </div>
          ))}
          {busy && (live.tokens || live.streaming) && (
            <div className="max-w-2xl rounded-2xl bg-white px-4 py-3 text-sm ring-1 ring-cyan-200">
              <div className="mb-1 text-[11px] uppercase tracking-wide text-cyan-800">
                06 streaming
              </div>
              {live.tokens || '…'}
            </div>
          )}
          {live.error && (
            <div
              className={cn(
                'max-w-2xl rounded-xl px-4 py-3 text-sm',
                live.guardrail
                  ? 'bg-rose-50 text-rose-900 ring-1 ring-rose-200'
                  : 'bg-orange-50 text-orange-900'
              )}
            >
              {live.guardrail ? '05 guardrail · ' : ''}
              {live.error}
            </div>
          )}
          {live.awaiting && (
            <p className="text-sm text-amber-800">
              07 Human-in-the-loop — open Approvals as admin to continue.
            </p>
          )}
          <div ref={bottom} />
        </div>

        <form
          className="border-t border-slate-200 bg-white p-4"
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <div className="flex gap-2">
            <input
              className="flex-1 rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
              placeholder="Ask reception — or tap a module chip"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              disabled={busy}
            />
            <Button type="submit" disabled={busy}>
              {busy ? 'Running…' : 'Send'}
            </Button>
          </div>
        </form>
      </section>

      <aside className="hidden w-72 shrink-0 flex-col border-l border-slate-200 bg-white xl:flex">
        <div className="border-b border-slate-100 px-4 py-3">
          <div className="text-sm font-semibold">Run inspector</div>
          <p className="text-[11px] text-slate-500">Live view of modules 01–08</p>
        </div>
        <div className="space-y-4 overflow-y-auto p-4 text-sm scrollbar-thin">
          <Inspect label="01 Active agent" icon={<Bot size={14} />}>
            {live.agent || thread?.messages.at(-1)?.agent || 'Reception Agent'}
          </Inspect>
          <Inspect label="03 Handoffs" icon={<ArrowRight size={14} />}>
            {live.handoffs.length ? live.handoffs.join('\n') : 'None this turn'}
          </Inspect>
          <Inspect label="02 Tools" icon={<Wrench size={14} />}>
            {live.tools.length ? live.tools.join(', ') : '—'}
          </Inspect>
          <Inspect label="04 Conversation" icon={<Radio size={14} />}>
            <span className="font-mono text-[11px]">
              {activeId || 'new thread'}
              {thread?.openaiConversationId
                ? `\nOpenAI ${thread.openaiConversationId}`
                : '\nlocal history'}
            </span>
          </Inspect>
          <Inspect label="05 Guardrail" icon={<ShieldAlert size={14} />}>
            {live.guardrail ? 'Tripped this turn' : 'Clear'}
          </Inspect>
          <Inspect label="06 Run context" icon={<Fingerprint size={14} />}>
            <span className="font-mono text-[11px]">
              {user?.id} · {user?.role}
              {user?.customerId ? `\n${user.customerId}` : ''}
            </span>
          </Inspect>
          <Inspect label="07 Approval" icon={<ShieldCheck size={14} />}>
            {live.awaiting ? 'Paused — admin must decide' : 'Idle'}
          </Inspect>
          <Inspect label="08 MCP" icon={<Radio size={14} />}>
            {live.tools.some((t) => /mcp/i.test(t))
              ? live.tools.filter((t) => /mcp/i.test(t)).join(', ')
              : 'Hosted GitMCP on reception'}
          </Inspect>
          {live.executionId && (
            <p className="font-mono text-[10px] text-slate-400">{live.executionId}</p>
          )}
        </div>
      </aside>
    </div>
  );
}

function Inspect({
  label,
  icon,
  children,
}: {
  label: string;
  icon: React.ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="mb-1 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-slate-400">
        {icon}
        {label}
      </div>
      <div className="whitespace-pre-wrap text-slate-800">{children}</div>
    </div>
  );
}
