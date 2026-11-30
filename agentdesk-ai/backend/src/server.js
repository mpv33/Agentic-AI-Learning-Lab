import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
dotenv.config({ path: path.join(root, '.env') });

import authRoutes from './routes/auth.routes.js';
import dashboardRoutes from './routes/dashboard.routes.js';
import conversationRoutes from './routes/conversation.routes.js';
import aiRoutes from './routes/ai.routes.js';
import mcpRoutes from './routes/mcp.routes.js';
import {
  customerRouter,
  orderRouter,
  refundRouter,
  approvalRouter,
  analyticsRouter,
} from './routes/business.routes.js';
import { requireAuth } from './middleware/auth.js';
import { overview } from './services/analytics.service.js';
import { getMcpStatus } from './mcp/manager.js';

const app = express();
const PORT = Number(process.env.PORT || 5000);
const origin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

app.use(cors({ origin, credentials: true }));
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    openai: Boolean(process.env.OPENAI_API_KEY),
    mcp: getMcpStatus(),
    stats: overview(),
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/dashboard', requireAuth, dashboardRoutes);
app.use('/api/conversations', requireAuth, conversationRoutes);
app.use('/api/ai', requireAuth, aiRoutes);
app.use('/api/customers', requireAuth, customerRouter);
app.use('/api/orders', requireAuth, orderRouter);
app.use('/api/refunds', requireAuth, refundRouter);
app.use('/api/approvals', requireAuth, approvalRouter);
app.use('/api/analytics', requireAuth, analyticsRouter);
app.use('/api/mcp', requireAuth, mcpRoutes);

app.use((err, _req, res, _next) => {
  const status = err.status || 500;
  res.status(status).json({
    error: err.message || 'Unexpected error',
    status,
  });
});

app.listen(PORT, () => {
  console.log(`AgentDesk API http://localhost:${PORT}`);
  if (!process.env.OPENAI_API_KEY) {
    console.warn('OPENAI_API_KEY is missing — chat will return 503');
  }
});
