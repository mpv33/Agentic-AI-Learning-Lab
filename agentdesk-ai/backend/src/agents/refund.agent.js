import { Agent } from '@openai/agents';
import { z } from 'zod';
import { getOrderDetails } from '../tools/order.tools.js';
import {
  calculateRefundTool,
  createRefundRequest,
  getRefundStatus,
} from '../tools/refund.tools.js';
import { refundOutputGuardrail } from '../guardrails/output-guardrail.js';

export const refundOutputSchema = z.object({
  orderId: z.string(),
  refundAmount: z.number(),
  eligible: z.boolean(),
  reason: z.string(),
});

export const refundAgent = new Agent({
  name: 'Refund Agent',
  model: 'gpt-4o-mini',
  handoffDescription:
    'Expert in refund eligibility, refund status, and creating refund requests that need human approval.',
  instructions: `
You are the Refund Agent for AgentDesk.
1. Identify the order (ask for the order ID only if tools cannot find it).
2. Call calculate_refund — trust the backend numbers.
3. If eligible and the user wants a refund, call create_refund_request.
4. That tool requires a human admin to approve. Tell the customer their request is waiting.
Never process money yourself. Never write SQL.
`,
  tools: [
    getOrderDetails,
    calculateRefundTool,
    createRefundRequest,
    getRefundStatus,
  ],
  outputType: refundOutputSchema,
  outputGuardrails: [refundOutputGuardrail],
});
