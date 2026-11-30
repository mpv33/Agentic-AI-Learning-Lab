# Agentic AI Learning Lab

This repo has **two modules**: learning first, then the project.

1. **Learning** (`learn-openai-agents-sdk`) — eight terminal labs for the [OpenAI Agents SDK](https://openai.github.io/openai-agents-js/)
2. **Project** (`agentdesk-ai`) — AgentDesk, a support-desk app that uses those patterns

Educational. No database. Demo logins. Not affiliated with OpenAI.

| | Learning | Project |
|---|----------|---------|
| Folder | [`learn-openai-agents-sdk/`](./learn-openai-agents-sdk/) | [`agentdesk-ai/`](./agentdesk-ai/) |
| What | Small Node scripts, one idea each | React UI + Express API + agents |
| You do | Run commands in the terminal | Click through the support desk |
| Guide | [Learning README](./learn-openai-agents-sdk/README.md) | [Project README](./agentdesk-ai/README.md) |

Each folder has its own `package.json` and `.env`. Nothing is configured at the repo root.

Finish labs **01 → 08**, start AgentDesk, then open [localhost:5173/lab](http://localhost:5173/lab) and match each screen to the lab you ran.

## What you need

- Node.js **18+**
- An [OpenAI API key](https://platform.openai.com/api-keys)

```bash
cp learn-openai-agents-sdk/.env.example learn-openai-agents-sdk/.env
cp agentdesk-ai/.env.example agentdesk-ai/.env
# put OPENAI_API_KEY in both files
```

---

## Module 1 — Learning

Numbered folders. Each has a short README and one or two scripts. Run them in order.

```bash
cd learn-openai-agents-sdk
npm install
npm run module:01
```

Then `module:02`, `module:03a`, `module:03b`, … through `module:08b`.

| Lab | Folder | In one sentence |
|-----|--------|-----------------|
| **01** | [01-fundamentals](./learn-openai-agents-sdk/01-fundamentals/) | Create an agent, send a message, print the reply |
| **02** | [02-tools](./learn-openai-agents-sdk/02-tools/) | Let the agent call your JavaScript (weather + JSON) |
| **03** | [03-multi-agent](./learn-openai-agents-sdk/03-multi-agent/) | One agent calls another, or transfers the whole chat |
| **04** | [04-memory](./learn-openai-agents-sdk/04-memory/) | Remember earlier turns (local history or an OpenAI conversation id) |
| **05** | [05-guardrails](./learn-openai-agents-sdk/05-guardrails/) | Block off-topic questions and unsafe answers |
| **06** | [06-streaming-context](./learn-openai-agents-sdk/06-streaming-context/) | Stream tokens as they arrive; tools read trusted user context |
| **07** | [07-human-in-the-loop](./learn-openai-agents-sdk/07-human-in-the-loop/) | Pause a tool until a human says yes or no |
| **08** | [08-mcp](./learn-openai-agents-sdk/08-mcp/) | Connect an MCP server (GitMCP) |

Every command: [learn-openai-agents-sdk/README.md](./learn-openai-agents-sdk/README.md).

---

## Module 2 — Project

Customers ask about orders and refunds. Admins approve money and email.

```
You (browser)  →  Express API  →  Reception agent
                                      │
                         hands off →  Order / Refund / Analytics
                    or asks as a tool → refund expert / email specialist

Refunds and outbound email wait in the Approval Center.
```

```bash
cd agentdesk-ai
npm install && npm run install:all
npm run dev
```

| | URL |
|---|-----|
| App | [localhost:5173](http://localhost:5173) |
| Lab map | [localhost:5173/lab](http://localhost:5173/lab) |
| API | [localhost:5000/api/health](http://localhost:5000/api/health) |

### Demo logins

| Role | Email | Password |
|------|-------|----------|
| Customer | `customer@agentdesk.dev` | `Customer@123` |
| Admin | `admin@agentdesk.dev` | `Admin@123` |

Customer **John** (`CUST001`) has order **ORD101** — a MacBook Pro, `$1999`, delivered, refund-eligible.

### Try this

1. Log in as **customer** → Chat: *Show me my latest order*
2. Chat: *I received a damaged MacBook. I want a refund.*
3. Log in as **admin** → Approval Center → approve or reject
4. Admin chat: *Generate a report of total orders and refunds*
5. Open `/lab` and click each concept — it fills a prompt and takes you to the right page

**Pages:** Chat · Orders · Refunds · Approvals · Agent Monitor · Analytics · Integrations · SDK Lab

Data lives in memory. Restarting the API clears chats and pending approvals.

Stack and extra docs: [agentdesk-ai/README.md](./agentdesk-ai/README.md).

---

## How they connect

| Lab | You learned | In the project |
|-----|-------------|----------------|
| **01** | Agent + `run()` | Every chat message hits Reception first |
| **02** | Tools + structured JSON | Order, refund, and KPI cards |
| **03** | Handoff vs agent-as-tool | Reception routes to specialists |
| **04** | Conversation history | Chat threads in the sidebar |
| **05** | Input / output guards | Off-topic and unsafe refunds are blocked |
| **06** | Streaming + run context | Live tokens; tools use your login (name, role, customer id) |
| **07** | Human approval | Approval Center for refunds and email |
| **08** | MCP | Integrations page → GitMCP |

```
.
├── README.md
├── LICENSE
├── learn-openai-agents-sdk/          Learning
│   ├── 01-fundamentals/ … 08-mcp/
└── agentdesk-ai/                  Project
    ├── frontend/                  React + Vite (port 5173)
    ├── backend/                   Express + agents (port 5000)
    └── docs/                      Architecture, API, workflows
```

## License

[ISC](LICENSE)
