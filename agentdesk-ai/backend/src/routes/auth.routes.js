import { Router } from 'express';
import { login } from '../services/auth.service.js';
import { asyncHandler, requireAuth } from '../middleware/auth.js';

const router = Router();

router.post(
  '/login',
  asyncHandler(async (req, res) => {
    const { email, password } = req.body || {};
    const result = login(email, password);
    res.json(result);
  })
);

router.get('/me', requireAuth, (req, res) => {
  res.json({ user: req.user });
});

router.post('/logout', requireAuth, (_req, res) => {
  res.json({ ok: true });
});

export default router;
