import { Router } from 'express';
import { requireAdmin } from '../middleware/auth.js';
import { overview, customerDashboard } from '../services/analytics.service.js';
import { activity } from '../data/store.js';

const router = Router();

router.get('/admin', requireAdmin, (_req, res) => {
  res.json({ ...overview(), recentActivity: activity.slice(0, 12) });
});

router.get('/customer', (req, res) => {
  res.json(customerDashboard({ ...req.user, name: req.user.name }));
});

export default router;
