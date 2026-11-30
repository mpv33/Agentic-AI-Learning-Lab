import { MCPServerStreamableHttp } from '@openai/agents';

const DEFAULT_URL =
  process.env.MCP_SERVER_URL || 'https://gitmcp.io/openai/codex';

let server = null;
let status = {
  hosted: {
    enabled: true,
    serverLabel: process.env.MCP_SERVER_LABEL || 'gitmcp',
    serverUrl: DEFAULT_URL,
  },
  streamable: {
    connected: false,
    url: DEFAULT_URL,
    name: 'company-knowledge',
    error: null,
    connectedAt: null,
  },
};

export function getMcpStatus() {
  return {
    ...status,
    streamable: {
      ...status.streamable,
      connected: Boolean(server),
    },
  };
}

export async function connectStreamable(url = DEFAULT_URL) {
  if (server) {
    await server.close().catch(() => {});
    server = null;
  }
  try {
    server = new MCPServerStreamableHttp({
      url,
      name: 'company-knowledge',
    });
    await server.connect();
    status.streamable = {
      connected: true,
      url,
      name: 'company-knowledge',
      error: null,
      connectedAt: new Date().toISOString(),
    };
    return getMcpStatus();
  } catch (error) {
    server = null;
    status.streamable = {
      connected: false,
      url,
      name: 'company-knowledge',
      error: error.message,
      connectedAt: null,
    };
    throw error;
  }
}

export async function disconnectStreamable() {
  if (server) {
    await server.close().catch(() => {});
    server = null;
  }
  status.streamable.connected = false;
  status.streamable.connectedAt = null;
  status.streamable.error = null;
  return getMcpStatus();
}

export function getConnectedServers() {
  return server ? [server] : [];
}

export async function listMcpTools() {
  if (!server) return [];
  try {
    if (typeof server.listTools === 'function') {
      return await server.listTools();
    }
    return [{ name: 'connected', note: 'Streamable MCP server is connected' }];
  } catch (error) {
    return [{ error: error.message }];
  }
}
