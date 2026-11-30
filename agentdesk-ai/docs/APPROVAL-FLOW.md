# Human approval lifecycle

Lab module **07**. Refunds and outbound email do not execute until an administrator decides. The OpenAI Agents SDK **interruption** and the app’s **approval records** are kept separate, then joined by `executionId`.

## Tools that pause

| Tool | Agent | After approval |
|------|-------|----------------|
| `create_refund_request` | Refund | `refund.service.createRefund` writes a pending refund, then the run continues |
| `send_approved_email` | Email | Mock mailer records a `sent` row in `emails` |

Both set `needsApproval: true` on the SDK `tool()`.

## Sequence

```text
Customer chat
    → tool with needsApproval
    → run pauses (result.interruptions)
    → pendingRuns.set(executionId, { state, interruptions, agent, context })
    → approvals[] row status=pending
    → SSE event: approval_required
    → Admin Approval Center
         ├─ Approve → state.approve(item) → run(agent, state)
         └─ Reject  → state.reject(item)  → run(agent, state)  (tool does not execute)
    → conversation gets a follow-up assistant message
    → execution status completed, approvalStatus approved|rejected
```

## Two stores

| Store | Lifetime | Role |
|-------|----------|------|
| `pendingRuns` Map | Process memory | Live SDK `RunState` so `run(agent, state)` can resume |
| `approvals` array | Process memory | What the Admin UI lists, with payload preview |

If the server restarts, SDK state is gone (`409` on approve). That is accepted for the mock-data product. The UI row may still exist from a previous session only if you add JSON persistence later — currently both reset together.

## API

| Method | Path | Who |
|--------|------|-----|
| GET | `/api/approvals` | Admin |
| GET | `/api/approvals/:id` | Admin |
| POST | `/api/approvals/:id/approve` | Admin |
| POST | `/api/approvals/:id/reject` | Admin |

Body: `{ "note": "optional" }`. Duplicate decide returns **409** (`Approval already approved|rejected`).

Refunds created through the tool still go through `calculateRefund` (delivered, eligible flag, 30-day window, no duplicate open refund). Approval does not skip those rules.

## UI

**Approval Center** (`/approvals`, admin):

- Pending cards: tool name, JSON payload, Approve / Reject
- History list for decided items
- Customer chat shows “Waiting for admin approval” when SSE emits `approval_required`

## Refund flow (happy path)

1. Customer: `I received a damaged MacBook. I want a refund.`
2. Reception hands off (or `refund_expert`).
3. `calculate_refund` on ORD101 → eligible, amount 1999.
4. `create_refund_request` interrupts.
5. Admin approves.
6. Tool execute creates refund `pending` then the agent replies.
7. Duplicate submit for the same order is refused by the service.

Reject: tool skipped; no refund row from that execute; customer is told it was declined.

## Email flow

1. `prepare_email` drafts (no pause).
2. `send_approved_email` interrupts with `{ to, subject, html }`.
3. Admin reviews preview.
4. Approve → mock send, `emails` status `sent`.
5. Already-sent id → 409.

## Observability

Executions record `approval_pending` / `awaiting_approval` and the final `approvalStatus`. Tool arguments in logs are redacted (`email`, `html`, …).

Related: [WORKFLOWS.md](./WORKFLOWS.md) B and C · [MOCK-DATA.md](./MOCK-DATA.md) approval/refund shapes.
