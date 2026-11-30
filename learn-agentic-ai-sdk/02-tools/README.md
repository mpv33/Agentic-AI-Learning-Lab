# Module 02 — Tools & structured output

| | |
|---|---|
| **Step 2 of 8** | [01](../01-fundamentals/) → [03](../03-multi-agent/) |

## What this module is

The agent can **run your JavaScript** (for example fetch weather) and answer in a **fixed JSON shape** (city, temperature, etc.), not only free text.

## What you’ll learn

- A **tool** is a function the model can call (with typed inputs via **Zod**)
- **`execute`** is where your real code runs (here: HTTP request to wttr.in)
- **`outputType`** tells the agent how the final answer must look

## After you finish, you can

- Give an agent a tool it can call when needed
- Trust that arguments are validated before your code runs
- Read structured fields like `degree_c` instead of parsing a paragraph

## What the code does (`weather-structured-output.js`)

- **`get_weather` tool:** downloads weather text from `https://wttr.in/{city}`  
- **`send_email` tool:** listed on the agent but **does nothing yet** (empty function) — shows you can register more than one tool  
- **Final shape:** must include `city`, `degree_c`, and optionally `condition`  
- **Sample question:** “What is the weather of Delhi?”  
- **You see:** temperature printed from `result.finalOutput.degree_c`

## Run

```bash
npm run module:02
```

**Words to know:** `tool`, `outputType`, `execute`, Zod

**In the product:** AgentDesk order/refund/analytics tools use the same Zod + `execute` pattern. Overview: [learn-agentic-ai-sdk README](../README.md).