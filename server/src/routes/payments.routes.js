import express from 'express';
import { protect } from '../middleware/auth.js';
import { requirePermission } from '../middleware/rbac.js';
import { PERMISSIONS } from '../config/permissions.js';
import env from '../config/env.js';

const router = express.Router();

// Mock payment provider
const mockPayments = new Map();

router.post('/create-intent', protect, requirePermission(PERMISSIONS.PAYMENTS_WRITE), async (req, res, next) => {
  try {
    const { amount, currency = 'usd', customerId, invoiceId } = req.body;

    if (env.useStripe) {
      // Real Stripe integration
      const stripe = (await import('stripe')).default(env.STRIPE_SECRET_KEY);
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100),
        currency,
        metadata: { customerId, invoiceId },
      });
      res.json({ success: true, data: { clientSecret: paymentIntent.client_secret, id: paymentIntent.id } });
    } else {
      // Mock provider
      const id = `mock_pi_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      mockPayments.set(id, { id, amount, currency, status: 'requires_confirmation', customerId, invoiceId, created: new Date() });
      res.json({ success: true, data: { clientSecret: `${id}_secret`, id } });
    }
  } catch (error) { next(error); }
});

router.post('/confirm', protect, requirePermission(PERMISSIONS.PAYMENTS_WRITE), async (req, res, next) => {
  try {
    const { paymentIntentId } = req.body;

    if (env.useStripe) {
      const stripe = (await import('stripe')).default(env.STRIPE_SECRET_KEY);
      const pi = await stripe.paymentIntents.confirm(paymentIntentId);
      res.json({ success: true, data: { status: pi.status, id: pi.id } });
    } else {
      const payment = mockPayments.get(paymentIntentId);
      if (!payment) return res.status(404).json({ success: false, error: 'Payment not found' });
      // Simulate 90% success rate
      const succeeded = Math.random() > 0.1;
      payment.status = succeeded ? 'succeeded' : 'failed';
      res.json({ success: true, data: { status: payment.status, id: payment.id } });
    }
  } catch (error) { next(error); }
});

router.get('/:id', protect, requirePermission(PERMISSIONS.PAYMENTS_READ), async (req, res, next) => {
  try {
    if (env.useStripe) {
      const stripe = (await import('stripe')).default(env.STRIPE_SECRET_KEY);
      const pi = await stripe.paymentIntents.retrieve(req.params.id);
      res.json({ success: true, data: pi });
    } else {
      const payment = mockPayments.get(req.params.id);
      if (!payment) return res.status(404).json({ success: false, error: 'Payment not found' });
      res.json({ success: true, data: payment });
    }
  } catch (error) { next(error); }
});

router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  if (env.useStripe) {
    try {
      const stripe = (await import('stripe')).default(env.STRIPE_SECRET_KEY);
      const sig = req.headers['stripe-signature'];
      const event = stripe.webhooks.constructEvent(req.body, sig, env.STRIPE_WEBHOOK_SECRET);
      
      switch (event.type) {
        case 'payment_intent.succeeded':
          console.log('✅ Payment succeeded:', event.data.object.id);
          break;
        case 'payment_intent.payment_failed':
          console.log('❌ Payment failed:', event.data.object.id);
          break;
      }
      res.json({ received: true });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  } else {
    res.json({ received: true });
  }
});

export default router;
