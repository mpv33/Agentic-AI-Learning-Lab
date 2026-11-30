# Learning path

Work **01 → 08** in order. For each step: open the folder README, run the command, do the **Try this**, then check **Outcomes** off mentally.

**SDK reference:** [openai.github.io/openai-agents-js](https://openai.github.io/openai-agents-js)

---

## Before step 1

- [ ] Node 18+, `npm install`, `OPENAI_API_KEY` in `.env`
- [ ] Skim [getting-started.md](getting-started.md) if you have not run anything yet

---

## 01 — Fundamentals

| | |
|--|--|
| **Folder** | [modules/01-fundamentals](../modules/01-fundamentals/) |
| **What** | Smallest loop: agent + `run()` + answer |
| **Learn** | `Agent`, dynamic `instructions`, `finalOutput` |

```bash
npm run module:01
```

**Try this:** change `location` in `hello-agent.js`.

**Outcomes:** you can spin up and run a minimal agent without tools.

---

## 02 — Tools & structured output

| | |
|--|--|
| **Folder** | [modules/02-tools](../modules/02-tools/) |
| **What** | Agent calls HTTP weather code; returns typed JSON |
| **Learn** | `tool()`, Zod params, `outputType` |

```bash
npm run module:02
```

**Try this:** ask for weather in two cities in one prompt — watch tool calls in the log.

**Outcomes:** you can add a typed tool and structured final fields.

---

## 03 — Multi-agent

| | |
|--|--|
| **Folder** | [modules/03-multi-agent](../modules/03-multi-agent/) |
| **What** | Specialist as a tool *or* hand off the active agent |
| **Learn** | `asTool()`, `handoffs`, `history` |

```bash
npm run module:03a
npm run module:03b
```

**Try this:** on 03b, ask for a refund vs a new plan — different routes.

**Outcomes:** you can choose delegation-as-tool vs handoff; watch `[refund audit]` in the console after refunds.

---

## 04 — Memory & conversations

| | |
|--|--|
| **Folder** | [modules/04-memory](../modules/04-memory/) |
| **What** | Multi-turn chat in memory or on OpenAI’s thread store |
| **Learn** | `history`, `conversations.create()`, `conversationId` |

```bash
npm run module:04a
npm run module:04b    # → paste id in .env
npm run module:04c
```

**Try this:** on 04a, two SQL questions where the second refers to the first.

**Outcomes:** N-turn local chat; persisted conversation id across runs.

---

## 05 — Guardrails

| | |
|--|--|
| **Folder** | [modules/05-guardrails](../modules/05-guardrails/) |
| **What** | Tripwires on bad input and bad output |
| **Learn** | `inputGuardrails`, `outputGuardrails`, judge agents |

```bash
npm run module:05a
npm run module:05b
```

**Try this:** 05a — ask “write my history essay” to trigger input block.

**Outcomes:** you can stop a run before bad input or dangerous SQL ships.

---

## 06 — Streaming & run context

| | |
|--|--|
| **Folder** | [modules/06-streaming-context](../modules/06-streaming-context/) |
| **What** | Tokens stream out; tools get session data via `context` |
| **Learn** | `stream: true`, `toTextStream()`, `RunContext` |

```bash
npm run module:06a
npm run module:06b
```

**Try this:** compare 06a’s streaming line-by-line vs a non-stream `run` in module 01.

**Outcomes:** stream to CLI; pass user id (etc.) into tools without leaking it in the prompt.

---

## 07 — Human in the loop

| | |
|--|--|
| **Folder** | [modules/07-human-in-the-loop](../modules/07-human-in-the-loop/) |
| **What** | Dangerous tool waits for your y/n |
| **Learn** | `needsApproval`, `interruptions`, `approve` / `reject` |

```bash
npm run module:07
```

**Try this:** reject once (`n`), run again and approve — see the loop.

**Outcomes:** approval gate before `send_email` (optional real send with `AUTOSEND_API_KEY`).

---

## 08 — MCP (capstone)

| | |
|--|--|
| **Folder** | [modules/08-mcp](../modules/08-mcp/) |
| **What** | Agent uses external MCP doc tools (GitMCP) |
| **Learn** | `hostedMcpTool`, `MCPServerStreamableHttp` |

```bash
npm run module:08a
npm run module:08b
```

**Try this:** ask something only answerable from repo docs, not model memory.

**Outcomes:** hosted vs streamable MCP; read [mcp.md](mcp.md) for the comparison diagram.

Requires **HTTPS** to `gitmcp.io`.

---

## You finished 08 — now what?

1. **Connect the dots** — [Concepts](concepts.md) “Choosing a pattern” table  
2. **Portfolio** — [portfolio.md](portfolio.md) demo script (03b → 05a → 07)  
3. **Build one combo** — routing (03) + memory (04) + guardrails (05) in your own script  

---

## Skip only if you already know…

| You already know… | Start at |
|-------------------|----------|
| Nothing about Agents SDK | **01** |
| Tools + function calling | **03** |
| Safety / policy hooks | **05** |
| MCP only (but rusty on `run`) | **01** quick, then **08** |

When unsure, **start at 01** — later modules assume earlier mental models.