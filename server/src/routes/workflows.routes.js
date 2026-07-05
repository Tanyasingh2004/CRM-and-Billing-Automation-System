import express from 'express';
import WorkflowRule from '../models/WorkflowRule.js';
import { protect } from '../middleware/auth.js';
import { requirePermission } from '../middleware/rbac.js';
import { auditLog } from '../middleware/audit.js';
import { PERMISSIONS } from '../config/permissions.js';

const router = express.Router();

const AVAILABLE_TRIGGERS = [
  { value: 'invoice_overdue', label: 'Invoice becomes overdue', category: 'billing' },
  { value: 'invoice_paid', label: 'Invoice is paid', category: 'billing' },
  { value: 'invoice_created', label: 'Invoice is created', category: 'billing' },
  { value: 'deal_stage_changed', label: 'Deal stage changes', category: 'crm' },
  { value: 'deal_won', label: 'Deal is won', category: 'crm' },
  { value: 'deal_lost', label: 'Deal is lost', category: 'crm' },
  { value: 'payment_failed', label: 'Payment fails', category: 'billing' },
  { value: 'payment_received', label: 'Payment is received', category: 'billing' },
  { value: 'subscription_created', label: 'Subscription is created', category: 'billing' },
  { value: 'subscription_canceled', label: 'Subscription is canceled', category: 'billing' },
  { value: 'contact_created', label: 'New contact is created', category: 'crm' },
  { value: 'quote_accepted', label: 'Quote is accepted', category: 'bridge' },
  { value: 'quote_rejected', label: 'Quote is rejected', category: 'bridge' },
];

const AVAILABLE_ACTIONS = [
  { value: 'create_task', label: 'Create a task', fields: ['title', 'description', 'assignedTo', 'dueInDays', 'priority'] },
  { value: 'send_email', label: 'Send an email', fields: ['to', 'subject', 'body'] },
  { value: 'update_field', label: 'Update a field', fields: ['entity', 'field', 'value'] },
  { value: 'create_notification', label: 'Create notification', fields: ['message', 'userId'] },
  { value: 'webhook', label: 'Call webhook URL', fields: ['url', 'method', 'headers'] },
];

router.get('/triggers', protect, (req, res) => {
  res.json({ success: true, data: AVAILABLE_TRIGGERS });
});

router.get('/actions', protect, (req, res) => {
  res.json({ success: true, data: AVAILABLE_ACTIONS });
});

router.get('/', protect, requirePermission(PERMISSIONS.WORKFLOWS_READ), async (req, res, next) => {
  try {
    const workflows = await WorkflowRule.find()
      .populate('createdBy', 'firstName lastName')
      .sort('-createdAt');
    res.json({ success: true, data: workflows });
  } catch (error) { next(error); }
});

router.get('/:id', protect, requirePermission(PERMISSIONS.WORKFLOWS_READ), async (req, res, next) => {
  try {
    const workflow = await WorkflowRule.findById(req.params.id).populate('createdBy', 'firstName lastName');
    if (!workflow) return res.status(404).json({ success: false, error: 'Workflow not found' });
    res.json({ success: true, data: workflow });
  } catch (error) { next(error); }
});

router.post('/', protect, requirePermission(PERMISSIONS.WORKFLOWS_WRITE), auditLog('workflow', 'create'), async (req, res, next) => {
  try {
    const workflow = await WorkflowRule.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ success: true, data: workflow });
  } catch (error) { next(error); }
});

router.put('/:id', protect, requirePermission(PERMISSIONS.WORKFLOWS_WRITE), auditLog('workflow', 'update'), async (req, res, next) => {
  try {
    const workflow = await WorkflowRule.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!workflow) return res.status(404).json({ success: false, error: 'Workflow not found' });
    res.json({ success: true, data: workflow });
  } catch (error) { next(error); }
});

router.delete('/:id', protect, requirePermission(PERMISSIONS.WORKFLOWS_WRITE), auditLog('workflow', 'delete'), async (req, res, next) => {
  try {
    await WorkflowRule.findByIdAndDelete(req.params.id);
    res.json({ success: true, data: {} });
  } catch (error) { next(error); }
});

export default router;
