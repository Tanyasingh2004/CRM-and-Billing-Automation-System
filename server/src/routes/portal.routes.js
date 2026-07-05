import express from 'express';
import Subscription from '../models/Subscription.js';
import Invoice from '../models/Invoice.js';
import Contact from '../models/Contact.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Portal routes use the same protect middleware but scope data to the logged-in user's contact
// In a real app, portal users would have a separate auth mechanism

router.get('/subscriptions', protect, async (req, res, next) => {
  try {
    // Find contact associated with the user's email
    const contact = await Contact.findOne({ email: req.user.email });
    if (!contact) return res.json({ success: true, data: [] });

    const subscriptions = await Subscription.find({ customer: contact._id })
      .populate('plan')
      .sort('-createdAt');
    res.json({ success: true, data: subscriptions });
  } catch (error) { next(error); }
});

router.get('/invoices', protect, async (req, res, next) => {
  try {
    const contact = await Contact.findOne({ email: req.user.email });
    if (!contact) return res.json({ success: true, data: [] });

    const invoices = await Invoice.find({ customer: contact._id }).sort('-createdAt');
    res.json({ success: true, data: invoices });
  } catch (error) { next(error); }
});

router.get('/profile', protect, async (req, res, next) => {
  try {
    const contact = await Contact.findOne({ email: req.user.email });
    res.json({ success: true, data: { user: req.user, contact } });
  } catch (error) { next(error); }
});

export default router;
