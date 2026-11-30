# Mock data

AgentDesk has **no database**. Business state lives in JavaScript modules under `backend/src/data/`. Agents never import these files — tools call `services/*`, and services enforce ownership.

## Files

| Module | Mutable? | Purpose |
|--------|----------|---------|
| `users.js` | no | Demo login accounts |
| `customers.js` | no | Customer profiles |
| `orders.js` | no | Seeded catalog of orders |
| `store.js` → `refunds` | yes | Refund requests created at runtime |
| `store.js` → `approvals` | yes | Human-in-the-loop queue |
| `store.js` → `emails` | yes | Mock sent / draft mail |
| `store.js` → `conversations` | yes | UI threads + `agentHistory` |
| `store.js` → `executions` | yes | Agent Monitor timeline |
| `store.js` → `activity` | yes | Dashboard recent activity |

Seed users, customers, and orders are constants. Runtime arrays start empty and grow until the process exits.

## Users

| id | email | password | role | customerId |
|----|-------|----------|------|------------|
| USR001 | admin@agentdesk.dev | Admin@123 | admin | — |
| USR002 | customer@agentdesk.dev | Customer@123 | customer | CUST001 |

Passwords are compared in-process for local demo login only. JWTs are stateless (`JWT_SECRET`).

## Customers

| id | name | email | city | plan |
|----|------|-------|------|------|
| CUST001 | John Doe | john@example.com | Bengaluru | Priority Support |
| CUST002 | Sarah Smith | sarah@example.com | Mumbai | Standard |
| CUST003 | Amit Patel | amit@example.com | Pune | Standard |

John is the logged-in customer. Sarah and Amit exist so admin lists and unauthorized-access tests have other records.

## Orders (seed)

| id | customer | product | amount | status | refundEligible |
|----|----------|---------|--------|--------|----------------|
| ORD101 | CUST001 | MacBook Pro | 1999 | delivered | yes |
| ORD102 | CUST002 | iPhone 17 | 999 | delivered | yes |
| ORD103 | CUST001 | AirPods Pro | 249 | shipped | no |
| ORD104 | CUST003 | iPad Air | 799 | processing | no |
| ORD105 | CUST002 | Apple Watch | 429 | delivered | yes |
| ORD106 | CUST001 | Magic Keyboard | 179 | cancelled | no |
| ORD107 | CUST003 | Studio Display | 1599 | delivered | yes |
| ORD108 | CUST002 | HomePod mini | 99 | delivered | no |

Refund eligibility in the UI flag is not enough by itself. `refund.service` also requires `status === 'delivered'` and delivery within **30 days**.

John’s latest delivered eligible order for the refund demo is **ORD101** (MacBook Pro).

## Runtime records

### Refund

```js
{
  id, orderId, customerId, product, amount, currency,
  reason, status, // pending | processed | rejected
  createdAt, processedAt, decidedBy
}
```

### Approval

```js
{
  id, type, // refund | email
  status,   // pending | approved | rejected
  executionId, conversationId, toolName, payload,
  requestedBy, customerId, createdAt, decidedAt, decidedBy, note
}
```

### Email

```js
{ id, to, subject, html, status, createdAt, sentAt, requestedBy, approvedBy }
```

### Conversation

```js
{
  id, userId, customerId, title, createdAt, updatedAt,
  openaiConversationId, // optional, OPENAI_CONVERSATION_SYNC=true
  messages,             // UI
  agentHistory          // next Agents SDK run()
}
```

### Execution

```js
{
  id, conversationId, userId, role, agent, lastAgent,
  status, startedAt, completedAt, durationMs,
  events, error, approvalStatus
}
```

## Access rules

1. Agents never import `data/*`.
2. Tools call services; services check `role` / `customerId` from run context or `req.user`.
3. Customers see only `CUST001` rows. Admin sees all.
4. IDs are generated in `utils/ids.js` (`RFD`, `APV`, `CONV`, `EXE`, `EML`, `MSG`).

## Restart behavior

In-memory collections reset. JWT still works. If OpenAI conversation sync was on, remote threads remain on OpenAI but local message lists are gone.

Accepted MVP limitation (PRD §2.3, §12). JSON file persistence is a future enhancement, not required.
