# Development roadmap

Implemented as a single MVP that covers Phases 1–10.

| Phase | Lab module | Delivered in |
|-------|------------|----------------|
| 1 Foundation | — | Vite + Express + JWT + mock data + layout |
| 2 Fundamentals | 01 | Reception Agent, dynamic instructions, chat |
| 3 Tools | 02 | Zod tools, structured cards |
| 4 Multi-agent | 03 | Handoffs + asTool + monitor |
| 5 Memory | 04 | In-memory threads + optional OpenAI conversation IDs |
| 6 Guardrails | 05 | Input/output tripwires + logs |
| 7 Streaming / context | 06 | SSE + `ctx.context` |
| 8 Human approval | 07 | Approval Center, resume run |
| 9 MCP | 08 | Hosted + streamable HTTP |
| 10 Polish | — | Dashboards, tests, `docs/` set (PRD through MCP) |

## Local verification checklist

- [ ] `npm run dev` serves UI and `/api/health`
- [ ] Customer login and order lookup
- [ ] Customer cannot open another customer’s order
- [ ] Refund pauses until admin acts
- [ ] Rejected refund is not processed
- [ ] Email approval writes a mock email
- [ ] Off-topic chat trips input guardrail
- [ ] Tokens appear incrementally in chat
- [ ] Integrations page shows hosted MCP; connect/disconnect streamable
- [ ] Agent Monitor shows handoffs and tools
