# Agentic AI Learning Lab

**Personal learning repo** for the [OpenAI Agents SDK](https://github.com/openai/openai-agents-js) (`@openai/agents`): eight runnable modules from first `run()` through tools, multi-agent routing, memory, guardrails, streaming, human approval, and MCP.

Official SDK: [openai.github.io/openai-agents-js](https://openai.github.io/openai-agents-js/)

[![Node.js](https://img.shields.io/badge/Node-%3E%3D18-339933?logo=node.js&logoColor=white)](package.json)
[![OpenAI Agents SDK](https://img.shields.io/badge/OpenAI-Agents%20SDK-412991)](https://github.com/openai/openai-agents-js)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](LICENSE)

[Docs hub](docs/README.md) · [Learning path](docs/learning-path.md) · [Getting started](docs/getting-started.md) · [Portfolio](docs/portfolio.md)

---

## About this project

One codebase, one order: install deps, set `.env`, run **module 01 → 08**. Each step is a small script plus a plain-language README—not a pile of unrelated snippets. There is no separate app binary; **the deliverable is running the lab** (`npm run module:…`).

**Goals**

1. Teach SDK ideas in the order they depend on each other.  
2. Give runnable proof for each pattern (tools, handoffs, guardrails, MCP, etc.).  
3. Stay close to real agent design (routing, memory, safety, approval) without claiming production readiness.

**What’s in the repo**

| Part | Role |
|------|------|
| `modules/01`–`08` | Lessons and scripts |
| `lib/` | Loads `.env` from repo root (`#lib/bootstrap.js`) |
| `data/` | Demo side effects (e.g. refund log) |
| `docs/` | Learning path, concepts, portfolio notes |

**How to work through it**

1. [docs/learning-path.md](docs/learning-path.md) — step-by-step order  
2. [modules/README.md](modules/README.md) — index  
3. Each `modules/XX-…/README.md` — read, then run that module’s npm script  

**What this is not**

- Not a hosted product or SaaS  
- Not a replacement for [official SDK docs](https://openai.github.io/openai-agents-js)  
- Not production-hardened (auth, billing limits, observability are out of scope)

**Status:** v1.0 · JavaScript (ESM) · Node **18+**

Use this repo on a resume / LinkedIn as hands-on SDK work — see [docs/portfolio.md](docs/portfolio.md).

---

## Who should read what

| You are… | Start here |
|----------|------------|
| Learning | [docs/learning-path.md](docs/learning-path.md) → modules `01` → `08` |
| Reviewing (resume / interview) | Table below + `npm run module:03b`, `module:05a`, `module:07` (~5 min) |
| Forking | [modules/README.md](modules/README.md) and each module README |

| Skill | Module | README |
|-------|--------|--------|
| Agent loop & prompts | 01 | [01-fundamentals](modules/01-fundamentals/README.md) |
| Tools + Zod + structured output | 02 | [02-tools](modules/02-tools/README.md) |
| Multi-agent (tool vs handoff) | 03 | [03-multi-agent](modules/03-multi-agent/README.md) |
| Memory & conversations | 04 | [04-memory](modules/04-memory/README.md) |
| Guardrails | 05 | [05-guardrails](modules/05-guardrails/README.md) |
| Streaming & run context | 06 | [06-streaming-context](modules/06-streaming-context/README.md) |
| Human approval | 07 | [07-human-in-the-loop](modules/07-human-in-the-loop/README.md) |
| MCP | 08 | [08-mcp](modules/08-mcp/README.md) |

**GitHub About (optional):**  
> Hands-on learning project for the OpenAI Agents SDK — 8 modules from fundamentals to MCP (Node.js, Zod, multi-agent, guardrails, HITL).

**Topics:** `openai-agents-sdk`, `agentic-ai`, `openai`, `agents`, `mcp`, `zod`, `nodejs`, `tutorial`

---

## Quick start

```bash
npm install
cp .env.example .env   # set OPENAI_API_KEY=
npm run module:01
```

Read [modules/01-fundamentals/README.md](modules/01-fundamentals/README.md), then follow [docs/learning-path.md](docs/learning-path.md). `npm run dev` watches module 01.

**Module 04 extra step:** run `module:04b`, set `OPENAI_CONVERSATION_ID` in `.env`, then `module:04c`.

---

## Commands (01 → 08)

| # | Topic | Command |
|---|--------|---------|
| 01 | Fundamentals | `npm run module:01` |
| 02 | Tools & structured output | `npm run module:02` |
| 03 | Agent-as-tool & handoffs | `npm run module:03a` · `module:03b` |
| 04 | Memory & conversations | `npm run module:04a` · `04b` · `04c` |
| 05 | Guardrails | `npm run module:05a` · `module:05b` |
| 06 | Streaming & context | `npm run module:06a` · `module:06b` |
| 07 | Human approval | `npm run module:07` |
| 08 | MCP | `npm run module:08a` · `module:08b` |

File names and “what the code does”: [docs/examples.md](docs/examples.md).

---

## Layout & environment

| Path | Purpose |
|------|---------|
| `modules/` | All lessons |
| `lib/bootstrap.js` | Load root `.env` |
| `lib/paths.js` | `dataFile()` for demo writes |
| `data/` | e.g. `refunds.txt` |
| `docs/` | Guides |

| Variable | When |
|----------|------|
| `OPENAI_API_KEY` | Required |
| `OPENAI_CONVERSATION_ID` | After `module:04b`, for `04c` |
| `AUTOSEND_API_KEY` | Optional real email in module 07 |

Stack: Node ESM · `@openai/agents` · `zod` · `dotenv` · `axios` · `openai`

---

[ISC](LICENSE) · Educational · Not affiliated with OpenAI# Agentic-AI-Learning-Lab
