export const refunds = [];
export const approvals = [];
export const emails = [];
export const conversations = [];
export const executions = [];
export const activity = [];

export function recordActivity(entry) {
  activity.unshift({
    id: `ACT${activity.length + 1}`,
    at: new Date().toISOString(),
    ...entry,
  });
  if (activity.length > 80) activity.pop();
}
