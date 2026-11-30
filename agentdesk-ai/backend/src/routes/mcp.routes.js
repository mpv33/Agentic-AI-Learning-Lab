import { Router } from 'express';
import { requireAdmin, asyncHandler } from '../middleware/auth.js';
import {
  getMcpStatus,
  connectStreamable,
  disconnectStreamable,
  listMcpTools,
} from '../mcp/manager.js';

const router = Router();

router.use(requireAdmin);

router.get('/status', (_req, res) => {
  res.json(getMcpStatus());
});

router.post(
  '/connect',
  asyncHandler(async (req, res) => {
    const url = req.body?.url;
    const status = await connectStreamable(url);
    res.json(status);
  })
);

router.post(
  '/disconnect',
  asyncHandler(async (_req, res) => {
    res.json(await disconnectStreamable());
  })
);

router.get(
  '/tools',
  asyncHandler(async (_req, res) => {
    res.json({
      status: getMcpStatus(),
      tools: await listMcpTools(),
    });
  })
);

export default router;
