import { refunds, recordActivity } from '../data/store.js';
import { getOrderById } from './order.service.js';
import { makeId } from '../utils/ids.js';

const POLICY_DAYS = 30;

export function calculateRefund(orderId, ctx) {
  const order = getOrderById(orderId, ctx);
  const delivered = order.deliveredAt ? new Date(order.deliveredAt) : null;
  const withinWindow =
    delivered &&
    Date.now() - delivered.getTime() <= POLICY_DAYS * 24 * 60 * 60 * 1000;

  const eligible =
    order.status === 'delivered' &&
    order.refundEligible === true &&
    Boolean(withinWindow);

  let reason = 'Order is eligible for a full refund';
  if (order.status !== 'delivered') reason = 'Refunds are only available after delivery';
  else if (!order.refundEligible) reason = 'This product is not refund-eligible';
  else if (!withinWindow) reason = `Refund window of ${POLICY_DAYS} days has closed`;

  const existing = refunds.find(
    (r) => r.orderId === orderId && r.status !== 'rejected'
  );
  if (existing) {
    return {
      orderId,
      eligible: false,
      refundAmount: 0,
      reason: `A refund request ${existing.id} already exists (${existing.status})`,
      existingRefundId: existing.id,
    };
  }

  return {
    orderId,
    product: order.product,
    eligible,
    refundAmount: eligible ? order.amount : 0,
    reason,
    currency: order.currency,
  };
}

export function createRefund({ orderId, reason, ctx }) {
  const calc = calculateRefund(orderId, ctx);
  if (!calc.eligible) {
    const error = new Error(calc.reason);
    error.status = 400;
    error.payload = calc;
    throw error;
  }
  const order = getOrderById(orderId, ctx);
  const refund = {
    id: makeId('RFD'),
    orderId,
    customerId: order.customerId,
    product: order.product,
    amount: calc.refundAmount,
    currency: order.currency,
    reason: reason || calc.reason,
    status: 'pending',
    createdAt: new Date().toISOString(),
    processedAt: null,
    decidedBy: null,
  };
  refunds.unshift(refund);
  recordActivity({
    type: 'refund_created',
    message: `Refund ${refund.id} created for ${order.product}`,
    actorId: ctx.userId,
  });
  return refund;
}

export function markRefund(id, status, ctx) {
  const refund = refunds.find((r) => r.id === id);
  if (!refund) {
    const error = new Error('Refund not found');
    error.status = 404;
    throw error;
  }
  if (refund.status === 'processed' || refund.status === 'rejected') {
    const error = new Error(`Refund already ${refund.status}`);
    error.status = 409;
    throw error;
  }
  refund.status = status;
  refund.processedAt = new Date().toISOString();
  refund.decidedBy = ctx.userId;
  recordActivity({
    type: `refund_${status}`,
    message: `Refund ${refund.id} ${status}`,
    actorId: ctx.userId,
  });
  return refund;
}

export function listRefunds(ctx) {
  if (ctx.role === 'admin') return refunds;
  return refunds.filter((r) => r.customerId === ctx.customerId);
}

export function getRefundById(id, ctx) {
  const refund = refunds.find((r) => r.id === id);
  if (!refund) {
    const error = new Error('Refund not found');
    error.status = 404;
    throw error;
  }
  if (ctx.role === 'customer' && refund.customerId !== ctx.customerId) {
    const error = new Error('Access denied');
    error.status = 403;
    throw error;
  }
  return refund;
}

export function getRefundForOrder(orderId, ctx) {
  return (
    listRefunds(ctx).find((r) => r.orderId === orderId) ?? null
  );
}
