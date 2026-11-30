import { logExecution } from '../services/execution.service.js';

export function toolCtx(runCtx) {
  return runCtx?.context ?? {};
}

export function logTool(runCtx, name, extra = {}) {
  const ctx = toolCtx(runCtx);
  if (ctx.executionId) {
    logExecution(ctx.executionId, { type: 'tool', tool: name, ...extra });
  }
}
