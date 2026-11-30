# Getting started

**Goal:** see a real agent reply in your terminal in about five minutes.

## 1. Prerequisites

- **Node 18+**
- An **OpenAI API key** (billing enabled on your account)

## 2. Setup (once)

From the repo root:

```bash
npm install
cp .env.example .env
```

Edit `.env` and set:

```text
OPENAI_API_KEY=sk-...
```

Every script loads this file via `#lib/bootstrap.js` — you do not pass the key on the command line.

## 3. First run

Read [modules/01-fundamentals/README.md](../modules/01-fundamentals/README.md) (30 seconds), then:

```bash
npm run module:01
```

**You should see:** a greeting from the model in the terminal. That is the whole loop every later module still uses: **agent → run → output**.

**Try this:** open `modules/01-fundamentals/hello-agent.js` and change `location` to `'india'`, run again — dynamic `instructions` in action.

## 4. Keep going

Follow **[learning-path.md](learning-path.md)** steps **01 → 08**. Do not skip order unless you already know the topic (see skip table at the bottom of the path doc).

| After module | Quick win |
|--------------|-----------|
| 02 | Weather JSON, not just chat text |
| 03b | Handoff + `history` in the console |
| 05a | Tripwire on non-math input |
| 07 | Type `y` or `n` before email sends |

## 5. Module 04 only — extra env step

```bash
npm run module:04b
# copy the printed conversation id into .env:
# OPENAI_CONVERSATION_ID=conv_...
npm run module:04c
```

## Stuck?

| Problem | Fix |
|---------|-----|
| `OPENAI_API_KEY` / auth errors | Key in `.env` at **repo root**, not in `modules/` |
| Module imports fail | Run `npm install` from repo root |
| Term unclear | [Concepts](concepts.md) — search for the symbol name |

**Full command list:** [examples.md](examples.md) · **Folders:** [structure.md](structure.md)