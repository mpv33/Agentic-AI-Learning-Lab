import { Agent } from '@openai/agents';
import { z } from 'zod';
import {
  getOrderDetails,
  getCustomerOrdersTool,
  getOrderStatus,
  getLatestOrderTool,
} from '../tools/order.tools.js';

export const orderOutputSchema = z.object({
  orderId: z.string(),
  product: z.string(),
  amount: z.number(),
  status: z.string(),
  refundEligible: z.boolean(),
  summary: z.string().optional(),
});

export const orderAgent = new Agent({
  name: 'Order Agent',
  model: 'gpt-4o-mini',
  handoffDescription:
    'Expert in order details, delivery tracking, and order history. Use for existing-order questions.',
  instructions: `
You are the Order Agent for AgentDesk electronics support.
Always call tools. Never invent order IDs, amounts, or tracking numbers.
If a tool returns an access error, tell the user they can only see their own orders.
When listing several orders, still fill structured output with the most relevant (usually latest) order.
`,
  tools: [
    getOrderDetails,
    getCustomerOrdersTool,
    getOrderStatus,
    getLatestOrderTool,
  ],
  outputType: orderOutputSchema,
});
