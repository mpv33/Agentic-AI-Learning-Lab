import { conversations } from '../data/store.js';
import { makeId } from '../utils/ids.js';
import { OpenAI } from 'openai';

export function listConversations(ctx) {
  const rows =
    ctx.role === 'admin'
      ? conversations
      : conversations.filter((c) => c.userId === ctx.userId);
  return rows.map(summary);
}

export function getConversation(id, ctx) {
  const conv = conversations.find((c) => c.id === id);
  if (!conv) {
    const error = new Error('Conversation not found');
    error.status = 404;
    throw error;
  }
  if (ctx.role === 'customer' && conv.userId !== ctx.userId) {
    const error = new Error('Access denied');
    error.status = 403;
    throw error;
  }
  return conv;
}

export async function createConversation(ctx, title) {
  const conv = {
    id: makeId('CONV'),
    userId: ctx.userId,
    customerId: ctx.customerId,
    title: title || 'New conversation',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    openaiConversationId: null,
    messages: [],
    agentHistory: [],
  };

  if (process.env.OPENAI_CONVERSATION_SYNC === 'true') {
    try {
      const client = new OpenAI();
      const remote = await client.conversations.create({});
      conv.openaiConversationId = remote.id;
    } catch {
      conv.openaiConversationId = null;
    }
  }

  conversations.unshift(conv);
  return conv;
}

export function deleteConversation(id, ctx) {
  getConversation(id, ctx);
  const idx = conversations.findIndex((c) => c.id === id);
  conversations.splice(idx, 1);
  return { ok: true };
}

export function appendMessage(conv, message) {
  conv.messages.push({
    id: makeId('MSG'),
    createdAt: new Date().toISOString(),
    ...message,
  });
  conv.updatedAt = new Date().toISOString();
  if (conv.title === 'New conversation' && message.role === 'user') {
    conv.title = String(message.content).slice(0, 48);
  }
}

function summary(conv) {
  return {
    id: conv.id,
    title: conv.title,
    userId: conv.userId,
    updatedAt: conv.updatedAt,
    createdAt: conv.createdAt,
    messageCount: conv.messages.length,
    openaiConversationId: conv.openaiConversationId,
  };
}
