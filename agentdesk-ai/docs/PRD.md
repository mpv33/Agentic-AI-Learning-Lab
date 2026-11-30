# AgentDesk AI

## Product Requirements Document (PRD)

**Document Version:** 2.0  
**Project Type:** Full-Stack AI Multi-Agent Application  
**Status:** Development Ready  
**Architecture:** Database-Free, Mock Data Driven  
**AI Framework:** OpenAI Agents SDK  
**Frontend:** React + TypeScript + Vite  
**Backend:** Node.js + Express

---

# 1. Executive Summary

## 1.1 Product Overview

AgentDesk AI is an intelligent customer support and business operations platform powered by multiple specialized AI agents.

Customers and administrators interact with agents to:

- Retrieve order information and delivery status
- Request product refunds and calculate eligibility
- Generate business analytics
- Prepare and send customer emails (mock)
- Manage complaints
- Access company documentation via MCP
- Track conversations and agent activity

Agents collaborate through **handoffs** and **agent-as-tool** delegation. Sensitive money and email actions pause for human approval.

## 1.2 Core Product Concept

Instead of one general-purpose assistant, AgentDesk uses specialists. A Reception Agent is the entry point. Backend tools own business rules. AI never executes financial operations without approval.

## 1.3 Product Vision

A practical, portfolio-ready multi-agent application that shows how the OpenAI Agents SDK, a React UI, and Express services automate real support workflows without a database.

## 1.4 Product Objectives

1. Implement all eight OpenAI Agents SDK learning modules.
2. Ship a complete full-stack application.
3. Demonstrate multi-agent collaboration (handoffs + as-tool).
4. Integrate business tools with Zod validation.
5. Persist conversations in memory (optional OpenAI conversation IDs).
6. Implement input/output guardrails and structured outputs.
7. Stream responses over SSE.
8. Implement human approval for refunds and emails.
9. Integrate hosted and streamable MCP.
10. Provide a modern SaaS dashboard that runs locally.

---

# 2. Project Scope

## 2.1 In Scope

Authentication with demo users · Customer and Admin roles · AI chat · Five specialized agents · Handoffs · Agent-as-tool · Custom tools · Zod · Conversation history · OpenAI conversation management · Input/output guardrails · Streaming · Run context · Human approval · Mock email, refunds, orders · Analytics dashboard · Agent monitor · MCP · Error handling and tests

## 2.2 Out of Scope

PostgreSQL, MongoDB, Prisma, any database · Real payment gateways · Real financial transactions · Production billing · Native mobile · Voice · Workflow builders · Durable server-side business data

## 2.3 Development Constraints

No database. Data lives in JavaScript modules and in-memory arrays. Optional JSON persistence is not required for MVP. No database configuration step.

---

# 3. Target Users and Roles

## 3.1 Customer

Login, chat, view own conversations and orders, request refunds, request notification emails.

Cannot see other customers, cannot approve refunds, cannot access admin analytics.

## 3.2 Administrator

All customer capabilities plus: dashboard KPIs, all customers/orders/refunds, Approval Center, analytics, Agent Monitor, MCP integrations.

### Demo accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@agentdesk.dev | Admin@123 |
| Customer | customer@agentdesk.dev | Customer@123 |

Local development credentials only.

---

# 4. Technology Stack

**Frontend:** React, TypeScript, Vite, Tailwind CSS, shadcn-style UI, React Router, TanStack Query, React Hook Form, Zod, Lucide.

**Backend:** Node.js, Express, ESM, `@openai/agents`, Zod, dotenv, jsonwebtoken, cors.

**AI:** OpenAI Agents SDK (installed version APIs), hosted MCP, streamable HTTP MCP.

**Data:** JavaScript modules under `backend/src/data/`.

---

# 5. System Architecture

```text
USER → React (dashboard, chat, orders, approvals, monitor, integrations)
        REST / SSE
     → Express (auth, routes, session context, services)
     → OpenAI Agents SDK (Reception, Order, Refund, Analytics, Email)
        ├── Business tools → mock data
        └── MCP servers
```

Principles: frontend and backend run independently · API key stays on the backend · tools enforce authorization · sensitive ops require approval · agent runs are observable · MCP lifecycle is backend-owned.

---

# 6. Functional Requirements

## 6.1 Authentication — AUTH-001 … AUTH-008

Demo login, signed JWT, role detection, customer record scoping, admin-only routes, logout.

## 6.2 Dashboard — DASH-001 … DASH-005

KPIs: customers, orders, refunds, pending approvals, revenue, active conversations, agent executions, recent activity. Customer view is scoped to the logged-in account.

