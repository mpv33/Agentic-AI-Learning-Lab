# MCP in this lab

**Module 08** connects your agent to the outside world via **MCP (Model Context Protocol)**. Here both demos ask documentation questions through [GitMCP](https://gitmcp.io) (`openai/codex`).

## Which file should I run?

| Goal | Command | Style |
|------|---------|--------|
| Fastest experiment | `npm run module:08a` | **Hosted** — one `hostedMcpTool(...)` on the agent |
| You manage connect/close | `npm run module:08b` | **Streamable** — `MCPServerStreamableHttp` in your process |

Read [modules/08-mcp/README.md](../modules/08-mcp/README.md) for outcomes.

---

## 1. Hosted MCP tool

**File:** `modules/08-mcp/hosted-mcp.js`

Register a tool with **`hostedMcpTool({ serverLabel, serverUrl })`**. Good for “try MCP on a public URL” without lifecycle code in your app.

```js
tools: [
  hostedMcpTool({
    serverLabel: 'gitmcp',
    serverUrl: 'https://gitmcp.io/openai/codex',
  }),
],
```

**When to use:** spikes, demos, single public MCP endpoint.

---

## 2. Streamable HTTP MCP

**File:** `modules/08-mcp/streamable-mcp.js`

Create **`MCPServerStreamableHttp`**, **`connect()`**, pass **`mcpServers`** on the Agent, **`close()`** when done.

**When to use:** explicit connection lifecycle, multiple servers, production-shaped clients.

---

## Mental model (not wire spec)

**Hosted (simplified):**

```text
You → run() → model → hosted MCP tool → answer
```

**Streamable (simplified):**

```text
You → run() → model → your process talks to MCP server → back to model → answer
```

Details vary by SDK version — check [official docs](https://openai.github.io/openai-agents-js).

---

## Try this

Default question in both scripts: *“What is this repo about?”* — force the model to use MCP docs, not guess from training.

```bash
npm run module:08a
npm run module:08b
```

**Needs:** `OPENAI_API_KEY`, outbound HTTPS to `gitmcp.io`.

---

## Troubleshooting

| Symptom | Check |
|---------|--------|
| Timeout | VPN/firewall, is `gitmcp.io` up? |
| No tool use | Instructions should require MCP; ask doc-specific questions |
| Auth error | API key, billing, model access |

**Related:** [Concepts → MCP](concepts.md#mcp--module-08) · [Learning path step 08](learning-path.md#08--mcp-capstone)