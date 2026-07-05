import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
dotenv.config();

import User from '../models/User.js';
import Contact from '../models/Contact.js';
import Company from '../models/Company.js';
import Deal from '../models/Deal.js';
import Activity from '../models/Activity.js';
import Plan from '../models/Plan.js';
import Subscription from '../models/Subscription.js';
import Invoice from '../models/Invoice.js';
import WorkflowRule from '../models/WorkflowRule.js';
import DunningRule from '../models/DunningRule.js';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/tanya_crm';

const seed = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('🌱 Connected to MongoDB. Seeding...');

    // Clear existing data
    await Promise.all([
      User.deleteMany({}), Contact.deleteMany({}), Company.deleteMany({}),
      Deal.deleteMany({}), Activity.deleteMany({}), Plan.deleteMany({}),
      Subscription.deleteMany({}), Invoice.deleteMany({}),
      WorkflowRule.deleteMany({}), DunningRule.deleteMany({}),
    ]);

    // === USERS ===
    const users = await User.create([
      { email: 'admin@tanya.app', password: 'admin123', firstName: 'Sarah', lastName: 'Chen', role: 'admin' },
      { email: 'sales@tanya.app', password: 'sales123', firstName: 'James', lastName: 'Rodriguez', role: 'sales_rep' },
      { email: 'finance@tanya.app', password: 'finance123', firstName: 'Emily', lastName: 'Park', role: 'finance' },
      { email: 'manager@tanya.app', password: 'manager123', firstName: 'Michael', lastName: 'Thompson', role: 'manager' },
    ]);
    console.log(`✅ Created ${users.length} users`);

    // === COMPANIES ===
    const companies = await Company.create([
      { name: 'TechVista Solutions', domain: 'techvista.io', industry: 'Technology', size: '51-200', annualRevenue: 5000000 },
      { name: 'GreenLeaf Energy', domain: 'greenleaf.com', industry: 'Energy', size: '201-500', annualRevenue: 15000000 },
      { name: 'Atlas Consulting Group', domain: 'atlascg.com', industry: 'Consulting', size: '11-50', annualRevenue: 2000000 },
      { name: 'NovaMed Healthcare', domain: 'novamed.health', industry: 'Healthcare', size: '501-1000', annualRevenue: 50000000 },
      { name: 'PeakPoint Analytics', domain: 'peakpoint.ai', industry: 'Analytics', size: '11-50', annualRevenue: 3000000 },
      { name: 'Meridian Logistics', domain: 'meridianlog.com', industry: 'Logistics', size: '201-500', annualRevenue: 20000000 },
      { name: 'Cascade Financial', domain: 'cascadefinancial.com', industry: 'Finance', size: '51-200', annualRevenue: 10000000 },
      { name: 'Harbor Design Studio', domain: 'harbordesign.co', industry: 'Design', size: '1-10', annualRevenue: 500000 },
      { name: 'Zenith Manufacturing', domain: 'zenithmfg.com', industry: 'Manufacturing', size: '1001-5000', annualRevenue: 100000000 },
      { name: 'Skyline Real Estate', domain: 'skylinere.com', industry: 'Real Estate', size: '51-200', annualRevenue: 8000000 },
    ]);
    console.log(`✅ Created ${companies.length} companies`);

    // === CONTACTS ===
    const contactData = [
      { firstName: 'Alex', lastName: 'Morgan', email: 'alex.morgan@techvista.io', company: companies[0]._id, companyName: 'TechVista Solutions', jobTitle: 'CTO', type: 'customer', source: 'referral', tags: ['enterprise', 'tech'] },
      { firstName: 'Lisa', lastName: 'Wang', email: 'lisa.wang@techvista.io', company: companies[0]._id, companyName: 'TechVista Solutions', jobTitle: 'VP Engineering', type: 'customer', source: 'website', tags: ['tech'] },
      { firstName: 'David', lastName: 'Kim', email: 'david.kim@greenleaf.com', company: companies[1]._id, companyName: 'GreenLeaf Energy', jobTitle: 'CEO', type: 'customer', source: 'event', tags: ['enterprise', 'green'] },
      { firstName: 'Rachel', lastName: 'Adams', email: 'rachel@atlascg.com', company: companies[2]._id, companyName: 'Atlas Consulting Group', jobTitle: 'Managing Partner', type: 'prospect', source: 'linkedin', tags: ['consulting'] },
      { firstName: 'Tom', lastName: 'Bradley', email: 'tom.b@novamed.health', company: companies[3]._id, companyName: 'NovaMed Healthcare', jobTitle: 'CFO', type: 'prospect', source: 'cold_call', tags: ['healthcare', 'enterprise'] },
      { firstName: 'Sophie', lastName: 'Laurent', email: 'sophie@peakpoint.ai', company: companies[4]._id, companyName: 'PeakPoint Analytics', jobTitle: 'Head of Product', type: 'lead', source: 'website', tags: ['analytics', 'startup'] },
      { firstName: 'Marcus', lastName: 'Rivera', email: 'marcus@meridianlog.com', company: companies[5]._id, companyName: 'Meridian Logistics', jobTitle: 'Operations Director', type: 'lead', source: 'referral', tags: ['logistics'] },
      { firstName: 'Jennifer', lastName: 'Zhou', email: 'j.zhou@cascadefinancial.com', company: companies[6]._id, companyName: 'Cascade Financial', jobTitle: 'VP Finance', type: 'customer', source: 'event', tags: ['finance', 'enterprise'] },
      { firstName: 'Ryan', lastName: 'O\'Brien', email: 'ryan@harbordesign.co', company: companies[7]._id, companyName: 'Harbor Design Studio', jobTitle: 'Founder', type: 'prospect', source: 'website', tags: ['design', 'startup'] },
      { firstName: 'Nina', lastName: 'Patel', email: 'nina.patel@zenithmfg.com', company: companies[8]._id, companyName: 'Zenith Manufacturing', jobTitle: 'IT Director', type: 'customer', source: 'linkedin', tags: ['manufacturing', 'enterprise'] },
      { firstName: 'Carlos', lastName: 'Mendes', email: 'carlos@skylinere.com', company: companies[9]._id, companyName: 'Skyline Real Estate', jobTitle: 'Managing Director', type: 'lead', source: 'cold_call', tags: ['real-estate'] },
      { firstName: 'Emma', lastName: 'Watson', email: 'emma.w@techvista.io', company: companies[0]._id, companyName: 'TechVista Solutions', jobTitle: 'Product Manager', type: 'customer', source: 'referral', tags: ['tech'] },
      { firstName: 'Daniel', lastName: 'Foster', email: 'dfoster@greenleaf.com', company: companies[1]._id, companyName: 'GreenLeaf Energy', jobTitle: 'Head of Procurement', type: 'prospect', source: 'event', tags: ['green'] },
      { firstName: 'Aisha', lastName: 'Khalid', email: 'aisha.k@novamed.health', company: companies[3]._id, companyName: 'NovaMed Healthcare', jobTitle: 'CIO', type: 'lead', source: 'linkedin', tags: ['healthcare'] },
      { firstName: 'Jack', lastName: 'Morrison', email: 'jack.m@peakpoint.ai', company: companies[4]._id, companyName: 'PeakPoint Analytics', jobTitle: 'CEO', type: 'lead', source: 'website', tags: ['analytics'] },
    ];

    const contacts = await Contact.create(
      contactData.map((c, i) => ({
        ...c,
        assignedTo: users[i % 2 === 0 ? 1 : 0]._id,
        phone: `+1-555-${String(1000 + i).padStart(4, '0')}`,
        timeline: [
          { type: 'note', title: 'Initial contact', content: 'First interaction recorded.', user: users[1]._id },
        ],
        lastInteraction: new Date(Date.now() - Math.random() * 30 * 86400000),
      }))
    );
    console.log(`✅ Created ${contacts.length} contacts`);

    // === DEALS ===
    const stages = ['lead', 'qualified', 'demo', 'proposal', 'negotiation', 'closed_won', 'closed_lost'];
    const deals = await Deal.create([
      { title: 'TechVista Enterprise License', value: 48000, stage: 'closed_won', contact: contacts[0]._id, company: companies[0]._id, assignedTo: users[1]._id, closedDate: new Date(Date.now() - 15 * 86400000) },
      { title: 'GreenLeaf Annual Subscription', value: 36000, stage: 'closed_won', contact: contacts[2]._id, company: companies[1]._id, assignedTo: users[1]._id, closedDate: new Date(Date.now() - 30 * 86400000) },
      { title: 'Atlas Consulting Pilot', value: 12000, stage: 'proposal', contact: contacts[3]._id, company: companies[2]._id, assignedTo: users[0]._id, expectedCloseDate: new Date(Date.now() + 14 * 86400000) },
      { title: 'NovaMed Platform Deal', value: 120000, stage: 'negotiation', contact: contacts[4]._id, company: companies[3]._id, assignedTo: users[1]._id, expectedCloseDate: new Date(Date.now() + 7 * 86400000) },
      { title: 'PeakPoint Starter Plan', value: 5400, stage: 'demo', contact: contacts[5]._id, company: companies[4]._id, assignedTo: users[1]._id, expectedCloseDate: new Date(Date.now() + 21 * 86400000) },
      { title: 'Meridian Logistics Integration', value: 75000, stage: 'qualified', contact: contacts[6]._id, company: companies[5]._id, assignedTo: users[0]._id, expectedCloseDate: new Date(Date.now() + 45 * 86400000) },
      { title: 'Cascade Financial Suite', value: 60000, stage: 'closed_won', contact: contacts[7]._id, company: companies[6]._id, assignedTo: users[0]._id, closedDate: new Date(Date.now() - 60 * 86400000) },
      { title: 'Harbor Design Basic', value: 3600, stage: 'lead', contact: contacts[8]._id, company: companies[7]._id, assignedTo: users[1]._id, expectedCloseDate: new Date(Date.now() + 60 * 86400000) },
      { title: 'Zenith Manufacturing ERP', value: 250000, stage: 'proposal', contact: contacts[9]._id, company: companies[8]._id, assignedTo: users[1]._id, expectedCloseDate: new Date(Date.now() + 30 * 86400000) },
      { title: 'Skyline CRM Upgrade', value: 24000, stage: 'lead', contact: contacts[10]._id, company: companies[9]._id, assignedTo: users[0]._id, expectedCloseDate: new Date(Date.now() + 90 * 86400000) },
      { title: 'TechVista Add-on Modules', value: 18000, stage: 'demo', contact: contacts[1]._id, company: companies[0]._id, assignedTo: users[1]._id, expectedCloseDate: new Date(Date.now() + 10 * 86400000) },
      { title: 'NovaMed Training Package', value: 15000, stage: 'qualified', contact: contacts[13]._id, company: companies[3]._id, assignedTo: users[0]._id, expectedCloseDate: new Date(Date.now() + 35 * 86400000) },
      { title: 'GreenLeaf Expansion', value: 42000, stage: 'negotiation', contact: contacts[12]._id, company: companies[1]._id, assignedTo: users[1]._id, expectedCloseDate: new Date(Date.now() + 5 * 86400000) },
      { title: 'PeakPoint Premium Upgrade', value: 9600, stage: 'closed_lost', contact: contacts[14]._id, company: companies[4]._id, assignedTo: users[0]._id, closedDate: new Date(Date.now() - 10 * 86400000), lostReason: 'Budget constraints' },
    ]);
    console.log(`✅ Created ${deals.length} deals`);

    // === PLANS ===
    const plans = await Plan.create([
      { name: 'Starter', description: 'Perfect for small teams getting started', price: 29, interval: 'monthly', features: ['Up to 500 contacts', '2 user seats', 'Basic pipeline', 'Email integration', 'Standard support'], trialDays: 14, sortOrder: 1 },
      { name: 'Professional', description: 'For growing businesses that need more power', price: 79, interval: 'monthly', features: ['Up to 5,000 contacts', '10 user seats', 'Advanced pipeline', 'Email + Calendar sync', 'Custom reports', 'API access', 'Priority support'], isPopular: true, sortOrder: 2 },
      { name: 'Enterprise', description: 'Full-featured solution for large organizations', price: 199, interval: 'monthly', features: ['Unlimited contacts', 'Unlimited seats', 'Custom pipeline stages', 'Advanced automation', 'Dedicated account manager', 'SSO & SAML', 'SLA guarantee', '24/7 support'], sortOrder: 3 },
      { name: 'Starter Annual', description: 'Starter plan billed annually (save 20%)', price: 278, interval: 'annual', features: ['Up to 500 contacts', '2 user seats', 'Basic pipeline', 'Email integration', 'Standard support'], sortOrder: 4 },
      { name: 'Professional Annual', description: 'Professional plan billed annually (save 20%)', price: 758, interval: 'annual', features: ['Up to 5,000 contacts', '10 user seats', 'Advanced pipeline', 'Email + Calendar sync', 'Custom reports', 'API access', 'Priority support'], sortOrder: 5 },
    ]);
    console.log(`✅ Created ${plans.length} plans`);

    // === SUBSCRIPTIONS ===
    const now = new Date();
    const subscriptions = await Subscription.create([
      { customer: contacts[0]._id, plan: plans[2]._id, status: 'active', currentPeriodStart: new Date(now - 15 * 86400000), currentPeriodEnd: new Date(now.getTime() + 15 * 86400000), mrr: 199 },
      { customer: contacts[2]._id, plan: plans[1]._id, status: 'active', currentPeriodStart: new Date(now - 20 * 86400000), currentPeriodEnd: new Date(now.getTime() + 10 * 86400000), mrr: 79 },
      { customer: contacts[7]._id, plan: plans[2]._id, status: 'active', currentPeriodStart: new Date(now - 5 * 86400000), currentPeriodEnd: new Date(now.getTime() + 25 * 86400000), mrr: 199 },
      { customer: contacts[9]._id, plan: plans[4]._id, status: 'active', currentPeriodStart: new Date(now - 60 * 86400000), currentPeriodEnd: new Date(now.getTime() + 305 * 86400000), mrr: 63.17 },
      { customer: contacts[1]._id, plan: plans[0]._id, status: 'active', currentPeriodStart: new Date(now - 25 * 86400000), currentPeriodEnd: new Date(now.getTime() + 5 * 86400000), mrr: 29 },
      { customer: contacts[11]._id, plan: plans[1]._id, status: 'past_due', currentPeriodStart: new Date(now - 35 * 86400000), currentPeriodEnd: new Date(now - 5 * 86400000), mrr: 0 },
      { customer: contacts[12]._id, plan: plans[0]._id, status: 'canceled', currentPeriodStart: new Date(now - 45 * 86400000), currentPeriodEnd: new Date(now - 15 * 86400000), canceledAt: new Date(now - 15 * 86400000), mrr: 0 },
    ]);
    console.log(`✅ Created ${subscriptions.length} subscriptions`);

    // === INVOICES ===
    const invoices = await Invoice.create([
      { invoiceNumber: 'INV-2026-00001', customer: contacts[0]._id, subscription: subscriptions[0]._id, items: [{ description: 'Enterprise Plan - Monthly', quantity: 1, unitPrice: 199, amount: 199 }], subtotal: 199, total: 199, status: 'paid', dueDate: new Date(now - 10 * 86400000), paidDate: new Date(now - 12 * 86400000) },
      { invoiceNumber: 'INV-2026-00002', customer: contacts[2]._id, subscription: subscriptions[1]._id, items: [{ description: 'Professional Plan - Monthly', quantity: 1, unitPrice: 79, amount: 79 }], subtotal: 79, total: 79, status: 'paid', dueDate: new Date(now - 5 * 86400000), paidDate: new Date(now - 6 * 86400000) },
      { invoiceNumber: 'INV-2026-00003', customer: contacts[7]._id, subscription: subscriptions[2]._id, items: [{ description: 'Enterprise Plan - Monthly', quantity: 1, unitPrice: 199, amount: 199 }], subtotal: 199, total: 199, status: 'sent', dueDate: new Date(now.getTime() + 20 * 86400000) },
      { invoiceNumber: 'INV-2026-00004', customer: contacts[9]._id, subscription: subscriptions[3]._id, items: [{ description: 'Professional Annual Plan', quantity: 1, unitPrice: 758, amount: 758 }], subtotal: 758, total: 758, status: 'paid', dueDate: new Date(now - 55 * 86400000), paidDate: new Date(now - 57 * 86400000) },
      { invoiceNumber: 'INV-2026-00005', customer: contacts[1]._id, subscription: subscriptions[4]._id, items: [{ description: 'Starter Plan - Monthly', quantity: 1, unitPrice: 29, amount: 29 }], subtotal: 29, total: 29, status: 'sent', dueDate: new Date(now.getTime() + 5 * 86400000) },
      { invoiceNumber: 'INV-2026-00006', customer: contacts[11]._id, subscription: subscriptions[5]._id, items: [{ description: 'Professional Plan - Monthly', quantity: 1, unitPrice: 79, amount: 79 }], subtotal: 79, total: 79, status: 'overdue', dueDate: new Date(now - 5 * 86400000) },
      { invoiceNumber: 'INV-2026-00007', customer: contacts[0]._id, items: [{ description: 'Custom Integration Service', quantity: 10, unitPrice: 150, amount: 1500 }, { description: 'Training Session', quantity: 2, unitPrice: 500, amount: 1000 }], subtotal: 2500, total: 2500, status: 'draft', dueDate: new Date(now.getTime() + 30 * 86400000) },
      { invoiceNumber: 'INV-2026-00008', customer: contacts[7]._id, items: [{ description: 'Enterprise Plan - Monthly (Previous)', quantity: 1, unitPrice: 199, amount: 199 }], subtotal: 199, total: 199, status: 'paid', dueDate: new Date(now - 35 * 86400000), paidDate: new Date(now - 33 * 86400000) },
    ]);
    console.log(`✅ Created ${invoices.length} invoices`);

    // === ACTIVITIES ===
    const activities = await Activity.create([
      { type: 'call', title: 'Discovery call with Alex Morgan', contact: contacts[0]._id, deal: deals[0]._id, assignedTo: users[1]._id, dueDate: new Date(now - 20 * 86400000), isCompleted: true, completedDate: new Date(now - 20 * 86400000), priority: 'high', outcome: 'Agreed to enterprise demo' },
      { type: 'meeting', title: 'Quarterly review with GreenLeaf', contact: contacts[2]._id, assignedTo: users[1]._id, dueDate: new Date(now.getTime() + 3 * 86400000), priority: 'high', description: 'Review Q2 usage metrics and discuss expansion' },
      { type: 'email', title: 'Send proposal to Atlas Consulting', contact: contacts[3]._id, deal: deals[2]._id, assignedTo: users[0]._id, dueDate: new Date(now.getTime() + 1 * 86400000), priority: 'high' },
      { type: 'follow_up', title: 'Follow up with NovaMed on contract', contact: contacts[4]._id, deal: deals[3]._id, assignedTo: users[1]._id, dueDate: new Date(now - 2 * 86400000), priority: 'urgent', description: 'Waiting on legal review' },
      { type: 'task', title: 'Prepare demo environment for PeakPoint', contact: contacts[5]._id, deal: deals[4]._id, assignedTo: users[1]._id, dueDate: new Date(now.getTime() + 5 * 86400000), priority: 'medium' },
      { type: 'call', title: 'Initial call with Sophie Laurent', contact: contacts[5]._id, assignedTo: users[1]._id, dueDate: new Date(now - 5 * 86400000), isCompleted: true, completedDate: new Date(now - 5 * 86400000), priority: 'medium', outcome: 'Interested in demo' },
      { type: 'note', title: 'Budget discussion with Cascade', contact: contacts[7]._id, assignedTo: users[0]._id, dueDate: new Date(now - 1 * 86400000), isCompleted: true, completedDate: new Date(now - 1 * 86400000), priority: 'low', description: 'Budget approved for renewal' },
      { type: 'meeting', title: 'Zenith Manufacturing requirements gathering', contact: contacts[9]._id, deal: deals[8]._id, assignedTo: users[1]._id, dueDate: new Date(now.getTime() + 7 * 86400000), priority: 'high', description: '2-hour workshop to define integration requirements' },
      { type: 'task', title: 'Update CRM data for Skyline', contact: contacts[10]._id, assignedTo: users[0]._id, dueDate: new Date(now - 3 * 86400000), priority: 'low' },
      { type: 'follow_up', title: 'Check in with Ryan O\'Brien', contact: contacts[8]._id, deal: deals[7]._id, assignedTo: users[1]._id, dueDate: new Date(now.getTime() + 10 * 86400000), priority: 'medium' },
    ]);
    console.log(`✅ Created ${activities.length} activities`);

    // === WORKFLOW RULES ===
    const workflows = await WorkflowRule.create([
      {
        name: 'Overdue Invoice Follow-up',
        description: 'Create a task for the account manager when an invoice becomes overdue',
        trigger: 'invoice_overdue',
        conditions: [{ field: 'total', operator: 'greater_than', value: 50 }],
        actions: [{ type: 'create_task', config: { title: 'Follow up on overdue invoice', priority: 'high', dueInDays: 1 } }],
        isActive: true,
        createdBy: users[0]._id,
      },
      {
        name: 'Welcome New Customer',
        description: 'Send a welcome email when a deal is won',
        trigger: 'deal_won',
        conditions: [],
        actions: [{ type: 'send_email', config: { subject: 'Welcome to Tanya!', body: 'We\'re thrilled to have you on board.' } }],
        isActive: true,
        createdBy: users[0]._id,
      },
      {
        name: 'Payment Failed Alert',
        description: 'Notify the finance team when a payment fails',
        trigger: 'payment_failed',
        conditions: [],
        actions: [{ type: 'create_notification', config: { message: 'Payment failed - immediate attention required' } }],
        isActive: true,
        createdBy: users[0]._id,
      },
      {
        name: 'New Lead Assignment',
        description: 'Create a follow-up task when a new contact is created',
        trigger: 'contact_created',
        conditions: [{ field: 'type', operator: 'equals', value: 'lead' }],
        actions: [{ type: 'create_task', config: { title: 'Reach out to new lead', priority: 'medium', dueInDays: 2 } }],
        isActive: true,
        createdBy: users[0]._id,
      },
      {
        name: 'Quote Accepted Celebration',
        description: 'Notify the team when a quote is accepted',
        trigger: 'quote_accepted',
        conditions: [],
        actions: [{ type: 'create_notification', config: { message: '🎉 A quote has been accepted! New revenue incoming.' } }],
        isActive: true,
        createdBy: users[0]._id,
      },
    ]);
    console.log(`✅ Created ${workflows.length} workflow rules`);

    // === DUNNING RULES ===
    const dunningRules = await DunningRule.create([
      { name: 'Immediate Retry', dayAfterFailure: 0, action: 'retry_payment', sortOrder: 1, isActive: true },
      { name: 'Payment Failed Notification', dayAfterFailure: 1, action: 'send_email', emailTemplate: { subject: 'Payment failed - action required', body: 'Your recent payment could not be processed. Please update your payment method.' }, sortOrder: 2, isActive: true },
      { name: 'Second Retry', dayAfterFailure: 3, action: 'retry_payment', sortOrder: 3, isActive: true },
      { name: 'Warning Email', dayAfterFailure: 3, action: 'send_email', emailTemplate: { subject: 'Urgent: Update your payment method', body: 'We\'ve been unable to process your payment. Please update your payment method to avoid service interruption.' }, sortOrder: 4, isActive: true },
      { name: 'Final Notice', dayAfterFailure: 7, action: 'send_email', emailTemplate: { subject: 'Final notice: Account suspension warning', body: 'Your account will be suspended in 7 days if payment is not received.' }, sortOrder: 5, isActive: true },
      { name: 'Suspend Account', dayAfterFailure: 14, action: 'suspend_account', sortOrder: 6, isActive: true },
    ]);
    console.log(`✅ Created ${dunningRules.length} dunning rules`);

    console.log('\n✨ Seeding complete!\n');
    console.log('📋 Login credentials:');
    console.log('  Admin:     admin@tanya.app / admin123');
    console.log('  Sales Rep: sales@tanya.app / sales123');
    console.log('  Finance:   finance@tanya.app / finance123');
    console.log('  Manager:   manager@tanya.app / manager123\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seed();
