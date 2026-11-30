# Module 03 — Multi-agent

| | |
|---|---|
| **Step 3 of 8** | [02](../02-tools/) → [04](../04-memory/) |

## What this module is

A fake **internet company** demo. Two patterns: ask a **refund expert as one tool call**, or **transfer the chat** to sales / refund agents.

## What you’ll learn

- **`asTool()`** — another agent works like a single tool; the main agent keeps talking  
- **Handoffs** — a front-desk agent sends the user to the right specialist  
- **`history`** — full log of what happened (good for debugging)

## After you finish, you can

- Decide: “call an expert” vs “switch to another agent”  
- Build a simple router (reception → sales or refunds)  
- See refund audits in the console (`[refund audit]` log)

## What the code does

### `agent-as-tool.js` — run with `npm run module:03a`

- **`fetch_available_plans`:** returns 3 fake plans (₹399, ₹999, ₹1499).  
- **`process_refund`:** logs an audit line to the console (mock side effect).  
- **Refund agent** only handles refunds. **Sales agent** has plans + calls refund agent as tool **`refund_expert`**.  
- **Sample message:** customer wants refund while moving house (`cust123`).  
- **You see:** final reply text.

### `handoffs.js` — run with `npm run module:03b`

- **Reception agent** is who you talk to first.  
- It can **hand off** to sales or refund agents (with helper text so the model knows when).  
- **Sample message:** slow internet, wants refund (`cust_234`).  
- **You see:** final reply **and** full **`history`** (who did what).

## Run

| What | Command |
|------|---------|
| Expert as a tool | `npm run module:03a` |
| Hand off to specialist | `npm run module:03b` |

**Words to know:** `asTool`, `handoffs`, `history`

**In the product:** AgentDesk reception hands off to Order/Refund/Analytics and calls refund/email as tools. Overview: [learn-agentic-ai-sdk README](../README.md).