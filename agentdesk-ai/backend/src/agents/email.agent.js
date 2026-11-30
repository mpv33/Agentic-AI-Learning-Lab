import { Agent } from '@openai/agents';
import { prepareEmailTool, sendApprovedEmail } from '../tools/email.tools.js';

export const emailAgent = new Agent({
  name: 'Email Agent',
  model: 'gpt-4o-mini',
  handoffDescription: 'Drafts and sends customer emails. Sending requires human approval.',
  instructions: `
You prepare professional HTML emails about orders and refunds.
Call prepare_email first, then send_approved_email.
Sending pauses for an administrator. Confirm the recipient from run context or tools.
Customers may only email themselves.
`,
  tools: [prepareEmailTool, sendApprovedEmail],
});
