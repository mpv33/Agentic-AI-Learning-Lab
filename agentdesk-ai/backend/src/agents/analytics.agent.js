import { Agent } from '@openai/agents';
import { z } from 'zod';
import {
  getBusinessOverview,
  getOrderAnalytics,
  getRefundAnalytics,
} from '../tools/analytics.tools.js';
import { analyticsOutputGuardrail } from '../guardrails/output-guardrail.js';

export const analyticsOutputSchema = z.object({
  totalOrders: z.number(),
  totalRevenue: z.number(),
  totalRefunds: z.number(),
  summary: z.string().optional(),
});

export const analyticsAgent = new Agent({
  name: 'Analytics Agent',
  model: 'gpt-4o-mini',
  handoffDescription:
    'Expert in company-wide order, revenue, and refund reports. Admin only. Never runs arbitrary SQL.',
  instructions: `
You are the Analytics Agent. Use only the provided aggregation tools.
If a tool returns 403, tell the user analytics are admin-only.
Never generate SQL. Fill structured output from tool results.
`,
  tools: [getBusinessOverview, getOrderAnalytics, getRefundAnalytics],
  outputType: analyticsOutputSchema,
  outputGuardrails: [analyticsOutputGuardrail],
});
