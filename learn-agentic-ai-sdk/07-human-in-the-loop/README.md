# Module 07 — Human in the loop

| | |
|---|---|
| **Step 7 of 8** | [06](../06-streaming-context/) → [08](../08-mcp/) |

## What this module is

Before the agent **sends an email**, the script **stops and asks you y/n** in the terminal. You decide if the tool runs.

## What you’ll learn

- Mark a tool with **`needsApproval: true`**  
- When paused, read **`interruptions`** and **approve** or **reject**  
- Call **`run` again** with updated state until nothing is waiting

## After you finish, you can

- Gate dangerous actions (email, payments, deletes) behind a human click  
- Wire real email with **`AUTOSEND_API_KEY`** in `.env` (optional)

## What the code does (`approval-loop.js`)

- **Weather tool:** same wttr.in lookup as module 02.  
- **Email tool:** needs your approval; can POST to Autosend if you set an API key.  
- **Loop:** while something waits for approval, terminal shows agent name, tool name, and arguments — you type **y** or **n**.  
- **Default request:** weather in Bangalore + email it to `piyushgarg.dev@gmail.com`.

## Run

```bash
npm run module:07
```

Answer **y** or **n** when prompted.

**Words to know:** `needsApproval`, `interruptions`, `approve`, `reject`

**In the product:** AgentDesk Approval Center resumes interrupted refund/email runs. Overview: [learn-agentic-ai-sdk README](../README.md).