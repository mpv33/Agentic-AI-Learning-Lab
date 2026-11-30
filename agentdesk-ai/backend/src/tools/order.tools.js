import { tool } from '@openai/agents';
import { z } from 'zod';
import {
  getOrderById,
  getCustomerOrders,
  getLatestOrder,
} from '../services/order.service.js';
import { toolCtx, logTool } from '../context/run-context.js';

export const getOrderDetails = tool({
  name: 'get_order_details',
  description: 'Get a single order by ID. Ownership is enforced from run context.',
  parameters: z.object({
    orderId: z.string().describe('Order ID such as ORD101'),
  }),
  execute: async ({ orderId }, runCtx) => {
    const ctx = toolCtx(runCtx);
    logTool(runCtx, 'get_order_details', { args: { orderId } });
    try {
      return getOrderById(orderId, ctx);
    } catch (error) {
      return { error: error.message, status: error.status || 400 };
    }
  },
});

export const getCustomerOrdersTool = tool({
  name: 'get_customer_orders',
  description: 'List orders for the authenticated customer (or a customerId if admin).',
  parameters: z.object({
    customerId: z
      .string()
      .nullable()
      .optional()
      .describe('Admin-only override. Customers ignore this.'),
  }),
  execute: async ({ customerId }, runCtx) => {
    const ctx = toolCtx(runCtx);
    const id = ctx.role === 'admin' && customerId ? customerId : ctx.customerId;
    logTool(runCtx, 'get_customer_orders', { args: { customerId: id } });
    if (!id) return { error: 'No customer is associated with this session' };
    try {
      return getCustomerOrders(id, ctx);
    } catch (error) {
      return { error: error.message, status: error.status || 400 };
    }
  },
});

export const getOrderStatus = tool({
  name: 'get_order_status',
  description: 'Return status, carrier, and tracking for an order.',
  parameters: z.object({
    orderId: z.string().describe('Order ID'),
  }),
  execute: async ({ orderId }, runCtx) => {
    const ctx = toolCtx(runCtx);
    logTool(runCtx, 'get_order_status', { args: { orderId } });
    try {
      const order = getOrderById(orderId, ctx);
      return {
        orderId: order.id,
        status: order.status,
        carrier: order.carrier,
        trackingId: order.trackingId,
        deliveredAt: order.deliveredAt,
      };
    } catch (error) {
      return { error: error.message, status: error.status || 400 };
    }
  },
});

export const getLatestOrderTool = tool({
  name: 'get_latest_order',
  description: 'Return the most recent order for the authenticated customer.',
  parameters: z.object({}),
  execute: async (_, runCtx) => {
    const ctx = toolCtx(runCtx);
    logTool(runCtx, 'get_latest_order');
    return getLatestOrder(ctx) ?? { error: 'No orders found' };
  },
});
