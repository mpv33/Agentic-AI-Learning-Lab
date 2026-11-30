# Module 05 — Guardrails

| | |
|---|---|
| **Step 5 of 8** | [04](../04-memory/) → [06](../06-streaming-context/) |

## What this module is

**Safety checks** that can **stop the agent** before bad input goes in, or before dangerous output (like destructive SQL) comes out.

## What you’ll learn

- **Input guardrail** — check the user message first  
- **Output guardrail** — check the agent’s answer before you use it  
- A small **judge agent** can say “allowed” or “blocked” (tripwire)

## After you finish, you can

- Run a maths-only tutor that rejects homework essays (05a)  
- Block unsafe SQL when the user asks to read and delete (05b)  
- Catch the “guardrail blocked this” error in your code

## What the code does

### `input-guardrail.js` — `npm run module:05a`

- **Main agent:** maths helper.  
- **Guardrail:** another tiny agent decides if the question is a **simple maths equation**.  
- **Default question:** `2 +2 = ?` (should pass).  
- **Try:** ask “write my history essay” — run stops with a clear error message.

### `output-guardrail.js` — `npm run module:05b`

- **Main agent:** writes SQL into a structured field `sqlQuery`.  
- **Guardrail:** checks SQL is **read-only** (no delete/drop).  
- **Default question:** get comments **and** delete the first one (risky mix).  
- **You see:** the SQL only if the guardrail says it’s safe.

## Run

| What | Command |
|------|---------|
| Block bad input | `npm run module:05a` |
| Block bad SQL | `npm run module:05b` |

**Words to know:** `inputGuardrails`, `outputGuardrails`, tripwire

**In the product:** AgentDesk input judge on reception; output SQL/refund checks. Overview: [learn-agentic-ai-sdk README](../README.md).