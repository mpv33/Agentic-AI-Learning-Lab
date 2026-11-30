# Examples catalog

Every runnable lesson lives under `modules/`. Read the folder **README** first (What · Learn · Outcomes · Run).

| Step | Module | File | Command | What you’ll see |
|------|--------|------|---------|-----------------|
| 01 | fundamentals | `hello-agent.js` | `npm run module:01` | Greeting; dynamic instructions if you change `location` |
| 02 | tools | `weather-structured-output.js` | `npm run module:02` | Tool call + JSON weather fields |
| 03a | multi-agent | `agent-as-tool.js` | `npm run module:03a` | Parent calls refund expert as one tool |
| 03b | multi-agent | `handoffs.js` | `npm run module:03b` | Reception routes to sales or refund |
| 04a | memory | `local-history.js` | `npm run module:04a` | Multi-turn SQL chat in one process |
| 04b | memory | `create-conversation.js` | `npm run module:04b` | Prints `conv_…` for `.env` |
| 04c | memory | `server-conversation.js` | `npm run module:04c` | Continues thread via `conversationId` |
| 05a | guardrails | `input-guardrail.js` | `npm run module:05a` | Math-only tutor; tripwire on off-topic |
| 05b | guardrails | `output-guardrail.js` | `npm run module:05b` | Blocks destructive SQL output |
| 06a | streaming | `streaming.js` | `npm run module:06a` | Tokens print as they arrive |
| 06b | streaming | `run-context.js` | `npm run module:06b` | Tool reads `ctx.context` (e.g. user id) |
| 07 | HITL | `approval-loop.js` | `npm run module:07` | y/n prompt before email tool |
| 08a | MCP | `hosted-mcp.js` | `npm run module:08a` | Hosted MCP answers from GitMCP docs |
| 08b | MCP | `streamable-mcp.js` | `npm run module:08b` | Streamable client connect → run → close |

**Index:** [modules/README.md](../modules/README.md) · **Order:** [learning-path.md](learning-path.md)