/** In-memory SDK run state awaiting human approval. Lost on restart. */
export const pendingRuns = new Map();

export function savePendingRun(executionId, payload) {
  pendingRuns.set(executionId, payload);
}

export function takePendingRun(executionId) {
  const pending = pendingRuns.get(executionId);
  if (!pending) {
    const error = new Error(
      'No interrupted agent run for this approval. The server may have restarted.'
    );
    error.status = 409;
    throw error;
  }
  return pending;
}

export function clearPendingRun(executionId) {
  pendingRuns.delete(executionId);
}
