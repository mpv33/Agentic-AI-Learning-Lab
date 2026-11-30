import { Router } from 'express';
import { asyncHandler, requireAdmin } from '../middleware/auth.js';
import { listCustomers, getCustomerById } from '../services/customer.service.js';
import {
  listOrders,
  getOrderById,
  getCustomerOrders,
} from '../services/order.service.js';
import {
  listRefunds,
  getRefundById,
  createRefund,
} from '../services/refund.service.js';
import {
  listApprovals,
  getApproval,
  decideApproval,
} from '../services/approval.service.js';
import {
  overview,
  orderAnalytics,
  refundAnalytics,
} from '../services/analytics.service.js';
import { resumeInterruptedRun } from '../services/ai.service.js';
import { markRefund } from '../services/refund.service.js';

export const customerRouter = Router();
export const orderRouter = Router();
export const refundRouter = Router();
export const approvalRouter = Router();
export const analyticsRouter = Router();

customerRouter.get('/', (req, res) => {
  res.json(listCustomers(req.user));
});

customerRouter.get('/:id', (req, res) => {
  res.json(getCustomerById(req.params.id, req.user));
});

customerRouter.get('/:id/orders', (req, res) => {
  res.json(getCustomerOrders(req.params.id, req.user));
});

orderRouter.get('/', (req, res) => {
  res.json(listOrders(req.user));
});

orderRouter.get('/:id', (req, res) => {
  res.json(getOrderById(req.params.id, req.user));
});

refundRouter.get('/', (req, res) => {
  res.json(listRefunds(req.user));
});

refundRouter.post(
  '/',
  asyncHandler(async (req, res) => {
    const refund = createRefund({
      orderId: req.body.orderId,
      reason: req.body.reason,
      ctx: req.user,
    });
    res.status(201).json(refund);
  })
);

refundRouter.get('/:id', (req, res) => {
  res.json(getRefundById(req.params.id, req.user));
});

approvalRouter.get('/', requireAdmin, (req, res) => {
  res.json(listApprovals(req.query.status));
});

approvalRouter.get('/:id', requireAdmin, (req, res) => {
  res.json(getApproval(req.params.id));
});

approvalRouter.post(
  '/:id/approve',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const approval = decideApproval(
      req.params.id,
      'approved',
      req.user,
      req.body?.note
    );
    let resume = null;
    if (approval.executionId) {
      try {
        resume = await resumeInterruptedRun({
          executionId: approval.executionId,
          decision: 'approved',
          ctx: req.user,
        });
      } catch (error) {
        resume = { status: 'sdk_unavailable', error: error.message };
        if (approval.payload?.orderId) {
          try {
            markRefund(
              listRefunds({ role: 'admin' }).find(
                (r) =>
                  r.orderId === approval.payload.orderId &&
                  r.status === 'pending'
              )?.id,
              'processed',
              req.user
            );
          } catch {
            /* refund may be created by the tool on resume only */
          }
        }
      }
    }
    res.json({ approval, resume });
  })
);

approvalRouter.post(
  '/:id/reject',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const approval = decideApproval(
      req.params.id,
      'rejected',
      req.user,
      req.body?.note
    );
    let resume = null;
    if (approval.executionId) {
      try {
        resume = await resumeInterruptedRun({
          executionId: approval.executionId,
          decision: 'rejected',
          ctx: req.user,
        });
      } catch (error) {
        resume = { status: 'sdk_unavailable', error: error.message };
      }
    }
    res.json({ approval, resume });
  })
);

analyticsRouter.get('/overview', requireAdmin, (_req, res) => {
  res.json(overview());
});

analyticsRouter.get('/orders', requireAdmin, (_req, res) => {
  res.json(orderAnalytics());
});

analyticsRouter.get('/refunds', requireAdmin, (_req, res) => {
  res.json(refundAnalytics());
});