## 6.3 AI Chat — CHAT-001 … CHAT-010

New/continue conversation, sidebar, streaming, active agent, tool indicators, errors, structured cards, retry.

## 6.4 Multi-agent — AGENT-001 … AGENT-008

Five agents. Reception hands off to Order, Refund, Analytics. Refund expert and email specialist are also available as tools. Dedicated instructions and limited tools. Execution and handoffs logged.

## 6.5 Tools — TOOL-001 … TOOL-008

Zod input schemas, mock data via services, ownership checks, structured results, logged execution.

## 6.6 Mock data — DATA-001 … DATA-006

Centralized modules. Agents never mutate arrays directly. Restart resets memory.

## 6.7 Memory — MEM-001 … MEM-008

App conversation IDs, per-user threads, in-process `history`, optional OpenAI `conversationId`.

## 6.8 Guardrails — GUARD-001 … GUARD-006

Input tripwire for off-topic / unsafe requests. Output tripwire for destructive SQL and invalid refund payloads. Events logged. Backend rules still validate independently.

## 6.9 Streaming and context — STREAM-001 … CONTEXT-003

POST SSE chat. Run context carries `{ userId, customerId, role }` into tools. Secrets are not stuffed into prompts.

## 6.10 Human-in-the-loop — HITL-001 … HITL-010

Refunds and emails require admin approval. SDK interruptions are stored in memory and resumed. Duplicate execution is blocked. Restart may drop pending SDK state (accepted).

## 6.11 MCP — MCP-001 … MCP-006

Hosted MCP tool plus backend-managed `MCPServerStreamableHttp`. Status visible in Integrations.

---

# 7. Screens

1. Login  
2. Admin dashboard  
3. Customer dashboard  
4. AI chat  
5. Orders  
6. Refunds  
7. Approval Center  
8. Agent Monitor  
9. MCP Integrations  
10. Analytics  

---

# 8. API

Base URL: `http://localhost:5000/api`

See [API.md](./API.md) for the full table and SSE event contract.

---

# 9. SSE Streaming Contract

`POST /api/ai/chat` with `fetch()` (not `EventSource`). Events: `agent_started`, `handoff`, `tool_started`, `tool_completed`, `token`, `guardrail`, `approval_required`, `completed`, `error`.

---

# 10. Workflows

See [WORKFLOWS.md](./WORKFLOWS.md) for Order Lookup, Refund Request, Email Sending, Analytics, and External Knowledge.

---

# 11. Folder Structure

```text
agentdesk-ai/
  frontend/
  backend/
  docs/
    PRD.md
    ARCHITECTURE.md
    API.md
    AGENTS.md
    WORKFLOWS.md
    MOCK-DATA.md
    GUARDRAILS.md
    APPROVAL-FLOW.md
    MCP-INTEGRATION.md
    DEVELOPMENT-ROADMAP.md
```

---

# 12. Non-Functional Requirements

Prompt streaming, JWT on protected routes, ownership checks, controlled errors, MCP error handling, no production durability.

---

# 13. Observability

Agent Monitor records execution ID, conversation, agent, timing, status, handoffs, tools (redacted args), guardrails, approvals, errors.

---

# 14. Error Handling

Invalid login, missing API key, OpenAI failure, routing failure, tool failure, guardrail tripwire, unauthorized access, approval rejection, duplicate approval, MCP failure, SSE disconnect.

---

# 15. Testing

Unit: auth, refund calc, eligibility, approval transitions.  
Integration / E2E scenarios: own order, unauthorized order, refund approve/reject, email approval, guardrail, streaming, MCP.

---

# 16. Development Roadmap

See [DEVELOPMENT-ROADMAP.md](./DEVELOPMENT-ROADMAP.md). Phases 1–10 map 1:1 to lab modules 01–08 plus foundation and polish.

---

# 17. Acceptance Criteria

Customer and admin login · five agents · handoffs · as-tool · mock tools · structured output · session memory · guardrails · streaming · run context · refund + email approval · no duplicate financial ops · hosted + streamable MCP · execution logs · no database · all eight SDK modules demonstrated.

---

# 18. Future Enhancements (not in MVP)

JSON persistence, RAG, extra MCP servers, voice, WhatsApp, evaluation, multi-tenant SaaS, production DB/email/payments.

---

# 19. Final Product Definition

AgentDesk AI is a database-free, full-stack, multi-agent support and operations platform. Specialized agents collaborate, call business tools, stream to React, and pause for humans on refunds and email — demonstrating OpenAI Agents SDK modules 01 through 08.

**End of Document — AgentDesk AI PRD v2.0**
