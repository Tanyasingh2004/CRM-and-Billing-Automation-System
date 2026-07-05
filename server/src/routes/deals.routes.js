import express from 'express';
import Deal from '../models/Deal.js';
import Contact from '../models/Contact.js';
import { protect } from '../middleware/auth.js';
import { requirePermission } from '../middleware/rbac.js';
import { auditLog, captureBeforeState } from '../middleware/audit.js';
import { PERMISSIONS } from '../config/permissions.js';

const router = express.Router();

// GET /api/deals - List all deals
router.get('/', protect, requirePermission(PERMISSIONS.DEALS_READ), async (req, res, next) => {
  try {
    const { page = 1, limit = 50, stage, assignedTo, sort = '-createdAt' } = req.query;
    const query = {};
    if (stage) query.stage = stage;
    if (assignedTo) query.assignedTo = assignedTo;

    const total = await Deal.countDocuments(query);
    const deals = await Deal.find(query)
      .populate('contact', 'firstName lastName email')
      .populate('company', 'name')
      .populate('assignedTo', 'firstName lastName')
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({ success: true, data: deals, pagination: { page: parseInt(page), limit: parseInt(limit), total, pages: Math.ceil(total / limit) } });
  } catch (error) { next(error); }
});

// GET /api/deals/pipeline - Pipeline view (grouped by stage)
router.get('/pipeline', protect, requirePermission(PERMISSIONS.DEALS_READ), async (req, res, next) => {
  try {
    const stages = ['lead', 'qualified', 'demo', 'proposal', 'negotiation', 'closed_won', 'closed_lost'];
    const pipeline = {};

    for (const stage of stages) {
      const deals = await Deal.find({ stage })
        .populate('contact', 'firstName lastName email')
        .populate('assignedTo', 'firstName lastName')
        .sort('-updatedAt');
      
      const totalValue = deals.reduce((sum, d) => sum + d.value, 0);
      const weightedValue = deals.reduce((sum, d) => sum + (d.value * d.probability / 100), 0);

      pipeline[stage] = { deals, count: deals.length, totalValue, weightedValue };
    }

    res.json({ success: true, data: pipeline });
  } catch (error) { next(error); }
});

// GET /api/deals/stats
router.get('/stats', protect, requirePermission(PERMISSIONS.DEALS_READ), async (req, res, next) => {
  try {
    const [totalDeals, wonDeals, lostDeals, openDeals] = await Promise.all([
      Deal.countDocuments(),
      Deal.countDocuments({ stage: 'closed_won' }),
      Deal.countDocuments({ stage: 'closed_lost' }),
      Deal.countDocuments({ stage: { $nin: ['closed_won', 'closed_lost'] } }),
    ]);

    const wonValue = await Deal.aggregate([
      { $match: { stage: 'closed_won' } },
      { $group: { _id: null, total: { $sum: '$value' } } },
    ]);

    const pipelineValue = await Deal.aggregate([
      { $match: { stage: { $nin: ['closed_won', 'closed_lost'] } } },
      { $group: { _id: null, total: { $sum: '$value' }, weighted: { $sum: { $multiply: ['$value', { $divide: ['$probability', 100] }] } } } },
    ]);

    const winRate = totalDeals > 0 ? Math.round((wonDeals / (wonDeals + lostDeals)) * 100) : 0;
    const avgDealSize = wonDeals > 0 ? Math.round((wonValue[0]?.total || 0) / wonDeals) : 0;

    res.json({
      success: true,
      data: {
        totalDeals, wonDeals, lostDeals, openDeals, winRate, avgDealSize,
        totalWonValue: wonValue[0]?.total || 0,
        pipelineValue: pipelineValue[0]?.total || 0,
        weightedPipelineValue: pipelineValue[0]?.weighted || 0,
      },
    });
  } catch (error) { next(error); }
});

// GET /api/deals/:id
router.get('/:id', protect, requirePermission(PERMISSIONS.DEALS_READ), async (req, res, next) => {
  try {
    const deal = await Deal.findById(req.params.id)
      .populate('contact', 'firstName lastName email phone companyName')
      .populate('company', 'name domain')
      .populate('assignedTo', 'firstName lastName email');

    if (!deal) return res.status(404).json({ success: false, error: 'Deal not found' });
    res.json({ success: true, data: deal });
  } catch (error) { next(error); }
});

// POST /api/deals
router.post('/', protect, requirePermission(PERMISSIONS.DEALS_WRITE), auditLog('deal', 'create'), async (req, res, next) => {
  try {
    const deal = await Deal.create({ ...req.body, assignedTo: req.body.assignedTo || req.user._id });
    const populated = await Deal.findById(deal._id)
      .populate('contact', 'firstName lastName email')
      .populate('assignedTo', 'firstName lastName');

    // Add timeline entry to contact
    if (deal.contact) {
      await Contact.findByIdAndUpdate(deal.contact, {
        $push: { timeline: { type: 'deal_created', title: `Deal created: ${deal.title}`, user: req.user._id } },
        lastInteraction: new Date(),
      });
    }

    res.status(201).json({ success: true, data: populated });
  } catch (error) { next(error); }
});

// PUT /api/deals/:id
router.put('/:id', protect, requirePermission(PERMISSIONS.DEALS_WRITE), captureBeforeState(Deal), auditLog('deal', 'update'), async (req, res, next) => {
  try {
    const deal = await Deal.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
      .populate('contact', 'firstName lastName email')
      .populate('assignedTo', 'firstName lastName');

    if (!deal) return res.status(404).json({ success: false, error: 'Deal not found' });
    res.json({ success: true, data: deal });
  } catch (error) { next(error); }
});

// PUT /api/deals/:id/stage - Move deal to new stage
router.put('/:id/stage', protect, requirePermission(PERMISSIONS.DEALS_WRITE), auditLog('deal', 'status_change'), async (req, res, next) => {
  try {
    const { stage } = req.body;
    const deal = await Deal.findById(req.params.id);
    if (!deal) return res.status(404).json({ success: false, error: 'Deal not found' });

    deal.stage = stage;
    await deal.save();

    const populated = await Deal.findById(deal._id)
      .populate('contact', 'firstName lastName email')
      .populate('assignedTo', 'firstName lastName');

    // Update contact type if deal won
    if (stage === 'closed_won' && deal.contact) {
      await Contact.findByIdAndUpdate(deal.contact, { type: 'customer' });
    }

    res.json({ success: true, data: populated });
  } catch (error) { next(error); }
});

// DELETE /api/deals/:id
router.delete('/:id', protect, requirePermission(PERMISSIONS.DEALS_DELETE), auditLog('deal', 'delete'), async (req, res, next) => {
  try {
    const deal = await Deal.findByIdAndDelete(req.params.id);
    if (!deal) return res.status(404).json({ success: false, error: 'Deal not found' });
    res.json({ success: true, data: {} });
  } catch (error) { next(error); }
});

export default router;
