# Module 04 — Memory & conversations

| | |
|---|---|
| **Step 4 of 8** | [03](../03-multi-agent/) → [05](../05-guardrails/) |

## What this module is

The agent **remembers earlier messages**. Two ways: keep history in your script, or let OpenAI store the thread with a **conversation id**.

## What you’ll learn

- Pass previous messages back in on the next turn (`history` array)  
- Create a conversation id with the OpenAI API and save it in `.env`  
- Continue that same thread later with `conversationId`

## After you finish, you can

- Chat for 2+ turns in one file (e.g. SQL assistant)  
- Create and reuse a conversation id across runs  
- Run a SQL helper that “knows” your tables (schema is in the instructions)

## What the code does

### `local-history.js` — `npm run module:04a`

- SQL helper with fake **`execute_sql`** (only logs the query, no real database).  
- **Turn 1:** you introduce your name.  
- **Turn 2:** “Get me all the users with my name” — it should use turn 1.  
- History is stored in a variable and updated after each `run`.

### `create-conversation.js` — `npm run module:04b`

- Calls OpenAI to **create an empty conversation**.  
- **You see:** an id like `conv_...` and a line to paste into `.env`.

### `server-conversation.js` — `npm run module:04c`

- Reads **`OPENAI_CONVERSATION_ID`** from `.env` (warns if missing).  
- Same SQL agent; message is stored on OpenAI’s side.  
- **Sample message:** “write a query to get all users with my name”.

## Run

| What | Command |
|------|---------|
| Memory in one script | `npm run module:04a` |
| Get conversation id | `npm run module:04b` |
| Chat with saved id | `npm run module:04c` |

**Order for 04b → 04c:** run 04b, copy id into `.env`, then run 04c.

**Words to know:** `history`, `conversationId`

**In the product:** AgentDesk chat threads store `agentHistory` in memory (optional OpenAI conversation id). Overview: [learn-agentic-ai-sdk README](../README.md).