import express from 'express';
import Subscription from '../models/Subscription.js';
import Plan from '../models/Plan.js';
import Invoice from '../models/Invoice.js';
import { protect } from '../middleware/auth.js';
import { requirePermission } from '../middleware/rbac.js';
import { auditLog } from '../middleware/audit.js';
import { PERMISSIONS } from '../config/permissions.js';

const router = express.Router();

router.get('/', protect, requirePermission(PERMISSIONS.SUBSCRIPTIONS_READ), async (req, res, next) => {
  try {
    const { status, customer, page = 1, limit = 20 } = req.query;
    const query = {};
    if (status) query.status = status;
    if (customer) query.customer = customer;

    const total = await Subscription.countDocuments(query);
    const subscriptions = await Subscription.find(query)
      .populate('customer', 'firstName lastName email companyName')
      .populate('plan', 'name price interval')
      .sort('-createdAt')
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({ success: true, data: subscriptions, pagination: { page: parseInt(page), limit: parseInt(limit), total, pages: Math.ceil(total / limit) } });
  } catch (error) { next(error); }
});

router.get('/:id', protect, requirePermission(PERMISSIONS.SUBSCRIPTIONS_READ), async (req, res, next) => {
  try {
    const sub = await Subscription.findById(req.params.id)
      .populate('customer', 'firstName lastName email phone companyName')
      .populate('plan');
    if (!sub) return res.status(404).json({ success: false, error: 'Subscription not found' });
    res.json({ success: true, data: sub });
  } catch (error) { next(error); }
});

router.post('/', protect, requirePermission(PERMISSIONS.SUBSCRIPTIONS_WRITE), auditLog('subscription', 'create'), async (req, res, next) => {
  try {
    const plan = await Plan.findById(req.body.plan);
    if (!plan) return res.status(404).json({ success: false, error: 'Plan not found' });

    const now = new Date();
    let periodEnd = new Date(now);
    if (plan.interval === 'monthly') periodEnd.setMonth(periodEnd.getMonth() + 1);
    else if (plan.interval === 'quarterly') periodEnd.setMonth(periodEnd.getMonth() + 3);
    else if (plan.interval === 'annual') periodEnd.setFullYear(periodEnd.getFullYear() + 1);

    // Compute MRR
    let mrr = plan.price;
    if (plan.interval === 'quarterly') mrr = Math.round((plan.price / 3) * 100) / 100;
    else if (plan.interval === 'annual') mrr = Math.round((plan.price / 12) * 100) / 100;

    const subscription = await Subscription.create({
      ...req.body,
      currentPeriodStart: now,
      currentPeriodEnd: periodEnd,
      trialEnd: plan.trialDays > 0 ? new Date(now.getTime() + plan.trialDays * 86400000) : null,
      status: plan.trialDays > 0 ? 'trialing' : 'active',
      mrr,
    });

    // Auto-create first invoice
    const invoice = await Invoice.create({
      customer: subscription.customer,
      subscription: subscription._id,
      items: [{ description: `${plan.name} - ${plan.interval} subscription`, quantity: 1, unitPrice: plan.price, amount: plan.price }],
      subtotal: plan.price,
      total: plan.price,
      dueDate: new Date(now.getTime() + 30 * 86400000),
      status: 'sent',
      sentAt: now,
    });

    const populated = await Subscription.findById(subscription._id)
      .populate('customer', 'firstName lastName email')
      .populate('plan', 'name price interval');

    res.status(201).json({ success: true, data: populated });
  } catch (error) { next(error); }
});

router.put('/:id', protect, requirePermission(PERMISSIONS.SUBSCRIPTIONS_WRITE), auditLog('subscription', 'update'), async (req, res, next) => {
  try {
    const sub = await Subscription.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
      .populate('customer', 'firstName lastName email')
      .populate('plan', 'name price interval');
    if (!sub) return res.status(404).json({ success: false, error: 'Subscription not found' });
    res.json({ success: true, data: sub });
  } catch (error) { next(error); }
});

router.post('/:id/cancel', protect, requirePermission(PERMISSIONS.SUBSCRIPTIONS_WRITE), auditLog('subscription', 'status_change'), async (req, res, next) => {
  try {
    const sub = await Subscription.findById(req.params.id);
    if (!sub) return res.status(404).json({ success: false, error: 'Subscription not found' });

    sub.cancelAtPeriodEnd = req.body.immediate ? false : true;
    sub.canceledAt = new Date();
    if (req.body.immediate) sub.status = 'canceled';
    await sub.save();

    res.json({ success: true, data: sub });
  } catch (error) { next(error); }
});

router.post('/:id/pause', protect, requirePermission(PERMISSIONS.SUBSCRIPTIONS_WRITE), auditLog('subscription', 'status_change'), async (req, res, next) => {
  try {
    const sub = await Subscription.findByIdAndUpdate(req.params.id, { status: 'paused' }, { new: true });
    if (!sub) return res.status(404).json({ success: false, error: 'Subscription not found' });
    res.json({ success: true, data: sub });
  } catch (error) { next(error); }
});

router.post('/:id/resume', protect, requirePermission(PERMISSIONS.SUBSCRIPTIONS_WRITE), auditLog('subscription', 'status_change'), async (req, res, next) => {
  try {
    const sub = await Subscription.findByIdAndUpdate(req.params.id, { status: 'active', cancelAtPeriodEnd: false }, { new: true });
    if (!sub) return res.status(404).json({ success: false, error: 'Subscription not found' });
    res.json({ success: true, data: sub });
  } catch (error) { next(error); }
});

export default router;
