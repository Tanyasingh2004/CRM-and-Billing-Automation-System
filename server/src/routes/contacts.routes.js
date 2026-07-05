import express from 'express';
import Contact from '../models/Contact.js';
import { protect } from '../middleware/auth.js';
import { requirePermission } from '../middleware/rbac.js';
import { auditLog, captureBeforeState } from '../middleware/audit.js';
import { PERMISSIONS } from '../config/permissions.js';

const router = express.Router();

// GET /api/contacts
router.get('/', protect, requirePermission(PERMISSIONS.CONTACTS_READ), async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search, type, assignedTo, tags, sort = '-createdAt' } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { companyName: { $regex: search, $options: 'i' } },
      ];
    }
    if (type) query.type = type;
    if (assignedTo) query.assignedTo = assignedTo;
    if (tags) query.tags = { $in: tags.split(',') };

    const total = await Contact.countDocuments(query);
    const contacts = await Contact.find(query)
      .populate('assignedTo', 'firstName lastName email')
      .populate('company', 'name')
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({
      success: true,
      data: contacts,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/contacts/:id
router.get('/:id', protect, requirePermission(PERMISSIONS.CONTACTS_READ), async (req, res, next) => {
  try {
    const contact = await Contact.findById(req.params.id)
      .populate('assignedTo', 'firstName lastName email')
      .populate('company', 'name domain industry')
      .populate('timeline.user', 'firstName lastName');

    if (!contact) {
      return res.status(404).json({ success: false, error: 'Contact not found' });
    }

    res.json({ success: true, data: contact });
  } catch (error) {
    next(error);
  }
});

// POST /api/contacts
router.post('/', protect, requirePermission(PERMISSIONS.CONTACTS_WRITE), auditLog('contact', 'create'), async (req, res, next) => {
  try {
    const contact = await Contact.create({
      ...req.body,
      assignedTo: req.body.assignedTo || req.user._id,
    });

    const populated = await Contact.findById(contact._id)
      .populate('assignedTo', 'firstName lastName email');

    res.status(201).json({ success: true, data: populated });
  } catch (error) {
    next(error);
  }
});

// PUT /api/contacts/:id
router.put('/:id', protect, requirePermission(PERMISSIONS.CONTACTS_WRITE), captureBeforeState(Contact), auditLog('contact', 'update'), async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('assignedTo', 'firstName lastName email');

    if (!contact) {
      return res.status(404).json({ success: false, error: 'Contact not found' });
    }

    res.json({ success: true, data: contact });
  } catch (error) {
    next(error);
  }
});

// DELETE /api/contacts/:id
router.delete('/:id', protect, requirePermission(PERMISSIONS.CONTACTS_DELETE), auditLog('contact', 'delete'), async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) {
      return res.status(404).json({ success: false, error: 'Contact not found' });
    }
    res.json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
});

// POST /api/contacts/:id/timeline
router.post('/:id/timeline', protect, requirePermission(PERMISSIONS.CONTACTS_WRITE), async (req, res, next) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      return res.status(404).json({ success: false, error: 'Contact not found' });
    }

    contact.timeline.push({
      ...req.body,
      user: req.user._id,
    });
    contact.lastInteraction = new Date();
    await contact.save();

    res.status(201).json({ success: true, data: contact });
  } catch (error) {
    next(error);
  }
});

// GET /api/contacts/stats/overview
router.get('/stats/overview', protect, requirePermission(PERMISSIONS.CONTACTS_READ), async (req, res, next) => {
  try {
    const stats = await Contact.aggregate([
      { $group: { _id: '$type', count: { $sum: 1 } } },
    ]);
    const total = await Contact.countDocuments();
    res.json({ success: true, data: { byType: stats, total } });
  } catch (error) {
    next(error);
  }
});

export default router;
