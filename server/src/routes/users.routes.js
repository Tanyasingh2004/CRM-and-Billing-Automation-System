import express from 'express';
import User from '../models/User.js';
import { protect, authorize } from '../middleware/auth.js';
import { auditLog } from '../middleware/audit.js';

const router = express.Router();

router.get('/', protect, authorize('admin', 'manager'), async (req, res, next) => {
  try {
    const users = await User.find().sort('-createdAt');
    res.json({ success: true, data: users });
  } catch (error) { next(error); }
});

router.get('/:id', protect, authorize('admin', 'manager'), async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, error: 'User not found' });
    res.json({ success: true, data: user });
  } catch (error) { next(error); }
});

router.put('/:id', protect, authorize('admin'), auditLog('user', 'update'), async (req, res, next) => {
  try {
    const { firstName, lastName, role, isActive, phone } = req.body;
    const user = await User.findByIdAndUpdate(req.params.id, { firstName, lastName, role, isActive, phone }, { new: true, runValidators: true });
    if (!user) return res.status(404).json({ success: false, error: 'User not found' });
    res.json({ success: true, data: user });
  } catch (error) { next(error); }
});

router.delete('/:id', protect, authorize('admin'), auditLog('user', 'delete'), async (req, res, next) => {
  try {
    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ success: false, error: 'Cannot delete your own account' });
    }
    await User.findByIdAndDelete(req.params.id);
    res.json({ success: true, data: {} });
  } catch (error) { next(error); }
});

export default router;
