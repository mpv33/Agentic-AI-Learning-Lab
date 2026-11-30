const SENSITIVE = /email|phone|token|password|html/i;

export function redactArgs(args) {
  if (!args || typeof args !== 'object') return args;
  const out = {};
  for (const [key, value] of Object.entries(args)) {
    if (SENSITIVE.test(key) && typeof value === 'string') {
      out[key] = value.length > 6 ? `${value.slice(0, 3)}…` : '***';
    } else {
      out[key] = value;
    }
  }
  return out;
}
