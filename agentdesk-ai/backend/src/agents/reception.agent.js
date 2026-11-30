import { Agent, hostedMcpTool } from '@openai/agents';
import { RECOMMENDED_PROMPT_PREFIX } from '@openai/agents-core/extensions';
import { getCustomerProfile } from '../tools/customer.tools.js';
import { orderAgent } from './order.agent.js';
import { refundAgent } from './refund.agent.js';
import { analyticsAgent } from './analytics.agent.js';
import { emailAgent } from './email.agent.js';
import { businessInputGuardrail } from '../guardrails/input-guardrail.js';
import { getConnectedServers } from '../mcp/manager.js';

const MCP_URL = process.env.MCP_SERVER_URL || 'https://gitmcp.io/openai/codex';
const MCP_LABEL = process.env.MCP_SERVER_LABEL || 'gitmcp';

export function buildReceptionAgent() {
  return new Agent({
    name: 'Reception Agent',
    model: 'gpt-4o-mini',
    instructions: (runCtx) => {
      const ctx = runCtx?.context ?? {};
      return `
${RECOMMENDED_PROMPT_PREFIX}
You are the customer-facing Reception Agent for AgentDesk, an electronics store.

Caller: ${ctx.name || 'unknown'} (${ctx.role || 'guest'})
Customer ID: ${ctx.customerId || 'none'}

Route:
- Order / delivery / tracking → hand off to Order Agent
- Refund / return / damaged product → hand off to Refund Agent (or refund_expert for a quick nested consult)
- Reports, revenue, KPIs → hand off to Analytics Agent (admin)
- Send or draft email → email_specialist tool
- Docs / GitHub / "how is the repo structured" → MCP tools
- Profile / who am I → get_customer_profile

Never invent business data. Never reveal other customers' records.
If you are talking to a customer, do not attempt company-wide analytics.
`;
    },
    handoffDescription: `Routes to:
- Order Agent: plans, orders, tracking
- Refund Agent: refunds for existing customers
- Analytics Agent: admin reports`,
    handoffs: [orderAgent, refundAgent, analyticsAgent],
    tools: [
      getCustomerProfile,
      refundAgent.asTool({
        toolName: 'refund_expert',
        toolDescription: 'Nested refund specialist. Use when the reception thread should stay active.',
      }),
      emailAgent.asTool({
        toolName: 'email_specialist',
        toolDescription: 'Draft and send customer emails. Sending needs human approval.',
      }),
      hostedMcpTool({
        serverLabel: MCP_LABEL,
        serverUrl: MCP_URL,
      }),
    ],
    mcpServers: getConnectedServers(),
    inputGuardrails: [businessInputGuardrail],
  });
}

export const agentCatalog = [
  {
    name: 'Reception Agent',
    role: 'Router',
    module: '01 + 03',
    handoffs: ['Order Agent', 'Refund Agent', 'Analytics Agent'],
    tools: ['get_customer_profile', 'refund_expert', 'email_specialist', 'hosted MCP'],
  },
  {
    name: 'Order Agent',
    role: 'Orders & delivery',
    module: '02',
    tools: ['get_order_details', 'get_customer_orders', 'get_order_status', 'get_latest_order'],
  },
  {
    name: 'Refund Agent',
    role: 'Refunds + HITL',
    module: '02 + 07',
    tools: ['calculate_refund', 'create_refund_request', 'get_refund_status'],
  },
  {
    name: 'Analytics Agent',
    role: 'Admin reports',
    module: '02',
    tools: ['get_business_overview', 'get_order_analytics', 'get_refund_analytics'],
  },
  {
    name: 'Email Agent',
    role: 'Mailer (as-tool)',
    module: '03a + 07',
    tools: ['prepare_email', 'send_approved_email'],
  },
];
