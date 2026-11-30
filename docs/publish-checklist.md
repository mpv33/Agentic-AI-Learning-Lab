# Checklist: publish the project on GitHub

Use this when sharing **Agentic AI Learning Lab** publicly so others can clone the project and follow [learning-path.md](learning-path.md).

## Repository settings

- [ ] Create a new GitHub repository (public)
- [ ] **Description:** `Agentic AI Learning Lab — hands-on OpenAI Agents SDK project (8 modules, fundamentals to MCP)`
- [ ] **Topics:** `openai`, `agents`, `agentic-ai`, `openai-agents-sdk`, `nodejs`, `zod`, `mcp`, `tutorial`, `learning`
- [ ] **Website:** link to your deployed docs or leave blank
- [ ] Disable Wikis if unused; enable Issues if you want feedback

## Before first push

- [ ] Confirm `.env` is **not** tracked (`git status` should not list `.env`)
- [ ] Confirm `OPENAI_API_KEY` never appears in commit history
- [ ] Run `npm install` and `npm run module:01` locally once
- [ ] Update `package.json` → `"repository"` with your GitHub URL (optional but recommended)

## README for visitors

The root [README.md](../README.md) is the landing page. Pin these in your repo **About** or first issue:

1. [learning-path.md](learning-path.md) — ordered steps
2. [modules/README.md](../modules/README.md) — module index

## Suggested GitHub About text

> Agentic AI Learning Lab — a structured project to learn the OpenAI Agents SDK step by step (8 modules: fundamentals through MCP).

## After publish

- [ ] Add repo link to LinkedIn / portfolio
- [ ] Star [OpenAI Agents SDK](https://github.com/openai/openai-agents-js) and link to official docs in README (already linked)
- [ ] Respond to Issues with “see module XX README” when questions are module-specific

You are welcome to fork and customize module prompts; attribution via LICENSE is appreciated.