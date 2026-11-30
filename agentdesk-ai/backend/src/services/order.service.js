import { orders } from '../data/orders.js';
import { customers } from '../data/customers.js';

export function assertOrderAccess(order, ctx) {
  if (!order) {
    const error = new Error('Order not found');
    error.status = 404;
    throw error;
  }
  if (ctx.role === 'customer' && order.customerId !== ctx.customerId) {
    const error = new Error('You cannot access another customer\'s order');
    error.status = 403;
    throw error;
  }
}

export function listOrders(ctx) {
  const rows =
    ctx.role === 'admin'
      ? orders
      : orders.filter((o) => o.customerId === ctx.customerId);
  return rows.map(withCustomer);
}

export function getOrderById(id, ctx) {
  const order = orders.find((o) => o.id === id);
  assertOrderAccess(order, ctx);
  return withCustomer(order);
}

export function getCustomerOrders(customerId, ctx) {
  if (ctx.role === 'customer' && ctx.customerId !== customerId) {
    const error = new Error('Access denied');
    error.status = 403;
    throw error;
  }
  return orders.filter((o) => o.customerId === customerId).map(withCustomer);
}

export function getLatestOrder(ctx) {
  const rows = listOrders(ctx);
  return (
    [...rows].sort(
      (a, b) => new Date(b.orderedAt).getTime() - new Date(a.orderedAt).getTime()
    )[0] ?? null
  );
}

function withCustomer(order) {
  const customer = customers.find((c) => c.id === order.customerId);
  return { ...order, customerName: customer?.name, customerEmail: customer?.email };
}
