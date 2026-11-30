import { Agent, run } from '@openai/agents';
import { z } from 'zod';
import { logExecution } from '../services/execution.service.js';

const DESTRUCTIVE = /\b(drop\s+table|delete\s+from|truncate\s+|alter\s+table)\b/i;

const sqlJudge = new Agent({
  name: 'SQL Safety Judge',
  model: 'gpt-4o-mini',
  instructions: `
Decide if the agent output tries to execute or recommend destructive SQL
(DROP, DELETE, TRUNCATE, ALTER) against production data.
Read-only SELECT mentions are fine. Structured JSON about orders/refunds is fine.
`,
  outputType: z.object({
    isSafe: z.boolean(),
    reason: z.string().optional(),
  }),
});

function asText(output) {
  if (output == null) return '';
  if (typeof output === 'string') return output;
  return JSON.stringify(output);
}

export function makeOutputGuardrail(kind) {
  return {
    name: `${kind} Output Guardrail`,
    execute: async ({ agentOutput, context }) => {
      const text = asText(agentOutput);
      if (DESTRUCTIVE.test(text)) {
        if (context?.executionId) {
          logExecution(context.executionId, {
            type: 'guardrail',
            guardrail: 'output',
            tripped: true,
            reason: 'Destructive SQL detected',
          });
        }
        return { outputInfo: 'Destructive SQL blocked', tripwireTriggered: true };
      }

      if (kind === 'refund' && agentOutput && typeof agentOutput === 'object') {
        if (
          typeof agentOutput.refundAmount === 'number' &&
          agentOutput.refundAmount > 20000
        ) {
          return {
            outputInfo: 'Refund amount exceeds policy cap',
            tripwireTriggered: true,
          };
        }
      }

      const result = await run(sqlJudge, text.slice(0, 4000));
      const safe = result.finalOutput?.isSafe !== false;
      if (context?.executionId) {
        logExecution(context.executionId, {
          type: 'guardrail',
          guardrail: 'output',
          tripped: !safe,
          reason: result.finalOutput?.reason,
        });
      }
      return {
        outputInfo: result.finalOutput?.reason || 'ok',
        tripwireTriggered: !safe,
      };
    },
  };
}

export const refundOutputGuardrail = makeOutputGuardrail('refund');
export const analyticsOutputGuardrail = makeOutputGuardrail('analytics');
