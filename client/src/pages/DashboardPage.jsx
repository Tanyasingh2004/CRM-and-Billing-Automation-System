import { useState, useEffect } from 'react';
import api from '../utils/api.js';
import { formatCurrency, formatNumber, formatPercentage } from '../utils/formatters.js';
import { DollarSign, Users, TrendingUp, AlertTriangle, CreditCard, Target, ArrowUpRight, ArrowDownRight, BarChart3, PieChart } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

export default function DashboardPage() {
  const [kpis, setKpis] = useState(null);
  const [revenue, setRevenue] = useState([]);
  const [pipeline, setPipeline] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [kpiRes, revRes, pipRes] = await Promise.all([
          api.get('/analytics/dashboard'),
          api.get('/analytics/revenue'),
          api.get('/analytics/pipeline'),
        ]);
        setKpis(kpiRes.data.data);
        setRevenue(revRes.data.data.map(r => ({
          name: `${['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][r._id.month]} ${r._id.year}`,
          revenue: r.total,
          invoices: r.count,
        })));
        setPipeline(pipRes.data.data);
      } catch (err) {
        console.error('Dashboard load error:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
        <div className="spinner spinner-lg" />
      </div>
    );
  }

  const kpiCards = kpis ? [
    { label: 'Monthly Recurring Revenue', value: formatCurrency(kpis.mrr), icon: DollarSign, trend: '+12.5%', up: true, color: '#ffffff' },
    { label: 'Annual Recurring Revenue', value: formatCurrency(kpis.arr), icon: TrendingUp, trend: '+18.2%', up: true, color: '#e0e0e0' },
    { label: 'Total Customers', value: formatNumber(kpis.totalCustomers), icon: Users, trend: '+8', up: true, color: '#cccccc' },
    { label: 'Active Subscriptions', value: formatNumber(kpis.activeSubscriptions), icon: CreditCard, trend: '+3', up: true, color: '#f5f5f5' },
    { label: 'Pipeline Value', value: formatCurrency(kpis.pipelineValue), icon: Target, trend: `${kpis.pipelineDeals} deals`, up: true, color: '#d4d4d4' },
    { label: 'Churn Rate', value: formatPercentage(kpis.churnRate), icon: AlertTriangle, trend: '-0.5%', up: false, color: kpis.churnRate > 5 ? '#a3a3a3' : '#e0e0e0' },
  ] : [];

  const stageLabels = { lead: 'Lead', qualified: 'Qualified', demo: 'Demo', proposal: 'Proposal', negotiation: 'Negotiation', closed_won: 'Won', closed_lost: 'Lost' };
  const stageColors = { lead: '#525252', qualified: '#737373', demo: '#a3a3a3', proposal: '#d4d4d4', negotiation: '#e5e5e5', closed_won: '#ffffff', closed_lost: '#404040' };

  return (
    <div className="page-enter">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-sm)', marginTop: 'var(--space-1)' }}>Welcome back! Here's your business overview.</p>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid-kpi" style={{ marginBottom: 'var(--space-6)' }}>
        {kpiCards.map((kpi, i) => (
          <div key={i} className="card kpi-card" style={{ animationDelay: `${i * 60}ms`, animation: 'slideUp 0.4s ease-out backwards' }}>
            <div className="kpi-card-header">
              <div className="kpi-card-icon" style={{ background: `${kpi.color}18`, color: kpi.color }}>
                <kpi.icon size={18} />
              </div>
              <div className={`kpi-card-trend ${kpi.up ? 'up' : 'down'}`}>
                {kpi.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {kpi.trend}
              </div>
            </div>
            <div className="kpi-card-value">{kpi.value}</div>
            <div className="kpi-card-label">{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid-2" style={{ marginBottom: 'var(--space-6)' }}>
        {/* Revenue Chart */}
        <div className="card chart-container">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
            <BarChart3 size={20} style={{ color: 'var(--brand-primary-light)' }} />
            <h3 style={{ fontSize: 'var(--font-lg)', fontWeight: 600 }}>Revenue Overview</h3>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={revenue.length > 0 ? revenue : [{ name: 'No data', revenue: 0 }]}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ffffff" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#ffffff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${formatNumber(v)}`} />
              <Tooltip
                contentStyle={{ background: 'var(--glass-bg)', backdropFilter: 'var(--glass-blur)', border: '1px solid var(--glass-border)', borderRadius: '8px', fontSize: '13px', color: '#fff' }}
                itemStyle={{ color: '#e2e8f0' }}
                labelStyle={{ color: '#f8fafc', fontWeight: 600, marginBottom: '4px' }}
                formatter={(value) => [formatCurrency(value), 'Revenue']}
                cursor={{ stroke: 'rgba(255, 255, 255, 0.2)', strokeWidth: 2, strokeDasharray: '4 4' }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#ffffff" strokeWidth={3} fill="url(#revenueGradient)" activeDot={{ r: 6, fill: '#ffffff', stroke: '#000000', strokeWidth: 2 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Pipeline Chart */}
        <div className="card chart-container">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
            <PieChart size={20} style={{ color: 'var(--brand-secondary)' }} />
            <h3 style={{ fontSize: 'var(--font-lg)', fontWeight: 600 }}>Pipeline Breakdown</h3>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={pipeline.map(p => ({ name: stageLabels[p._id] || p._id, value: p.totalValue, count: p.count }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${formatNumber(v)}`} />
              <Tooltip
                contentStyle={{ background: 'var(--glass-bg)', backdropFilter: 'var(--glass-blur)', border: '1px solid var(--glass-border)', borderRadius: '8px', fontSize: '13px', color: '#fff' }}
                itemStyle={{ color: '#e2e8f0' }}
                labelStyle={{ color: '#f8fafc', fontWeight: 600, marginBottom: '4px' }}
                formatter={(value) => [formatCurrency(value), 'Value']}
                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
              />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {pipeline.map((p, i) => (
                  <Cell key={i} fill={stageColors[p._id] || '#ffffff'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Stats */}
      {kpis && (
        <div className="grid-3">
          <div className="card" style={{ padding: 'var(--space-5)' }}>
            <h4 style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-2)' }}>Won This Month</h4>
            <div style={{ fontSize: 'var(--font-2xl)', fontWeight: 700, color: 'var(--success)' }}>{formatCurrency(kpis.wonThisMonth)}</div>
            <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)', marginTop: 'var(--space-1)' }}>{kpis.wonDealsCount} deals closed</div>
          </div>
          <div className="card" style={{ padding: 'var(--space-5)' }}>
            <h4 style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-2)' }}>Total Revenue</h4>
            <div style={{ fontSize: 'var(--font-2xl)', fontWeight: 700 }}>{formatCurrency(kpis.totalRevenue)}</div>
            <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)', marginTop: 'var(--space-1)' }}>All-time collected</div>
          </div>
          <div className="card" style={{ padding: 'var(--space-5)' }}>
            <h4 style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-2)' }}>Overdue Invoices</h4>
            <div style={{ fontSize: 'var(--font-2xl)', fontWeight: 700, color: kpis.overdueInvoices > 0 ? 'var(--error)' : 'var(--text-primary)' }}>{kpis.overdueInvoices}</div>
            <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)', marginTop: 'var(--space-1)' }}>{formatCurrency(kpis.overdueAmount)} outstanding</div>
          </div>
        </div>
      )}
    </div>
  );
}
