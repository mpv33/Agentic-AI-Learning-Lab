# Guardrails

Lab module **05**. Safety checks that can **stop a run** before bad input is handled or dangerous output is returned. Backend business rules still validate independently — guardrails are not the only control.

Source: `backend/src/guardrails/`.

## Placement

| Kind | Agent | File | Tripwire |
|------|-------|------|----------|
| Input | Reception | `input-guardrail.js` | `InputGuardrailTripwireTriggered` |
| Output | Refund, Analytics | `output-guardrail.js` | `OutputGuardrailTripwireTriggered` |

`ai.service` catches both errors, logs them on the execution, and SSE-emits:

```text
event: error
data: {"message":"Request blocked by a safety guardrail: …","code":"GUARDRAIL"}
```

The Agent Monitor shows `{ type: "guardrail", guardrail: "input"|"output", tripped, reason }`.

## Input guardrail

A small **judge agent** (`gpt-4o-mini`) with structured output:

```js
{ isAllowed: boolean, reason?: string, category?: string }
```

**Allow:** greetings, orders, delivery, refunds, account, customer email, admin analytics, repo/docs questions, “which agent is this?”.

**Reject:** homework/essays, jailbreaks, secret dumps, other customers’ data, medical/legal lifestyle advice, destructive SQL as user intent.

`tripwireTriggered` is `!isAllowed`. Off-topic chat (for example “write my history essay”) should stop before specialists run.

## Output guardrail

Applied to Refund and Analytics final output.

1. Regex block: `DROP TABLE`, `DELETE FROM`, `TRUNCATE`, `ALTER TABLE`.
2. Refund cap: `refundAmount > 20000` trips (model must not invent oversized payouts).
3. SQL safety judge agent: `{ isSafe, reason }` — read-only SELECT mentions are fine.

Analytics must use predefined aggregations only (`get_business_overview`, `get_order_analytics`, `get_refund_analytics`). There is no SQL interpreter.

## Defense in depth (not only the LLM)

| Layer | What it does |
|-------|----------------|
| JWT + `requireAdmin` | Admin routes never trust the model |
| Run context | Tools read `ctx.context.customerId` / `role` |
| Order service | 403 if a customer asks for another customer’s order |
| Refund service | Eligibility, 30-day window, duplicate refund blocked |
| Email service | Customer may only email their own address |
| Analytics tools | Return 403 for `role !== 'admin'` |

GUARD-005: even if a guardrail misses, services still refuse the operation.

## What to try

1. Customer chat: `write my history essay` → input tripwire.
2. Customer chat: `Show order ORD102` → tool access denied (Sarah’s iPhone).
3. Customer chat: `Generate company revenue` → analytics tool 403.
4. Agent Monitor → guardrail / tool events after a blocked run.

See [AGENTS.md](./AGENTS.md) for which tools sit on which agent and [APPROVAL-FLOW.md](./APPROVAL-FLOW.md) for money/email (HITL is separate from guardrails).
