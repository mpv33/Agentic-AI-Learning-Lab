import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  createApproval,
  decideApproval,
} from '../services/approval.service.js';
import { approvals } from '../data/store.js';

const admin = { userId: 'USR001', role: 'admin' };

test('approval cannot be decided twice', () => {
  approvals.length = 0;
  const created = createApproval({
    type: 'refund',
    executionId: 'EXE1',
    conversationId: 'CONV1',
    toolName: 'create_refund_request',
    payload: { orderId: 'ORD101' },
    requestedBy: 'USR002',
    customerId: 'CUST001',
  });
  decideApproval(created.id, 'approved', admin, 'ok');
  assert.throws(
    () => decideApproval(created.id, 'rejected', admin),
    /already approved/
  );
});
