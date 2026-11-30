# MCP integration

Lab module **08**. Reception can call **external documentation tools** through the Model Context Protocol. Two connection styles are implemented so they can be compared side by side.

Default server: [GitMCP](https://gitmcp.io) for `openai/codex`  
`https://gitmcp.io/openai/codex`

## Patterns

### 1. Hosted MCP (always on)

Registered on every Reception Agent build:

```js
hostedMcpTool({
  serverLabel: process.env.MCP_SERVER_LABEL || 'gitmcp',
  serverUrl: process.env.MCP_SERVER_URL || 'https://gitmcp.io/openai/codex',
});
```

OpenAI hosts the MCP session. No connect/close in this process. Fastest way to ask repo questions from chat.

### 2. Streamable HTTP MCP (backend-managed)

`backend/src/mcp/manager.js` owns the lifecycle:

```js
const server = new MCPServerStreamableHttp({
  url: MCP_SERVER_URL,
  name: 'company-knowledge',
});
await server.connect();
// Agent({ mcpServers: getConnectedServers() })
await server.close();
```

Connect from **Integrations** (`POST /api/mcp/connect`). The next `buildReceptionAgent()` attaches `mcpServers` if connected. Disconnect closes the client.

## Configuration

`.env` (see `.env.example`):

```text
MCP_SERVER_URL=https://gitmcp.io/openai/codex
MCP_SERVER_LABEL=gitmcp
```

Needs outbound HTTPS. The OpenAI API key stays on the backend.

## API (admin)

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/mcp/status` | Hosted config + streamable connection |
| POST | `/api/mcp/connect` | Optional `{ "url" }` |
| POST | `/api/mcp/disconnect` | Close streamable client |
| GET | `/api/mcp/tools` | Tools from the connected server when listed |

`GET /api/health` includes `mcp` status for both styles.

## UI

**MCP** page (`/integrations`):

- Hosted: enabled, label, URL
- Streamable: connected / disconnected, Connect, Disconnect, errors
- Tool dump from `GET /api/mcp/tools`

## How chat uses it

Reception instructions: for docs / GitHub / “how is the repo structured”, use MCP tools. Sample admin prompt:

> Explain how our GitHub repository is structured.

Expect `mcp_list_tools` / hosted tool calls in Agent Monitor, then a summary grounded in retrieved docs.

## Errors

| Symptom | What to check |
|---------|----------------|
| Timeout | Firewall / `gitmcp.io` availability |
| Connect error on Integrations | URL, network; status.error is shown |
| Model ignores MCP | Ask something only the repo docs can answer |
| Auth on the LLM side | `OPENAI_API_KEY`, billing, model access |

MCP is **admin-trust**: only the configured URL is used. Customers can still hit hosted tools if Reception routes a docs question; business tools remain ownership-checked.

Related: [AGENTS.md](./AGENTS.md) · [WORKFLOWS.md](./WORKFLOWS.md) workflow E · [ARCHITECTURE.md](./ARCHITECTURE.md).
