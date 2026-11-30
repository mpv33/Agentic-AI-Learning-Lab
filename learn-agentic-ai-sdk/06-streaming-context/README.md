# Module 06 — Streaming & run context

| | |
|---|---|
| **Step 6 of 8** | [05](../05-guardrails/) → [07](../07-human-in-the-loop/) |

## What this module is

See the answer **word by word** (like ChatGPT typing), and pass **extra data** (user id, DB fetcher) into tools **without** putting secrets in the prompt.

## What you’ll learn

- Turn on **streaming** so text arrives in chunks  
- Pass a **`context`** object into `run(...)`  
- Tools can read that context (e.g. load user info from your app)

## After you finish, you can

- Stream a story to the console (building block for a web UI)  
- Give tools access to session data in a controlled way

## What the code does

### `streaming.js` — `npm run module:06a`

- **Storyteller** agent writes a story on a topic you choose.  
- **Streaming on:** each piece of text is logged as it arrives, then the full answer at the end.  
- **Default topic:** 300-word story about MacBook.

### `run-context.js` — `npm run module:06b`

- Support agent with **`get_user_info`** tool.  
- The tool calls **`fetchUserInfoFromDb`** from the context you pass in (fake: “UserId=2, UserName=Jhon”).  
- **Question:** “Hey, what is my name?”  
- Shows: tools can use your app’s data via `context`, not only what the user typed.

## Run

| What | Command |
|------|---------|
| Stream text | `npm run module:06a` |
| Pass context to tools | `npm run module:06b` |

**Words to know:** `stream`, `toTextStream`, `context`

**In the product:** AgentDesk SSE chat + JWT run context (`userId`, `role`, `customerId`). Overview: [learn-agentic-ai-sdk README](../README.md).