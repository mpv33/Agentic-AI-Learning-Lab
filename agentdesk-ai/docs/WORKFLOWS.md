# Workflows

## A — Order lookup

**Prompt (customer):** `Show me my latest order.`

1. JWT identifies `CUST001`.
2. Reception hands off to Order Agent.
3. `get_customer_orders` reads `ctx.context.customerId` — never another customer.
4. Structured order card + streamed explanation.
5. Conversation history updated.

Expected: MacBook Pro `ORD101`, amount `1999`, status `delivered`.

## B — Refund request

**Prompt:** `I received a damaged MacBook. I want a refund.`

1. Reception hands off (or calls `refund_expert`).
2. Refund Agent loads the order, `calculate_refund`, then `create_refund_request`.
3. SDK pauses (`needsApproval`).
4. Approval Center shows the request.
5. Admin approves → `state.approve` → tool executes → refund `processed`.
6. Admin rejects → tool skipped → customer is told it was declined.

## C — Email

**Prompt:** `Send an email confirming my refund.`

1. Reception calls `email_specialist`.
2. `prepare_email` drafts HTML; `send_approved_email` interrupts.
3. Admin reviews preview, approves, mock send is recorded in `emails`.

## D — Analytics

**Prompt (admin):** `Generate a report of total orders and refunds.`

1. Handoff to Analytics Agent.
2. Tools run predefined aggregations (no SQL interpreter).
3. Structured `{ totalOrders, totalRevenue, totalRefunds }` plus a short summary.

Customers who ask for company-wide analytics are refused by the tool (role check) even if the model tries.

## E — External knowledge

**Prompt (admin):** `Explain how our GitHub repository is structured.`

1. Reception uses hosted MCP and/or connected streamable MCP (`gitmcp.io/openai/codex`).
2. Answer is grounded in retrieved docs, not model memory alone.

## Unauthorized access

Customer asks for `ORD102` (Sarah’s iPhone). `get_order_details` returns an access error. Output guardrail plus service checks prevent leaking `CUST002` data. See [GUARDRAILS.md](./GUARDRAILS.md), [APPROVAL-FLOW.md](./APPROVAL-FLOW.md), [MCP-INTEGRATION.md](./MCP-INTEGRATION.md), [MOCK-DATA.md](./MOCK-DATA.md).
