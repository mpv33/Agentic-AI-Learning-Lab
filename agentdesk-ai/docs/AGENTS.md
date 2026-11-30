# Agents

Five specialists. Reception is the only agent the HTTP layer runs directly.

## Reception Agent — module 01 + 03

- Dynamic instructions include the caller’s name and role from run context.
- Handoffs: Order, Refund, Analytics.
- Tools: `get_customer_profile`, `refund_expert` (Refund Agent as tool), `email_specialist` (Email Agent as tool), hosted MCP.

## Order Agent — module 02

Tools: `get_order_details`, `get_customer_orders`, `get_order_status`.  
Structured final output: `{ orderId, product, amount, status, refundEligible }`.

## Refund Agent — module 02 + 03 + 07

Tools: `get_order_details`, `calculate_refund`, `create_refund_request` (`needsApproval`), `get_refund_status`.  
Structured final output: `{ orderId, refundAmount, eligible, reason }`.

Exposed twice: as a **handoff target** and as **`refund_expert` asTool**.

## Analytics Agent — module 02

Admin-oriented. Tools call predefined aggregations — **no generated SQL**.  
Structured final output: `{ totalOrders, totalRevenue, totalRefunds, summary }`.

## Email Agent — module 07

Tools: `prepare_email`, `send_approved_email` (`needsApproval`). Attached to reception via `asTool`.

Details: [GUARDRAILS.md](./GUARDRAILS.md) · [APPROVAL-FLOW.md](./APPROVAL-FLOW.md) · [MCP-INTEGRATION.md](./MCP-INTEGRATION.md).

## Guardrails — module 05

| Kind | Where | Behavior |
|------|-------|----------|
| Input | Reception | Judge agent: business-support only. Trips `InputGuardrailTripwireTriggered`. |
| Output | Refund + Analytics | Blocks destructive SQL and refund amounts over order totals. |

## MCP — module 08

| Pattern | Where |
|---------|--------|
| `hostedMcpTool` | Always registered on Reception |
| `MCPServerStreamableHttp` | Connected from Integrations; passed as `mcpServers` when `connected` |

Default server: `https://gitmcp.io/openai/codex`.

## Mapping to `learn-openai-agents-sdk`

| Lab | AgentDesk |
|-----|-----------|
| 01 Fundamentals | Reception `Agent` + `run()` |
| 02 Tools / structured output | Zod tools + `outputType` on specialists |
| 03 Multi-agent | Handoffs + `asTool` |
| 04 Memory | `agentHistory` + optional `conversationId` |
| 05 Guardrails | Input + output tripwires |
| 06 Streaming / context | SSE + `ctx.context` |
| 07 HITL | `needsApproval` + Approval Center |
| 08 MCP | Hosted + streamable HTTP |
