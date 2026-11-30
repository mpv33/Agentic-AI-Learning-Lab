import { executions, recordActivity } from '../data/store.js';
import { makeId } from '../utils/ids.js';
import { redactArgs } from '../utils/redact.js';

export function startExecution({ conversationId, userId, role }) {
  const execution = {
    id: makeId('EXE'),
    conversationId,
    userId,
    role,
    agent: 'Reception Agent',
    status: 'running',
    startedAt: new Date().toISOString(),
    completedAt: null,
    durationMs: null,
    events: [],
    error: null,
    lastAgent: null,
    approvalStatus: null,
  };
  executions.unshift(execution);
  if (executions.length > 200) executions.pop();
  return execution;
}

export function logExecution(executionId, event) {
  const execution = executions.find((e) => e.id === executionId);
  if (!execution) return;
  const safe = { ...event, at: new Date().toISOString() };
  if (safe.args) safe.args = redactArgs(safe.args);
  execution.events.push(safe);
  if (event.agent) execution.agent = event.agent;
  if (event.to) execution.lastAgent = event.to;
}

export function finishExecution(executionId, patch = {}) {
  const execution = executions.find((e) => e.id === executionId);
  if (!execution) return null;
  execution.status = patch.status || 'completed';
  execution.completedAt = new Date().toISOString();
  execution.durationMs =
    new Date(execution.completedAt).getTime() -
    new Date(execution.startedAt).getTime();
  execution.error = patch.error ?? null;
  execution.approvalStatus = patch.approvalStatus ?? execution.approvalStatus;
  execution.lastAgent = patch.lastAgent ?? execution.lastAgent;
  recordActivity({
    type: 'agent_run',
    message: `${execution.lastAgent || execution.agent} ${execution.status}`,
    actorId: execution.userId,
  });
  return execution;
}

export function listExecutions(ctx) {
  if (ctx.role === 'admin') return executions;
  return executions.filter((e) => e.userId === ctx.userId);
}

export function getExecution(id, ctx) {
  const execution = executions.find((e) => e.id === id);
  if (!execution) {
    const error = new Error('Execution not found');
    error.status = 404;
    throw error;
  }
  if (ctx.role === 'customer' && execution.userId !== ctx.userId) {
    const error = new Error('Access denied');
    error.status = 403;
    throw error;
  }
  return execution;
}
