import { emails, recordActivity } from '../data/store.js';
import { customers } from '../data/customers.js';
import { makeId } from '../utils/ids.js';

export function prepareEmail({ to, subject, html, ctx }) {
  const recipient = String(to || '').toLowerCase();
  if (ctx.role === 'customer') {
    const self = customers.find((c) => c.id === ctx.customerId);
    const allowed = [self?.email, ctx.email, ctx.customerEmail]
      .filter(Boolean)
      .map((e) => e.toLowerCase());
    if (!allowed.includes(recipient)) {
      const error = new Error('Customers may only email their own address');
      error.status = 403;
      throw error;
    }
  }
  return {
    id: makeId('EML'),
    to,
    subject,
    html,
    status: 'draft',
    createdAt: new Date().toISOString(),
    requestedBy: ctx.userId,
  };
}

export function sendEmail(draft, ctx) {
  const existing = emails.find((e) => e.id === draft.id && e.status === 'sent');
  if (existing) {
    const error = new Error('Email already sent');
    error.status = 409;
    throw error;
  }
  const record = {
    ...draft,
    status: 'sent',
    sentAt: new Date().toISOString(),
    approvedBy: ctx.userId,
  };
  emails.unshift(record);
  recordActivity({
    type: 'email_sent',
    message: `Email to ${draft.to}: ${draft.subject}`,
    actorId: ctx.userId,
  });
  return record;
}

export function listEmails() {
  return emails;
}
