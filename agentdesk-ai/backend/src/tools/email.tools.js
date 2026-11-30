import { tool } from '@openai/agents';
import { z } from 'zod';
import { prepareEmail, sendEmail } from '../services/email.service.js';
import { toolCtx, logTool } from '../context/run-context.js';

export const prepareEmailTool = tool({
  name: 'prepare_email',
  description: 'Draft a customer email. Does not send until send_approved_email is approved.',
  parameters: z.object({
    to: z.string().describe('Recipient email'),
    subject: z.string().describe('Subject line'),
    html: z.string().describe('HTML body'),
  }),
  execute: async ({ to, subject, html }, runCtx) => {
    const ctx = toolCtx(runCtx);
    logTool(runCtx, 'prepare_email', { args: { to, subject } });
    try {
      return prepareEmail({ to, subject, html, ctx });
    } catch (error) {
      return { error: error.message };
    }
  },
});

export const sendApprovedEmail = tool({
  name: 'send_approved_email',
  description: 'Send a prepared email via the mock mailer. Requires human approval.',
  parameters: z.object({
    to: z.string(),
    subject: z.string(),
    html: z.string(),
  }),
  needsApproval: true,
  execute: async ({ to, subject, html }, runCtx) => {
    const ctx = toolCtx(runCtx);
    logTool(runCtx, 'send_approved_email', { args: { to, subject } });
    try {
      const draft = prepareEmail({ to, subject, html, ctx });
      return sendEmail(draft, ctx);
    } catch (error) {
      return { error: error.message, status: error.status || 400 };
    }
  },
});
