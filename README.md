# Agentic AI Learning Lab

Hands-on learning path for the [OpenAI Agents SDK](https://github.com/openai/openai-agents-js) — eight Node.js modules from `run()` through tools, multi-agent patterns, memory, guardrails, streaming, human approval, and MCP.

[![Node.js](https://img.shields.io/badge/Node-%3E%3D18-339933?logo=node.js&logoColor=white)](package.json)
[![OpenAI Agents SDK](https://img.shields.io/badge/OpenAI-Agents%20SDK-412991)](https://github.com/openai/openai-agents-js)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](LICENSE)

SDK reference: [openai.github.io/openai-agents-js](https://openai.github.io/openai-agents-js)

## Quick start

```bash
npm install
cp .env.example .env    # OPENAI_API_KEY=...
npm run module:01
```

Node **18+**. Full sequence: [docs/learning-path.md](docs/learning-path.md). For module 04, run `module:04b`, add `OPENAI_CONVERSATION_ID` to `.env`, then `module:04c`.

## Modules

| # | Topic | Command | Details |
|---|--------|---------|---------|
| 01 | Fundamentals | `npm run module:01` | [README](modules/01-fundamentals/README.md) |
| 02 | Tools & structured output | `npm run module:02` | [README](modules/02-tools/README.md) |
| 03 | Multi-agent | `module:03a` · `module:03b` | [README](modules/03-multi-agent/README.md) |
| 04 | Memory & conversations | `module:04a`–`04c` | [README](modules/04-memory/README.md) |
| 05 | Guardrails | `module:05a` · `module:05b` | [README](modules/05-guardrails/README.md) |
| 06 | Streaming & context | `module:06a` · `module:06b` | [README](modules/06-streaming-context/README.md) |
| 07 | Human approval | `npm run module:07` | [README](modules/07-human-in-the-loop/README.md) |
| 08 | MCP | `module:08a` · `module:08b` | [README](modules/08-mcp/README.md) |

Run in order **01 → 08**. Script catalog: [docs/examples.md](docs/examples.md). Index: [modules/README.md](modules/README.md).

## Repository layout

```
modules/      Lessons (01–08) and per-module READMEs
load-env.js   Loads repo-root .env (`import '#load-env'` in each script)
docs/         Learning path, concepts, portfolio guide
```

## Environment

| Variable | Required | Notes |
|----------|----------|--------|
| `OPENAI_API_KEY` | Yes | All modules |
| `OPENAI_CONVERSATION_ID` | For 04c | From `npm run module:04b` |
| `AUTOSEND_API_KEY` | No | Real email send in module 07 |

**Stack:** ESM · `@openai/agents` · `zod` · `dotenv` · `axios` · `openai`

## Documentation

| Guide | Use when |
|-------|----------|
| [Getting started](docs/getting-started.md) | First run |
| [Learning path](docs/learning-path.md) | Step-by-step course |
| [Concepts](docs/concepts.md) | SDK term lookup |
| [Portfolio](docs/portfolio.md) | Resume / demo script |

Educational project; not affiliated with OpenAI. Not production-hardened — complement with [official SDK documentation](https://openai.github.io/openai-agents-js).

---

[ISC](LICENSE)