import express from 'express';
import Activity from '../models/Activity.js';
import { protect } from '../middleware/auth.js';
import { requirePermission } from '../middleware/rbac.js';
import { auditLog } from '../middleware/audit.js';
import { PERMISSIONS } from '../config/permissions.js';

const router = express.Router();

router.get('/', protect, requirePermission(PERMISSIONS.ACTIVITIES_READ), async (req, res, next) => {
  try {
    const { page = 1, limit = 20, type, assignedTo, isCompleted, sort = '-dueDate' } = req.query;
    const query = {};
    if (type) query.type = type;
    if (assignedTo) query.assignedTo = assignedTo;
    if (isCompleted !== undefined) query.isCompleted = isCompleted === 'true';

    const total = await Activity.countDocuments(query);
    const activities = await Activity.find(query)
      .populate('contact', 'firstName lastName')
      .populate('deal', 'title value')
      .populate('assignedTo', 'firstName lastName')
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({ success: true, data: activities, pagination: { page: parseInt(page), limit: parseInt(limit), total, pages: Math.ceil(total / limit) } });
  } catch (error) { next(error); }
});

router.get('/upcoming', protect, async (req, res, next) => {
  try {
    const activities = await Activity.find({
      assignedTo: req.user._id,
      isCompleted: false,
      dueDate: { $gte: new Date() },
    })
      .populate('contact', 'firstName lastName')
      .populate('deal', 'title')
      .sort('dueDate')
      .limit(10);
    res.json({ success: true, data: activities });
  } catch (error) { next(error); }
});

router.get('/overdue', protect, async (req, res, next) => {
  try {
    const activities = await Activity.find({
      assignedTo: req.user._id,
      isCompleted: false,
      dueDate: { $lt: new Date() },
    })
      .populate('contact', 'firstName lastName')
      .populate('deal', 'title')
      .sort('dueDate');
    res.json({ success: true, data: activities });
  } catch (error) { next(error); }
});

router.get('/:id', protect, requirePermission(PERMISSIONS.ACTIVITIES_READ), async (req, res, next) => {
  try {
    const activity = await Activity.findById(req.params.id)
      .populate('contact', 'firstName lastName email')
      .populate('deal', 'title value stage')
      .populate('assignedTo', 'firstName lastName');
    if (!activity) return res.status(404).json({ success: false, error: 'Activity not found' });
    res.json({ success: true, data: activity });
  } catch (error) { next(error); }
});

router.post('/', protect, requirePermission(PERMISSIONS.ACTIVITIES_WRITE), auditLog('activity', 'create'), async (req, res, next) => {
  try {
    const activity = await Activity.create({ ...req.body, assignedTo: req.body.assignedTo || req.user._id });
    const populated = await Activity.findById(activity._id)
      .populate('contact', 'firstName lastName')
      .populate('assignedTo', 'firstName lastName');
    res.status(201).json({ success: true, data: populated });
  } catch (error) { next(error); }
});

router.put('/:id', protect, requirePermission(PERMISSIONS.ACTIVITIES_WRITE), auditLog('activity', 'update'), async (req, res, next) => {
  try {
    const activity = await Activity.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
      .populate('contact', 'firstName lastName')
      .populate('assignedTo', 'firstName lastName');
    if (!activity) return res.status(404).json({ success: false, error: 'Activity not found' });
    res.json({ success: true, data: activity });
  } catch (error) { next(error); }
});

router.put('/:id/complete', protect, auditLog('activity', 'update'), async (req, res, next) => {
  try {
    const activity = await Activity.findByIdAndUpdate(req.params.id, {
      isCompleted: true,
      completedDate: new Date(),
      outcome: req.body.outcome || '',
    }, { new: true });
    if (!activity) return res.status(404).json({ success: false, error: 'Activity not found' });
    res.json({ success: true, data: activity });
  } catch (error) { next(error); }
});

router.delete('/:id', protect, requirePermission(PERMISSIONS.ACTIVITIES_WRITE), auditLog('activity', 'delete'), async (req, res, next) => {
  try {
    await Activity.findByIdAndDelete(req.params.id);
    res.json({ success: true, data: {} });
  } catch (error) { next(error); }
});

export default router;
