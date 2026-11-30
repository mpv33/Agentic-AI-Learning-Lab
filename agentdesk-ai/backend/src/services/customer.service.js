import { customers } from '../data/customers.js';
import { orders } from '../data/orders.js';

export function listCustomers(ctx) {
  if (ctx.role === 'admin') return customers.map(withStats);
  return customers.filter((c) => c.id === ctx.customerId).map(withStats);
}

export function getCustomerById(id, ctx) {
  const customer = customers.find((c) => c.id === id);
  if (!customer) {
    const error = new Error('Customer not found');
    error.status = 404;
    throw error;
  }
  if (ctx.role === 'customer' && ctx.customerId !== id) {
    const error = new Error('Access denied');
    error.status = 403;
    throw error;
  }
  return withStats(customer);
}

function withStats(customer) {
  const theirs = orders.filter((o) => o.customerId === customer.id);
  return {
    ...customer,
    orderCount: theirs.length,
    lifetimeValue: theirs
      .filter((o) => o.status !== 'cancelled')
      .reduce((sum, o) => sum + o.amount, 0),
  };
}
