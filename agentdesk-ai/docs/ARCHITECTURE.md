# Architecture

## Runtime

Two processes, started with `npm run dev`:

| Process | Port | Role |
|---------|------|------|
| `backend` | 5000 | Auth, mock services, Agents SDK, SSE |
| `frontend` | 5173 | Vite SPA; proxies `/api` to the backend |

The OpenAI API key is read only by the backend (`OPENAI_API_KEY`).

## Layers

```text
pages  →  api client  →  Express routes
                           ├─ auth middleware (JWT → req.user)
                           ├─ REST services (orders, refunds, approvals)
                           └─ ai.service (run + stream)
                                ├─ reception.agent (handoffs + asTool + MCP)
                                ├─ tools → * .service.js → data/*.js
                                ├─ guardrails
                                └─ run context { userId, customerId, role, executionId }
```

## Agent graph

```text
Reception Agent
  handoffs → Order Agent
           → Refund Agent
           → Analytics Agent
  asTool   → refund_expert (Refund Agent)
           → email_specialist (Email Agent)
  tools    → get_customer_profile
           → hosted MCP (GitMCP)
  mcpServers → streamable HTTP (connected on demand)
```

## Run context (module 06)

Every `run()` receives trusted context from the JWT, not from the model:

```js
{
  userId, customerId, role, name, email, executionId
}
```

Tools read `ctx.context` and refuse cross-customer access.

## Memory (module 04)

- **Application memory:** `conversations` array — messages for the UI, plus `agentHistory` for the next `run()`.
- **OpenAI conversation:** optional `openaiConversationId` when `OPENAI_CONVERSATION_SYNC=true`.

No database. Restart clears both unless OpenAI still holds the remote thread.

## Human approval (module 07)

1. Tool with `needsApproval: true` interrupts the SDK run.
2. `ai.service` stores live `RunState` in `pendingRuns`.
3. An approval row is appended in `approvals` mock data.
4. SSE emits `approval_required`.
5. Admin `POST /approvals/:id/approve|reject` calls `state.approve` / `state.reject` and `run(agent, state)` again.

Pending SDK state is process-local. Restart drops it (accepted for the mock-data product). Full sequence: [APPROVAL-FLOW.md](./APPROVAL-FLOW.md). Data shapes: [MOCK-DATA.md](./MOCK-DATA.md).

## Streaming (module 06)

`POST /api/ai/chat` sets `Content-Type: text/event-stream`. The backend iterates `StreamedRunResult` and maps SDK events:

| SDK event | SSE event |
|-----------|-----------|
| `agent_updated_stream_event` | `agent_started` |
| `run_item_stream_event` / `handoff_occurred` | `handoff` |
| `tool_called` / `tool_output` | `tool_started` / `tool_completed` |
| `raw_model_stream_event` text deltas | `token` |
| interruptions after complete | `approval_required` |
| end | `completed` or `error` |

## Security boundaries

- JWT required on all `/api` routes except `/auth/login` and `/health`.
- Admin routes check `role === 'admin'`.
- Customer list/get endpoints filter by `customerId`.
- Analytics tools refuse customer role even if the model asks.
- Refund amounts are calculated in `refund.service`, not trusted from the model.
