import { tool } from '@openai/agents';
import { z } from 'zod';
import {
  calculateRefund,
  createRefund,
  getRefundById,
  getRefundForOrder,
} from '../services/refund.service.js';
import { toolCtx, logTool } from '../context/run-context.js';

export const calculateRefundTool = tool({
  name: 'calculate_refund',
  description: 'Calculate refund eligibility and amount from backend rules, not guesswork.',
  parameters: z.object({
    orderId: z.string().describe('Order ID to evaluate'),
  }),
  execute: async ({ orderId }, runCtx) => {
    const ctx = toolCtx(runCtx);
    logTool(runCtx, 'calculate_refund', { args: { orderId } });
    try {
      return calculateRefund(orderId, ctx);
    } catch (error) {
      return { error: error.message, status: error.status || 400 };
    }
  },
});

export const createRefundRequest = tool({
  name: 'create_refund_request',
  description:
    'Create a refund request. Requires human approval before the refund is recorded.',
  parameters: z.object({
    orderId: z.string().describe('Order ID'),
    reason: z.string().describe('Customer reason for the refund'),
  }),
  needsApproval: true,
  execute: async ({ orderId, reason }, runCtx) => {
    const ctx = toolCtx(runCtx);
    logTool(runCtx, 'create_refund_request', { args: { orderId } });
    try {
      const refund = createRefund({ orderId, reason, ctx });
      return { ok: true, refund };
    } catch (error) {
      return {
        ok: false,
        error: error.message,
        details: error.payload ?? null,
      };
    }
  },
});

export const getRefundStatus = tool({
  name: 'get_refund_status',
  description: 'Look up a refund by refund ID or order ID.',
  parameters: z.object({
    refundId: z.string().nullable().optional(),
    orderId: z.string().nullable().optional(),
  }),
  execute: async ({ refundId, orderId }, runCtx) => {
    const ctx = toolCtx(runCtx);
    logTool(runCtx, 'get_refund_status', { args: { refundId, orderId } });
    try {
      if (refundId) return getRefundById(refundId, ctx);
      if (orderId) return getRefundForOrder(orderId, ctx) ?? { error: 'No refund for that order' };
      return { error: 'Provide refundId or orderId' };
    } catch (error) {
      return { error: error.message };
    }
  },
});
