import express from 'express';
import Plan from '../models/Plan.js';
import { protect } from '../middleware/auth.js';
import { requirePermission } from '../middleware/rbac.js';
import { auditLog } from '../middleware/audit.js';
import { PERMISSIONS } from '../config/permissions.js';

const router = express.Router();

router.get('/', protect, requirePermission(PERMISSIONS.PLANS_READ), async (req, res, next) => {
  try {
    const { activeOnly } = req.query;
    const query = activeOnly === 'true' ? { isActive: true } : {};
    const plans = await Plan.find(query).sort('sortOrder');
    res.json({ success: true, data: plans });
  } catch (error) { next(error); }
});

router.get('/:id', protect, requirePermission(PERMISSIONS.PLANS_READ), async (req, res, next) => {
  try {
    const plan = await Plan.findById(req.params.id);
    if (!plan) return res.status(404).json({ success: false, error: 'Plan not found' });
    res.json({ success: true, data: plan });
  } catch (error) { next(error); }
});

router.post('/', protect, requirePermission(PERMISSIONS.PLANS_WRITE), auditLog('plan', 'create'), async (req, res, next) => {
  try {
    const plan = await Plan.create(req.body);
    res.status(201).json({ success: true, data: plan });
  } catch (error) { next(error); }
});

router.put('/:id', protect, requirePermission(PERMISSIONS.PLANS_WRITE), auditLog('plan', 'update'), async (req, res, next) => {
  try {
    const plan = await Plan.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!plan) return res.status(404).json({ success: false, error: 'Plan not found' });
    res.json({ success: true, data: plan });
  } catch (error) { next(error); }
});

router.delete('/:id', protect, requirePermission(PERMISSIONS.PLANS_WRITE), auditLog('plan', 'delete'), async (req, res, next) => {
  try {
    await Plan.findByIdAndDelete(req.params.id);
    res.json({ success: true, data: {} });
  } catch (error) { next(error); }
});

export default router;
