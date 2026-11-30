import { tool } from '@openai/agents';
import { z } from 'zod';
import {
  overview,
  orderAnalytics,
  refundAnalytics,
} from '../services/analytics.service.js';
import { toolCtx, logTool } from '../context/run-context.js';

function requireAdmin(ctx) {
  if (ctx.role !== 'admin') {
    return {
      error: 'Analytics tools are restricted to administrators',
      status: 403,
    };
  }
  return null;
}

export const getBusinessOverview = tool({
  name: 'get_business_overview',
  description: 'Admin-only KPI snapshot. Never invent numbers.',
  parameters: z.object({}),
  execute: async (_, runCtx) => {
    const ctx = toolCtx(runCtx);
    logTool(runCtx, 'get_business_overview');
    return requireAdmin(ctx) || overview();
  },
});

export const getOrderAnalytics = tool({
  name: 'get_order_analytics',
  description: 'Admin-only order breakdown by status and month.',
  parameters: z.object({}),
  execute: async (_, runCtx) => {
    const ctx = toolCtx(runCtx);
    logTool(runCtx, 'get_order_analytics');
    return requireAdmin(ctx) || orderAnalytics();
  },
});

export const getRefundAnalytics = tool({
  name: 'get_refund_analytics',
  description: 'Admin-only refund totals. Uses predefined aggregations, never SQL.',
  parameters: z.object({}),
  execute: async (_, runCtx) => {
    const ctx = toolCtx(runCtx);
    logTool(runCtx, 'get_refund_analytics');
    return requireAdmin(ctx) || refundAnalytics();
  },
});
