import express from 'express';
import Deal from '../models/Deal.js';
import Invoice from '../models/Invoice.js';
import Subscription from '../models/Subscription.js';
import Contact from '../models/Contact.js';
import { protect } from '../middleware/auth.js';
import { requirePermission } from '../middleware/rbac.js';
import { PERMISSIONS } from '../config/permissions.js';

const router = express.Router();

// GET /api/analytics/dashboard - All KPIs combined
router.get('/dashboard', protect, requirePermission(PERMISSIONS.ANALYTICS_READ), async (req, res, next) => {
  try {
    // MRR
    const activeSubs = await Subscription.find({ status: { $in: ['active', 'trialing'] } }).populate('plan');
    const mrr = activeSubs.reduce((sum, sub) => {
      if (!sub.plan) return sum;
      let monthly = sub.plan.price;
      if (sub.plan.interval === 'quarterly') monthly = sub.plan.price / 3;
      else if (sub.plan.interval === 'annual') monthly = sub.plan.price / 12;
      return sum + monthly * (sub.quantity || 1);
    }, 0);

    // Revenue
    const totalRevenue = await Invoice.aggregate([
      { $match: { status: 'paid' } },
      { $group: { _id: null, total: { $sum: '$total' } } },
    ]);

    // Customers
    const totalCustomers = await Contact.countDocuments({ type: 'customer' });
    const totalLeads = await Contact.countDocuments({ type: 'lead' });
    const totalContacts = await Contact.countDocuments();

    // Churn (canceled subscriptions this month vs total)
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);
    const canceledThisMonth = await Subscription.countDocuments({ status: 'canceled', canceledAt: { $gte: startOfMonth } });
    const totalActiveSubs = await Subscription.countDocuments({ status: { $in: ['active', 'trialing'] } });
    const churnRate = totalActiveSubs > 0 ? Math.round((canceledThisMonth / (totalActiveSubs + canceledThisMonth)) * 100 * 10) / 10 : 0;

    // LTV (simplified: Average revenue per customer / churn rate)
    const avgRevenuePerCustomer = totalCustomers > 0 ? (totalRevenue[0]?.total || 0) / totalCustomers : 0;
    const ltv = Math.round(avgRevenuePerCustomer);

    // Pipeline
    const pipelineValue = await Deal.aggregate([
      { $match: { stage: { $nin: ['closed_won', 'closed_lost'] } } },
      { $group: { _id: null, total: { $sum: '$value' }, count: { $sum: 1 } } },
    ]);

    // Won deals this month
    const wonThisMonth = await Deal.aggregate([
      { $match: { stage: 'closed_won', closedDate: { $gte: startOfMonth } } },
      { $group: { _id: null, total: { $sum: '$value' }, count: { $sum: 1 } } },
    ]);

    // Overdue invoices
    const overdueInvoices = await Invoice.countDocuments({ status: 'overdue' });
    const overdueAmount = await Invoice.aggregate([
      { $match: { status: 'overdue' } },
      { $group: { _id: null, total: { $sum: '$total' } } },
    ]);

    res.json({
      success: true,
      data: {
        mrr: Math.round(mrr * 100) / 100,
        arr: Math.round(mrr * 12 * 100) / 100,
        totalRevenue: totalRevenue[0]?.total || 0,
        churnRate,
        ltv,
        totalCustomers,
        totalLeads,
        totalContacts,
        activeSubscriptions: totalActiveSubs,
        pipelineValue: pipelineValue[0]?.total || 0,
        pipelineDeals: pipelineValue[0]?.count || 0,
        wonThisMonth: wonThisMonth[0]?.total || 0,
        wonDealsCount: wonThisMonth[0]?.count || 0,
        overdueInvoices,
        overdueAmount: overdueAmount[0]?.total || 0,
      },
    });
  } catch (error) { next(error); }
});

// GET /api/analytics/revenue - Revenue over time
router.get('/revenue', protect, requirePermission(PERMISSIONS.ANALYTICS_READ), async (req, res, next) => {
  try {
    const { months = 12 } = req.query;
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - parseInt(months));

    const revenue = await Invoice.aggregate([
      { $match: { status: 'paid', paidDate: { $gte: startDate } } },
      {
        $group: {
          _id: { year: { $year: '$paidDate' }, month: { $month: '$paidDate' } },
          total: { $sum: '$total' },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    res.json({ success: true, data: revenue });
  } catch (error) { next(error); }
});

// GET /api/analytics/pipeline
router.get('/pipeline', protect, requirePermission(PERMISSIONS.ANALYTICS_READ), async (req, res, next) => {
  try {
    const pipeline = await Deal.aggregate([
      { $group: { _id: '$stage', count: { $sum: 1 }, totalValue: { $sum: '$value' } } },
      { $sort: { _id: 1 } },
    ]);
    res.json({ success: true, data: pipeline });
  } catch (error) { next(error); }
});

// GET /api/analytics/sales-performance
router.get('/sales-performance', protect, requirePermission(PERMISSIONS.ANALYTICS_READ), async (req, res, next) => {
  try {
    const performance = await Deal.aggregate([
      { $match: { stage: 'closed_won' } },
      {
        $group: {
          _id: '$assignedTo',
          totalDeals: { $sum: 1 },
          totalRevenue: { $sum: '$value' },
          avgDealSize: { $avg: '$value' },
        },
      },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'user',
        },
      },
      { $unwind: '$user' },
      {
        $project: {
          userName: { $concat: ['$user.firstName', ' ', '$user.lastName'] },
          totalDeals: 1,
          totalRevenue: 1,
          avgDealSize: { $round: ['$avgDealSize', 2] },
        },
      },
      { $sort: { totalRevenue: -1 } },
    ]);
    res.json({ success: true, data: performance });
  } catch (error) { next(error); }
});

export default router;
