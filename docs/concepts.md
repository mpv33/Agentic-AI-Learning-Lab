# Concepts

**How to use this page:** you are mid-run, something threw a name you do not recognize — find it here. Each section points at a **module file** you already ran (or are about to).

**Pattern picker (interview cheat sheet):**

| You need… | Reach for… | Module |
|-----------|------------|--------|
| Call your code | `tool()` | 02 |
| Hide a specialist | `agent.asTool()` | 03a |
| User talks to a router | `handoffs` | 03b |
| Remember prior turns | `history` / `conversationId` | 04 |
| Block bad input/output | guardrails + tripwire | 05 |
| Stream + session in tools | `stream`, `context` | 06 |
| Approve dangerous tools | `needsApproval` | 07 |
| External tool servers | MCP | 08 |

---

## Agents and `run` · Module 01

An **Agent** = name, instructions, model, optional tools/guardrails/output schema.

**`run(agent, input, options?)`** drives the loop until this turn is done (tools, handoffs, etc. as configured).

**File:** `modules/01-fundamentals/hello-agent.js`

- `instructions`: string **or** function (dynamic prompts).
- Read: `result.finalOutput`, often `result.history` for debugging.

```js
const result = await run(agent, 'User message');
console.log(result.finalOutput);
```

---

## Tools · Module 02

**`tool({ name, description, parameters, execute })`** — parameters are usually **Zod** so the model gets a strict JSON schema.

**File:** `modules/02-tools/weather-structured-output.js`

- `execute` = your HTTP, DB, mocks.
- `tools: [...]` on the Agent.

---

## Structured output (`outputType`) · Modules 02, 05

**`outputType: z.object({...})`** steers the **final** answer shape.

- Weather fields → module 02  
- Guardrail judge decisions → module 05

---

## Agent as tool · Module 03a

**`otherAgent.asTool({ toolName, toolDescription })`** — parent keeps one thread; child runs when the model calls that tool.

Use when you want **delegation without changing the active agent**.

**File:** `modules/03-multi-agent/agent-as-tool.js`

---

## Handoffs · Module 03b

**`handoffs: [agentA, agentB]`** + **`handoffDescription`** — the **active** agent switches.

**File:** `modules/03-multi-agent/handoffs.js` — reception → sales / refund. Inspect **`result.history`** after.

---

## Memory · Module 04

| Pattern | How | File |
|---------|-----|------|
| In-process | `run(agent, sharedHistory)` then `sharedHistory = result.history` | `local-history.js` |
| Server thread | `conversations.create()` → `run(..., { conversationId })` | `create-conversation.js`, `server-conversation.js` |

---

## Guardrails · Module 05

Checks that can **`tripwireTriggered: true`** and stop the run.

| Type | Hook | File |
|------|------|------|
| Input | `execute({ input })` | `input-guardrail.js` |
| Output | `execute({ agentOutput })` | `output-guardrail.js` |

Often implemented as a **small judge agent** with its own `outputType`. Input trips throw **`InputGuardrailTripwireTriggered`**.

---

## Run context · Module 06b

**`run(agent, query, { context: myData })`** — tools read **`ctx.context`** without stuffing secrets into the prompt.

**File:** `modules/06-streaming-context/run-context.js`

---

## Streaming · Module 06a

**`{ stream: true }`** → **`result.toTextStream()`** for chunks; **`finalOutput`** still there at the end.

**File:** `modules/06-streaming-context/streaming.js`

---

## Human-in-the-loop · Module 07

**`needsApproval: true`** → **`result.interruptions`** → **`approve` / `reject`** on state → **`run(agent, state)`** again.

**File:** `modules/07-human-in-the-loop/approval-loop.js`

---

## MCP · Module 08

| Style | API | File |
|-------|-----|------|
| Hosted | `hostedMcpTool({ serverLabel, serverUrl })` | `hosted-mcp.js` |
| Streamable HTTP | `MCPServerStreamableHttp` + `mcpServers` | `streamable-mcp.js` |

Both demos use `https://gitmcp.io/openai/codex`. More: [mcp.md](mcp.md).

---

## One turn (big picture)

```mermaid
flowchart TD
  A[User input] --> B[run agent]
  B --> C{Input guardrails?}
  C -->|trip| X[Stopped]
  C -->|ok| D[Model + tools / handoffs / MCP]
  D --> E{Output guardrails?}
  E -->|trip| Y[Stopped]
  E -->|ok| F[finalOutput + history]
  D --> G{needsApproval?}
  G -->|yes| H[You approve → run again]
  H --> D
```

**Runnable index:** [examples.md](examples.md) · **Course order:** [learning-path.md](learning-path.md)