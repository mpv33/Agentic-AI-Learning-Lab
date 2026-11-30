# Module 08 — MCP

| | |
|---|---|
| **Step 8 of 8** | [07](../07-human-in-the-loop/) · Overview → [README](../README.md) |

## What this module is

**MCP** lets the agent use tools from an **external server** (here: live documentation for the `openai/codex` repo via GitMCP).

## What you’ll learn

- **Hosted MCP** — one line to add a remote docs tool  
- **Streamable MCP** — your script connects, runs, then disconnects  
- When to use each style (quick demo vs you manage the connection)

## After you finish, you can

- Ask questions that need **up-to-date docs**, not only model memory  
- Run both integration styles side by side

## What the code does

### `hosted-mcp.js` — `npm run module:08a`

- Agent must use MCP tools to answer.  
- Tool points at **`https://gitmcp.io/openai/codex`**.  
- **Question:** “What is this repo about?”  
- **You see:** final text answer.

### `streamable-mcp.js` — `npm run module:08b`

- Same docs server, but you **`connect()`** before `run` and **`close()`** after.  
- Same default question as 08a.

**You need:** internet access to `gitmcp.io` and a valid API key.

## Run

| What | Command |
|------|---------|
| Hosted (simpler) | `npm run module:08a` |
| Streamable (you manage connect) | `npm run module:08b` |

**Words to know:** `hostedMcpTool`, `MCPServerStreamableHttp`, MCP

**In the product:** AgentDesk Integrations page — hosted GitMCP plus streamable connect/disconnect. Overview: [learn-agentic-ai-sdk README](../README.md).