import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateRefund, createRefund, markRefund } from '../services/refund.service.js';
import { refunds } from '../data/store.js';

const john = { userId: 'USR002', customerId: 'CUST001', role: 'customer' };
const admin = { userId: 'USR001', customerId: null, role: 'admin' };

test('eligible delivered MacBook can be refunded', () => {
  const calc = calculateRefund('ORD101', john);
  assert.equal(calc.eligible, true);
  assert.equal(calc.refundAmount, 1999);
});

test('customer cannot calculate another customer order', () => {
  assert.throws(() => calculateRefund('ORD102', john), /cannot access/i);
});

test('shipped order is not eligible', () => {
  const calc = calculateRefund('ORD103', john);
  assert.equal(calc.eligible, false);
});

test('create then reject prevents processing twice', () => {
  refunds.length = 0;
  const refund = createRefund({
    orderId: 'ORD101',
    reason: 'Damaged',
    ctx: john,
  });
  assert.equal(refund.status, 'pending');
  markRefund(refund.id, 'rejected', admin);
  assert.throws(() => markRefund(refund.id, 'processed', admin), /already rejected/);
});
