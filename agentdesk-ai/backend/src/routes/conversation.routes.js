import { Router } from 'express';
import { asyncHandler } from '../middleware/auth.js';
import {
  listConversations,
  getConversation,
  createConversation,
  deleteConversation,
} from '../services/conversation.service.js';

const router = Router();

router.get(
  '/',
  asyncHandler(async (req, res) => {
    res.json(listConversations(req.user));
  })
);

router.post(
  '/',
  asyncHandler(async (req, res) => {
    const conv = await createConversation(req.user, req.body?.title);
    res.status(201).json(conv);
  })
);

router.get(
  '/:id',
  asyncHandler(async (req, res) => {
    res.json(getConversation(req.params.id, req.user));
  })
);

router.delete(
  '/:id',
  asyncHandler(async (req, res) => {
    res.json(deleteConversation(req.params.id, req.user));
  })
);

export default router;
