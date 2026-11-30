import { approvals, recordActivity } from '../data/store.js';
import { makeId } from '../utils/ids.js';

export function createApproval(entry) {
  const approval = {
    id: makeId('APV'),
    type: entry.type,
    status: 'pending',
    executionId: entry.executionId,
    conversationId: entry.conversationId,
    toolName: entry.toolName,
    payload: entry.payload,
    requestedBy: entry.requestedBy,
    customerId: entry.customerId ?? null,
    createdAt: new Date().toISOString(),
    decidedAt: null,
    decidedBy: null,
    note: null,
  };
  approvals.unshift(approval);
  recordActivity({
    type: 'approval_created',
    message: `${approval.type} approval ${approval.id} pending`,
    actorId: entry.requestedBy,
  });
  return approval;
}

export function listApprovals(status) {
  if (!status) return approvals;
  return approvals.filter((a) => a.status === status);
}

export function getApproval(id) {
  const approval = approvals.find((a) => a.id === id);
  if (!approval) {
    const error = new Error('Approval not found');
    error.status = 404;
    throw error;
  }
  return approval;
}

export function decideApproval(id, decision, ctx, note) {
  const approval = getApproval(id);
  if (approval.status !== 'pending') {
    const error = new Error(`Approval already ${approval.status}`);
    error.status = 409;
    throw error;
  }
  approval.status = decision;
  approval.decidedAt = new Date().toISOString();
  approval.decidedBy = ctx.userId;
  approval.note = note ?? null;
  recordActivity({
    type: `approval_${decision}`,
    message: `Approval ${approval.id} ${decision}`,
    actorId: ctx.userId,
  });
  return approval;
}
