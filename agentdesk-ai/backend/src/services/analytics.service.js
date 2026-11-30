import { orders } from '../data/orders.js';
import { customers } from '../data/customers.js';
import { refunds, conversations, executions, approvals } from '../data/store.js';

export function overview() {
  const activeOrders = orders.filter((o) => o.status !== 'cancelled');
  const revenue = activeOrders.reduce((sum, o) => sum + o.amount, 0);
  const refunded = refunds
    .filter((r) => r.status === 'processed')
    .reduce((sum, r) => sum + r.amount, 0);
  return {
    totalCustomers: customers.length,
    totalOrders: orders.length,
    totalRefunds: refunds.length,
    pendingApprovals: approvals.filter((a) => a.status === 'pending').length,
    totalRevenue: revenue,
    netRevenue: revenue - refunded,
    activeConversations: conversations.filter((c) => c.messages?.length).length,
    agentExecutions: executions.length,
  };
}

export function orderAnalytics() {
  const byStatus = {};
  for (const order of orders) {
    byStatus[order.status] = (byStatus[order.status] || 0) + 1;
  }
  const byMonth = {};
  for (const order of orders) {
    const key = order.orderedAt.slice(0, 7);
    byMonth[key] = (byMonth[key] || 0) + order.amount;
  }
  return {
    byStatus,
    revenueByMonth: Object.entries(byMonth).map(([month, revenue]) => ({
      month,
      revenue,
    })),
    averageOrderValue: Math.round(
      orders.reduce((s, o) => s + o.amount, 0) / orders.length
    ),
  };
}

export function refundAnalytics() {
  const byStatus = {};
  for (const refund of refunds) {
    byStatus[refund.status] = (byStatus[refund.status] || 0) + 1;
  }
  return {
    count: refunds.length,
    byStatus,
    totalProcessed: refunds
      .filter((r) => r.status === 'processed')
      .reduce((s, r) => s + r.amount, 0),
  };
}

export function customerDashboard(ctx) {
  const mine = orders.filter((o) => o.customerId === ctx.customerId);
  const myRefunds = refunds.filter((r) => r.customerId === ctx.customerId);
  const myConversations = conversations.filter((c) => c.userId === ctx.userId);
  return {
    name: ctx.name,
    orderCount: mine.length,
    openShipments: mine.filter((o) =>
      ['processing', 'shipped'].includes(o.status)
    ).length,
    refundCount: myRefunds.length,
    conversationCount: myConversations.length,
    recentOrders: [...mine]
      .sort((a, b) => new Date(b.orderedAt) - new Date(a.orderedAt))
      .slice(0, 5),
    refunds: myRefunds.slice(0, 5),
  };
}
