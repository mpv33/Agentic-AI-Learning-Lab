# Portfolio guide

Use this repo as a **showcase project** when applying for roles in AI engineering, full-stack, or platform teams that care about **agentic** systems—not only prompt engineering.

## Elevator pitch (30 seconds)

> I built a modular learning lab on the OpenAI Agents SDK: eight progressive examples from basic `run()` through multi-agent handoffs, guardrails, streaming, human approval for dangerous tools, and MCP integration. Each module has its own README and npm script so reviewers can run one scenario in under a minute.

Customize with your name, repo link, and any modules you extended.

## Skills this demonstrates

| Area | Evidence in repo |
|------|------------------|
| **LLM orchestration** | `run()`, tool loops, history |
| **Tool design** | Zod schemas, idempotent side effects under `data/` |
| **Multi-agent systems** | Agent-as-tool vs handoffs (module 03) |
| **Safety** | Input/output guardrails (module 05) |
| **Stateful agents** | In-memory history + Conversations API (module 04) |
| **UX / streaming** | `stream: true` (module 06) |
| **Governance** | Human approval for email tool (module 07) |
| **Ecosystem integration** | MCP hosted + streamable (module 08) |
| **Engineering hygiene** | `#lib` bootstrap, Node `imports` map, ESM modules |

## How to present it

### README + repo link

Pin the GitHub (or Origin) URL on your resume/LinkedIn. The root [README](../README.md) is written for skimmers; point serious reviewers to [modules/README.md](../modules/README.md).

### Live demo script (5 minutes)

1. Open `modules/01-fundamentals/README.md`, then `npm run module:01`.
2. `modules/03-multi-agent` + `module:03b` — handoffs and `history`.
3. `module:05a` — input guardrail demo.
4. `module:07` — approval loop.

Optional: `module:08a` with network.

### Architecture talking points

```mermaid
flowchart LR
  subgraph modules [modules/*]
    M1[Fundamentals]
    M3[Multi-agent]
    M5[Guardrails]
    M8[MCP]
  end
  subgraph shared [lib + data]
    BOOT[bootstrap.env]
    DATA[data/refunds.txt]
  end
  modules --> BOOT
  M3 --> DATA
```

- **Why numbered folders?** Curriculum clarity for you and reviewers.
- **Why `lib/bootstrap.js`?** Examples run from any cwd; `.env` always loads from repo root.
- **Why not one monolith app?** Each pattern stays isolated—easier to learn, test, and discuss in interviews.

## Extensions that strengthen a portfolio

Pick one or two—do not boil the ocean:

1. **Mini UI** — Vite page that calls `streaming.js` patterns via a small Express API.
2. **Unified support bot** — Merge module 03 reception + 05 guardrails + 04 memory.
3. **Observability** — Log `result.history` to JSON files per run for replay.
4. **Tests** — Smoke tests with mocked `execute` (no API key in CI).
5. **Deploy** — Single Cloud Run / Railway worker that exposes one agent over HTTP.

Document extensions in your fork’s README under “## My extensions.”

## What to say you have not productionized (honesty)

- SQL and refund flows are **mocks**; guardrails are demos, not audited security.
- MCP examples depend on third-party GitMCP availability.
- No persistent auth, rate limiting, or cost controls—call out that you know where they would go (`lib/`, middleware, guardrails).

That framing reads as **senior** awareness, not weakness.

## Keywords for ATS / profiles

OpenAI Agents SDK · agentic AI · LLM tools · Zod · multi-agent · handoffs · guardrails · MCP · Model Context Protocol · human-in-the-loop · streaming LLM · Node.js · ESM