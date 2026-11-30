# Module 01 — Fundamentals

| | |
|---|---|
| **Step 1 of 8** | Next → [02-tools](../02-tools/) |
| **You need** | `OPENAI_API_KEY` in `.env` |

## What this module is

Your first chatbot in a few lines: you create an agent, send a message, and print the reply.

## What you’ll learn

- How to create an **Agent** (name, rules, which model to use)
- Rules can be a **fixed text** or a **function** that picks different rules at runtime
- **`run(agent, message)`** starts the agent; **`finalOutput`** is the text answer

## After you finish, you can

- Run a tiny agent on your laptop
- Change how the agent behaves by editing instructions (no extra tools yet)
- See the answer object the SDK returns

## What the code does (`hello-agent.js`)

- **Agent name:** Hello Agent  
- **Model:** `gpt-4o-mini` (small, fast model)  
- **Special trick:** variable `location` is `'us'` by default. If you set it to `'india'`, the agent uses a Namaste + hello-world style prompt; otherwise it just chats casually.  
- **Message sent:** “Hey There, My name is Piyush Garg”  
- **You see:** the reply printed in the terminal (`finalOutput`)  
- **Setup:** `import '#load-env'` loads your API key from `.env`

**Try it:** change `location` to `'india'`, run again, and compare replies.

## Run

```bash
npm run module:01
```

**Words to know:** `Agent`, `run`, `finalOutput`

**In the product:** AgentDesk’s Reception Agent is this same `run()` loop. Overview: [learn-agentic-ai-sdk README](../README.md).