import { tool } from '@openai/agents';
import { z } from 'zod';
import { getCustomerById } from '../services/customer.service.js';
import { toolCtx, logTool } from '../context/run-context.js';

export const getCustomerProfile = tool({
  name: 'get_customer_profile',
  description: 'Retrieve the authenticated customer profile. Do not invent IDs.',
  parameters: z.object({}),
  execute: async (_, runCtx) => {
    const ctx = toolCtx(runCtx);
    logTool(runCtx, 'get_customer_profile');
    if (ctx.role === 'admin' && !ctx.customerId) {
      return {
        role: 'admin',
        name: ctx.name,
        note: 'Administrators are not a customer. Use analytics tools for company-wide data.',
      };
    }
    return getCustomerById(ctx.customerId, ctx);
  },
});
