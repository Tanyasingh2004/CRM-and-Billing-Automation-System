import express from 'express';
import Company from '../models/Company.js';
import { protect } from '../middleware/auth.js';
import { requirePermission } from '../middleware/rbac.js';
import { auditLog } from '../middleware/audit.js';
import { PERMISSIONS } from '../config/permissions.js';

const router = express.Router();

router.get('/', protect, requirePermission(PERMISSIONS.CONTACTS_READ), async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search, sort = '-createdAt' } = req.query;
    const query = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { industry: { $regex: search, $options: 'i' } },
      ];
    }
    const total = await Company.countDocuments(query);
    const companies = await Company.find(query)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({ success: true, data: companies, pagination: { page: parseInt(page), limit: parseInt(limit), total, pages: Math.ceil(total / limit) } });
  } catch (error) { next(error); }
});

router.get('/:id', protect, requirePermission(PERMISSIONS.CONTACTS_READ), async (req, res, next) => {
  try {
    const company = await Company.findById(req.params.id).populate('contacts');
    if (!company) return res.status(404).json({ success: false, error: 'Company not found' });
    res.json({ success: true, data: company });
  } catch (error) { next(error); }
});

router.post('/', protect, requirePermission(PERMISSIONS.CONTACTS_WRITE), auditLog('company', 'create'), async (req, res, next) => {
  try {
    const company = await Company.create(req.body);
    res.status(201).json({ success: true, data: company });
  } catch (error) { next(error); }
});

router.put('/:id', protect, requirePermission(PERMISSIONS.CONTACTS_WRITE), auditLog('company', 'update'), async (req, res, next) => {
  try {
    const company = await Company.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!company) return res.status(404).json({ success: false, error: 'Company not found' });
    res.json({ success: true, data: company });
  } catch (error) { next(error); }
});

router.delete('/:id', protect, requirePermission(PERMISSIONS.CONTACTS_DELETE), auditLog('company', 'delete'), async (req, res, next) => {
  try {
    const company = await Company.findByIdAndDelete(req.params.id);
    if (!company) return res.status(404).json({ success: false, error: 'Company not found' });
    res.json({ success: true, data: {} });
  } catch (error) { next(error); }
});

export default router;
