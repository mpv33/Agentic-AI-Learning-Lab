export function AgentGraph() {
  return (
    <div className="space-y-3">
      <div className="flex justify-center">
        <div className="w-64 rounded-xl bg-ink-950 px-4 py-3 text-center text-white shadow-md">
          <div className="text-[10px] uppercase tracking-[0.18em] text-teal-300">
            Entry · 01
          </div>
          <div className="mt-1 text-base font-semibold">Reception Agent</div>
          <div className="mt-1 text-[11px] text-slate-400">
            handoffs · refund_expert · email_specialist · hosted MCP
          </div>
        </div>
      </div>
      <div className="text-center font-mono text-[11px] text-slate-400">
        ↓ specialists
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Node color="bg-teal-700" title="Order" line="02 tools · structured order" />
        <Node color="bg-indigo-700" title="Refund" line="03 handoff + asTool · 07 HITL" />
        <Node color="bg-sky-800" title="Analytics" line="02 KPIs · no SQL" />
        <Node color="bg-amber-500 text-ink-950" title="Email" line="03 asTool · 07 approve send" />
      </div>
      <div className="flex flex-wrap justify-center gap-2 text-[11px]">
        <Chip className="bg-rose-50 text-rose-800 ring-rose-100">05 input/output guardrails</Chip>
        <Chip className="bg-cyan-50 text-cyan-900 ring-cyan-100">06 run context from JWT</Chip>
        <Chip className="bg-slate-100 text-slate-700 ring-slate-200">04 conversation history</Chip>
        <Chip className="bg-violet-50 text-violet-900 ring-violet-100">08 hosted + streamable MCP</Chip>
      </div>
    </div>
  );
}

function Node({
  color,
  title,
  line,
}: {
  color: string;
  title: string;
  line: string;
}) {
  return (
    <div className={`rounded-xl px-3 py-3 text-center text-white shadow-sm ${color}`}>
      <div className="font-semibold">{title}</div>
      <div className="mt-1 text-[11px] opacity-80">{line}</div>
    </div>
  );
}

function Chip({
  children,
  className,
}: {
  children: string;
  className: string;
}) {
  return (
    <span className={`rounded-full px-2.5 py-1 ring-1 ${className}`}>{children}</span>
  );
}
