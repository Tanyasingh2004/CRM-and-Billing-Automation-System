import axios from 'axios';
import { generateDemoData } from './mockData.js';

const mockData = generateDemoData();

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

// Response interceptor - handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('tanya_token');
      localStorage.removeItem('tanya_user');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// MOCK API OVERRIDES
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const getMockResponse = (url) => {
  if (url === '/auth/me') return { success: true, data: mockData.user };
  if (url === '/auth/login') return { success: true, data: { ...mockData.user, token: 'mock-token' } };
  
  if (url.includes('/analytics/dashboard')) return { success: true, data: mockData.dashboard };
  if (url.includes('/analytics/revenue')) return { success: true, data: mockData.revenue };
  if (url.includes('/analytics/pipeline')) return { success: true, data: mockData.pipeline };
  
  const pag = { page: 1, pages: 1, total: 10 };
  
  if (url.includes('/contacts')) return { success: true, data: mockData.contacts, pagination: { ...pag, total: mockData.contacts.length } };
  
  if (url.includes('/deals/pipeline')) {
    const pipelineData = {
      lead: { deals: [], count: 0, totalValue: 0 },
      qualified: { deals: [], count: 0, totalValue: 0 },
      proposal: { deals: [], count: 0, totalValue: 0 },
      negotiation: { deals: [], count: 0, totalValue: 0 },
      closed_won: { deals: [], count: 0, totalValue: 0 },
      closed_lost: { deals: [], count: 0, totalValue: 0 },
    };
    mockData.deals.forEach(deal => {
      if (pipelineData[deal.stage]) {
        pipelineData[deal.stage].deals.push(deal);
        pipelineData[deal.stage].count++;
        pipelineData[deal.stage].totalValue += deal.value || 0;
      }
    });
    return { success: true, data: pipelineData };
  }
  if (url.includes('/deals/stats')) return { success: true, data: { openDeals: 2, pipelineValue: 20000, winRate: 45 } };
  if (url.includes('/deals')) return { success: true, data: mockData.deals, pagination: { ...pag, total: mockData.deals.length } };
  
  if (url.includes('/activities')) return { success: true, data: mockData.activities, pagination: { ...pag, total: mockData.activities.length } };
  
  if (url.includes('/invoices/stats')) return { success: true, data: { totalRevenue: 150000, overdueAmount: 4500, openInvoices: 12 } };
  if (url.includes('/invoices')) {
    const formattedInvoices = mockData.invoices.map(i => ({ ...i, total: i.amount }));
    return { success: true, data: formattedInvoices, pagination: { ...pag, total: formattedInvoices.length } };
  }
  
  if (url.includes('/subscriptions/stats')) return { success: true, data: { activeSubscriptions: 342, mrr: 12500, churnRate: 2.5 } };
  if (url.includes('/subscriptions')) {
    const formattedSubs = mockData.subscriptions.map(s => ({ ...s, mrr: s.amount }));
    return { success: true, data: formattedSubs, pagination: { ...pag, total: formattedSubs.length } };
  }
  
  if (url.includes('/plans')) return { success: true, data: mockData.plans };
  if (url.includes('/quotes')) return { success: true, data: mockData.quotes, pagination: { ...pag, total: mockData.quotes.length } };
  
  return { success: true, data: [] };
};

api.defaults.adapter = async (config) => {
  await delay(300);
  const url = config.url || '';
  return {
    data: getMockResponse(url),
    status: 200,
    statusText: 'OK',
    headers: {},
    config,
    request: {}
  };
};

export default api;
