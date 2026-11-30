import { Router } from 'express';
import { asyncHandler } from '../middleware/auth.js';
import { agentCatalog } from '../agents/reception.agent.js';
import { listExecutions, getExecution } from '../services/execution.service.js';
import {
  createConversation,
  getConversation,
} from '../services/conversation.service.js';
import { toRunContext } from '../services/auth.service.js';
import { streamChat } from '../services/ai.service.js';
import { initSse, writeSse } from '../utils/sse.js';

const router = Router();

router.get('/agents', (_req, res) => {
  res.json(agentCatalog);
});

router.get('/executions', (req, res) => {
  res.json(listExecutions(req.user));
});

router.get('/executions/:id', (req, res) => {
  res.json(getExecution(req.params.id, req.user));
});

router.post(
  '/chat',
  asyncHandler(async (req, res) => {
    const { message, conversationId } = req.body || {};
    if (!message || !String(message).trim()) {
      return res.status(400).json({ error: 'message is required' });
    }
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        error: 'OPENAI_API_KEY is not configured on the backend',
      });
    }

    const conversation = conversationId
      ? getConversation(conversationId, req.user)
      : await createConversation(req.user, String(message).slice(0, 48));

    initSse(res);
    const context = toRunContext(req.user);
    req.on('close', () => {});
    try {
      await streamChat({ conversation, message: String(message), context, res });
    } catch (error) {
      writeSse(res, 'error', { message: error.message, code: 'STREAM_ERROR' });
    } finally {
      res.end();
    }
  })
);

export default router;
