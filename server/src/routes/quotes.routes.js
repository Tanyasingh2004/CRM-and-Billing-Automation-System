import express from 'express';
import Quote from '../models/Quote.js';
import Deal from '../models/Deal.js';
import Invoice from '../models/Invoice.js';
import Subscription from '../models/Subscription.js';
import Contact from '../models/Contact.js';
import { protect } from '../middleware/auth.js';
import { requirePermission } from '../middleware/rbac.js';
import { auditLog } from '../middleware/audit.js';
import { PERMISSIONS } from '../config/permissions.js';

const router = express.Router();

router.get('/', protect, requirePermission(PERMISSIONS.QUOTES_READ), async (req, res, next) => {
  try {
    const { status, customer, page = 1, limit = 20 } = req.query;
    const query = {};
    if (status) query.status = status;
    if (customer) query.customer = customer;

    const total = await Quote.countDocuments(query);
    const quotes = await Quote.find(query)
      .populate('customer', 'firstName lastName email companyName')
      .populate('deal', 'title value stage')
      .populate('createdBy', 'firstName lastName')
      .sort('-createdAt')
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({ success: true, data: quotes, pagination: { page: parseInt(page), limit: parseInt(limit), total, pages: Math.ceil(total / limit) } });
  } catch (error) { next(error); }
});

router.get('/:id', protect, requirePermission(PERMISSIONS.QUOTES_READ), async (req, res, next) => {
  try {
    const quote = await Quote.findById(req.params.id)
      .populate('customer', 'firstName lastName email phone companyName address')
      .populate('deal', 'title value stage')
      .populate('createdBy', 'firstName lastName');
    if (!quote) return res.status(404).json({ success: false, error: 'Quote not found' });
    res.json({ success: true, data: quote });
  } catch (error) { next(error); }
});

// Public route - client views quote via token
router.get('/public/:token', async (req, res, next) => {
  try {
    const quote = await Quote.findOne({ publicToken: req.params.token })
      .populate('customer', 'firstName lastName email companyName')
      .populate('createdBy', 'firstName lastName');
    if (!quote) return res.status(404).json({ success: false, error: 'Quote not found' });
    
    // Mark as viewed
    if (quote.status === 'sent') {
      quote.status = 'viewed';
      await quote.save();
    }

    res.json({ success: true, data: quote });
  } catch (error) { next(error); }
});

router.post('/', protect, requirePermission(PERMISSIONS.QUOTES_WRITE), auditLog('quote', 'create'), async (req, res, next) => {
  try {
    const quote = await Quote.create({ ...req.body, createdBy: req.user._id });
    const populated = await Quote.findById(quote._id)
      .populate('customer', 'firstName lastName email')
      .populate('deal', 'title');
    res.status(201).json({ success: true, data: populated });
  } catch (error) { next(error); }
});

router.put('/:id', protect, requirePermission(PERMISSIONS.QUOTES_WRITE), auditLog('quote', 'update'), async (req, res, next) => {
  try {
    const quote = await Quote.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!quote) return res.status(404).json({ success: false, error: 'Quote not found' });
    res.json({ success: true, data: quote });
  } catch (error) { next(error); }
});

router.post('/:id/send', protect, requirePermission(PERMISSIONS.QUOTES_WRITE), auditLog('quote', 'send'), async (req, res, next) => {
  try {
    const quote = await Quote.findByIdAndUpdate(req.params.id, { status: 'sent' }, { new: true });
    if (!quote) return res.status(404).json({ success: false, error: 'Quote not found' });
    console.log(`📧 Quote ${quote.quoteNumber} sent. Public link: /quotes/public/${quote.publicToken}`);
    res.json({ success: true, data: quote });
  } catch (error) { next(error); }
});

// Quote-to-Cash: Accept quote → create invoice → start billing
router.post('/public/:token/accept', async (req, res, next) => {
  try {
    const quote = await Quote.findOne({ publicToken: req.params.token });
    if (!quote) return res.status(404).json({ success: false, error: 'Quote not found' });
    if (quote.status === 'accepted') return res.status(400).json({ success: false, error: 'Quote already accepted' });
    if (new Date() > quote.validUntil) {
      quote.status = 'expired';
      await quote.save();
      return res.status(400).json({ success: false, error: 'Quote has expired' });
    }

    // Accept quote
    quote.status = 'accepted';
    quote.signedAt = new Date();
    quote.signedBy = req.body.signedBy || '';
    quote.signatureData = req.body.signatureData || '';
    await quote.save();

    // Create invoice from quote
    const invoice = await Invoice.create({
      customer: quote.customer,
      items: quote.items.map(item => ({
        description: item.description,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        amount: item.amount,
      })),
      subtotal: quote.subtotal,
      taxRate: quote.taxRate,
      tax: quote.tax,
      total: quote.total,
      dueDate: new Date(Date.now() + 30 * 86400000),
      status: 'sent',
      sentAt: new Date(),
      notes: `Generated from quote ${quote.quoteNumber}`,
    });

    // Update deal to closed_won
    if (quote.deal) {
      const deal = await Deal.findById(quote.deal);
      if (deal) {
        deal.stage = 'closed_won';
        await deal.save();
      }
    }

    // Update contact to customer
    await Contact.findByIdAndUpdate(quote.customer, { type: 'customer' });

    res.json({ success: true, data: { quote, invoice }, message: 'Quote accepted! Invoice has been generated.' });
  } catch (error) { next(error); }
});

router.post('/public/:token/reject', async (req, res, next) => {
  try {
    const quote = await Quote.findOneAndUpdate(
      { publicToken: req.params.token },
      { status: 'rejected' },
      { new: true }
    );
    if (!quote) return res.status(404).json({ success: false, error: 'Quote not found' });
    res.json({ success: true, data: quote });
  } catch (error) { next(error); }
});

export default router;
