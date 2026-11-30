export function initSse(res) {
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  if (typeof res.flushHeaders === 'function') res.flushHeaders();
}

export function writeSse(res, event, data) {
  res.write(`event: ${event}\n`);
  res.write(`data: ${JSON.stringify(data)}\n\n`);
  if (typeof res.flush === 'function') res.flush();
}

export function extractTextDelta(event) {
  const data = event?.data;
  if (!data) return '';
  if (typeof data === 'string') return data;
  if (typeof data.delta === 'string') return data.delta;
  if (typeof data.text === 'string') return data.text;
  const nested = data.data;
  if (nested && typeof nested.delta === 'string') return nested.delta;
  return '';
}

export function toolNameFromItem(item) {
  const raw = item?.rawItem || item;
  return raw?.name || raw?.toolName || 'tool';
}

export function parseToolArgs(item) {
  const raw = item?.rawItem || item;
  const args = raw?.arguments;
  if (!args) return {};
  if (typeof args === 'object') return args;
  try {
    return JSON.parse(args);
  } catch {
    return { raw: String(args).slice(0, 200) };
  }
}
