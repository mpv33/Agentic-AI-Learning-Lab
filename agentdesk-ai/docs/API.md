# API

Base URL: `http://localhost:5000/api`

All routes except `POST /auth/login` and `GET /health` require:

```http
Authorization: Bearer <jwt>
```

## Auth

| Method | Path | Description |
|--------|------|-------------|
| POST | `/auth/login` | `{ email, password }` → `{ token, user }` |
| GET | `/auth/me` | Current user |
| POST | `/auth/logout` | Client-side discard (stateless JWT) |

## Dashboard

| Method | Path | Who |
|--------|------|-----|
| GET | `/dashboard/admin` | Admin KPIs |
| GET | `/dashboard/customer` | Caller’s orders, refunds, conversations |

## AI

| Method | Path | Description |
|--------|------|-------------|
| POST | `/ai/chat` | SSE stream (see below) |
| GET | `/ai/agents` | Agent catalog |
| GET | `/ai/executions` | Monitor list (admin sees all) |
| GET | `/ai/executions/:id` | Timeline |

### Chat request

```json
{
  "conversationId": "CONV001",
  "message": "Show my latest order"
}
```

Omit `conversationId` to create a thread.

### SSE events

Use `fetch()` — browsers cannot POST with `EventSource`.

```text
event: agent_started
data: {"agent":"Reception Agent"}

event: handoff
data: {"from":"Reception Agent","to":"Order Agent"}

event: tool_started
data: {"tool":"get_customer_orders"}

event: tool_completed
data: {"tool":"get_customer_orders","result":{}}

event: token
data: {"text":"Your latest order is"}

event: approval_required
data: {"executionId":"EXE001","approvals":[]}

event: completed
data: {"status":"success","finalOutput":"...","lastAgent":"Order Agent"}

event: error
data: {"message":"...","code":"GUARDRAIL"}
```

## Conversations

| Method | Path |
|--------|------|
| POST | `/conversations` |
| GET | `/conversations` |
| GET | `/conversations/:id` |
| DELETE | `/conversations/:id` |

## Customers / orders / refunds

| Method | Path | Notes |
|--------|------|-------|
| GET | `/customers` | Admin: all. Customer: self. |
| GET | `/customers/:id` | Ownership enforced |
| GET | `/customers/:id/orders` | Ownership enforced |
| GET | `/orders` | Scoped by role |
| GET | `/orders/:id` | Scoped by role |
| GET | `/refunds` | Scoped by role |
| POST | `/refunds` | Create pending request (non-AI path) |
| GET | `/refunds/:id` | Scoped by role |

## Approvals (admin)

| Method | Path |
|--------|------|
| GET | `/approvals` |
| GET | `/approvals/:id` |
| POST | `/approvals/:id/approve` |
| POST | `/approvals/:id/reject` |

Body for decide: `{ "note": "optional" }`.

## Analytics (admin)

| Method | Path |
|--------|------|
| GET | `/analytics/overview` |
| GET | `/analytics/orders` |
| GET | `/analytics/refunds` |

## MCP (admin)

| Method | Path |
|--------|------|
| GET | `/mcp/status` |
| POST | `/mcp/connect` |
| POST | `/mcp/disconnect` |
| GET | `/mcp/tools` |

## Health

`GET /api/health` → `{ ok: true, openai: boolean, mcp: object }`
