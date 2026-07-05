import express from 'express';
import Invoice from '../models/Invoice.js';
import { protect } from '../middleware/auth.js';
import { requirePermission } from '../middleware/rbac.js';
import { auditLog, captureBeforeState } from '../middleware/audit.js';
import { PERMISSIONS } from '../config/permissions.js';

const router = express.Router();

router.get('/', protect, requirePermission(PERMISSIONS.INVOICES_READ), async (req, res, next) => {
  try {
    const { page = 1, limit = 20, status, customer, sort = '-createdAt' } = req.query;
    const query = {};
    if (status) query.status = status;
    if (customer) query.customer = customer;

    const total = await Invoice.countDocuments(query);
    const invoices = await Invoice.find(query)
      .populate('customer', 'firstName lastName email companyName')
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({ success: true, data: invoices, pagination: { page: parseInt(page), limit: parseInt(limit), total, pages: Math.ceil(total / limit) } });
  } catch (error) { next(error); }
});

router.get('/stats', protect, requirePermission(PERMISSIONS.INVOICES_READ), async (req, res, next) => {
  try {
    const stats = await Invoice.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 }, total: { $sum: '$total' } } },
    ]);
    const totalRevenue = await Invoice.aggregate([
      { $match: { status: 'paid' } },
      { $group: { _id: null, total: { $sum: '$total' } } },
    ]);
    const overdueAmount = await Invoice.aggregate([
      { $match: { status: 'overdue' } },
      { $group: { _id: null, total: { $sum: '$total' } } },
    ]);

    res.json({ success: true, data: { byStatus: stats, totalRevenue: totalRevenue[0]?.total || 0, overdueAmount: overdueAmount[0]?.total || 0 } });
  } catch (error) { next(error); }
});

router.get('/:id', protect, requirePermission(PERMISSIONS.INVOICES_READ), async (req, res, next) => {
  try {
    const invoice = await Invoice.findById(req.params.id)
      .populate('customer', 'firstName lastName email phone companyName address')
      .populate('subscription');
    if (!invoice) return res.status(404).json({ success: false, error: 'Invoice not found' });
    res.json({ success: true, data: invoice });
  } catch (error) { next(error); }
});

router.post('/', protect, requirePermission(PERMISSIONS.INVOICES_WRITE), auditLog('invoice', 'create'), async (req, res, next) => {
  try {
    const invoice = await Invoice.create(req.body);
    const populated = await Invoice.findById(invoice._id).populate('customer', 'firstName lastName email');
    res.status(201).json({ success: true, data: populated });
  } catch (error) { next(error); }
});

router.put('/:id', protect, requirePermission(PERMISSIONS.INVOICES_WRITE), captureBeforeState(Invoice), auditLog('invoice', 'update'), async (req, res, next) => {
  try {
    const invoice = await Invoice.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
      .populate('customer', 'firstName lastName email');
    if (!invoice) return res.status(404).json({ success: false, error: 'Invoice not found' });
    res.json({ success: true, data: invoice });
  } catch (error) { next(error); }
});

router.post('/:id/send', protect, requirePermission(PERMISSIONS.INVOICES_WRITE), auditLog('invoice', 'send'), async (req, res, next) => {
  try {
    const invoice = await Invoice.findByIdAndUpdate(req.params.id, { status: 'sent', sentAt: new Date() }, { new: true })
      .populate('customer', 'firstName lastName email');
    if (!invoice) return res.status(404).json({ success: false, error: 'Invoice not found' });
    // TODO: Send email with PDF attachment
    console.log(`📧 Invoice ${invoice.invoiceNumber} sent to ${invoice.customer.email}`);
    res.json({ success: true, data: invoice });
  } catch (error) { next(error); }
});

router.post('/:id/pay', protect, requirePermission(PERMISSIONS.PAYMENTS_WRITE), auditLog('invoice', 'payment'), async (req, res, next) => {
  try {
    const invoice = await Invoice.findByIdAndUpdate(req.params.id, {
      status: 'paid',
      paidDate: new Date(),
      paymentMethod: req.body.paymentMethod || 'manual',
    }, { new: true }).populate('customer', 'firstName lastName email');
    if (!invoice) return res.status(404).json({ success: false, error: 'Invoice not found' });
    res.json({ success: true, data: invoice });
  } catch (error) { next(error); }
});

router.post('/:id/void', protect, requirePermission(PERMISSIONS.INVOICES_WRITE), auditLog('invoice', 'status_change'), async (req, res, next) => {
  try {
    const invoice = await Invoice.findByIdAndUpdate(req.params.id, { status: 'void' }, { new: true });
    if (!invoice) return res.status(404).json({ success: false, error: 'Invoice not found' });
    res.json({ success: true, data: invoice });
  } catch (error) { next(error); }
});

router.delete('/:id', protect, requirePermission(PERMISSIONS.INVOICES_DELETE), auditLog('invoice', 'delete'), async (req, res, next) => {
  try {
    await Invoice.findByIdAndDelete(req.params.id);
    res.json({ success: true, data: {} });
  } catch (error) { next(error); }
});

export default router;
