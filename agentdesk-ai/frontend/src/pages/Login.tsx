import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';
import { Card, CardBody, CardHeader } from '../components/ui/card';
import { CONCEPTS } from '../lib/concepts';
import { cn } from '../lib/utils';

const demos = [
  { role: 'Admin', email: 'admin@agentdesk.dev', password: 'Admin@123' },
  { role: 'Customer', email: 'customer@agentdesk.dev', password: 'Customer@123' },
];

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@agentdesk.dev');
  const [password, setPassword] = useState('Admin@123');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await login(email, password);
      navigate('/lab');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-ink-950 p-12 text-slate-300 lg:flex">
        <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(#14b8a6_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="relative">
          <div className="text-sm uppercase tracking-[0.2em] text-teal-400">
            AgentDesk AI
          </div>
          <h2 className="mt-6 max-w-md text-4xl font-semibold leading-tight text-white">
            Eight SDK modules. Five specialists. One desk.
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">
            Handoffs, tools, memory, guardrails, streaming, human approval, and MCP
            — visible in the UI, not only in the terminal.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-2">
            {CONCEPTS.map((c) => (
              <div
                key={c.id}
                className={cn('rounded-lg px-3 py-2 text-left', c.tone)}
              >
                <div className="font-mono text-[10px] opacity-80">{c.id}</div>
                <div className="text-sm font-semibold">{c.title}</div>
                <div className="text-[11px] opacity-80">{c.short}</div>
              </div>
            ))}
          </div>
        </div>
        <p className="relative text-xs text-slate-500">
          Database-free mock operations · OpenAI Agents SDK
        </p>
      </div>
      <div className="flex items-center justify-center bg-[#f3f1ec] p-8">
        <Card className="w-full max-w-md">
          <CardHeader>
            <h1 className="text-xl font-semibold">Sign in</h1>
            <p className="text-sm text-slate-500">Demo accounts — local only.</p>
          </CardHeader>
          <CardBody>
            <form className="space-y-4" onSubmit={onSubmit}>
              <label className="block text-sm">
                Email
                <input
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
              <label className="block text-sm">
                Password
                <input
                  type="password"
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </label>
              {error && <p className="text-sm text-rose-600">{error}</p>}
              <Button type="submit" className="w-full" disabled={busy}>
                {busy ? 'Signing in…' : 'Enter the lab'}
              </Button>
            </form>
            <div className="mt-6 space-y-2">
              {demos.map((d) => (
                <button
                  key={d.email}
                  type="button"
                  className="flex w-full items-center justify-between rounded-md border border-slate-200 px-3 py-2 text-left text-sm hover:bg-slate-50"
                  onClick={() => {
                    setEmail(d.email);
                    setPassword(d.password);
                  }}
                >
                  <span className="font-medium">{d.role}</span>
                  <span className="font-mono text-xs text-slate-500">{d.email}</span>
                </button>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
