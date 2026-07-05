const fs = require('fs');

const firstNames = ['John', 'Jane', 'Michael', 'Emily', 'David', 'Sarah', 'James', 'Jessica', 'Robert', 'Lisa', 'William', 'Karen', 'Richard', 'Nancy', 'Joseph', 'Betty', 'Thomas', 'Margaret', 'Charles', 'Sandra', 'Christopher', 'Ashley', 'Daniel', 'Kimberly', 'Matthew', 'Donna', 'Anthony', 'Carol', 'Mark', 'Michelle'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson'];
const companies = ['Acme Corp', 'Globex', 'Initech', 'Soylent', 'InGen', 'Umbrella', 'Stark Ind', 'Wayne Ent', 'Cyberdyne', 'Massive Dynamic', 'Oscorp', 'Gekko', 'Tyrell', 'Weyland', 'LexCorp', 'Hooli', 'Pied Piper', 'Aviato', 'Dunder Mifflin', 'Wernham Hogg', 'MomCorp', 'Krusty Krab', 'Los Pollos', 'Vandelay', 'Bluth Co', 'Strickland', 'MacMillan', 'Prestige', 'Nakatomi', 'Omni'];

const contacts = [];
const deals = [];
const activities = [];
const invoices = [];
const subscriptions = [];
const quotes = [];
const plans = [
  { _id: 'p1', name: 'Starter', price: 29, interval: 'monthly', isActive: true, features: ['Up to 5 users', 'Basic support'] },
  { _id: 'p2', name: 'Pro', price: 99, interval: 'monthly', isActive: true, features: ['Unlimited users', 'Priority support', 'Advanced analytics'] },
  { _id: 'p3', name: 'Enterprise', price: 299, interval: 'monthly', isActive: true, features: ['Custom limits', '24/7 support', 'Dedicated CSM'] },
  { _id: 'p4', name: 'Starter (Annual)', price: 290, interval: 'annual', isActive: true, features: ['Up to 5 users', 'Basic support', '2 months free'] },
  { _id: 'p5', name: 'Pro (Annual)', price: 990, interval: 'annual', isActive: true, features: ['Unlimited users', 'Priority support', 'Advanced analytics', '2 months free'] },
  { _id: 'p6', name: 'Enterprise (Annual)', price: 2990, interval: 'annual', isActive: true, features: ['Custom limits', '24/7 support', 'Dedicated CSM', '2 months free'] }
];

const types = ['lead', 'prospect', 'customer', 'churned'];
const stages = ['lead', 'qualified', 'proposal', 'negotiation', 'closed_won', 'closed_lost'];
const actTypes = ['call', 'email', 'meeting', 'task'];
const invStatuses = ['paid', 'pending', 'overdue', 'draft'];
const subStatuses = ['active', 'past_due', 'canceled', 'trialing'];

for (let i = 0; i < 35; i++) {
  const contact = {
    _id: `c${i+1}`,
    firstName: firstNames[i % firstNames.length],
    lastName: lastNames[i % lastNames.length],
    email: `${firstNames[i % firstNames.length].toLowerCase()}.${lastNames[i % lastNames.length].toLowerCase()}@example.com`,
    companyName: companies[i % companies.length],
    type: types[i % types.length],
    phone: `555-${Math.floor(1000 + Math.random() * 9000)}`
  };
  contacts.push(contact);

  deals.push({
    _id: `d${i+1}`,
    title: `${contact.companyName} License`,
    value: Math.floor(1000 + Math.random() * 20000),
    stage: stages[i % stages.length],
    contact: contact,
    expectedCloseDate: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
  });

  activities.push({
    _id: `act${i+1}`,
    type: actTypes[i % actTypes.length],
    title: `${actTypes[i % actTypes.length].toUpperCase()} with ${contact.firstName}`,
    dueDate: new Date(Date.now() + (Math.random() - 0.5) * 10 * 24 * 60 * 60 * 1000).toISOString(),
    isCompleted: Math.random() > 0.5,
    contact: contact
  });

  invoices.push({
    _id: `inv${i+1}`,
    invoiceNumber: `INV-2023-${(i+1).toString().padStart(3, '0')}`,
    customer: contact,
    amount: Math.floor(50 + Math.random() * 5000),
    status: invStatuses[i % invStatuses.length],
    dueDate: new Date(Date.now() + (Math.random() - 0.2) * 30 * 24 * 60 * 60 * 1000).toISOString()
  });

  const plan = plans[i % plans.length];
  subscriptions.push({
    _id: `sub${i+1}`,
    customer: contact,
    plan: plan,
    status: subStatuses[i % subStatuses.length],
    currentPeriodEnd: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
    amount: plan.price
  });

  quotes.push({
    _id: `q${i+1}`,
    quoteNumber: `QT-2023-${(i+1).toString().padStart(3, '0')}`,
    customer: contact,
    total: Math.floor(500 + Math.random() * 10000),
    status: i % 3 === 0 ? 'accepted' : (i % 3 === 1 ? 'draft' : 'sent'),
    validUntil: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString()
  });
}

const fileContent = `export const generateDemoData = () => {
  const user = {
    _id: 'user_1',
    email: 'demo@tanya.app',
    firstName: 'Demo',
    lastName: 'User',
    role: 'admin',
    avatar: 'https://i.pravatar.cc/150?u=demo@tanya.app',
    isActive: true
  };

  const dashboard = {
    mrr: 12500,
    arr: 150000,
    totalCustomers: 42,
    activeSubscriptions: 38,
    pipelineValue: 45000,
    pipelineDeals: 12,
    churnRate: 2.5,
    wonThisMonth: 8500,
    wonDealsCount: 3,
    totalRevenue: 125400,
    overdueInvoices: 2,
    overdueAmount: 1500,
    activeDeals: 45,
    conversionRate: 68,
    recentActivities: []
  };

  const revenue = [
    { _id: { year: 2023, month: 1 }, total: 4000, count: 5 },
    { _id: { year: 2023, month: 2 }, total: 3000, count: 4 },
    { _id: { year: 2023, month: 3 }, total: 2000, count: 3 },
    { _id: { year: 2023, month: 4 }, total: 2780, count: 4 },
    { _id: { year: 2023, month: 5 }, total: 1890, count: 2 },
    { _id: { year: 2023, month: 6 }, total: 2390, count: 3 },
    { _id: { year: 2023, month: 7 }, total: 3490, count: 5 },
  ];

  const pipeline = [
    { _id: 'lead', totalValue: 40000, count: 12 },
    { _id: 'qualified', totalValue: 30000, count: 8 },
    { _id: 'proposal', totalValue: 20000, count: 5 },
    { _id: 'negotiation', totalValue: 10000, count: 2 }
  ];

  const plans = ${JSON.stringify(plans, null, 4)};
  const contacts = ${JSON.stringify(contacts, null, 4)};
  const deals = ${JSON.stringify(deals, null, 4)};
  const activities = ${JSON.stringify(activities, null, 4)};
  const subscriptions = ${JSON.stringify(subscriptions, null, 4)};
  const invoices = ${JSON.stringify(invoices, null, 4)};
  const quotes = ${JSON.stringify(quotes, null, 4)};

  dashboard.recentActivities = activities.slice(0, 5);

  return { user, dashboard, revenue, pipeline, contacts, deals, activities, plans, subscriptions, invoices, quotes };
};
`;

fs.writeFileSync('src/utils/mockData.js', fileContent);
console.log('Successfully generated large mock data');
